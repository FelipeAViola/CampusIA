/* Final classroom prototype. No real student records or institutional integration. */
const SITE_URL = 'https://avalia-campus-ufu.carlos161175.chatgpt.site/';
const normalizeText = value => String(value).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const seedDates = {a3:'2026-12-10',b4:'2026-12-12',c4:'2026-12-15',d4:'2026-12-17'};
function upgradeDemo() {
  if (state.version === 3) return;
  state.subjects.forEach(s => s.assessments.forEach(a => {
    // Only migrate unchanged fixture dates, keeping user edits intact.
    const old = {a3:'2026-11-05',b4:'2026-11-03',c4:'2026-11-10',d4:'2026-11-12'};
    if (a.date === old[a.id]) a.date = seedDates[a.id];
  }));
  state.version = 3;
  save();
}
upgradeDemo();

const extraServices = [
  {id:'calendar',group:'academico',icon:'calendar',title:'Calendário acadêmico',
    text:'Localize os períodos letivos e os documentos oficiais com os prazos da graduação.',
    url:'https://prograd.ufu.br/central-de-conteudos/documentos/calendario',source:'PROGRAD · Calendários acadêmicos',
    faq:'Onde confirmo os prazos de matrícula e do semestre?',
    answer:'Consulte a área de calendários acadêmicos da PROGRAD e o documento aplicável ao seu semestre e campus. Confira possíveis alterações e retificações no canal oficial. As datas das avaliações do CampusIA pertencem ao cenário fictício da demonstração.'},
  {id:'ru',group:'apoio',icon:'coffee',title:'Restaurantes universitários',
    text:'Encontre as unidades de atendimento e os canais para confirmar refeições e funcionamento.',
    url:'https://www.proae.ufu.br/servicos/restaurantes-universitarios',source:'PROAE · Restaurantes universitários',
    faq:'Onde encontro informações sobre o RU?',
    answer:'A página de Restaurantes Universitários da PROAE reúne unidades e contatos. Consulte o restaurante do seu campus para confirmar funcionamento, acesso e informações sobre as refeições. Para benefícios de alimentação, verifique também os serviços e editais da assistência estudantil.'},
  {id:'transport',group:'apoio',icon:'globe',title:'Transporte intercampi',
    text:'Acesse o canal do Intercampi para consultar os trajetos e horários divulgados.',
    url:'https://www.proae.ufu.br/intercampi',source:'PROAE · Intercampi UFU',
    faq:'Como consultar horários do Intercampi?',
    answer:'Consulte o canal Intercampi da PROAE para localizar os horários e trajetos divulgados para o período. Confirme o ponto, o sentido da viagem e eventuais alterações antes de se deslocar. Este protótipo não acompanha ônibus em tempo real.'},
  {id:'library',group:'academico',icon:'book',title:'Bibliotecas e espaços de estudo',
    text:'Catálogo, empréstimos, renovação, acervo digital e espaços de estudo em um ponto de acesso.',
    url:'https://bibliotecas.ufu.br/servicos',source:'SISBI/UFU · Serviços das bibliotecas',
    faq:'Onde encontro empréstimos e renovação de livros?',
    answer:'A área de serviços do Sistema de Bibliotecas reúne consulta ao catálogo, empréstimo, renovação, reserva e recursos digitais. Selecione o serviço desejado e consulte as orientações e requisitos apresentados na página oficial.'},
  {id:'documents',group:'academico',icon:'clipboard',title:'Documentos e registros acadêmicos',
    text:'Localize o atendimento para dúvidas sobre documentos, registros e procedimentos da graduação.',
    url:official.academic,source:'PROGRAD · Atendimento ao estudante',
    faq:'Como procuro documentos, equivalência ou atendimento da coordenação?',
    answer:'Procure o atendimento da PROGRAD e a coordenação do seu curso para confirmar o procedimento adequado à emissão de documentos ou ao aproveitamento de estudos. A análise depende da sua situação acadêmica. Não envie documentos pessoais pelo CampusIA; utilize o canal institucional indicado pelo setor.'}
];
extraServices.forEach(service => campusServices.push(service));
const welcomeService = campusServices.find(s => s.id === 'welcome');
Object.assign(welcomeService, {
  url:'https://prograd.ufu.br/sites/prograd.ufu.br/files/media/arquivo/guia_do_calouro_2025-1.pdf',
  source:'PROGRAD · Guia do calouro 2025.1',
  answer:'Comece pelo guia do calouro para conhecer os serviços e a organização da universidade. Depois, confirme a programação de acolhimento com a coordenação do seu curso. A edição indicada é de 2025.1; datas e regras precisam ser conferidas nas publicações do período atual.'
});
const serviceKeywords = {
  academic:['matricula','trancamento','ajuste','secretaria','atendimento academico'],
  support:['bolsa','auxilio','assistencia','permanencia','proae','moradia'],
  welcome:['calouro','ingressante','primeiros passos','cheguei','comecar'],
  community:['atletica','entidade','diretorio','centro academico','dce','ca '],
  ombudsman:['reclamacao','reclamar','relato','denuncia','assedio','discriminacao','ouvidoria','problema'],
  university:['portal','noticias','universidade'],
  calendar:['calendario','semestre','prazo de matricula','inicio das aulas','feriado'],
  ru:['restaurante','almoco','jantar','cardapio','comida','refeicao','ru'],
  transport:['intercampi','onibus','transporte','trajeto','rota'],
  library:['biblioteca','livro','emprestimo','renovar','renovacao','acervo'],
  documents:['documento','historico','declaracao','equivalencia','aproveitamento','diploma','certificado']
};
function knowledgeItems() {
  return campusServices.map(s => ({...s,...(state.knowledge || {})[s.id]}));
}
campusView=function() {
  const all=knowledgeItems().filter(s=>s.active!==false);
  const list=all.filter(s=>(campusFilter==='all'||s.group===campusFilter)&&normalizeText(s.title+' '+s.text+' '+s.answer).includes(normalizeText(campusQuery)));
  return intro('O campus, mais perto de você.','Serviços, acolhimento e orientação com referências identificadas.')+
    `<section class="campus-welcome"><div class="campus-welcome-icon">${icon('building')}</div><div><div class="eyebrow">UM PONTO DE PARTIDA PARA CADA DÚVIDA</div><h2>Encontre o caminho para o que precisa.</h2><p>Consulte uma orientação e confirme as informações no canal oficial. Os links são referências; o CampusIA não realiza atendimento institucional.</p></div></section><div class="filters">${[['all','Todos'],['academico','Vida acadêmica'],['apoio','Apoio ao estudante'],['comunidade','Comunidade']].map(([id,title])=>`<button class="filter-btn ${campusFilter===id?'active':''}" data-campus-filter="${id}">${title}</button>`).join('')}<input class="search" id="campus-search" value="${esc(campusQuery)}" placeholder="Qual serviço você procura?" aria-label="Buscar serviço"></div><div class="services-grid">${list.map(s=>`<article class="panel service-card"><div class="service-icon">${icon(s.icon)}</div><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p><small>${esc(s.source)}</small>${link(s.url,'Consultar fonte oficial')}</article>`).join('')}</div>${!list.length?'<div class="panel empty">Nenhum serviço encontrado. Tente outro termo.</div>':''}<section class="faq-section"><div class="section-head"><h2>Dúvidas frequentes</h2></div>${list.map(s=>`<details class="faq-item panel"><summary>${esc(s.faq)}${icon('down')}</summary><p>${esc(s.answer)}</p>${link(s.url,esc(s.source))}</details>`).join('')}</section><div class="notice">Orientações selecionadas para a apresentação, com revisão manual. Preços, horários, editais e regras podem mudar; confirme as informações no canal indicado.</div>`;
};
function feedbackItems() { return state.feedback || []; }
function questionItems() { return state.questions || []; }
function findService(question) {
  const q = normalizeText(question);
  return knowledgeItems().filter(s => s.active !== false).map(s => {
    const keys = serviceKeywords[s.id] || [];
    const matches = keys.filter(k => k.length <= 3 ? q.split(/\W+/).includes(k.trim()) : q.includes(k));
    const tokens = normalizeText(s.title).split(/\s+/).filter(k => k.length > 4);
    return {s, weight: matches.reduce((n,k)=> n + (k.includes(' ') ? 5 : 3),0) + tokens.filter(t=>q.includes(t)).length};
  }).filter(r=>r.weight>0).sort((a,b)=>b.weight-a.weight)[0]?.s;
}
function findQuestionSubject(text) {
  const q=normalizeText(text);
  const aliases={s1:['arquitetura','aoc'],s2:['empreendedorismo'],s3:['poo','java','orientada a objetos'],s4:['estatistica']};
  return state.subjects.find(s=>(aliases[s.id]||[]).some(k=>q.includes(k)) ||
    normalizeText(s.name).split(/\s+/).filter(k=>k.length>5).some(k=>q.includes(k))) || subject(simSubject);
}

