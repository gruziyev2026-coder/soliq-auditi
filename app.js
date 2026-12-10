const UI={
title:["Daromad va iş haqi fondiga solinadigan soliqlar","Налоги на доходы и фонд оплаты труда","Taxes on income and payroll"],
lead:["Mavzularni örganing, keyslarni yeçing, özingizni sinang va suhbatga tayyorlaning.","Изучайте темы, решайте кейсы, проверяйте себя и готовьтесь к собеседованию.","Study the topics, work through cases, test yourself and prepare for interviews."],
topics:["Mavzular","Темы","Topics"],cases:["Keyslar","Кейсы","Cases"],tests:["Testlar","Тесты","Tests"],qa:["Suhbat savollari","Вопросы собеседования","Interview questions"],
art:["Modda","Статья","Art."],solution:["Yeçimni köriş","Показать решение","Show solution"],answer:["Namunaviy javob","Примерный ответ","Model answer"],
news:["Yangiliklar","Новости","News"],source:["Manba","Источник","Source"],
slides:["Taqdimotlar","Презентации","Presentations"],audit:["Soliq auditi tartibi","Порядок налогового аудита","How a tax audit works"],prev:["Oldingi","Назад","Previous"],next:["Keyingi","Далее","Next"],
lecture:["Ma’ruzalar matni","Тексты лекций","Lecture texts"],uzOnly:["","Текст лекций доступен на узбекском языке.","The lecture texts are available in Uzbek."],
studied:["Örgandim","Изучено","Studied"],check:["Natijani tekşiriş","Проверить результат","Check result"],again:["Qaytadan","Заново","Restart"],
score:["Natija","Результат","Score"],left:["Javobsiz savollar","Вопросов без ответа","Unanswered"],search:["Mavzularni qidiriş","Поиск по темам","Search topics"],
note:["Soliq kodeksining lex.uz saytidagi 2026-yil avgust holati asosida. Qonunçilik özgarib turadi: amaliy işda rasmiy matnni tekşiring. Keyslardagi raqam va sanalar örganiş uçun tuzilgan.","По редакции Налогового кодекса на lex.uz (август 2026 г.). Законодательство меняется: в работе сверяйтесь с официальным текстом. Цифры и даты в кейсах учебные.","Based on the Tax Code as published on lex.uz (August 2026). The law changes, so check the official text before relying on it. Figures and dates in the cases are for practice."]
};
const LANGS=[["uz","Özbekça"],["uzc","Ўзбекча"],["ru","Русский"],["en","English"]];
function cyr(s){
  const words={"ytt":"ятт","lex":"lex","uz":"uz","litsenziya":"лицензия","litsenziyani":"лицензияни","sanksiya":"санкция","sanksiyani":"санкцияни","aprel":"апрел","aprelda":"апрелда","mart":"март","qoʻmita":"қўмита"};
  return s.replace(/[A-Za-zÇçĞğÖöŞş’]+/g,w=>{
    const low=w.toLowerCase();
    if(low==="mçj")return "МЧЖ";
    if(low==="qqs")return "ҚҚС";
    if(low==="qqsssiz"||low==="qqssiz")return "ҚҚСсиз";
    if(words[low])return cap(w,words[low]);
    let r=low.replace(/ts(?=[aiouy])/g,"ц").replace(/yö/g,"йў").replace(/yo/g,"ё").replace(/yu/g,"ю").replace(/ya/g,"я").replace(/ye/g,"е")
      .replace(/^e/,"э").replace(/([aouiö])e/g,"$1э");
    const m={a:"а",b:"б",d:"д",e:"е",f:"ф",g:"г",h:"ҳ",i:"и",j:"ж",k:"к",l:"л",m:"м",n:"н",o:"о",p:"п",q:"қ",r:"р",s:"с",t:"т",u:"у",v:"в",x:"х",y:"й",z:"з","ç":"ч","ğ":"ғ","ö":"ў","ş":"ш","’":"ъ"};
    r=r.replace(/./g,c=>m[c]??c);
    return cap(w,r);
  });
  function cap(w,r){if(w.length>1&&w===w.toUpperCase())return r.toUpperCase();return w[0]===w[0].toUpperCase()?r[0].toUpperCase()+r.slice(1):r}
}
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
let lang=store.get("lang","uz"),tab="topics",query="",picks={},checked=false;
let done=store.get("done",[]);
const order=TESTS.map(t=>t[1].map((_,i)=>i).sort(()=>Math.random()-.5));
const T=a=>lang==="ru"?a[1]:lang==="en"?a[2]:lang==="uzc"?cyr(a[0]):a[0];
const el=id=>document.getElementById(id);
const esc=s=>s.replace(/&/g,"&amp;").replace(/</g,"&lt;");
function render(){
  document.documentElement.lang=lang==="uzc"?"uz-Cyrl":lang;
  document.title=T(UI.title);
  el("title").textContent=T(UI.title);el("lead").textContent=T(UI.lead);el("note").textContent=T(UI.note);
  el("langs").innerHTML=LANGS.map(([k,n])=>`<button data-lang="${k}" aria-pressed="${k===lang}">${n}</button>`).join("");
  el("tabs").innerHTML=["topics","slides","cases","tests","qa","news"].map(k=>`<button data-tab="${k}" aria-pressed="${k===tab}">${T(UI[k])}</button>`).join("");
  el("main").innerHTML={topics,slides,cases,tests,qa,news}[tab]();
  if(tab==="topics"){const s=el("search");s.oninput=()=>{query=s.value;el("list").innerHTML=topicList()}}
}
// Maʼruza kirillda yozilgan; lotin yozuvi shu yerda hosil qilinadi.
function lat(s){const m={а:"a",б:"b",в:"v",г:"g",д:"d",ё:"yo",ж:"j",з:"z",и:"i",й:"y",к:"k",л:"l",м:"m",н:"n",о:"o",п:"p",р:"r",с:"s",т:"t",у:"u",ф:"f",х:"x",ц:"ts",ч:"ç",ш:"ş",щ:"şç",ъ:"’",ы:"i",ь:"",э:"e",ю:"yu",я:"ya",ў:"ö",қ:"q",ғ:"ğ",ҳ:"h"};
  return s.replace(/[А-Яа-яЁёЎўҚқҒғҲҳ]+/g,w=>{const l=w.toLowerCase();let r="";const skip=i=>l[i]==="ъ"&&"еёюя".includes(l[i+1]||"-");
    for(let i=0;i<l.length;i++){const c=l[i];if(skip(i))continue;r+=c==="е"?(i===0||"аеёиоуэюяўъь".includes(l[i-1])?"ye":"e"):m[c]??c}
    if(w.length>1&&w===w.toUpperCase())return r.toUpperCase();return w[0]===l[0]?r:r.charAt(0).toUpperCase()+r.slice(1)})}
