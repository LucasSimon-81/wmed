
function origemDaUrl(){
  try{ var p = new URLSearchParams(location.search); var parts=[];
    ["ref","utm_source","utm_medium","utm_campaign"].forEach(function(k){ var v=p.get(k); if(v) parts.push(k+"="+v.slice(0,40)); });
    return parts.length ? parts.join("&").slice(0,200) : null;
  }catch(e){ return null; }
}
(function(){ var o=origemDaUrl(); if(o){ try{ sessionStorage.setItem("wmed_origem", o); }catch(e){} } })();

(function(){
  "use strict";
  var API = "https://mmeacxrkrnjidjqdnoqb.supabase.co/rest/v1/lista_espera";
  var KEY = "sb_publishable_-wmRL1rvm6XHSx86H7c2Wg_Rkwqnf6C";
  var CONSENT_VERSION = "2026-12-02";
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function el(tag, cls, text){ var e=document.createElement(tag); if(cls) e.className=cls; if(text!=null) e.textContent=text; return e; }
  function svg(markup){ var t=document.createElement("template"); t.innerHTML=markup.trim(); return t.content.firstChild; }
  var ICON_CHECK = '<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="m3.5 8.5 3 3 6-7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var ARROW = '<svg viewBox="0 0 30 18" fill="none" aria-hidden="true"><path d="M1 12c7-9 16-10 26-5m0 0-4-4m4 4-5 2" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  if(document.getElementById("chat")){
  var SCENES = {
    contato: {
      notes: ["ouviu o áudio e entendeu o pedido", "respondeu às 23h, com a agenda real", "cobrou a consulta na própria conversa", "marcou sem ninguém acordado no consultório"],
      steps: [
        {t:"day", text:"Hoje, 23:12"},
        {t:"audio", side:"me", dur:"0:21", time:"23:12", transcript:"Oi, boa noite. Vi o perfil da doutora no Instagram. Ando com muita crise de ansiedade e não consigo dormir. Ela atende online? Quanto é a consulta?", note:0},
        {t:"msg", side:"them", time:"23:12", text:"Boa noite, Mariana. Aqui é a assistente virtual do consultório da Dra. Helena. Sinto muito que as noites estejam tão difíceis, e que bom que você escreveu."},
        {t:"msg", side:"them", time:"23:13", text:"A Dra. Helena atende online e em Curitiba. A primeira consulta tem 60 minutos e custa R$ 450. Tenho estes horários:", note:1},
        {t:"options", items:["Qui, 14h30","Sex, 9h","Seg, 19h, online"], pick:2, time:"23:14"},
        {t:"msg", side:"them", time:"23:14", text:"Combinado. Para garantir o horário, o pagamento pode ser por Pix ou cartão:"},
        {t:"pay", side:"them", time:"23:14"},
        {t:"evt", text:"Pagamento confirmado às 23:15", note:2},
        {t:"msg", side:"them", time:"23:15", text:"Pronto, segunda às 19h, online. No domingo te mando um lembrete e, na segunda, 10 minutos antes, o link da sala. Se precisar mudar, é só me falar por aqui."},
        {t:"evt", text:"Consulta marcada na agenda da Dra. Helena", note:3}
      ]
    },
    pre: {
      notes: ["lembra a consulta e manda o link", "passa as instruções que você definiu", "confirma, ou remarca sem ligação"],
      steps: [
        {t:"day", text:"Domingo, 18:00"},
        {t:"msg", side:"them", time:"18:00", text:"Oi, Mariana. Sua consulta com a Dra. Helena é amanhã, segunda, às 19h, online.", note:0},
        {t:"msg", side:"them", time:"18:00", text:"O link da sala chega aqui 10 minutos antes. Para aproveitar melhor a consulta:"},
        {t:"msg", side:"them", time:"18:00", text:"1. Escolha um lugar reservado e teste câmera e microfone.\n2. Tenha em mãos os remédios que você usa hoje.\n3. Se tiver exames recentes, pode mandar a foto por aqui.", note:1},
        {t:"msg", side:"them", time:"18:01", text:"Posso confirmar a sua presença?"},
        {t:"options", items:["Confirmo","Preciso remarcar"], pick:0, time:"18:07"},
        {t:"evt", text:"Presença confirmada na agenda", note:2},
        {t:"msg", side:"me", time:"18:08", text:"Vou mandar um exame de sangue de outubro."},
        {t:"msg", side:"them", time:"18:08", text:"Pode mandar. Deixo anexado para a Dra. Helena ver antes da consulta."}
      ]
    },
    pos: {
      notes: ["entrega a receita logo depois da consulta", "orientações que você deixou prontas para esse tipo de paciente", "dúvida clínica vai para você"],
      steps: [
        {t:"day", text:"Segunda, 20:05"},
        {t:"msg", side:"them", time:"20:05", text:"Mariana, que bom que você fez a consulta hoje. Aqui está a receita que a Dra. Helena assinou:"},
        {t:"rx", side:"them", time:"20:05", note:0},
        {t:"msg", side:"them", time:"20:06", text:"Orientações da Dra. Helena para o começo do tratamento:\n1. Tome o comprimido pela manhã, depois do café.\n2. Nos primeiros dias pode dar um pouco de enjoo. Costuma passar.\n3. Evite bebida alcoólica.", note:1},
        {t:"msg", side:"them", time:"20:06", text:"Perto dos 30 dias te chamo para marcar o retorno. Em 7 dias te mando três perguntas rápidas sobre como você está."},
        {t:"msg", side:"me", time:"20:11", text:"Posso tomar junto com o meu remédio de pressão?"},
        {t:"msg", side:"them", time:"20:11", text:"Essa pergunta precisa da Dra. Helena. Já passei para ela, com a sua mensagem, e ela te responde por aqui.", note:2},
        {t:"evt", text:"Dra. Helena recebeu a dúvida da Mariana"}
      ]
    },
    entre: {
      notes: ["avisa a mudança de dose que você programou", "as respostas viram gráfico no seu painel", "a paciente sabe que você leu", "quem decide o retorno é você"],
      steps: [
        {t:"day", text:"Dia 15 do tratamento"},
        {t:"msg", side:"them", time:"8:00", text:"Bom dia, Mariana. Como a Dra. Helena combinou na consulta, a partir de hoje a dose passa de meio para um comprimido pela manhã.", note:0},
        {t:"msg", side:"me", time:"8:14", text:"Combinado, já tomei."},
        {t:"day", text:"Dia 30 do tratamento"},
        {t:"msg", side:"them", time:"9:00", text:"Faz um mês que você começou. De 0 a 10, como foi o seu sono nesta semana?"},
        {t:"scale", pick:7, time:"9:02"},
        {t:"msg", side:"them", time:"9:02", text:"E a ansiedade, de 0 a 10? Zero é nenhuma."},
        {t:"msg", side:"me", time:"9:03", text:"4"},
        {t:"msg", side:"them", time:"9:03", text:"Obrigada. Já está tudo com a Dra. Helena.", note:1},
        {t:"evt", text:"A Dra. Helena viu suas respostas", note:2},
        {t:"msg", side:"them", time:"16:20", text:"A Dra. Helena quer te ver em duas semanas, e a sua caixa acaba na sexta. Marco o retorno e peço a renovação da receita para ela?", note:3},
        {t:"options", items:["Sim, pode marcar","Prefiro falar com alguém"], pick:0, time:"16:31"},
        {t:"evt", text:"Retorno marcado e receita na fila da médica"}
      ]
    }
  };
  var ORDER = ["contato","pre","pos","entre"];
  var chat = document.getElementById("chat");
  var notesBox = document.getElementById("notes");
  var tabs = Array.prototype.slice.call(document.querySelectorAll(".demo-tab"));
  var current = "contato", run = 0, advanceTimer = null;

  function sleep(ms, id){ return new Promise(function(res, rej){ setTimeout(function(){ id===run ? res() : rej("stop"); }, reduce ? 0 : ms); }); }
  function scrollChat(){ chat.scrollTop = chat.scrollHeight; }
  function stamp(node, time){ if(time){ var t=el("time", null, time); node.appendChild(t); } return node; }

  function renderNotes(key){
    notesBox.textContent = "";
    SCENES[key].notes.forEach(function(n){ var d=el("div","note",n); d.appendChild(svg(ARROW)); notesBox.appendChild(d); });
  }
  function lightNote(i){ var n=notesBox.children[i]; if(n) n.classList.add("on"); }

  function bubbleFor(s){
    if(s.t==="day") return el("div","day",s.text);
    if(s.t==="msg") return stamp(el("div","bub "+s.side, s.text), s.time);
    if(s.t==="audio"){
      var b=el("div","bub "+s.side); var a=el("div","audio");
      var p=el("span","play"); p.appendChild(svg('<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 1.5v9l7.5-4.5z" fill="currentColor"/></svg>')); a.appendChild(p);
      var w=el("span","wave"); [6,12,18,9,15,20,11,7,14,19,10,16,8,13,6,17,12,9].forEach(function(h){ var i=el("i"); i.style.height=h+"px"; w.appendChild(i); }); a.appendChild(w);
      a.appendChild(el("span","dur",s.dur)); b.appendChild(a);
      b.appendChild(el("div","transcript","Transcrição: "+s.transcript));
      return stamp(b, s.time);
    }
    if(s.t==="rx"){
      var b2=el("div","bub "+s.side); b2.style.padding="4px";
      var rx=el("div","rx");
      var h=el("div","rx-h"); h.appendChild(el("b",null,"RECEITUÁRIO")); h.appendChild(el("span",null,"Curitiba, 30/11/2026")); rx.appendChild(h);
      rx.appendChild(el("p",null,"Dra. Helena Prado, CRM-PR 00000"));
      rx.appendChild(el("p",null,"Paciente: Mariana S."));
      var d=el("p","drug"); d.appendChild(el("span",null,"Sertralina 50 mg")); d.appendChild(el("span",null,"1 caixa")); rx.appendChild(d);
      rx.appendChild(el("p",null,"Tomar ½ comprimido pela manhã por 14 dias. Depois, 1 comprimido. Uso contínuo."));
      rx.appendChild(svg('<svg viewBox="0 0 90 22" fill="none" aria-hidden="true"><path d="M2 16c6-10 9-12 11-6s-1 9 3 3 7-11 9-4-2 8 3 2 9-8 12-3 4 5 9 1 8-5 12-3 6 2 10 0 8-3 15-2" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg>'));
      b2.appendChild(rx); return stamp(b2, s.time);
    }
    if(s.t==="pay"){
      var b3=el("div","bub them"); b3.style.padding="3px"; var pc=el("div","pay");
      pc.appendChild(el("small",null,"Consulta online com a Dra. Helena Prado")); pc.appendChild(el("b",null,"R$ 450,00"));
      var pb=el("div","pb"); pb.appendChild(el("span",null,"Pagar com Pix")); pb.appendChild(el("span",null,"Cartão")); pc.appendChild(pb);
      b3.appendChild(pc); return stamp(b3, s.time);
    }
    if(s.t==="evt"){ var e=el("div","evt"); e.appendChild(svg(ICON_CHECK)); e.appendChild(document.createTextNode(s.text)); return e; }
    return null;
  }

  async function play(key){
    var id = ++run; clearTimeout(advanceTimer);
    current = key; chat.textContent = ""; renderNotes(key);
    tabs.forEach(function(t){ t.setAttribute("aria-selected", String(t.dataset.scene===key)); });
    var steps = SCENES[key].steps;
    try{
      await sleep(500, id);
      for (var i=0;i<steps.length;i++){
        var s = steps[i];
        if(s.t==="note"){ await sleep(700,id); lightNote(s.note); continue; }
        if((s.t==="msg" && s.side==="them") || s.t==="options"){
          if(!reduce){ var ty=el("div","typing"); ty.appendChild(el("i")); ty.appendChild(el("i")); ty.appendChild(el("i")); chat.appendChild(ty); scrollChat();
            await sleep(Math.min(2200, 650 + (s.text ? s.text.length*14 : 400)), id); ty.remove(); }
        } else {
          await sleep(s.t==="day" ? 200 : 900, id);
        }
        if(s.t==="options" || s.t==="scale"){
          var row=el("div","opts"+(s.t==="scale"?" scale":"")); var items = s.t==="scale" ? ["0","1","2","3","4","5","6","7","8","9","10"] : s.items;
          var spans = items.map(function(x){ var sp=el("span",null,x); row.appendChild(sp); return sp; });
          chat.appendChild(row); scrollChat();
          await sleep(1300, id);
          spans[s.pick].classList.add("picked");
          await sleep(500, id);
          chat.appendChild(stamp(el("div","bub me", items[s.pick]), s.time));
          scrollChat();
        } else {
          var node = bubbleFor(s); if(node){ chat.appendChild(node); scrollChat(); }
        }
        if(typeof s.note==="number") lightNote(s.note);
      }
      if(!reduce){
        advanceTimer = setTimeout(function(){
          if(id!==run || document.hidden) return;
          var next = ORDER[(ORDER.indexOf(key)+1)%ORDER.length]; play(next);
        }, 5200);
      }
    }catch(e){ /* cena trocada no meio: sai em silêncio */ }
  }
  tabs.forEach(function(t){ t.addEventListener("click", function(){ play(t.dataset.scene); }); });
  document.getElementById("replay").addEventListener("click", function(){ play(current); });
  document.addEventListener("visibilitychange", function(){ if(!document.hidden && !reduce && chat.children.length===0) play(current); });
  play("contato");

  }

  if(document.getElementById("txTabs")){
  var TX = [
  {k:"clin", nome:"Clínica médica", casos:[
    {n:"Hipertensão", dor:"O paciente mede a pressão na primeira semana e para. Chega ao retorno sem as medidas, e o remédio acabou dez dias antes.",
      regua:[["Dia 1","Como medir em casa, do jeito que você orientou: sentado, descansado, antes do remédio"],["Todo mês","A caixa está no fim? Se precisar de receita, o pedido chega para você"],["Dia 75","Lembrete dos exames que você pediu, com o pedido em anexo"],["Dia 83","Semana de medidas antes do retorno: 3 de manhã e 3 à noite, por 5 dias"],["Dia 90","Retorno marcado, com a média das medidas pronta para você"]],
      alerta:["Média das medidas acima do limite que você definir","Pressão muito alta com dor no peito, falta de ar ou fala enrolada: aviso na hora e orientação de ir ao pronto-socorro","Parou o remédio, ou relata tontura, tosse seca ou inchaço nas pernas"]},
    {n:"Diabetes tipo 2", dor:"Sai da consulta com o pedido da glicada e só volta meses depois, sem o exame. O fundo de olho e o exame de urina do ano ficam sempre para depois.",
      regua:[["Dia 7","Como foi a primeira semana com a medicação? Algum desconforto para contar?"],["Toda semana","Glicemia em casa, só se você pediu, nos horários que você definiu"],["Dia 75","Lembrete da hemoglobina glicada e dos outros exames, com o pedido em anexo"],["Dia 85","Resultado recebido e anexado para você ver antes do retorno do dia 90"],["Uma vez por ano","Fundo de olho, exame de urina e avaliação dos pés: aviso do que está vencendo"]],
      alerta:["Glicemia fora da faixa que você definir","Suor frio, tremor ou confusão: aviso na hora, com a orientação que você deixou para esse caso","Exame não enviado até a semana do retorno, ou medicação interrompida"]},
    {n:"Emagrecimento", dor:"Começa animado. No aumento de dose vem o enjoo, no terceiro mês o peso para de cair, ele desanima e some. Muitos param a caneta por conta própria e recuperam o peso.",
      regua:[["Dia 3","Como foi a primeira aplicação? Enjoo ou intestino preso?"],["Toda semana","Peso, e como foi a semana com alimentação e treino de força"],["A cada 4 semanas","Como ele tolerou a dose atual, para você decidir a próxima"],["Dia 60","Medidas e foto de evolução, se ele quiser"],["Dia 90","Retorno marcado, com o peso do período em gráfico"]],
      alerta:["Vômito que não para ou dor forte na barriga: aviso na hora e orientação de ir ao pronto-socorro","Peso parado pelo tempo que você definir, ou duas semanas sem responder","Receita perto de vencer ou caneta acabando sem retorno marcado"]}]},
  {k:"psiq", nome:"Psiquiatria", casos:[
    {n:"Ansiedade e insônia", dor:"Nas duas primeiras semanas o remédio ainda não fez efeito, e às vezes a ansiedade até piora. O paciente pensa em parar sem te contar. E o remédio de dormir, que era para poucas semanas, vai ficando.",
      regua:[["Dia 1","Como tomar, com as palavras da sua receita, e o que você explicou sobre o tempo até o efeito"],["Dia 5","Como foram os primeiros dias? Algum efeito incomodando?"],["Dia 14","Sono e ansiedade, de 0 a 10, ou no questionário que você escolher"],["Dia 21","O remédio acaba em 9 dias. Para a nova receita: horários para escolher"],["Dia 30","Retorno marcado, com as respostas do mês em gráfico"]],
      alerta:["Fala em morrer ou em se machucar: aviso na hora, e o paciente recebe o CVV 188 e o SAMU 192","Ansiedade 8 ou mais em duas respostas seguidas, ou efeito que você marcou como importante","Parou o remédio ou mudou a dose por conta própria, ou 10 dias sem responder"]},
    {n:"Depressão", dor:"Nas primeiras semanas não sente melhora e quer desistir. No segundo mês melhora, acha que não precisa mais e para por conta própria.",
      regua:[["Dia 3","Como foram os primeiros dias com a medicação?"],["Dia 10","O que você explicou sobre o tempo até o efeito, com as suas palavras"],["A cada 2 semanas","Humor e energia, no questionário que você escolher, como o PHQ-9"],["Dia 45","Está tomando todos os dias? Lembrete do que você orientou sobre não parar sozinho"],["Dia 60","Retorno marcado, com a evolução em gráfico"]],
      alerta:["Qualquer fala sobre morte ou suicídio: aviso na hora, e o paciente recebe o CVV 188 e o SAMU 192","Piora do humor em duas respostas seguidas, ou agitação e insônia novas","Paciente conta que parou de tomar"]},
    {n:"TDAH em adultos", dor:"A receita amarela precisa ser renovada todo mês. O remédio acaba, o paciente não consegue horário a tempo e fica dias sem tomar.",
      regua:[["Dia 7","Foco, apetite e sono, de 0 a 10"],["Dia 14","Como está o efeito ao longo do dia? Que horas ele passa?"],["Dia 21","O remédio acaba em 9 dias: horários para a consulta da nova receita"],["Dia 30","Retorno marcado, com as respostas do mês para você"],["A cada 6 meses","Pressão, batimentos e peso: lembrete da checagem que você pediu"]],
      alerta:["Dor no peito, palpitação forte ou desmaio: aviso na hora e orientação de ir ao pronto-socorro","Sono, apetite ou humor abaixo do limite que você definir","Remédio perto de acabar sem consulta marcada, ou pedido de receita antes da hora"]}]},
  {k:"derm", nome:"Dermatologia", casos:[
    {n:"Acne, tratamento oral", dor:"A receita vale 30 dias e, para a paciente, depende do teste de gravidez do mês. O exame atrasa, a consulta é remarcada, ela fica dias sem a cápsula e o tratamento se arrasta.",
      regua:[["Dia 3","Como está a adaptação? Lábios e olhos secos? Lembrete dos cuidados que você orientou"],["Dia 23","Lembrete dos exames que você pediu para este mês. Para as pacientes, o teste de gravidez"],["Dia 28","Foto de evolução, no mesmo ângulo e na mesma luz"],["Dia 30","Retorno mensal marcado, antes de a caixa acabar"],["Último mês","O que você orientou para depois da última cápsula, e as fotos do começo ao fim"]],
      alerta:["Atraso menstrual ou suspeita de gravidez: aviso na hora","Mudança de humor, dor de cabeça forte ou alteração na visão: aviso na hora","Exame do mês não enviado até o retorno"]},
    {n:"Melasma", dor:"O resultado leva dois a três meses. A paciente relaxa no protetor, não reaplica, a mancha volta no verão e ela acha que o tratamento não funciona.",
      regua:[["Dia 1","Rotina de manhã e de noite, com as suas orientações"],["Toda semana","Lembrete do protetor que você indicou e da reaplicação. Alguma irritação?"],["Dia 30","Foto de evolução, na mesma luz e sem maquiagem"],["Dia 45","O creme deve estar no fim: você decide se ela continua, troca ou pausa"],["Dia 60","Retorno marcado. Depois, lembrete da manutenção antes do verão"]],
      alerta:["Ardor, vermelhidão ou descamação que incomoda","Mancha mais escura ou mancha nova","Duas semanas sem responder, ou foto do mês não enviada"]},
    {n:"Depois de um procedimento", dor:"A dúvida aparece no domingo à noite. A paciente não sabe se é normal e manda foto no seu celular pessoal.",
      regua:[["No dia","Cuidados das primeiras 24 horas, por escrito, do jeito que você orienta"],["Dia 1","Como está hoje? A foto vai direto para você ver"],["Dia 3","O que você disse que é esperado nesta fase, com as suas palavras"],["Dia 7","Suas orientações para voltar à rotina: sol, maquiagem e exercício"],["Dia 30","Foto do resultado e convite para a revisão"]],
      alerta:["Toda foto e todo relato de piora vão para você. A secretária não avalia imagem","Dor forte, pele pálida ou arroxeada, ou alteração na visão: aviso na hora e orientação de atendimento imediato","Febre, pus ou vermelhidão que aumenta"]}]},
  {k:"odonto", nome:"Odontologia", casos:[
    {n:"Alinhadores", dor:"O paciente tira a placa para comer e esquece de recolocar. Usa menos que as 22 horas, a placa para de encaixar e o tratamento precisa de refinamento.",
      regua:[["Dia 1","Como usar e limpar as placas, com o vídeo do seu consultório"],["Na data de troca","Hora de trocar a placa, no intervalo que você definiu, de 7 a 14 dias"],["A cada troca","A placa nova encaixou até o fim? Foto com ela na boca"],["Dia 21","Algum incômodo ou attachment solto?"],["A cada 6 a 8 semanas","Consulta de controle marcada"]],
      alerta:["Placa que não encaixa, quebrada ou perdida","Attachment solto ou dor que não passa em 3 dias","Duas trocas atrasadas, ou uso abaixo das horas que você pediu"]},
    {n:"Implante", dor:"Entre a cirurgia e a prótese passam meses. Sem dor e com o provisório, o paciente some e o tratamento fica pela metade.",
      regua:[["No dia","Cuidados depois da cirurgia, alimentação e a medicação da sua receita"],["Dia 1","Como passou a noite? Inchaço ou sangramento?"],["Dia 7 a 14","Retirada dos pontos marcada"],["Todo mês","Tudo bem com a região? Lembrete dos cuidados que você orientou"],["No prazo que você definir","Hora da reabertura e da moldagem: horários para escolher"]],
      alerta:["Sangramento que não para, febre, pus ou inchaço que aumenta depois do terceiro dia: aviso na hora","Dormência que não passa, ou sensação de que algo soltou","Paciente não marcou a etapa da prótese"]},
    {n:"Limpeza e prevenção", dor:"O paciente só volta quando dói. Quem tratou a gengiva e deveria voltar a cada 3 ou 4 meses some por um ano.",
      regua:[["Dia 1","Orientações de escovação e fio dental, do jeito que você ensinou"],["Um mês antes","Sua manutenção está chegando: horários para escolher"],["Na semana","Lembrete e confirmação da consulta"],["Depois","A contagem recomeça no intervalo que você definiu para ele: 3, 4, 6 ou 12 meses"]],
      alerta:["Paciente de gengiva com a manutenção atrasada","Relato de dor, sangramento ou dente mole","Retorno vencido há mais de 2 meses"]}]},
  {k:"fisio", nome:"Fisioterapia", casos:[
    {n:"Pós-operatório de joelho", dor:"Na clínica ele faz tudo certo. Em casa não faz os exercícios, o joelho não estica por completo e a recuperação trava.",
      regua:[["Dia 1","Exercícios de casa, com os seus vídeos, e os cuidados com gelo e elevação que você orientou"],["Nos dias sem sessão","Fez os exercícios hoje?"],["Toda semana","Dor de 0 a 10, inchaço, e se o joelho estica e dobra mais"],["Se faltar","Oferece novo horário na hora e libera a vaga para a fila"],["Dia 30","Reavaliação marcada, com a evolução para você e para o cirurgião"]],
      alerta:["Panturrilha dolorida e inchada, febre, secreção no corte ou falta de ar: aviso na hora e orientação de ir ao pronto-socorro","Dor 8 ou mais, ou inchaço novo","Três dias sem exercício, ou duas faltas no mês"]},
    {n:"Dor lombar", dor:"A dor melhora na quarta sessão, o paciente abandona, e volta pior três meses depois.",
      regua:[["Dia 1","Exercícios e orientações para se manter ativo no dia a dia, com os seus vídeos"],["Toda semana","Dor de 0 a 10 e o que voltou a conseguir fazer"],["Sessão 4","O que você explicou sobre continuar mesmo sem dor, com as suas palavras"],["Sessão 8","Reavaliação e plano de exercícios para seguir sozinho"],["Mês 3","Como está a coluna? Convite para revisão"]],
      alerta:["Perda de força na perna, dormência entre as pernas ou dificuldade para urinar: aviso na hora e orientação de ir ao pronto-socorro","Dor voltou a subir, ou formigamento novo na perna","Faltou duas sessões seguidas"]},
    {n:"Pacote de sessões", dor:"O paciente fecha dez sessões, falta em três, o pacote vence e a agenda fica com buracos.",
      regua:[["Antes de cada sessão","Lembrete e confirmação"],["Se desmarcar","Oferece novo horário dentro da validade e libera a vaga para a fila"],["Sessão 5","Dor e o que ele já consegue fazer, para você acompanhar"],["Sessão 8","Faltam duas: reavaliação marcada"],["Sessão 10","Reavaliação: alta com exercícios para casa ou continuidade, você decide"]],
      alerta:["Pacote perto de vencer com sessões sobrando","Duas faltas sem aviso","Dor piorou entre uma sessão e outra"]}]}
];
  var txTabs = document.getElementById("txTabs"), txPanel = document.getElementById("txPanel");
  var txArea = 0, txCaso = 0;
  var BELL = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1.8a4.2 4.2 0 0 0-4.2 4.2v2.6L2.6 10.6v.9h10.8v-.9l-1.2-2V6A4.2 4.2 0 0 0 8 1.8Zm-1.6 11a1.6 1.6 0 0 0 3.2 0" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>';
  function showTx(){
    var t = TX[txArea], c = t.casos[txCaso];
    Array.prototype.forEach.call(txTabs.children, function(b, j){ b.setAttribute("aria-selected", String(j===txArea)); b.tabIndex = j===txArea ? 0 : -1; });
    txPanel.textContent = "";
    var chips = el("div","tx-cases"); chips.setAttribute("role","group"); chips.setAttribute("aria-label","Casos de "+t.nome);
    t.casos.forEach(function(q, j){ var b = el("button","tx-case-btn",q.n); b.type="button"; b.setAttribute("aria-pressed", String(j===txCaso)); b.addEventListener("click", function(){ txCaso=j; showTx(); var n=txPanel.querySelectorAll(".tx-case-btn")[j]; if(n) n.focus(); }); chips.appendChild(b); });
    txPanel.appendChild(chips);
    var card = el("div","tx-card");
    var pain = el("p","tx-pain"); pain.appendChild(el("b",null,"Sem acompanhamento: ")); pain.appendChild(document.createTextNode(c.dor)); card.appendChild(pain);
    var ol = el("ol","tx-steps"); ol.style.setProperty("--n", c.regua.length);
    c.regua.forEach(function(r, i){ var li=el("li"); li.style.setProperty("--i", i); li.appendChild(el("span","d",r[0])); li.appendChild(el("span","t",r[1])); ol.appendChild(li); });
    card.appendChild(ol);
    var al = el("div","tx-alerts"); al.appendChild(el("h4",null,"Você é avisado quando"));
    c.alerta.forEach(function(x, i){ var p = el("p"); p.style.setProperty("--i", i); p.appendChild(svg(BELL)); p.appendChild(el("span",null,x)); al.appendChild(p); });
    card.appendChild(al);
    txPanel.appendChild(card);
    txPanel.setAttribute("aria-labelledby","tx-"+t.k);
  }
  TX.forEach(function(t, i){
    var b = el("button","tx-tab"); b.type="button"; b.setAttribute("role","tab"); b.id="tx-"+t.k;
    b.appendChild(el("b",null,t.nome));
    b.addEventListener("click", function(){ txArea=i; txCaso=0; showTx(); });
    b.addEventListener("keydown", function(ev){
      var d = (ev.key==="ArrowDown"||ev.key==="ArrowRight") ? 1 : (ev.key==="ArrowUp"||ev.key==="ArrowLeft") ? -1 : 0; if(!d) return;
      ev.preventDefault(); txArea=(i+d+TX.length)%TX.length; txCaso=0; showTx(); txTabs.children[txArea].focus();
    });
    txTabs.appendChild(b);
  });
  showTx();

  }

  if(document.getElementById("privacy")){
  var dlg = document.getElementById("privacy");
  Array.prototype.forEach.call(document.querySelectorAll("[data-open-privacy]"), function(b){
    b.addEventListener("click", function(){ if(dlg.showModal){ dlg.showModal(); } else { dlg.setAttribute("open",""); } });
  });
  document.getElementById("privacyClose").addEventListener("click", function(){ dlg.close ? dlg.close() : dlg.removeAttribute("open"); });
  dlg.addEventListener("click", function(ev){ if(ev.target===dlg && dlg.close) dlg.close(); });

  }

  if(document.getElementById("form")){
  var form = document.getElementById("form"), msg = document.getElementById("formMsg"), send = document.getElementById("send");
  var zap = document.getElementById("f-zap");
  function digits(v){ return String(v||"").replace(/\D+/g,""); }
  function normPhone(v){
    var d = digits(v);
    if(d.length>=12 && d.length<=13 && d.indexOf("55")===0) d = d.slice(2); // 55 do país só sai com 12 ou 13 dígitos
    if(d.length>11 && d.charAt(0)==="0") d = d.replace(/^0+/,"");
    return d;
  }
  function maskPhone(d){
    d = d.slice(0,11);
    if(d.length<=2) return d.length ? "("+d : "";
    if(d.length<=6) return "("+d.slice(0,2)+") "+d.slice(2);
    if(d.length<=10) return "("+d.slice(0,2)+") "+d.slice(2,6)+"-"+d.slice(6);
    return "("+d.slice(0,2)+") "+d.slice(2,7)+"-"+d.slice(7);
  }
  function fmtPhone(raw){
    var plus = /^\s*\+/.test(raw), d = digits(raw);
    if((plus && d.length>=2 && d.indexOf("55")===0) || (d.length>11 && d.indexOf("55")===0)){
      var rest = d.slice(2,13);
      return "+55" + (rest ? " " + maskPhone(rest) : "");
    }
    if(plus && d.length<2) return "+" + d;
    return maskPhone(d.slice(0,11));
  }
  zap.addEventListener("input", function(){ zap.value = fmtPhone(zap.value); });
  function setErr(input, errId, text){ var e=document.getElementById(errId); e.textContent = text||""; input.setAttribute("aria-invalid", text ? "true" : "false"); if(text) input.setAttribute("aria-describedby", errId); else input.removeAttribute("aria-describedby"); }
  function origin(){
    var atual = origemDaUrl();
    if(atual) return atual;
    try{ return sessionStorage.getItem("wmed_origem"); }catch(e){ return null; }
  }
  function showMsg(kind, text){ msg.textContent=""; if(!text) return; var d=el("div","form-msg "+kind,text); msg.appendChild(d); }

  form.addEventListener("submit", async function(ev){
    ev.preventDefault(); showMsg("", "");
    var nome = document.getElementById("f-nome"), esp = document.getElementById("f-esp"), mail = document.getElementById("f-mail");
    var ok = true, first = null;
    var vNome = nome.value.trim().replace(/\s+/g," ");
    if(vNome.length<2){ setErr(nome,"e-nome","Escreva seu nome."); ok=false; first = first||nome; } else setErr(nome,"e-nome","");
    var vEsp = esp.value.trim().replace(/\s+/g," ");
    if(vEsp.length<2){ setErr(esp,"e-esp","Escreva sua especialidade."); ok=false; first = first||esp; } else setErr(esp,"e-esp","");
    var vZap = normPhone(zap.value);
    if(vZap.length<10 || vZap.length>11){ setErr(zap,"e-zap","Confira o número com DDD, por exemplo (41) 99999-9999."); ok=false; first = first||zap; } else setErr(zap,"e-zap","");
    var vMail = mail.value.trim();
    if(vMail && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(vMail)){ setErr(mail,"e-mail","Esse e-mail parece incompleto."); ok=false; first = first||mail; } else setErr(mail,"e-mail","");
    if(!ok){ first.focus(); return; }
    if(document.getElementById("f-emp").value){ done(vNome, false); return; } // robô preencheu o campo escondido

    var tam = form.querySelector('input[name="tamanho"]:checked');
    var conv = document.getElementById("f-conv").checked;
    var body = { nome:vNome, especialidade:vEsp, whatsapp:vZap, email: vMail || null, tamanho: tam ? tam.value : null, quer_conversa: conv, consentimento_versao: CONSENT_VERSION, origem: origin() };

    send.disabled = true; var label = send.textContent; send.textContent = "Enviando...";
    var ctrl = ("AbortController" in window) ? new AbortController() : null; var timer = setTimeout(function(){ if(ctrl) ctrl.abort(); }, 12000);
    try{
      var r = await fetch(API, { method:"POST", headers:{ "apikey":KEY, "Authorization":"Bearer "+KEY, "Content-Type":"application/json", "Prefer":"return=minimal" }, body: JSON.stringify(body), signal: ctrl ? ctrl.signal : undefined });
      clearTimeout(timer);
      if(r.status===201 || r.status===204){ done(vNome, conv); return; }
      if(r.status===409){ showMsg("soft","Esse WhatsApp já está na lista de espera. A gente fala com você em breve."); }
      else if(r.status===400){ showMsg("bad","Algum campo não passou na conferência. Revise o número e o e-mail e tente de novo."); }
      else { showMsg("bad","Não conseguimos registrar agora. Tente de novo em instantes."); }
    }catch(e){
      clearTimeout(timer);
      var preview = /claude\.ai|claudeusercontent|anthropic/.test(location.hostname);
      showMsg("bad", preview ? "Esta é a prévia da página. O envio só funciona na página publicada." : "A conexão falhou. Confira sua internet e tente de novo.");
    }
    send.disabled = false; send.textContent = label;
  });

  function done(nome, conv){
    var card = document.getElementById("formCard"); card.textContent = "";
    var d = el("div","done"); d.setAttribute("tabindex","-1");
    var ic = el("div","ok-ic"); ic.appendChild(svg('<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>')); d.appendChild(ic);
    d.appendChild(el("h3",null,"Recebido, "+nome.split(" ")[0]+"."));
    d.appendChild(el("p",null,"Você está na lista de espera da WMED. Vamos falar com você pelo WhatsApp em até 1 dia útil."));
    d.appendChild(el("p",null, conv ? "Como você quer ver funcionando, já vamos sugerir horários para a conversa." : "Se quiser ver o sistema funcionando, é só pedir quando a gente chamar."));
    card.appendChild(d); d.focus();
  }

  }

  if(document.getElementById("lista")){
  var mbar = document.getElementById("mbar");
  if("IntersectionObserver" in window){
    var heroEl = document.getElementById("topo"), fEl = document.getElementById("lista");
    var heroOut = false, formIn = false;
    var upd = function(){ mbar.classList.toggle("show", heroOut && !formIn); };
    new IntersectionObserver(function(es){ heroOut = !es[0].isIntersecting; upd(); }).observe(heroEl);
    new IntersectionObserver(function(es){ formIn = es[0].isIntersecting; upd(); }).observe(fEl);
  }

  }

  /* movimento e navegação */
  var top = document.querySelector(".top");
  if(top){ var onS=function(){ top.classList.toggle("stuck", window.scrollY>8); }; onS(); window.addEventListener("scroll", onS, {passive:true}); }
  var mb = document.getElementById("menuBtn"), nav = document.getElementById("nav");
  if(mb && nav){ mb.addEventListener("click", function(){ var o=nav.classList.toggle("open"); mb.setAttribute("aria-expanded", String(o)); }); }
  /* pedir à secretária: o profissional escolhe a ação e a IA conduz a conversa com o paciente */
  var dt = document.querySelector(".dash table");
  if(dt){
    var ACOES = {
      retorno:["Chamar para retorno","A secretária chamou {n} pelo WhatsApp.","Está combinando o horário com {n}.","Retorno marcado para quinta, 10h."],
      exame:["Pedir o exame","A secretária pediu o exame a {n}.","{n} respondeu que faz amanhã cedo.","Exame prometido até sexta. Lembrete agendado."],
      como:["Perguntar como está","A secretária perguntou a {n} como está.","{n} está respondendo.","Relatou um efeito do remédio. A conversa passou para você."],
      receita:["Renovar a receita","Renovação registrada.","A secretária avisou {n} e está enviando a receita.","Receita entregue a {n} pelo WhatsApp."]
    };
    var hr = dt.querySelector("thead tr"); var th = document.createElement("th"); th.textContent = "Pedir à secretária"; hr.appendChild(th);
    Array.prototype.forEach.call(dt.querySelectorAll("tbody tr"), function(tr, i){
      var nome = tr.querySelector("td b").textContent.split(" ")[0];
      var td = document.createElement("td"); td.className = "ask"; tr.appendChild(td);
      var timers = [];
      function idle(){
        timers.forEach(clearTimeout); timers = []; td.textContent = "";
        var sel = document.createElement("select"); sel.id = "ask-"+i; sel.setAttribute("aria-label","Pedir à secretária para "+nome);
        var o0 = document.createElement("option"); o0.value = ""; o0.textContent = "Escolher ação"; sel.appendChild(o0);
        Object.keys(ACOES).forEach(function(k){ var o = document.createElement("option"); o.value = k; o.textContent = ACOES[k][0]; sel.appendChild(o); });
        sel.addEventListener("change", function(){ if(sel.value) run(sel.value); });
        td.appendChild(sel);
      }
      function run(k){
        var a = ACOES[k]; td.textContent = "";
        var box = el("div","ask-run"); var line = el("span","ask-line", a[1].replace("{n}", nome)); box.appendChild(line);
        var undo = el("button","pd-undo","Desfazer"); undo.type = "button"; undo.addEventListener("click", idle); box.appendChild(undo); td.appendChild(box);
        var passo = function(ix, ms){ timers.push(setTimeout(function(){ line.textContent = a[ix].replace("{n}", nome); if(ix===3){ box.classList.add(k==="como" ? "hand" : "ok"); } }, reduce ? 0 : ms)); };
        passo(2, 1800); passo(3, 4200);
      }
      idle();
    });
  }
  var vt = document.getElementById("vcardTxt"), vs = document.getElementById("vcardSit");
  if(vt && vs){
    var SIT = [
      ["Retorno","Dona Marta, o seu tratamento prevê retorno a cada 30 dias, e hoje é o dia 26. Posso confirmar com a Dra. Helena na quinta, às 9h30?"],
      ["Interessado às 23h","Boa noite, Carlos. Aqui é a assistente do consultório do Dr. Rafael. A primeira consulta tem 50 minutos. Tenho horário amanhã às 8h ou na sexta às 18h. Qual fica melhor?"],
      ["Antes da consulta","Oi, Júlia. Sua consulta com a Dra. Helena é amanhã, às 14h. Traga os exames do último ano e a lista dos remédios que você usa. Posso confirmar a sua presença?"],
      ["Ajuste de dose","Bom dia, Roberto. Como o Dr. Paulo combinou na consulta, a partir de hoje a dose passa para um comprimido inteiro pela manhã. Qualquer dúvida, é só me escrever."],
      ["Remédio acabando","Oi, Ana. Pelas contas, sua caixa termina na sexta. Quer que eu peça à Dra. Helena a renovação da receita?"],
      ["Paciente sumiu","Oi, Pedro. Faz três semanas que não temos notícias suas. Como você está com o tratamento? Se preferir, a Dra. Helena pode te ver esta semana."]
    ];
    var cur = 0, tmr = null, auto = null;
    function type(ix){
      cur = ix; clearTimeout(tmr);
      Array.prototype.forEach.call(vs.children, function(b, j){ b.setAttribute("aria-pressed", String(j===ix)); });
      var full = SIT[ix][1];
      if(reduce){ vt.textContent = full; return; }
      vt.classList.add("vt-typing"); var k = 0;
      (function step(){ vt.textContent = full.slice(0, k); if(k++ < full.length) tmr = setTimeout(step, 24); })();
    }
    function next(){ clearTimeout(auto); if(reduce) return; auto = setTimeout(function(){ type((cur+1)%SIT.length); next(); }, 9000); }
    SIT.forEach(function(sit, j){ var b = el("button","vsit",sit[0]); b.type="button"; b.addEventListener("click", function(){ type(j); clearTimeout(auto); auto = setTimeout(next, 15000); }); vs.appendChild(b); });
    setTimeout(function(){ type(0); next(); }, 700);
  }
  var tick = document.getElementById("tick");
  if(tick && !reduce && "IntersectionObserver" in window){
    var tob = new IntersectionObserver(function(es){ if(!es[0].isIntersecting) return; tob.disconnect();
      var t0=null; function f(ts){ if(!t0) t0=ts; var p=Math.min(1,(ts-t0)/1400); var e=1-Math.pow(1-p,3); tick.textContent="+"+Math.round(36*e)+"%"; if(p<1) requestAnimationFrame(f); }
      requestAnimationFrame(f); }, {threshold:.6}); tob.observe(tick);
  }
  // link de outra página com #item: desce até o item depois que a página monta
  if (location.hash.length > 1) {
    var alvo = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (alvo) setTimeout(function(){ alvo.scrollIntoView({block:"start"}); }, 60);
  }
})();