let demoGuide = -1;
let showWelcome = !sessionStorage.getItem('campusia-entered-v3');
let projection = sessionStorage.getItem('campusia-projection') === '1';
let simulationPlans = {};
let lastService = null;
const guideSteps = [
  {role:'student',view:'dashboard',title:'O semestre em uma visão',text:'Mostre as disciplinas, a pontuação acumulada e os próximos compromissos. Todos os dados acadêmicos são fictícios.'},
  {role:'student',view:'simulator',title:'Planeje um resultado',text:'Escolha POO, ajuste a meta e distribua os pontos que espera obter. O cálculo mostra quanto falta e se o cenário é possível.'},
  {role:'teacher',view:'detail',title:'Do rascunho à publicação',text:'Em Arquitetura, abra “Lançar notas” da Prova 2. Salve 8 pontos como rascunho, confira no perfil Aluno e depois publique para mostrar a mudança.'},
  {role:'student',view:'assistant',title:'Orientação com uma fonte',text:'Pergunte sobre o Intercampi, a biblioteca ou assistência estudantil. Abra a referência indicada e avalie se a resposta ajudou.'},
  {role:'student',view:'campus',title:'Serviços perto do estudante',text:'Mostre o guia do calouro e procure um serviço. Os cartões levam às páginas institucionais para confirmação.'},
  {role:'student',view:'reports',title:'Voz do Estudante',text:'Use “Preencher exemplo”, revise e simule o registro. Mostre o destino sugerido e o histórico, sem envio externo.'},
  {role:'teacher',view:'knowledge',title:'Aprender com as dúvidas',text:'Mostre a avaliação das respostas, as dúvidas sem orientação e a revisão das fontes. Termine em “Sobre o CampusIA” para explicar a evolução prevista.'}
];
labels.knowledge='Base de orientação'; labels.agenda='Agenda do semestre';
const shellV2=shell;
shell=function(body) {
  let html=shellV2(body);
  html=html.replace(navButton('assessments','clipboard',role==='teacher'?'Avaliações e notas':'Minhas avaliações'),
    navButton('assessments','clipboard',role==='teacher'?'Avaliações e notas':'Minhas avaliações')+navButton('agenda','calendar','Agenda do semestre'));
  if(role==='teacher') html=html.replace(navButton('project','lightbulb','Sobre o CampusIA'),navButton('knowledge','shield','Base de orientação')+navButton('project','lightbulb','Sobre o CampusIA'));
  html=html.replace('<main class="content view-enter">',`<div class="demo-tools"><span>Protótipo para apresentação em sala</span><div><button id="open-guide">${icon('lightbulb')}Apresentação guiada</button><button id="projection" aria-pressed="${projection}">${icon('chart')}${projection?'Visual padrão':'Ampliar para projetor'}</button><button id="share-demo">${icon('globe')}Compartilhar</button></div></div>${guideBar()}<main class="content view-enter">`);
  html=html.replace('Projeto acadêmico independente · dados fictícios · sem vínculo oficial ou integração com a UFU','Demonstração acadêmica · dados fictícios salvos neste navegador · sem integração oficial com a UFU');
  return html+(showWelcome?welcomeScreen():'');
};
function welcomeScreen() {
  return `<section class="welcome-screen" aria-labelledby="welcome-title"><div class="welcome-brand">${campusLogo()}<span class="badge purple">PROJETO ACADÊMICO · UFU</span></div><div class="welcome-layout"><div><div class="eyebrow">INFORMAÇÃO, APRENDIZADO E COMUNIDADE</div><h1 id="welcome-title">Sua vida no campus.<br>Com mais clareza.</h1><p>Do planejamento das notas à orientação universitária, um espaço para acompanhar, perguntar e seguir em frente.</p><div class="welcome-pills"><span>${icon('calculator')}Cálculos transparentes</span><span>${icon('book')}Fontes identificadas</span><span>${icon('users')}Aluno e professor</span></div><p class="welcome-caption">Protótipo independente para demonstração. Use dados fictícios. O assistente utiliza respostas locais e referências institucionais.</p></div><div class="welcome-options"><h2>Como você quer explorar?</h2><button data-enter="student"><span class="welcome-icon">${icon('cap')}</span><span><strong>Sou estudante</strong><small>Acompanhar notas, simular metas e encontrar apoio.</small></span>${icon('chevron')}</button><button data-enter="teacher"><span class="welcome-icon">${icon('users')}</span><span><strong>Sou professor</strong><small>Planejar avaliações, lançar notas e publicar resultados.</small></span>${icon('chevron')}</button><button id="welcome-guide" class="welcome-guide">${icon('lightbulb')}Começar apresentação guiada</button><small>A seleção de perfil demonstra a navegação; não é um login.</small></div></div><footer>CampusIA · Sistemas de Informação · Universidade Federal de Uberlândia · 2026</footer></section>`;
}
function enterDemo(nextRole) {
  showWelcome=false;sessionStorage.setItem('campusia-entered-v3','1');role=nextRole;view='dashboard';render();window.scrollTo(0,0);
}
function guideBar() {
  if(demoGuide<0)return '';
  const step=guideSteps[demoGuide];
  return `<section class="guide-bar" aria-label="Roteiro da apresentação"><div><span>PASSO ${demoGuide+1} DE ${guideSteps.length}</span><strong>${step.title}</strong><p>${step.text}</p></div><div class="guide-controls"><button class="secondary" id="guide-back" ${demoGuide===0?'disabled':''}>Anterior</button><button class="primary" id="guide-next">${demoGuide===guideSteps.length-1?'Concluir roteiro':'Próximo passo'}</button><button class="icon-button" id="guide-close" aria-label="Fechar roteiro">${icon('close')}</button></div></section>`;
}
function navigateGuide(index) {
  if(index>=guideSteps.length){demoGuide=-1;go('project');return;}
  demoGuide=Math.max(0,index); const step=guideSteps[demoGuide];
  role=step.role;chat=role==='teacher'?teacherChat:studentChat;
  if(step.view==='detail') selected=state.subjects.some(s=>s.id==='s1')?'s1':state.subjects[0].id;
  go(step.view);
}
function shareModal() {
  modal('Leve o CampusIA para a sala','Compartilhe o endereço para que a turma explore o protótipo.',`<div class="share-box"><img src="assets/campusia-qr.svg" alt="QR Code de acesso ao CampusIA" width="200" height="200"><a href="${SITE_URL}" target="_blank" rel="noopener">${SITE_URL}</a><p>Os dados de cada visitante ficam no próprio navegador. Alterações feitas no seu computador não aparecem nos celulares da turma.</p></div><div class="modal-actions"><button class="secondary" id="copy-site">Copiar endereço</button><button class="primary" id="share-close">Concluir</button></div>`);
  document.getElementById('share-close').onclick=()=>document.getElementById('modal').close();
  document.getElementById('copy-site').onclick=async()=>{
    try {await navigator.clipboard.writeText(SITE_URL);toast('Endereço copiado.');}
    catch {toast('Copie o endereço exibido acima.');}
  };
}