const conv=h=>lang==="uz"?h.replace(/>[^<]+</g,lat):h;
const lecT=t=>lang==="uz"?lat(t):t;
function lectures(){return `<article><h2>${lecT("Жисмоний шахслардан олинадиган даромад солиғи ва ижтимоий солиқ маъмурчилиги")}</h2><p class="art">${T(UI.lecture)}</p>${T(UI.uzOnly)?`<p>${T(UI.uzOnly)}</p>`:""}${LECTURE.map(x=>`<details class="lec"><summary>${lecT(x.t)}</summary><div>${conv(x.h)}</div></details>`).join("")}</article>`}
function topics(){return lectures()+`<div class="bar"><input id="search" type="search" placeholder="${T(UI.search)}" value="${esc(query)}"><span>${done.length}/${TOPICS.length}</span></div><div id="list">${topicList()}</div>`}
function topicList(){const q=query.toLowerCase();return TOPICS.map((x,i)=>{const body=x.p.map(T);if(q&&!(T(x.t)+body.join(" ")).toLowerCase().includes(q))return "";
  return `<article><header><h2>${T(x.t)}</h2><span class="art">${T(UI.art)} ${x.a}</span></header><ul>${body.map(p=>`<li>${p}</li>`).join("")}</ul><label><input type="checkbox" data-done="${i}" ${done.includes(i)?"checked":""}> ${T(UI.studied)}</label></article>`}).join("")}
