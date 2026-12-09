import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import vm from 'node:vm';
import {generateKeyPairSync,publicEncrypt,constants} from 'node:crypto';
import {createWorker} from '../worker/index.mjs';

const math={};vm.createContext(math);vm.runInContext(await readFile(new URL('../public/math.js',import.meta.url),'utf8'),math);
test('fractional points sum in integer hundredths',()=>assert.equal(math.sumPoints([0.1,0.2,1.25,-0.05]),1.5));
test('POO scenario reaches the target with 12 remaining points',()=>{
  const r=math.gradeScenario(48,30,60,12);assert.equal(r.projected,60);assert.equal(r.needed,12);assert.equal(r.shortfall,0);assert.equal(r.percentage,40);assert.equal(r.possible,true);
});
test('a target above the attainable maximum is impossible',()=>assert.equal(math.gradeScenario(48,30,90,30).possible,false));
test('achieved target and no remaining assessments avoid division by zero',()=>{
  const r=math.gradeScenario(62,0,60,0);assert.equal(r.needed,0);assert.equal(r.percentage,null);assert.equal(r.achieved,true);
});
const origin='https://campusia.example';
test('distribution preserves hundredths without exceeding any block',()=>{
  const result=math.distributePoints([0.1,0.1,0.1],0.29);assert.equal(math.sumPoints(result),0.29);assert.ok(result.every(v=>v<=0.1));
  assert.equal(math.sumPoints(math.distributePoints([20,30],12)),12);
});
test('distribution caps unattainable requests and handles no available points',()=>{
  assert.equal(math.sumPoints(math.distributePoints([10,20],90)),30);
  assert.equal(math.sumPoints(math.distributePoints([],0)),0);
});
const env={OPENAI_API_KEY:'test-key-not-real',AI_ALLOWED_EMAILS:'presenter@example.com'};
const headers={origin,'content-type':'application/json','oai-authenticated-user-id':'demo-site-user','oai-authenticated-user-email':'presenter@example.com'};
const post=(body,extra={})=>new Request(origin+'/api/ai/chat',{method:'POST',headers:{...headers,...extra},body:typeof body==='string'?body:JSON.stringify(body)});
test('status discloses capability but never credentials',async()=>{
  const worker=createWorker({}),response=await worker.fetch(new Request(origin+'/api/ai/status'),env),text=await response.text();
  assert.ok(!text.includes(env.OPENAI_API_KEY));assert.equal(JSON.parse(text).configured,true);assert.equal(JSON.parse(text).signedIn,false);assert.equal(JSON.parse(text).allowed,false);
});
test('unconfigured AI returns a clear unavailable state',async()=>assert.equal((await createWorker({}).fetch(post({message:'Biblioteca?'}),{})).status,503));
test('anonymous requests cannot spend API credits',async()=>{
  const req=post({message:'Biblioteca?'});req.headers.delete('oai-authenticated-user-id');assert.equal((await createWorker({}).fetch(req,env)).status,401);
});
test('unapproved signed-in accounts cannot spend API credits',async()=>assert.equal((await createWorker({}).fetch(post({message:'Biblioteca?'},{'oai-authenticated-user-email':'someone@example.com'}),env)).status,403));
test('cross-origin requests are denied before the provider is called',async()=>assert.equal((await createWorker({}).fetch(post({message:'Biblioteca?'},{origin:'https://elsewhere.example'}),env)).status,403));
test('bad payloads and excessive messages are rejected',async()=>{
  const worker=createWorker({});for(const input of ['{broken',JSON.stringify({message:''}),JSON.stringify({message:'x'.repeat(1001)}),' '.repeat(6001)])assert.equal((await worker.fetch(post(input),env)).status,400);
});
test('provider request uses server-owned references, secret and bounded generation',async()=>{
  let sent;
  const worker=createWorker({},async(url,options)=>{
    sent={url,options,body:JSON.parse(options.body)};
    return Response.json({output:[{type:'message',content:[{type:'output_text',text:'Consulte a biblioteca.'}]}]});
  });
  const response=await worker.fetch(post({message:'Como renovar livros na biblioteca?',sources:[{url:'https://evil.example'}]}),env),data=await response.json();
  assert.equal(response.status,200);assert.equal(data.mode,'openai');assert.equal(data.text,'Consulte a biblioteca.');
  assert.ok(data.sources.some(s=>s.url==='https://bibliotecas.ufu.br/servicos'));
  assert.ok(data.sources.every(s=>new URL(s.url).hostname.endsWith('ufu.br')));
  assert.equal(sent.url,'https://api.openai.com/v1/responses');assert.equal(sent.body.store,false);assert.equal(sent.body.max_output_tokens,650);
  assert.equal(sent.options.headers.authorization,'Bearer '+env.OPENAI_API_KEY);assert.ok(!JSON.stringify(data).includes(env.OPENAI_API_KEY));assert.ok(!sent.body.input.includes('evil.example'));
});
test('an unknown question has no invented institutional citation',async()=>{
  const worker=createWorker({},async()=>Response.json({output:[{type:'message',content:[{type:'output_text',text:'Não posso confirmar.'}]}]}));
  const data=await (await worker.fetch(post({message:'Qual é a resposta para xyzabc?'}),env)).json();assert.equal(data.grounded,false);assert.deepEqual(data.sources,[]);
});
test('upstream failure does not expose provider error details',async()=>{
  const worker=createWorker({},async()=>new Response('private provider detail',{status:401}));
  const response=await worker.fetch(post({message:'Biblioteca?'}),env);assert.equal(response.status,502);assert.ok(!(await response.text()).includes('private provider detail'));
});
test('an empty provider response is reported honestly',async()=>{
  const worker=createWorker({},async()=>Response.json({output:[]}));assert.equal((await worker.fetch(post({message:'Biblioteca?'}),env)).status,502);
});
test('provider billing quota is distinguished from a temporary rate limit',async()=>{
  const worker=createWorker({},async()=>Response.json({error:{code:'insufficient_quota',message:'untrusted provider details'}},{status:429}));
  const result=await (await worker.fetch(post({message:'Biblioteca?'}),env)).json();
  assert.equal(result.code,'insufficient_quota');assert.ok(!JSON.stringify(result).includes('untrusted provider details'));
});
test('encrypted connector credential is decrypted only inside the server',async()=>{
  const {publicKey,privateKey}=generateKeyPairSync('rsa',{modulusLength:2048});
  const fixture='sk-unit-test-credential-1234567890';
  const sealed={AI_ALLOWED_EMAILS:env.AI_ALLOWED_EMAILS,
    OPENAI_API_KEY_ENCRYPTED:publicEncrypt({key:publicKey,padding:constants.RSA_PKCS1_OAEP_PADDING,oaepHash:'sha256'},Buffer.from(fixture)).toString('base64url'),
    OPENAI_API_KEY_PRIVATE_KEY:privateKey.export({type:'pkcs8',format:'pem'})};
  let authorization;
  const worker=createWorker({},async(url,options)=>{authorization=options.headers.authorization;return Response.json({output:[{type:'message',content:[{type:'output_text',text:'Orientação.'}]}]});});
  const status=await (await worker.fetch(new Request(origin+'/api/ai/status'),sealed)).json();assert.equal(status.configured,true);
  const result=await worker.fetch(post({message:'Biblioteca?'}),sealed);assert.equal(result.status,200);assert.equal(authorization,'Bearer '+fixture);assert.ok(!(await result.text()).includes(fixture));
});
test('incomplete encrypted setup stays unavailable',async()=>{
  const response=await createWorker({}).fetch(new Request(origin+'/api/ai/status'),{AI_ALLOWED_EMAILS:env.AI_ALLOWED_EMAILS,OPENAI_API_KEY_ENCRYPTED:'not-a-credential'});
  assert.equal((await response.json()).configured,false);
});
test('per-instance request limit prevents a burst of provider calls',async()=>{
  let calls=0;const worker=createWorker({},async()=>{calls++;return Response.json({output:[{type:'message',content:[{type:'output_text',text:'Orientação.'}]}]});});
  for(let i=0;i<8;i++)assert.equal((await worker.fetch(post({message:'Biblioteca?'}),env)).status,200);
  assert.equal((await worker.fetch(post({message:'Biblioteca?'}),env)).status,429);assert.equal(calls,8);
});
test('static assets serve content and a HEAD request has no body',async()=>{
  const worker=createWorker({'/index.html':{body:Buffer.from('<h1>CampusIA</h1>').toString('base64'),type:'text/html'}});
  assert.equal(await (await worker.fetch(new Request(origin+'/'))).text(),'<h1>CampusIA</h1>');
  assert.equal(await (await worker.fetch(new Request(origin+'/',{method:'HEAD'}))).text(),'');
  assert.equal((await worker.fetch(new Request(origin+'/.env'))).status,404);
});