simulatorView=function() {
  const s=subject(simSubject);simSubject=s.id;
  const pending=s.assessments.filter(a=>!known(a));
  return intro('Uma meta. Um plano possível.','Simule cada avaliação e acompanhe como os pontos se somam.')+
    `<div class="two-col"><section class="panel form-panel"><div class="field"><label for="sim-subject">Disciplina</label><select id="sim-subject">${state.subjects.map(x=>`<option value="${x.id}" ${x.id===s.id?'selected':''}>${esc(x.name)}</option>`).join('')}</select></div><div class="sim-row"><span>Pontos publicados</span><strong>${fmt(score(s))} / ${fmt(total(s))}</strong></div><div class="field"><label for="sim-target">Meta de pontos</label><input type="number" id="sim-target" min="0" max="${total(s)}" step="0.01" value="${s.target}"><small>Uma simulação não altera as notas nem a meta definida pelo professor.</small></div><h2 class="sim-section-title">Planeje as avaliações restantes</h2>${pending.map(a=>`<div class="field sim-assessment"><div class="range-top"><label for="plan-${a.id}">${esc(a.name)}</label><strong id="plan-label-${a.id}">${fmt(Math.min(a.max,simulationPlans[a.id]||0))} / ${fmt(a.max)}</strong></div><input id="plan-${a.id}" data-plan="${a.id}" aria-label="Pontos planejados para ${esc(a.name)}" type="range" min="0" max="${a.max}" step="0.01" value="${Math.min(a.max,simulationPlans[a.id]||0)}"><small>${date(a.date)} · ${esc(a.type)}</small></div>`).join('')||'<div class="empty">Todas as notas estão disponíveis.</div>'}<div class="sim-shortcuts"><button class="secondary" id="sim-needed">Distribuir o necessário</button><button class="secondary" id="sim-clear">Zerar cenário</button></div></section><div><section class="result-panel" id="sim-result" aria-live="polite"></section><div class="notice">Cálculo por soma de pontos, em centésimos. O cenário considera somente resultados publicados. Frequência, recuperação e critérios oficiais devem ser conferidos no plano de ensino.</div></div></div><section class="panel sim-list"><h2>Notas que compõem o resultado</h2>${s.assessments.map(a=>`<div class="sim-row"><span>${esc(a.name)}<small>${known(a)?'Resultado publicado':'Aguardando resultado publicado'}</small></span><strong>${known(a)?fmt(a.score):'—'} / ${fmt(a.max)}</strong></div>`).join('')}</section>`;
};
updateSimulation=function() {
  const input=document.getElementById('sim-target');if(!input)return;
  const s=subject(simSubject), target=Number(input.value), el=document.getElementById('sim-result');
  const pending=s.assessments.filter(a=>!known(a));
  pending.forEach(a=>{const label=document.getElementById('plan-label-'+a.id);if(label)label.textContent=fmt(Math.min(a.max,simulationPlans[a.id]||0))+' / '+fmt(a.max);});
  if(input.value===''||!Number.isFinite(target)||target<0||target>total(s)){
    el.innerHTML=`<h3>Revise sua meta</h3><p>Informe entre 0 e ${fmt(total(s))} pontos.</p>`;return;
  }
  const planned=sumPoints(pending.map(a=>Math.min(a.max,simulationPlans[a.id]||0)));
  const r=gradeScenario(score(s),remaining(s),target,planned);
  el.innerHTML=`<div class="eyebrow">RESULTADO DO SEU CENÁRIO</div><div class="result-number">${fmt(r.projected)}<span> / ${fmt(total(s))}</span></div><h3>${r.shortfall===0?'Meta alcançada neste cenário':!r.possible?'Meta acima dos pontos disponíveis':`Faltariam ${fmt(r.shortfall)} pontos`}</h3><p>${r.achieved?'Você já atingiu a meta com as notas publicadas.':!r.possible?`Há ${fmt(remaining(s))} pontos disponíveis; seriam necessários ${fmt(r.needed)}.`:`Para atingir a meta, obtenha ${fmt(r.needed)} de ${fmt(remaining(s))} pontos restantes (${fmt(r.percentage)}%).`}</p><div class="scenario-progress"><i style="width:${total(s)?Math.min(100,r.projected/total(s)*100):0}%"></i><b style="left:${total(s)?Math.min(100,target/total(s)*100):0}%"></b></div><div class="result-formula">Publicado <strong>${fmt(score(s))}</strong> + planejado <strong>${fmt(planned)}</strong> = <strong>${fmt(r.projected)}</strong><br>Necessário: máximo de (0, ${fmt(target)} − ${fmt(score(s))}) = ${fmt(r.needed)} pontos.<br>Máximo possível: ${fmt(sumPoints([score(s),remaining(s)]))} pontos.</div>`;
};