const at=[];
const decks=()=>[...SLIDES,{t:UI.audit,s:TOPICS}];
function slides(){return decks().map((d,i)=>{const n=at[i]||0,x=d.s[n];
  return `<article><h2>${T(d.t)}</h2><div class="slide" aria-live="polite"><h3>${T(x.t)}</h3><ul>${x.p.map(p=>`<li>${T(p)}</li>`).join("")}</ul></div><div class="deck"><button data-deck="${i}" data-step="-1" ${n===0?"disabled":""}>${T(UI.prev)}</button><span>${n+1} / ${d.s.length}</span><button data-deck="${i}" data-step="1" ${n===d.s.length-1?"disabled":""}>${T(UI.next)}</button></div></article>`}).join("")}
function cases(){return CASES.map((c,i)=>`<article><h2>${i+1}. ${T(c.t)}</h2><p>${T(c.q)}</p><details><summary>${T(UI.solution)}</summary><p>${T(c.s)}</p></details></article>`).join("")}
function qa(){return QA.map(([q,a],i)=>`<article><h2>${i+1}. ${T(q)}</h2><details><summary>${T(UI.answer)}</summary><p>${T(a)}</p></details></article>`).join("")}
function news(){return NEWS.map(n=>`<article><span class="art">${n.d}</span><h2>${T(n.t)}</h2><p>${T(n.x)}</p><a href="${n.u}" target="_blank" rel="noopener">${T(UI.source)}: ${n.s}</a></article>`).join("")}
function tests(){
  const right=TESTS.filter((_,i)=>picks[i]===0).length;
  return TESTS.map(([q,opts,art],i)=>`<fieldset><legend>${i+1}. ${T(q)}</legend>${order[i].map(o=>{
    const cls=checked?(o===0?"ok":picks[i]===o?"bad":""):"";
    return `<label class="${cls}"><input type="radio" name="t${i}" data-q="${i}" value="${o}" ${picks[i]===o?"checked":""} ${checked?"disabled":""}> ${T(opts[o])}${cls?(cls==="ok"?" ✓":" ✗"):""}</label>`}).join("")}${checked?`<span class="art">${T(UI.art)} ${art}</span>`:""}</fieldset>`).join("")+
  `<div class="result" role="status">${checked?`<strong>${T(UI.score)}: ${right}/${TESTS.length}</strong>`:`<span>${T(UI.left)}: ${TESTS.length-Object.keys(picks).length}</span>`}<button id="${checked?"again":"check"}">${T(checked?UI.again:UI.check)}</button></div>`;
}
document.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;
  if(b.dataset.lang){lang=b.dataset.lang;store.set("lang",lang);render()}
  else if(b.dataset.deck){at[b.dataset.deck]=(at[b.dataset.deck]||0)+ +b.dataset.step;render()}
  else if(b.dataset.tab){tab=b.dataset.tab;render()}
  else if(b.id==="check"){checked=true;render();document.querySelector(".result").scrollIntoView({block:"nearest"})}
  else if(b.id==="again"){checked=false;picks={};render();scrollTo(0,0)}});
document.addEventListener("change",e=>{const d=e.target.dataset;
  if(d.q!==undefined){picks[d.q]=+e.target.value;const s=document.querySelector(".result span");if(s)s.textContent=`${T(UI.left)}: ${TESTS.length-Object.keys(picks).length}`}
  if(d.done!==undefined){const i=+d.done;done=e.target.checked?[...done,i]:done.filter(x=>x!==i);store.set("done",done);document.querySelector(".bar span").textContent=`${done.length}/${TOPICS.length}`}});
render();