// Load the actual frontend functions with rendering suppressed to verify state semantics.
const frontend={console,localStorage:{getItem:()=>null,setItem:()=>{}},sessionStorage:{getItem:()=>null,setItem:()=>{}},
  document:{},crypto:globalThis.crypto,URL,Date,setTimeout,clearTimeout};
vm.createContext(frontend);
for(const file of ['math.js','app.js','campus.js','demo.js']){
  const source=(await readFile(new URL('../public/'+file,import.meta.url),'utf8')).replace(/^render\(\);$/gm,'');vm.runInContext(source,frontend);
}
test('unpublished drafts do not affect the student total',()=>{
  const value=vm.runInContext("state=initial();role='student';subject('s1').assessments[2].score=8;score(subject('s1'))",frontend);assert.equal(value,55);
  assert.equal(vm.runInContext("role='teacher';score(subject('s1'))",frontend),63);
  assert.equal(vm.runInContext("subject('s1').assessments[2].published=true;role='student';score(subject('s1'))",frontend),63);
});
test('migration preserves user-modified dates and updates unchanged fixtures',()=>{
  vm.runInContext("state=initial();state.subjects[0].assessments[2].date='2026-11-05';state.subjects[1].assessments[3].date='2027-01-20';delete state.version;upgradeDemo()",frontend);
  assert.equal(vm.runInContext("state.subjects[0].assessments[2].date",frontend),'2026-12-10');
  assert.equal(vm.runInContext("state.subjects[1].assessments[3].date",frontend),'2027-01-20');
});
test('teacher pending status includes students other than the demonstration student',()=>{
  vm.runInContext("state=initial();role='teacher';subject('s1').assessments[2].score=8;state.roster.a3=[8,null,null,null,null,null]",frontend);
  assert.equal(vm.runInContext("assessmentPending(subject('s1').assessments[2])",frontend),true);
});
test('accent-insensitive retrieval selects specific services',()=>{
  for(const [question,id] of [['Como renovar livros na biblioteca?','library'],['Horário do ônibus Intercampi','transport'],['Como consultar o calendário acadêmico?','calendar'],['Onde posso almoçar no restaurante?','ru']]){
    frontend.question=question;assert.equal(vm.runInContext('findService(question)?.id',frontend),id);
  }
});
test('paused orientation is excluded and the assistant selects POO by name',()=>{
  vm.runInContext("state.knowledge={library:{active:false}}",frontend);assert.equal(vm.runInContext("findService('biblioteca')",frontend),undefined);
  assert.equal(vm.runInContext("findQuestionSubject('Quanto falta em POO?').id",frontend),'s3');
});
