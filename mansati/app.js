const $=document.getElementById("app");
let fav=JSON.parse(localStorage.getItem("fav2")||"[]");
const bar=(t,back,sub)=>`<header>${back?`<a class="back" href="${back}" aria-label="رجوع">›</a>`:""}<div><h1>${t}</h1>${sub?`<p>${sub}</p>`:""}</div></header>`;
const nav=a=>`<nav><a class="${a=='home'?'on':''}" href="#/"><i>🏠</i><span>الرئيسية</span></a><a class="${a=='cal'?'on':''}" href="#/cal"><i>🗓️</i><span>الترم</span></a><a class="${a=='search'?'on':''}" href="#/search"><i>🔍</i><span>بحث</span></a><a class="${a=='fav'?'on':''}" href="#/fav"><i>⭐</i><span>المفضلة</span></a></nav>`;
const badge=v=>v?`<span class="b ${v[0]=='✓'?'ok':'wn'}">${v}</span>`:"";
function route(){
 const p=location.hash.replace(/^#\/?/,"").split("/").filter(Boolean).map(decodeURIComponent);
 const root=document.documentElement;root.style.setProperty("--c","#0f766e");
 let h="";const st=p[0]=="s"?STAGES.find(x=>x.id==p[1]):null;
 if(st)root.style.setProperty("--c",st.color);
 if(!p.length){
  h=bar("منصتي","",TERM)+`<main><div class="hero"><span>منصة تعليمية</span><h2>كل مراحل التعليم العام<br>في مكان واحد</h2><p>اختر المرحلة الدراسية</p></div><div class="grid">${STAGES.map(s=>`<a class="card" style="--c:${s.color}" href="#/s/${s.id}"><b>${s.icon}</b><strong>${s.name}</strong><small>${s.grades.length} ${s.grades.length>3?"صفوف":"مستويات"}</small></a>`).join("")}</div></main>`+nav("home");
 } else if(p[0]=="cal"){
  h=bar("الترم الأول","","العام الدراسي 2026/2027")+`<main><div class="list">${DATES.map(d=>`<div class="row"><span>${d[0]}</span><em>${d[1]}</em></div>`).join("")}</div><p class="src">المصدر: الخريطة الزمنية المعتمدة من وزارة التربية والتعليم (الوطن، 8 سبتمبر 2026)</p></main>`+nav("cal");
 } else if(st&&p.length==2){
  h=bar(st.name,"#/",TERM)+`<main><div class="list">${st.grades.map((x,i)=>`<a class="row" href="#/s/${st.id}/${i}"><span>${x.n}</span><i>‹</i></a>`).join("")}</div><p class="src">المصدر: ${st.src}</p></main>`+nav("home");
 } else if(st&&p.length==3){
  const gr=st.grades[p[2]];
  h=bar(gr.n,"#/s/"+st.id,st.name+" · "+TERM)+`<main>${badge(gr.v)}${gr.note?`<p class="note">${gr.note}</p>`:""}${gr.groups.map((G,gi)=>`<h3>${G.t}</h3><div class="grid">${G.s.map((x,si)=>`<a class="card sm" href="#/s/${st.id}/${p[2]}/${gi}-${si}"><strong>${x.n}</strong>${x.note?`<small>${x.note}</small>`:""}</a>`).join("")}</div>`).join("")}</main>`+nav("home");
 } else if(st&&p.length==4){
  const gr=st.grades[p[2]],[gi,si]=p[3].split("-"),sub=gr.groups[gi].s[si],key=[st.id,p[2],p[3]].join("|"),f=fav.includes(key);
  h=bar(sub.n,`#/s/${st.id}/${p[2]}`,gr.n+" · "+TERM)+`<main>${sub.note?`<p class="note">${sub.note}</p>`:""}<a class="book" href="${LIB}" target="_blank" rel="noopener">📚 الكتاب المدرسي الرسمي<small>المكتبة الإلكترونية لوزارة التربية والتعليم (${TERM})</small></a><button class="fav" onclick="tf('${key}')">${f?"⭐ في المفضلة":"☆ أضف للمفضلة"}</button><h3>محتوى المنصة</h3><div class="list">${KINDS.map(k=>`<div class="row dis"><span>${k[0]} ${k[1]}</span><em>بانتظار المحتوى</em></div>`).join("")}</div></main>`+nav("home");
 } else if(p[0]=="search"){
  h=bar("بحث")+`<main><input id="q" placeholder="ابحث عن مادة أو صف..." oninput="srch(this.value)"><div id="res" class="list"></div></main>`+nav("search");
 } else if(p[0]=="fav"){
  const it=fav.map(k=>{const[a,b,c]=k.split("|");const s=STAGES.find(x=>x.id==a);if(!s)return"";const gr=s.grades[b];if(!gr)return"";const[gi,si]=c.split("-");const sb=gr.groups[gi]&&gr.groups[gi].s[si];return sb?`<a class="row" href="#/s/${a}/${b}/${c}"><span>${sb.n} · ${gr.n}</span><i>‹</i></a>`:""}).join("");
  h=bar("المفضلة")+`<main class="list">${it||'<p class="empty">لم تضف أي مادة بعد</p>'}</main>`+nav("fav");
 }
 $.innerHTML=h;scrollTo(0,0);
}
function tf(k){const i=fav.indexOf(k);i<0?fav.push(k):fav.splice(i,1);localStorage.setItem("fav2",JSON.stringify(fav));route()}
function srch(v){v=v.trim();const out=[];if(v)STAGES.forEach(s=>s.grades.forEach((gr,b)=>gr.groups.forEach((G,gi)=>G.s.forEach((x,si)=>{if((x.n+" "+gr.n+" "+s.name).includes(v)&&out.length<40)out.push(`<a class="row" href="#/s/${s.id}/${b}/${gi}-${si}"><span>${x.n} · ${gr.n}</span><i>‹</i></a>`)}))));document.getElementById("res").innerHTML=out.join("")||(v?'<p class="empty">لا توجد نتائج</p>':"")}
addEventListener("hashchange",route);route();
if("serviceWorker"in navigator)navigator.serviceWorker.register("sw.js");