const assistantBaseView=assistantView;
assistantView=function(){return assistantBaseView().replace('Respostas demonstrativas, com regras fixas e fontes selecionadas.','Respostas locais apoiadas em orientações selecionadas. Avalie a resposta para ajudar a revisar a base.')};
ask=function(text) {
  text=text.trim();if(!text)return;
  const q=normalizeText(text), id=crypto.randomUUID();
  let answer='',sources=[],resolved=true;
  let service=findService(text);
  if(!service&&/^(e |mas |como |onde |qual )/.test(q)&&/horario|funciona|encontro|acesso/.test(q)&&lastService)service=knowledgeItems().find(s=>s.id===lastService&&s.active!==false);
  if(service) {
    answer=service.answer;sources=[{url:service.url,title:service.source||service.title}];lastService=service.id;
    answer+='\n\nSe você precisar de uma análise individual, procure o setor pelo canal oficial indicado. A orientação acima é um resumo local para demonstração.';
  }else if(role==='teacher'&&/revis|inconsist|criterio|verifi/.test(q)) {
    answer='Conferência dos planos de avaliação:\n\n'+state.subjects.map(s=>`${s.name}: ${fmt(total(s))} pontos distribuídos; meta de ${fmt(s.target)}.${total(s)<s.target?' Atenção: o total é inferior à meta.':''}${total(s)!==100?' Confira a distribuição no plano de ensino.':''}`).join('\n')+'\n\nSoma determinística. O professor valida os critérios e decide a publicação.';
  }else if(role==='teacher'&&/estrutur|bloco|organiz|avalia/.test(q)) {
    answer='Uma distribuição demonstrativa de 100 pontos:\n\nProva 1: 30 pontos\nTrabalho prático: 20 pontos\nProva 2: 30 pontos\nAtividades: 20 pontos\n\nConfira a adequação ao plano de ensino. Para implementar a proposta, abra a disciplina e configure os blocos. Nenhuma nota é criada ou alterada pelo assistente.';
  }else if(/agenda|proxim|organiz|avalia/.test(q)) {
    answer='Avaliações sem resultado no cenário demonstrativo:\n\n'+(upcoming().map(a=>`${date(a.date)} — ${a.name}, ${a.subject.name} (${fmt(a.max)} pontos).`).join('\n')||'Nenhuma avaliação pendente a partir de 09/12/2026.')+'\n\nReserve tempo de preparação para as datas mais próximas. As datas deste painel são fictícias.';
  }else if(/nota|meta|falta|aprov|calcul|media|ponto/.test(q)) {
    const s=findQuestionSubject(text),r=gradeScenario(score(s),remaining(s),s.target,0);
    answer=`Em ${s.name}, você tem ${fmt(score(s))} de ${fmt(total(s))} pontos publicados.\n\n`+s.assessments.filter(known).map(a=>`${a.name}: ${fmt(a.score)} / ${fmt(a.max)}.`).join('\n')+`\n\nMeta: ${fmt(s.target)}. Faltam ${fmt(r.needed)} pontos, com ${fmt(remaining(s))} ainda disponíveis.\nCálculo: máximo de (0, ${fmt(s.target)} − ${fmt(score(s))}) = ${fmt(r.needed)}.\n\n${r.achieved?'Meta de pontos já atingida.':r.possible?'Abra o simulador para planejar as avaliações restantes.':'A meta excede os pontos ainda disponíveis.'} A análise considera pontuação; confirme os demais critérios com o professor.`;
  }else {
    resolved=false;
    answer='Não encontrei uma orientação correspondente na base demonstrativa.\n\nVocê pode consultar a Central do Campus ou o atendimento acadêmico. Sua pergunta ficará na lista local de dúvidas a revisar, ajudando a equipe a ampliar o conteúdo.\n\nExperimente perguntar sobre biblioteca, RU, Intercampi, matrícula, bolsas, documentos ou suas notas.';
    sources=[{url:official.academic,title:'PROGRAD · Atendimento acadêmico'}];
  }
  state.questions=[...questionItems(),{id,text,resolved,role,at:new Date().toISOString(),source:service?.id||null}].slice(-150);save();
  chat.push({user:true,text},{user:false,id,text:answer,sources,resolved});
  if(role==='teacher')teacherChat=chat;else studentChat=chat;
  renderChat();document.getElementById('chat-input').value='';
};
renderChat=function() {
  const el=document.getElementById('chat-messages');if(!el)return;
  el.innerHTML=`<div class="message"><small>CAMPUSIA · ORIENTAÇÃO DEMONSTRATIVA</small>${role==='teacher'?'Olá! Posso ajudar a revisar os critérios das avaliações e localizar os canais institucionais.':'Olá, Lucas! Vamos organizar o semestre? Pergunte sobre suas notas ou encontre um serviço do campus.'}\n\nAs respostas são locais e mostram a referência quando o assunto é institucional.</div>`+chat.map(m=>{
    const vote=feedbackItems().find(f=>f.id===m.id);
    return `<div class="message ${m.user?'user':''}">${m.user?'':'<small>CAMPUSIA · '+(m.mode==='openai'?'IA OPENAI · REFERÊNCIAS SELECIONADAS':m.mode==='error'?'CONEXÃO INDISPONÍVEL':m.sources?.length?'ORIENTAÇÃO LOCAL · FONTE IDENTIFICADA':'CÁLCULO E ORIENTAÇÃO LOCAL')+'</small>'}${esc(m.text)}${(m.sources||[]).map(s=>link(s.url,esc(s.title),'message-source')).join('')}${!m.user&&m.id?`<div class="answer-feedback"><span>Esta resposta ajudou?</span><button data-feedback="yes" data-answer="${m.id}" aria-pressed="${vote?.value==='yes'}">${icon('check')}Sim</button><button data-feedback="no" data-answer="${m.id}" aria-pressed="${vote?.value==='no'}">Revisar</button>${vote?'<small>Avaliação salva neste navegador.</small>':''}</div>`:''}</div>`;
  }).join('');
  el.querySelectorAll('[data-feedback]').forEach(b=>b.onclick=()=>{
    state.feedback=[...feedbackItems().filter(f=>f.id!==b.dataset.answer),{id:b.dataset.answer,value:b.dataset.feedback,at:new Date().toISOString()}];save();renderChat();
  });
  el.scrollTop=el.scrollHeight;
};

