/* Optional server-backed AI. Local calculations never depend on a model. */
let aiStatus={configured:false,signedIn:false,allowed:false};
let aiMode='local',aiBusy=false,aiLastFailed='';
const askLocal=ask,assistantLocalView=assistantView,renderLocalChat=renderChat,bindLocalDemo=bind;
assistantView=function() {
  let html=assistantLocalView();
  const controls=`<section class="ai-mode-panel"><div class="ai-mode-buttons" role="group" aria-label="Modo do assistente"><button id="mode-local" aria-pressed="${aiMode==='local'}">Orientação local</button><button id="mode-openai" aria-pressed="${aiMode==='openai'}" ${!aiStatus.allowed?'disabled':''}>IA conectada · OpenAI</button></div><p>${aiStatus.allowed?(aiMode==='openai'?'Sua pergunta será enviada à OpenAI com referências selecionadas. Use somente dados fictícios.':'Respostas locais disponíveis. Você também pode experimentar a IA conectada.'):aiStatus.configured?(aiStatus.signedIn?'A IA conectada está restrita à conta autorizada para a apresentação.':'Para a IA conectada, entre com a conta autorizada. O modo local permanece disponível.'):'IA conectada preparada, aguardando ativação. O modo local está disponível para explorar todos os exemplos.'}</p>${aiStatus.configured&&!aiStatus.signedIn?'<a class="secondary" href="/signin-with-chatgpt?return_to=%2F" target="_top">Entrar com ChatGPT</a>':''}</section>`;
  html=html.replace('<div class="chat-layout">',controls+'<div class="chat-layout">');
  if(aiMode==='openai')html=html.replace('Demonstração local · sem IA generativa conectada','IA conectada · referências locais selecionadas').replace('Respostas locais apoiadas em orientações selecionadas. Avalie a resposta para ajudar a revisar a base.','A IA utiliza referências selecionadas no servidor. Cálculos de notas continuam locais e determinísticos.');
  return html;
};
renderChat=function() {
  renderLocalChat();
  const form=document.getElementById('chat-form');if(!form)return;
  form.querySelector('button').disabled=aiBusy;
  form.querySelector('input').disabled=aiBusy;
  if(aiBusy){const el=document.getElementById('chat-messages');el.insertAdjacentHTML('beforeend','<div class="message ai-loading" role="status">Consultando a IA com as referências selecionadas…</div>');el.scrollTop=el.scrollHeight;}
  if(aiLastFailed){const el=document.getElementById('chat-messages');el.insertAdjacentHTML('beforeend','<button class="secondary" id="retry-local">Responder no modo local</button>');document.getElementById('retry-local').onclick=()=>{const text=aiLastFailed;aiLastFailed='';if(chat.at(-1)?.failed){chat.pop();chat.pop();}aiMode='local';askLocal(text);render();};}
};
ask=async function(text) {
  text=text.trim();if(!text||aiBusy)return;
  // Keep every numerical grade answer on deterministic, published data.
  if(aiMode!=='openai'||/nota|meta|ponto|falta.*aprova|calcul.*media/.test(normalizeText(text)))return askLocal(text);
  const id=crypto.randomUUID(),conversation=chat,requestRole=role;aiBusy=true;aiLastFailed='';
  if(requestRole==='teacher')teacherChat=conversation;else studentChat=conversation;
  conversation.push({user:true,text});renderChat();
  try {
    const response=await fetch('/api/ai/chat',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({message:text}),signal:AbortSignal.timeout(25000)});
    const data=await response.json();
    if(!response.ok||typeof data.text!=='string')throw new Error(data.error||'Não foi possível consultar a IA.');
    if(conversation!==teacherChat&&conversation!==studentChat)return;
    conversation.push({user:false,id,text:data.text,sources:data.sources||[],mode:'openai'});
    state.questions=[...questionItems(),{id,text,role:requestRole,resolved:data.grounded,mode:'openai',at:new Date().toISOString()}].slice(-150);save();
  }catch(error){if(conversation===teacherChat||conversation===studentChat){if(chat===conversation)aiLastFailed=text;conversation.push({user:false,text:error.name==='TimeoutError'?'A IA demorou para responder. Você pode continuar no modo local.':error.message,failed:true,mode:'error'});}}
  finally {aiBusy=false;if(view==='assistant'){renderChat();document.getElementById('chat-input').value='';}}
};
bind=function() {
  bindLocalDemo();
  const local=document.getElementById('mode-local'),online=document.getElementById('mode-openai');
  if(local)local.onclick=()=>{aiMode='local';render();};
  if(online)online.onclick=()=>{if(aiStatus.allowed){aiMode='openai';render();}};
};
fetch('/api/ai/status',{cache:'no-store'}).then(r=>r.ok?r.json():null).then(data=>{
  if(!data)return;aiStatus=data;if(view==='assistant')render();
}).catch(()=>{});
render();
