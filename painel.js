/* Painel do profissional: demonstração interativa com pacientes fictícios. Sem rede, sem dado real. */
(function(){
  "use strict";
  var root = document.getElementById("painelDemo"); if(!root) return;
  var NS = "http://www.w3.org/2000/svg";
  function el(t,c,x){ var e=document.createElement(t); if(c) e.className=c; if(x!=null) e.textContent=x; return e; }
  function s(t,a){ var e=document.createElementNS(NS,t); for(var k in a) e.setAttribute(k,a[k]); return e; }
  var P = [
    {id:"mariana", nome:"Mariana Souza", ini:"MS", cor:"#0f5c49", idade:"34 anos", trat:"Ansiedade e insônia", desde:"em tratamento há 8 semanas", resp:"8 de 8", ult:"hoje, 9h04", prox:"28 de dezembro", stc:"#00b383",
      m:[{k:"Ansiedade", ruim:"alto", v:[8,8,7,6,6,5,4,4], lim:8},{k:"Sono", ruim:"baixo", v:[3,3,4,5,6,6,7,7], lim:3}],
      falas:["Muita crise à noite.","Ainda acordo várias vezes.","Um pouco de enjoo de manhã.","Dormi duas noites inteiras.","Semana mais calma no trabalho.","Dor de cabeça leve de manhã.","Voltei a caminhar.","Me sinto bem melhor."],
      marcos:{1:"início do remédio",3:"dose ajustada"},
      acoes:[{rot:"Retorno", t:"Retorno sugerido em ", d:14, ops:[7,14,21,30,45,60], b:"Aprovar retorno", ok:"A secretária chamou a Mariana para marcar o retorno perto de {data}, nos horários livres da sua agenda."},{t:"Receita vence na sexta", b:"Renovar receita", ok:"Renovação registrada. A paciente recebe a receita pelo WhatsApp."}]},
    {id:"roberto", nome:"Roberto Almeida", ini:"RA", cor:"#4b2f93", idade:"52 anos", trat:"Depressão", desde:"em tratamento há 8 semanas", resp:"7 de 8", ult:"há 2 dias", prox:"sem retorno marcado", stc:"#b3312f",
      m:[{k:"Humor", ruim:"baixo", v:[3,4,5,5,6,5,4,3], lim:4},{k:"Energia", ruim:"baixo", v:[3,3,4,5,5,5,4,3], lim:3}],
      falas:["Sem vontade de nada.","Consegui trabalhar a semana toda.","Um pouco melhor.","Saí com meus filhos.","Semana boa.","Voltei a dormir mal.","Ando sem vontade de sair.","Parei de tomar uns dias."],
      marcos:{1:"início do remédio"},
      acoes:[{t:"Humor em queda há 3 semanas, no limite que você definiu", b:"Chamar para consulta", ok:"A secretária chamou o Roberto e está conduzindo a conversa até marcar a consulta."},{t:"Contou que parou o remédio por uns dias", b:"Pedir que a equipe ligue", ok:"Tarefa criada para a sua equipe ligar hoje."}]},
    {id:"beatriz", nome:"Beatriz Lima", ini:"BL", cor:"#9a4f0c", idade:"61 anos", trat:"Dor lombar crônica", desde:"em tratamento há 8 semanas", resp:"8 de 8", ult:"ontem, 18h30", prox:"reavaliação a marcar", stc:"#c98a1b",
      m:[{k:"Dor", ruim:"alto", v:[8,7,7,6,5,5,4,3], lim:8},{k:"Movimento", ruim:"baixo", v:[2,3,3,4,5,6,6,7], lim:2}],
      falas:["Não consigo ficar sentada.","Dói ao levantar da cama.","Fiz os exercícios 3 dias.","Consegui ir ao mercado.","Dor só no fim do dia.","Fiz os exercícios 5 dias.","Voltei para a hidroginástica.","Quase sem dor."],
      marcos:{1:"início do tratamento",4:"novo exercício"},
      acoes:[{rot:"Reavaliação de 2 meses", sel:"Reavaliação em", t:"Reavaliação de 2 meses sugerida em ", d:7, ops:[7,14,21,30], b:"Marcar reavaliação", ok:"A secretária chamou a Beatriz para marcar a reavaliação perto de {data}, nos horários livres da sua agenda."}]}
  ];
  var st = {view:"pacientes", p:0, m:0, w:7, lim:null, feitas:{}, slot:null, conv:0, lidas:{}, humano:{}, enviadas:{}, regua:0, reguaOn:{}, cobr:{}, cfg:{}, prazo:{}, editPrazo:{}};
  var W=440,H=210,L=28,R=22,T=16,B=28;
  function X(i){ return L + i*(W-L-R)/7; } function Y(v){ return T + (10-v)*(H-T-B)/10; }


  /* ---------- dados das outras telas (fictícios) ---------- */
  var DIAS=["Seg 14","Ter 15","Qua 16","Qui 17","Sex 18"], HORAS=["8h","9h","10h","11h","14h","15h","16h"];
  var AG=[
    {d:0,h:0,n:"Paulo Ribeiro",t:"Retorno, hipertensão",st:"Confirmado",pg:"Pago"},
    {d:0,h:1,n:"Mariana Souza",t:"Retorno, ansiedade",st:"Confirmado",pg:"Pago"},
    {d:0,h:2,n:"Rafael Torres",t:"Primeira consulta",st:"Veio da fila de encaixe",pg:"Pago"},
    {d:0,h:4,n:"Júlia Ferraz",t:"Primeira consulta, online",st:"Confirmado",pg:"Pago por Pix"},
    {d:0,h:5,n:"Carla Mendes",t:"Retorno, acne",st:"Aguardando confirmação",pg:"Pendente"},
    {d:1,h:1,n:"Roberto Almeida",t:"Consulta antecipada",st:"Marcado pela secretária",pg:"Pendente"},
    {d:1,h:3,n:"Ana Costa",t:"Retorno, diabetes",st:"Confirmado",pg:"Pago"},
    {d:2,h:0,n:"Beatriz Lima",t:"Reavaliação, dor lombar",st:"Confirmado",pg:"Pago"},
    {d:2,h:4,n:"Lucas Prado",t:"Primeira consulta",st:"Confirmado",pg:"Pago por cartão"},
    {d:3,h:2,n:"Fernanda Dias",t:"Retorno, emagrecimento",st:"Confirmado",pg:"Pago"},
    {d:3,h:5,n:"Marcos Alves",t:"Remarcou sozinho para quinta",st:"Confirmado",pg:"Pago"},
    {d:4,h:1,n:"Sofia Martins",t:"Primeira consulta",st:"Confirmado",pg:"Pago por Pix"},
    {d:4,h:6,n:"Pedro Nunes",t:"Retorno, TDAH",st:"Aguardando confirmação",pg:"Pendente"}
  ];
  var CONV=[
    {n:"Carla Mendes",ini:"CM",cor:"#9a4f0c",nova:true,est:"Secretária conduzindo",msgs:[["p","Oi, não vou conseguir ir amanhã às 15h."],["ia","Sem problema, Carla. Tenho quinta às 10h ou sexta às 16h. Qual fica melhor?"],["p","Sexta às 16h."],["ia","Pronto, sexta às 16h. O horário de amanhã foi oferecido para a fila de encaixe."]]},
    {n:"Roberto Almeida",ini:"RA",cor:"#4b2f93",nova:true,est:"Precisa de você",msgs:[["ia","Oi, Roberto. Como você está com o tratamento esta semana?"],["p","Parei de tomar uns dias, estava me sentindo estranho."],["ia","Obrigada por contar. Vou passar para a farmacêutica da clínica, que te ajuda com isso agora."],["fc","Oi, Roberto, aqui é a farmacêutica da clínica. O enjoo costuma melhorar tomando depois do café. Já deixei um recado para a Dra. Helena sobre esses dias sem o remédio, e ela fala com você esta semana para dizer como seguir."]]},
    {n:"Interessado novo",ini:"?",cor:"#3a403e",nova:true,est:"Secretária conduzindo",msgs:[["p","Boa noite, a doutora atende convênio?"],["ia","Boa noite. A Dra. Helena atende particular, com recibo para pedir reembolso ao seu plano. A primeira consulta tem 60 minutos. Quer ver os horários desta semana?"],["p","Quero, de manhã se der."],["ia","Tenho terça às 9h e quinta às 10h."]]},
    {n:"Mariana Souza",ini:"MS",cor:"#0f5c49",nova:false,est:"Resolvida",msgs:[["ia","Mariana, a Dra. Helena viu suas respostas e quer te ver em duas semanas. Marco para o dia 28?"],["p","Pode marcar, obrigada!"],["ia","Marcado: segunda, dia 28, às 9h."]]}
  ];
  var FIN=[["Paulo Ribeiro","Retorno",300,"Pago"],["Mariana Souza","Retorno",300,"Pago"],["Rafael Torres","Primeira consulta",450,"Pago"],["Júlia Ferraz","Primeira consulta",450,"Pago"],["Carla Mendes","Retorno",300,"Pendente"],["Roberto Almeida","Consulta",450,"Pendente"],["Ana Costa","Retorno",300,"Pago"],["Lucas Prado","Primeira consulta",450,"Pago"]];
  var REG=[
    {n:"Hipertensão",pac:14,passos:["Semana de medidas antes do retorno","Remédio acabando: pedido de renovação","Lembrete dos exames de rotina","Retorno marcado com as medidas em gráfico"],aviso:"Pressão acima de 140 por 90 em duas medidas"},
    {n:"Ansiedade e insônia",pac:11,passos:["Dia 5: como foram os primeiros dias","Dia 14: sono e ansiedade, de 0 a 10","Dia 25: renovação da receita","Dia 30: questionário do mês e retorno sugerido"],aviso:"Ansiedade 8 ou mais em duas respostas seguidas"},
    {n:"Depressão",pac:9,passos:["Dia 3: adaptação à medicação","A cada 15 dias: questionário de humor","Dia 45: está tomando todos os dias?","Dia 60: retorno com a evolução em gráfico"],aviso:"Humor em queda por duas semanas"},
    {n:"Dor lombar",pac:8,passos:["Exercícios da semana com vídeo","Toda semana: dor de 0 a 10","Sessão 8: reavaliação","Mês 3: convite para revisão"],aviso:"Dor voltou a subir duas semanas seguidas"}
  ];
  function brl(v){ return "R$ "+v.toLocaleString("pt-BR"); }
  function kpis(box, arr){ var k=el("div","pd-kpis"); arr.forEach(function(a){ var d=el("div","pd-kpi"); d.appendChild(el("small",null,a[0])); d.appendChild(el("b",null,a[1])); k.appendChild(d); }); box.appendChild(k); }
  function go(view, extra){ st.view=view; if(extra) for(var k in extra) st[k]=extra[k]; draw(); }

  var VIEWS = {
    hoje: function(v){
      var g=el("div","vw-grid");
      var a=el("div","vw-col"); a.appendChild(el("p","vw-hello","Bom dia, Dra. Helena. Sua secretária trabalhou durante a noite:"));
      kpis(a,[["Consultas hoje","5"],["Marcadas desde ontem","3"],["Respostas de pacientes","12"]]);
      var ag=el("div","pd-box"); ag.appendChild(el("b",null,"Agenda de hoje"));
      AG.filter(function(x){return x.d===0;}).forEach(function(x){ var r=el("button","vw-row"); r.type="button"; r.appendChild(el("span","vw-h",HORAS[x.h])); var t=el("span"); t.appendChild(el("b",null,x.n)); t.appendChild(el("small",null,x.t)); r.appendChild(t); r.appendChild(el("span","chip "+(x.st.indexOf("Aguardando")>-1?"warn":"ok"),x.st.indexOf("Aguardando")>-1?"Aguardando":"Confirmado")); r.addEventListener("click",function(){ go("agenda",{slot:AG.indexOf(x)}); }); ag.appendChild(r); });
      a.appendChild(ag);
      var b=el("div","vw-col"); var nd=el("div","pd-box"); nd.appendChild(el("b",null,"Precisa de você"));
      [["Recado da farmacêutica: Roberto parou o remédio por enjoo","Abrir conversa",function(){ go("conversas",{conv:1}); }],["Mariana Souza: retorno sugerido para sua aprovação","Ver evolução",function(){ go("pacientes",{p:0,m:0,w:7,lim:null}); }],["2 receitas vencem esta semana","Ver pacientes",function(){ go("pacientes",{p:0}); }]].forEach(function(x){ var c=el("div","pd-card"); c.appendChild(el("p",null,x[0])); var bt=el("button","pd-btn",x[1]); bt.type="button"; bt.addEventListener("click",x[2]); c.appendChild(bt); nd.appendChild(c); });
      b.appendChild(nd);
      var night=el("div","pd-box"); night.appendChild(el("b",null,"Enquanto você dormia"));
      ["23h12: Júlia marcou a primeira consulta e pagou por Pix","7h40: Carla desmarcou e Rafael ficou com o horário","8h05: 9 lembretes de consulta confirmados"].forEach(function(t){ night.appendChild(el("p","vw-log",t)); });
      b.appendChild(night); g.appendChild(a); g.appendChild(b); v.appendChild(g);
    },
    agenda: function(v){
      var g=el("div","vw-grid wide");
      var cal=el("div","pd-box"); var hh=el("div","pd-boxh"); hh.appendChild(el("b",null,"15 a 19 de dezembro")); hh.appendChild(el("span","vw-sync","Sincronizada com o Google Agenda")); cal.appendChild(hh);
      var t=el("div","cal"); t.appendChild(el("span"));
      DIAS.forEach(function(d){ t.appendChild(el("span","cal-d",d)); });
      HORAS.forEach(function(h, hi){ t.appendChild(el("span","cal-h",h)); for(var d=0; d<5; d++){ (function(d){ var it=AG.filter(function(x){return x.d===d && x.h===hi;})[0]; var c=el(it?"button":"span","cal-c"+(it?" on":"")+(it && st.slot===AG.indexOf(it)?" sel":"")); if(it){ c.type="button"; c.textContent=it.n.split(" ")[0]; c.setAttribute("aria-label",DIAS[d]+" "+h+": "+it.n); if(it.st.indexOf("Aguardando")>-1) c.classList.add("pend"); c.addEventListener("click",function(){ st.slot=AG.indexOf(it); draw(); }); } t.appendChild(c); })(d); } });
      cal.appendChild(t); g.appendChild(cal);
      var side=el("div","pd-box");
      if(st.slot==null){ side.appendChild(el("b",null,"Escolha uma consulta")); side.appendChild(el("p","vw-mute","Clique num horário da agenda para ver os detalhes.")); }
      else { var x=AG[st.slot]; side.appendChild(el("b",null,x.n)); side.appendChild(el("p","vw-mute",DIAS[x.d]+", "+HORAS[x.h]+". "+x.t+"."));
        [["Situação",x.st],["Pagamento",x.pg],["Lembrete","Enviado 24 horas antes"]].forEach(function(r){ var d=el("div","vw-kv"); d.appendChild(el("small",null,r[0])); d.appendChild(el("span",null,r[1])); side.appendChild(d); });
        var key="ag"+st.slot;
        if(st.feitas[key]){ var ok=el("div","pd-card done"); ok.appendChild(el("p",null,"A secretária mandou duas opções de horário para "+x.n.split(" ")[0]+" e está combinando a troca.")); var u=el("button","pd-undo","Desfazer"); u.type="button"; u.addEventListener("click",function(){ delete st.feitas[key]; draw(); }); ok.appendChild(u); side.appendChild(ok); }
        else { var bt=el("button","pd-btn","Pedir à secretária para remarcar"); bt.type="button"; bt.addEventListener("click",function(){ st.feitas[key]=1; draw(); }); side.appendChild(bt); } }
      g.appendChild(side); v.appendChild(g);
    },
    conversas: function(v){
      st.lidas[st.conv]=1;
      var g=el("div","vw-grid chat-g");
      var list=el("div","pd-box cv-list");
      CONV.forEach(function(c, i){ var b=el("button","cv-item"+(i===st.conv?" on":"")); b.type="button"; var a=el("span","pd-av",c.ini); a.style.background=c.cor; b.appendChild(a); var t=el("span"); t.appendChild(el("b",null,c.n)); var est=st.humano[i]?"Com você":c.est; t.appendChild(el("small",null,est)); b.appendChild(t); if(c.nova && !st.lidas[i]) b.appendChild(el("i","cv-dot")); b.addEventListener("click",function(){ st.conv=i; draw(); }); list.appendChild(b); });
      g.appendChild(list);
      var c=CONV[st.conv], th=el("div","pd-box cv-thread"); var hd=el("div","pd-boxh"); hd.appendChild(el("b",null,c.n)); var hum=!!st.humano[st.conv];
      hd.appendChild(el("span","chip "+(hum?"info":(c.est==="Precisa de você"?"alert":"ok")), hum?"Com você":c.est)); th.appendChild(hd);
      var box=el("div","cv-msgs"); c.msgs.concat((st.enviadas[st.conv]||[]).map(function(t){return ["md",t];})).forEach(function(m){ var d=el("p","cv-m "+m[0]); d.textContent=m[1]; if(m[0]!=="p"){ var w=el("small",null,m[0]==="ia"?"Secretária WMED":(m[0]==="fc"?"Farmacêutica da clínica":"Você")); d.prepend(w); } box.appendChild(d); }); th.appendChild(box);
      if(hum){ var f=el("form","cv-form"); var inp=el("input"); inp.type="text"; inp.placeholder="Escreva para "+c.n.split(" ")[0]; inp.id="cv-in"; inp.setAttribute("aria-label","Mensagem"); var sb=el("button","pd-btn","Enviar"); sb.type="submit"; f.appendChild(inp); f.appendChild(sb);
        f.addEventListener("submit",function(e){ e.preventDefault(); var t=inp.value.trim(); if(!t) return; (st.enviadas[st.conv]=st.enviadas[st.conv]||[]).push(t); draw(); var n=document.getElementById("cv-in"); if(n) n.focus(); });
        th.appendChild(f); var dv=el("button","pd-undo","Devolver para a secretária"); dv.type="button"; dv.addEventListener("click",function(){ delete st.humano[st.conv]; draw(); }); th.appendChild(dv); }
      else { var as=el("button","pd-btn","Assumir a conversa"); as.type="button"; as.addEventListener("click",function(){ st.humano[st.conv]=1; draw(); var n=document.getElementById("cv-in"); if(n) n.focus(); }); th.appendChild(as); th.appendChild(el("p","pd-fine","Enquanto você conversa, a secretária não interrompe.")); }
      g.appendChild(th); v.appendChild(g);
    },
    financeiro: function(v){
      var pago=0, pend=0; FIN.forEach(function(f,i){ if(f[3]==="Pago") pago+=f[2]; else pend+=f[2]; });
      kpis(v,[["Recebido no mês",brl(pago+18450)],["A receber",brl(pend)],["Consultas pagas antes do horário","94%"]]);
      var g=el("div","vw-grid wide"); var tb=el("div","pd-box"); tb.appendChild(el("b",null,"Pagamentos desta semana"));
      FIN.forEach(function(f, i){ var r=el("div","vw-row"); var t=el("span"); t.appendChild(el("b",null,f[0])); t.appendChild(el("small",null,f[1])); r.appendChild(t); r.appendChild(el("span","vw-val",brl(f[2])));
        if(f[3]==="Pago") r.appendChild(el("span","chip ok","Pago"));
        else if(st.cobr[i]) r.appendChild(el("span","chip info","Link reenviado"));
        else { var b=el("button","pd-btn sm","Reenviar link"); b.type="button"; b.addEventListener("click",function(){ st.cobr[i]=1; draw(); }); r.appendChild(b); }
        tb.appendChild(r); });
      g.appendChild(tb);
      var ch=el("div","pd-box"); ch.appendChild(el("b",null,"Recebido por semana"));
      var sv=s("svg",{viewBox:"0 0 260 170","class":"vw-bars",role:"img","aria-label":"Recebido por semana em dezembro"}); var vals=[5400,6900,6150,2250], mx=7000;
      vals.forEach(function(val,i){ var h=val/mx*120, x=20+i*60; sv.appendChild(s("rect",{x:x,y:140-h,width:38,height:h,rx:4,"class":i===3?"bar cur":"bar"})); var t=s("text",{x:x+19,y:158,"text-anchor":"middle","class":"pd-ax"}); t.textContent="sem "+(i+1); sv.appendChild(t); var l=s("text",{x:x+19,y:134-h,"text-anchor":"middle","class":"pd-ax"}); l.textContent=(val/1000).toLocaleString("pt-BR")+" mil"; sv.appendChild(l); });
      ch.appendChild(sv); ch.appendChild(el("p","pd-fine","A semana 4 ainda está em andamento.")); g.appendChild(ch); v.appendChild(g);
    },
    reguas: function(v){
      var g=el("div","vw-grid wide"); var list=el("div","pd-box"); list.appendChild(el("b",null,"Suas réguas"));
      REG.forEach(function(r, i){ var on=st.reguaOn[i]!==false; var row=el("div","vw-row rg"+(i===st.regua?" sel":"")); var b=el("button","rg-open"); b.type="button"; b.appendChild(el("b",null,r.n)); b.appendChild(el("small",null,r.pac+" pacientes")); b.addEventListener("click",function(){ st.regua=i; draw(); }); row.appendChild(b);
        var sw=el("button","sw"+(on?" on":"")); sw.type="button"; sw.setAttribute("role","switch"); sw.setAttribute("aria-checked",String(on)); sw.setAttribute("aria-label",(on?"Pausar":"Ligar")+" régua de "+r.n); sw.addEventListener("click",function(){ st.reguaOn[i]=!on; draw(); }); row.appendChild(sw); list.appendChild(row); });
      g.appendChild(list);
      var r=REG[st.regua], det=el("div","pd-box"); var on=st.reguaOn[st.regua]!==false; var hd=el("div","pd-boxh"); hd.appendChild(el("b",null,r.n)); hd.appendChild(el("span","chip "+(on?"ok":"warn"),on?"Ligada":"Pausada")); det.appendChild(hd);
      var ol=el("ol","tl"); r.passos.forEach(function(p,i){ var li=el("li"); li.appendChild(el("span","d","Passo "+(i+1))); li.appendChild(el("span",null,p)); ol.appendChild(li); }); det.appendChild(ol);
      var al=el("div","alerts"); al.appendChild(el("h4",null,"Você é avisado quando:")); var ul=el("ul"); ul.appendChild(el("li",null,r.aviso)); ul.appendChild(el("li",null,"10 dias sem resposta")); al.appendChild(ul); det.appendChild(al);
      g.appendChild(det); v.appendChild(g);
    }
  };

  function draw(){
    var p=P[st.p], m=p.m[st.m]; if(st.lim==null) st.lim=m.lim;
    root.textContent="";
    var nav=el("div","app-nav"); var lg=el("div","app-logo","wmed"); lg.appendChild(el("i",null,".")); nav.appendChild(lg);
    var naoLidas = CONV.filter(function(c, i){ return c.nova && !st.lidas[i]; }).length;
    [["hoje","Hoje"],["pacientes","Pacientes"],["agenda","Agenda"],["conversas","Conversas"],["financeiro","Financeiro"],["reguas","Réguas"]].forEach(function(n){
      var sp=el("button",st.view===n[0]?"on":"",n[1]); sp.type="button"; sp.setAttribute("aria-current", st.view===n[0] ? "page" : "false");
      if(n[0]==="conversas" && naoLidas) sp.appendChild(el("em",null,String(naoLidas)));
      sp.addEventListener("click", function(){ st.view=n[0]; draw(); var f=root.querySelector(".app-nav button.on"); if(f) f.focus(); }); nav.appendChild(sp); });
    nav.appendChild(el("div","foot","Consultório Dra. Helena Prado")); root.appendChild(nav);

    var body=el("div","app-body");
    var TIT={hoje:"Hoje, segunda-feira",pacientes:"Pacientes em acompanhamento",agenda:"Agenda da semana",conversas:"Conversas no WhatsApp",financeiro:"Financeiro de dezembro",reguas:"Réguas de acompanhamento"};
    var top=el("div","app-top"); top.appendChild(el("b",null,TIT[st.view])); top.appendChild(el("div","app-search","Buscar paciente"));
    var doc=el("div","app-doc"); var da=el("span","pd-av sm","HP"); da.style.background="#0f5c49"; doc.appendChild(da); doc.appendChild(el("span",null,"Dra. Helena Prado")); top.appendChild(doc); body.appendChild(top);
    if(st.view!=="pacientes"){ var vw=el("div","vw"); VIEWS[st.view](vw); body.appendChild(vw); root.appendChild(body); return; }

    var pd=el("div","pd");
    var side=el("div","pd-side"); side.setAttribute("role","tablist"); side.setAttribute("aria-label","Pacientes"); side.appendChild(el("h4",null,"3 de 42 pacientes"));
    P.forEach(function(q,i){ var b=el("button","pd-pac"); b.type="button"; b.setAttribute("role","tab"); b.setAttribute("aria-selected",String(i===st.p));
      var a=el("span","pd-av",q.ini); a.style.background=q.cor; b.appendChild(a); var d=el("span"); d.appendChild(el("b",null,q.nome)); d.appendChild(el("small",null,q.trat)); b.appendChild(d);
      var dot=el("i","st"); dot.style.background=q.stc; b.appendChild(dot);
      b.addEventListener("click",function(){ st.p=i; st.m=0; st.w=7; st.lim=null; draw(); }); side.appendChild(b); });
    pd.appendChild(side);

    var main=el("div","pd-main");
    var hd=el("div","pd-head"); var av=el("span","pd-av big",p.ini); av.style.background=p.cor; hd.appendChild(av);
    var hi=el("div"); hi.appendChild(el("b",null,p.nome)); hi.appendChild(el("small",null,p.idade+", "+p.trat.toLowerCase()+", "+p.desde)); hd.appendChild(hi); main.appendChild(hd);
    var kp=el("div","pd-kpis"); [["Questionários respondidos",p.resp],["Última resposta",p.ult],["Próxima consulta",p.prox]].forEach(function(k){ var d=el("div","pd-kpi"); d.appendChild(el("small",null,k[0])); d.appendChild(el("b",null,k[1])); kp.appendChild(d); }); main.appendChild(kp);

    var box=el("div","pd-box"); var bh=el("div","pd-boxh"); bh.appendChild(el("b",null,"Evolução do tratamento"));
    var tabs=el("div","pd-tabs"); p.m.forEach(function(q,i){ var b=el("button","pd-tab",q.k); b.type="button"; b.setAttribute("aria-pressed",String(i===st.m)); b.addEventListener("click",function(){ st.m=i; st.lim=null; draw(); }); tabs.appendChild(b); }); bh.appendChild(tabs); box.appendChild(bh);

    var svg=s("svg",{viewBox:"0 0 "+W+" "+H,"class":"pd-chart",role:"img","aria-label":"Evolução de "+m.k.toLowerCase()+" em 8 semanas, de "+m.v[0]+" para "+m.v[7]});
    [0,5,10].forEach(function(v){ svg.appendChild(s("line",{x1:L,x2:W-R,y1:Y(v),y2:Y(v),"class":"pd-grid"})); var t=s("text",{x:L-8,y:Y(v)+4,"text-anchor":"end","class":"pd-ax"}); t.textContent=v; svg.appendChild(t); });
    for(var i=0;i<8;i++){ var t2=s("text",{x:X(i),y:H-8,"text-anchor":"middle","class":"pd-ax"}); t2.textContent="sem "+(i+1); svg.appendChild(t2); }
    svg.appendChild(s("line",{x1:L,x2:W-R,y1:Y(st.lim),y2:Y(st.lim),"class":"pd-lim"}));
    var d="",area=""; m.v.forEach(function(v,i){ d+=(i?" L":"M")+X(i)+" "+Y(v); }); area=d+" L"+X(7)+" "+Y(0)+" L"+X(0)+" "+Y(0)+" Z";
    svg.appendChild(s("path",{d:area,"class":"pd-area"})); svg.appendChild(s("path",{d:d,"class":"pd-line"}));
    Object.keys(p.marcos).forEach(function(k){ var i=+k-1; svg.appendChild(s("line",{x1:X(i),x2:X(i),y1:T,y2:H-B,"class":"pd-mark"})); var t=s("text",{x:X(i)+5,y:T+10,"class":"pd-marktxt"}); t.textContent=p.marcos[k]; svg.appendChild(t); });
    var fora=0;
    m.v.forEach(function(v,i){ var bad = m.ruim==="alto" ? v>=st.lim : v<=st.lim; if(bad) fora++;
      var c=s("circle",{cx:X(i),cy:Y(v),r:i===st.w?7:5,"class":"pd-dot"+(bad?" bad":"")+(i===st.w?" on":""),tabindex:"0",role:"button","aria-label":"Semana "+(i+1)+": "+m.k+" "+v});
      var hit=s("circle",{cx:X(i),cy:Y(v),r:16,fill:"transparent"});
      function pick(){ if(st.w!==i){ st.w=i; draw(); } }
      hit.addEventListener("mouseenter",pick); hit.addEventListener("click",pick); c.addEventListener("focus",pick);
      svg.appendChild(c); svg.appendChild(hit); });
    box.appendChild(svg);
    var det=el("div","pd-det"); det.appendChild(el("b",null,"Semana "+(st.w+1)+": "+m.k.toLowerCase()+" "+m.v[st.w]+" de 10")); det.appendChild(el("span",null,"“"+p.falas[st.w]+"”")); box.appendChild(det);
    var lim=el("label","pd-limbox"); var txt=el("span"); txt.appendChild(document.createTextNode("Me avise quando "+m.k.toLowerCase()+" ficar em ")); txt.appendChild(el("b",null,st.lim+(m.ruim==="alto"?" ou mais":" ou menos"))); lim.appendChild(txt);
    var rg=el("input"); rg.type="range"; rg.min="1"; rg.max="9"; rg.step="1"; rg.value=String(st.lim); rg.id="pd-lim"; rg.setAttribute("aria-label","Limite de alerta para "+m.k.toLowerCase());
    rg.addEventListener("input",function(){ st.lim=+rg.value; draw(); var n=document.getElementById("pd-lim"); if(n) n.focus(); }); lim.appendChild(rg);
    lim.appendChild(el("small",null, fora ? "Com esse limite, você teria sido avisado em "+fora+(fora===1?" semana.":" semanas.") : "Com esse limite, nenhum aviso neste período."));
    box.appendChild(lim); main.appendChild(box);

    // como o médico configura as perguntas pelo WhatsApp (04/12)
    var cf=st.cfg[p.id]||(st.cfg[p.id]={freq:7,dur:90,hora:"19h"});
    var cb=el("div","pd-box pd-cfg"); var ch=el("div","pd-boxh"); ch.appendChild(el("b",null,"Perguntas pelo WhatsApp")); ch.appendChild(el("span","chip ok","Ligado")); cb.appendChild(ch);
    var row=el("div","pd-cfgrow");
    function campo(rot, chave, ops){ var lb=el("label","pd-sel"); lb.appendChild(el("small",null,rot)); var se=el("select"); se.id="cfg-"+chave; ops.forEach(function(o){ var op=el("option",null,o[1]); op.value=String(o[0]); if(String(cf[chave])===String(o[0])) op.selected=true; se.appendChild(op); });
      se.addEventListener("change",function(){ cf[chave]= chave==="hora" ? se.value : +se.value; draw(); var n=document.getElementById("cfg-"+chave); if(n) n.focus(); }); lb.appendChild(se); row.appendChild(lb); }
    campo("Perguntar a cada","freq",[[3,"3 dias"],[7,"7 dias"],[15,"15 dias"],[30,"30 dias"]]);
    campo("Durante","dur",[[30,"1 mês"],[90,"3 meses"],[180,"6 meses"]]);
    campo("Horário","hora",[["9h","9h da manhã"],["13h","13h"],["19h","19h"]]);
    cb.appendChild(row);
    var hoje=new Date(), prox=new Date(hoje.getTime()+cf.freq*864e5), fim=new Date(hoje.getTime()+cf.dur*864e5);
    var fmt=function(d,o){ return new Intl.DateTimeFormat("pt-BR",Object.assign({timeZone:"America/Sao_Paulo"},o)).format(d); };
    var n1=p.nome.split(" ")[0], qtd=Math.floor(cf.dur/cf.freq);
    cb.appendChild(el("p","pd-cfgres", n1+" recebe "+qtd+" perguntas até "+fmt(fim,{day:"numeric",month:"long"})+". A próxima sai "+fmt(prox,{weekday:"long",day:"numeric",month:"numeric"})+", às "+cf.hora+"."));
    var msg=el("div","pd-msg"); msg.appendChild(el("small",null,"Como "+n1+" recebe"));
    msg.appendChild(el("p",null,n1+", passando para saber como "+({3:"estão estes dias",7:"foi a sua semana",15:"foram estes 15 dias",30:"foi o seu mês"}[cf.freq])+" com o tratamento. De 0 a 10, como está "+(p.m[0].k==="Dor"?"a sua dor":p.m[0].k==="Humor"?"o seu humor":"a sua "+p.m[0].k.toLowerCase())+"? E "+(p.m[1].k==="Sono"?"o sono":p.m[1].k==="Energia"?"a energia":"o "+p.m[1].k.toLowerCase())+"?"));
    cb.appendChild(msg); main.appendChild(cb);
    pd.appendChild(main);

    var act=el("div","pd-act"); act.appendChild(el("b","pd-acth","Precisa de você"));
    // prazo sugerido que o médico aprova como está ou altera (04/12, comentário do Lucas)
    function dias(n){ return n===30?"1 mês":n===60?"2 meses":n+" dias"; }
    p.acoes.forEach(function(a,i){ var key=p.id+i, bx=el("div","pd-card");
      var n = a.d ? (st.prazo[key]||a.d) : 0;
      if(st.feitas[key]){ bx.classList.add("done"); bx.appendChild(el("p",null, a.d ? a.ok.replace("{data}", fmt(new Date(Date.now()+n*864e5),{day:"numeric",month:"long"})) : a.ok)); var u=el("button","pd-undo","Desfazer"); u.type="button"; u.addEventListener("click",function(){ delete st.feitas[key]; draw(); }); bx.appendChild(u); }
      else {
        if(a.d && n!==a.d){ var tx=el("p"); tx.appendChild(document.createTextNode(a.rot+" em "+dias(n))); tx.appendChild(el("small","pd-sug","A sugestão era "+dias(a.d)+".")); bx.appendChild(tx); }
        else bx.appendChild(el("p",null, a.d ? a.t+dias(n) : a.t));
        if(a.d && st.editPrazo[key]){ var lb=el("label","pd-sel"); lb.appendChild(el("small",null,a.sel||a.rot+" em")); var se=el("select"); se.id="prazo-"+key;
          a.ops.forEach(function(o){ var op=el("option",null,dias(o)+(o===a.d?" (sugestão)":"")); op.value=String(o); if(o===n) op.selected=true; se.appendChild(op); });
          se.addEventListener("change",function(){ st.prazo[key]=+se.value; draw(); var q=document.getElementById("prazo-"+key); if(q) q.focus(); }); lb.appendChild(se); bx.appendChild(lb); }
        var b=el("button","pd-btn",a.b); b.type="button"; b.addEventListener("click",function(){ st.feitas[key]=1; delete st.editPrazo[key]; draw(); }); bx.appendChild(b);
        if(a.d && !st.editPrazo[key]){ var al=el("button","pd-undo","Alterar prazo"); al.type="button"; al.addEventListener("click",function(){ st.editPrazo[key]=1; draw(); var q=document.getElementById("prazo-"+key); if(q) q.focus(); }); bx.appendChild(al); }
      }
      act.appendChild(bx); });
    act.appendChild(el("small","pd-fine","O sistema organiza e avisa. A decisão é sempre sua."));
    pd.appendChild(act); body.appendChild(pd); root.appendChild(body);
  }
  draw();
})();