function knowledgeView() {
  const items=knowledgeItems(),questions=questionItems(),votes=feedbackItems();
  return intro('Uma orientação que pode melhorar.','Revise fontes, acompanhe avaliações e identifique dúvidas sem resposta.')+
    `<div class="notice">Área demonstrativa de curadoria, disponível no perfil Professor. As revisões atualizam o modo local neste navegador. A IA conectada utiliza referências selecionadas no servidor. Não há validação institucional nem indexação vetorial em produção.</div><section class="metrics">${metric('Orientações ativas',items.filter(s=>s.active!==false).length,'','Referências selecionadas','book')}${metric('Perguntas registradas',questions.length,'','Interações deste navegador','message')}${metric('Respostas úteis',votes.filter(v=>v.value==='yes').length,'','Avaliações positivas recebidas','check')}${metric('Dúvidas sem orientação',questions.filter(q=>!q.resolved&&!q.reviewed).length,'','Conteúdo para revisão','shield')}</section><div class="section-head"><h2>Base de orientação</h2><span class="muted">${items.length} tópicos · revisão manual</span></div><div class="services-grid">${items.map(s=>`<article class="panel service-card"><span class="badge ${s.active===false?'gray':'green'}">${s.active===false?'Pausada':'Ativa no modo local'}</span><h3>${esc(s.title)}</h3><p>${esc(s.source)}</p><small>${s.reviewed?'Revisão local em '+new Date(s.reviewed).toLocaleDateString('pt-BR'):'Referência selecionada para demonstração'}</small>${link(s.url,'Abrir referência')}<button class="secondary" data-edit-source="${s.id}">${icon('edit')}Revisar orientação</button></article>`).join('')}</div><section class="panel review-questions"><h2>Dúvidas para revisar</h2>${questions.filter(q=>!q.resolved).slice().reverse().map(q=>`<div class="review-question"><div><strong>${esc(q.text)}</strong><small>${q.role==='teacher'?'Professor':'Aluno'} · ${new Date(q.at).toLocaleString('pt-BR')} · ${q.reviewed?'Revisada localmente':'Aguardando revisão'}</small></div><button class="secondary" data-review-question="${q.id}" ${q.reviewed?'disabled':''}>${q.reviewed?'Revisada':'Marcar como revisada'}</button></div>`).join('')||'<p class="empty">As perguntas sem orientação aparecerão aqui após o uso do assistente.</p>'}</section><section class="panel review-questions"><h2>Histórico de alterações</h2>${(state.audit||[]).slice(-12).reverse().map(a=>`<div class="review-question"><div><strong>${esc(a.action)}</strong><small>${esc(a.detail)} · ${new Date(a.at).toLocaleString('pt-BR')}</small></div><span class="badge purple">Registro local</span></div>`).join('')||'<p class="empty">Edições e publicações realizadas na demonstração aparecerão aqui.</p>'}</section>`;
}
function editKnowledge(id) {
  if(role!=='teacher')return;
  const s=knowledgeItems().find(s=>s.id===id);if(!s)return;
  modal('Revisar orientação',esc(s.title)+' · alterações somente neste navegador',`<form id="knowledge-form"><div class="field"><label for="source-title">Título da referência</label><input id="source-title" required maxlength="120" value="${esc(s.source)}"></div><div class="field"><label for="source-url">Link da fonte oficial</label><input id="source-url" type="url" required value="${esc(s.url)}"></div><div class="field"><label for="source-answer">Orientação para o estudante</label><textarea id="source-answer" rows="6" minlength="20" maxlength="2000" required>${esc(s.answer)}</textarea></div><label class="publish-row"><input type="checkbox" id="source-active" ${s.active===false?'':'checked'}>Disponibilizar no assistente</label><div class="inline-error" id="source-error" role="alert"></div><div class="modal-actions"><button type="button" id="source-cancel" class="secondary">Cancelar</button><button class="primary">Salvar revisão</button></div></form>`);
  document.getElementById('source-cancel').onclick=()=>document.getElementById('modal').close();
  document.getElementById('knowledge-form').onsubmit=e=>{
    e.preventDefault();const url=document.getElementById('source-url').value.trim();
    let parsed;try{parsed=new URL(url);}catch{parsed=null;}
    if(!parsed||parsed.protocol!=='https:'||!(parsed.hostname==='ufu.br'||parsed.hostname.endsWith('.ufu.br'))){document.getElementById('source-error').textContent='Use um endereço HTTPS de um domínio oficial ufu.br.';return;}
    const source=document.getElementById('source-title').value.trim(),answer=document.getElementById('source-answer').value.trim();
    if(!source||answer.length<20){document.getElementById('source-error').textContent='Informe a referência e uma orientação de pelo menos 20 caracteres.';return;}
    state.knowledge={...(state.knowledge||{}),[id]:{source,answer,url:parsed.href,active:document.getElementById('source-active').checked,reviewed:new Date().toISOString()}};
    logAction('Orientação revisada',s.title);save();document.getElementById('modal').close();render();toast('Revisão salva na base local.');
  };
}

function agendaView() {
  const list=allAssessments().slice().sort((a,b)=>a.date.localeCompare(b.date));
  const pending=list.filter(assessmentPending);
  return intro('Cada compromisso no seu tempo.','Avaliações fictícias do semestre e acesso separado ao calendário oficial.')+
    `<section class="campus-welcome"><div class="campus-welcome-icon">${icon('calendar')}</div><div><h2>Seu planejamento acadêmico</h2><p>As datas abaixo foram criadas para a apresentação. Para prazos de matrícula e regras do semestre, consulte a PROGRAD.</p></div>${link('https://prograd.ufu.br/central-de-conteudos/documentos/calendario','Calendário oficial','secondary')}</section><div class="section-head"><h2>Avaliações aguardando resultado</h2><span class="badge purple">${pending.length} pendente(s)</span></div><div class="agenda-list">${pending.map(a=>`<button class="panel agenda-event" data-subject="${a.subject.id}"><span class="date-box"><strong>${new Date(a.date+'T12:00').getDate()}</strong><small>${new Date(a.date+'T12:00').toLocaleDateString('pt-BR',{month:'short'})}</small></span><span><strong>${esc(a.name)}</strong><small>${esc(a.subject.name)} · ${esc(a.type)}</small></span><b>${fmt(a.max)} pts</b><span class="badge gray">${a.date<'2026-12-09'?'Resultado pendente':'A realizar no cenário'}</span></button>`).join('')||'<div class="panel empty">Não há avaliações pendentes.</div>'}</div><div class="section-head agenda-history-title"><h2>Histórico do semestre</h2></div>${table(list.filter(a=>!assessmentPending(a)))}<div class="notice">Cenário de referência: 09/12/2026. A agenda exibe todas as avaliações cadastradas, inclusive resultados pendentes de datas anteriores.</div>`;
}

const projectBase=projectView;
projectView=function(){return projectBase()+`<section class="panel final-project"><h2>O que estamos demonstrando</h2><div class="project-grid"><article><h3>Disponível neste protótipo</h3><p>Aluno e professor, planos de avaliação, rascunhos, publicação, CSV, agenda, simulador, Central do Campus, orientação local com referências, avaliação das respostas, curadoria e Voz do Estudante.</p></article><article><h3>Evolução descrita no plano</h3><p>OpenAI com recuperação documental (RAG), Supabase com pgvector e hospedagem Render ou servidores UFU. Pinecone é uma alternativa futura para aumento de escala.</p></article><article><h3>Governança para o piloto real</h3><p>Autenticação, autorização no servidor, responsabilidades, política de retenção, segurança e validação institucional antes de usar dados reais ou integrar serviços da universidade.</p></article></div><h2>Equipe CampusIA</h2><p>Felipe Alves de Assis · Felipe Andrade Viola · Gustavo Ferreira Marinho · Isabela Dantas de Moraes · Kauã Magalhães dos Santos · Micaelly Ferreira Magalhães · Thalita Ferreira Silva Andrade</p><p>Orientador: Prof. Dr. Frederico Rafael Vargas Rocha · Sistemas de Informação · UFU · 2026</p><h2>Acesso gratuito e sustentabilidade</h2><p>O plano propõe gratuidade para alunos e docentes, com convênios institucionais, editais de inovação, licenciamento para outras instituições e apoio em eventos. São propostas de negócio para validação.</p><button class="primary" id="project-share">Compartilhar o protótipo</button></section>`};

const bindV2=bind;
bind=function() {
  bindV2();
  const on=(id,fn)=>{const el=document.getElementById(id);if(el)el.onclick=fn;};
  document.querySelectorAll('[data-enter]').forEach(b=>b.onclick=()=>enterDemo(b.dataset.enter));
  on('welcome-guide',()=>{enterDemo('student');navigateGuide(0);});
  on('open-guide',()=>navigateGuide(0));on('guide-back',()=>navigateGuide(demoGuide-1));
  on('guide-next',()=>navigateGuide(demoGuide+1));on('guide-close',()=>{demoGuide=-1;render();});
  on('projection',()=>{projection=!projection;sessionStorage.setItem('campusia-projection',projection?'1':'0');render();});
  on('share-demo',shareModal);on('project-share',shareModal);
  document.querySelectorAll('[data-plan]').forEach(input=>input.oninput=()=>{simulationPlans[input.dataset.plan]=Number(input.value);updateSimulation();});
  on('sim-clear',()=>{subject(simSubject).assessments.forEach(a=>simulationPlans[a.id]=0);const target=document.getElementById('sim-target').value;render();document.getElementById('sim-target').value=target;updateSimulation();});
  on('sim-needed',()=>{
    const s=subject(simSubject),input=document.getElementById('sim-target');if(!input.checkValidity()||input.value===''){input.reportValidity();return;}
    const pending=s.assessments.filter(a=>!known(a)),max=remaining(s),needed=Math.min(max,Math.max(0,sumPoints([Number(input.value),-score(s)])));
    const allocation=distributePoints(pending.map(a=>a.max),needed);
    pending.forEach((a,i)=>{simulationPlans[a.id]=allocation[i];document.getElementById('plan-'+a.id).value=allocation[i];});updateSimulation();
  });
  document.querySelectorAll('[data-edit-source]').forEach(b=>b.onclick=()=>editKnowledge(b.dataset.editSource));
  document.querySelectorAll('[data-review-question]').forEach(b=>b.onclick=()=>{if(role!=='teacher')return;const q=questionItems().find(q=>q.id===b.dataset.reviewQuestion);q.reviewed=true;logAction('Dúvida revisada',q.text);save();render();});
  const teacherNew=document.getElementById('new-assessment');if(teacherNew&&state.subjects.length===0)teacherNew.disabled=true;
};

const resetV2=resetModal;
resetModal=function() {
  resetV2();
  const confirm=document.getElementById('confirm-reset'), handler=confirm.onclick;
  confirm.onclick=()=>{teacherChat=[];studentChat=[];chat=[];simulationPlans={};lastService=null;state.version=3;handler();upgradeDemo();};
};

render=function() {
  if(role==='teacher'&&['reports','simulator'].includes(view)||role==='student'&&view==='knowledge')view='dashboard';
  document.body.dataset.role=role;document.body.classList.toggle('projection',projection);document.body.classList.toggle('welcome-active',showWelcome);
  document.documentElement.style.colorScheme='light';
  document.title='CampusIA · '+(showWelcome?'Sua vida no campus':role==='teacher'?'Ambiente do professor':'Ambiente do aluno');
  const views={dashboard,subjects:subjectsView,assessments:assessmentsView,detail:detailView,simulator:simulatorView,assistant:assistantView,project:projectView,campus:campusView,reports:reportsView,knowledge:knowledgeView,agenda:agendaView};
  document.getElementById('app').innerHTML=shell((views[view]||dashboard)());
  if(showWelcome){document.querySelector('.main').inert=true;document.querySelector('.sidebar').inert=true;}
  bind();if(view==='simulator')updateSimulation();if(view==='assistant')renderChat();
};
render();
