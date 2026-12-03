const $=document.getElementById("app");
const fav=JSON.parse(localStorage.getItem("fav")||"[]");
const esc=s=>s.replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
function head(title,back){return `<header style="background:var(--c,#0f766e)">${back?`<a class="back" href="${back}" aria-label="رجوع">‹</a>`:""}<h1>${title}</h1></header>`}
function nav(a){return `<nav><a class="${a=='home'?'on':''}" href="#/">🏠<span>الرئيسية</span></a><a class="${a=='search'?'on':''}" href="#/search">🔍<span>بحث</span></a><a class="${a=='fav'?'on':''}" href="#/fav">⭐<span>المفضلة</span></a></nav>`}
function route(){
 const p=location.hash.replace(/^#\/?/,"").split("/").filter(Boolean).map(decodeURIComponent);
 document.documentElement.style.removeProperty("--c");
 let h="";
 if(!p.length){
  h=head("منصتي")+`<main><div class="hero"><h2>كل ما يخص التعليم في مكان واحد</h2><p>اختر المرحلة الدراسية للبدء</p></div><div class="grid">${STAGES.map(s=>`<a class="card" style="--c:${s.color}" href="#/s/${s.id}"><b>${s.icon}</b><strong>${s.name}</strong><small>${s.grades.length} ${s.grades.length>2?"صفوف":"مستويات"}</small></a>`).join("")}</div></main>`+nav("home");
 } else if(p[0]=="s"&&p.length==2){
  const s=STAGES.find(x=>x.id==p[1]);document.documentElement.style.setProperty("--c",s.color);
  h=head(s.name,"#/")+`<main class="list">${s.grades.map((g,i)=>`<a class="row" href="#/s/${s.id}/${i}"><span>${g}</span><i>‹</i></a>`).join("")}</main>`+nav("home");
 } else if(p[0]=="s"&&p.length==3){
  const s=STAGES.find(x=>x.id==p[1]),g=s.grades[p[2]];document.documentElement.style.setProperty("--c",s.color);
  h=head(g,"#/s/"+s.id)+`<main><p class="crumb">${s.name} › المواد الدراسية</p><div class="grid">${s.subjects.map((x,i)=>`<a class="card sm" href="#/s/${s.id}/${p[2]}/${i}"><strong>${x}</strong></a>`).join("")}</div></main>`+nav("home");
 } else if(p[0]=="s"&&p.length==4){
  const s=STAGES.find(x=>x.id==p[1]),g=s.grades[p[2]],sub=s.subjects[p[3]],key=[s.id,p[2],p[3]].join("-"),f=fav.includes(key);
  document.documentElement.style.setProperty("--c",s.color);
  h=head(sub,`#/s/${s.id}/${p[2]}`)+`<main><p class="crumb">${s.name} › ${g}</p><button class="fav" onclick="tf('${key}')">${f?"⭐ في المفضلة":"☆ أضف للمفضلة"}</button><div class="list">${KINDS.map(k=>`<div class="row dis"><span>${k[0]} ${k[1]}</span><em>قريبًا</em></div>`).join("")}</div></main>`+nav("home");
 } else if(p[0]=="search"){
  h=head("بحث")+`<main><input id="q" placeholder="ابحث عن مادة أو صف..." oninput="srch(this.value)"><div id="res" class="list"></div></main>`+nav("search");
 } else if(p[0]=="fav"){
  const items=fav.map(k=>{const[a,b,c]=k.split("-");const s=STAGES.find(x=>x.id==a);return `<a class="row" href="#/s/${a}/${b}/${c}"><span>${s.subjects[c]} · ${s.grades[b]}</span><i>‹</i></a>`}).join("");
  h=head("المفضلة")+`<main class="list">${items||'<p class="empty">لم تضف أي مادة بعد</p>'}</main>`+nav("fav");
 }
 $.innerHTML=h;scrollTo(0,0);
}
function tf(k){const i=fav.indexOf(k);i<0?fav.push(k):fav.splice(i,1);localStorage.setItem("fav",JSON.stringify(fav));route()}
function srch(v){v=v.trim();const out=[];if(v)STAGES.forEach(s=>{s.grades.forEach((g,gi)=>s.subjects.forEach((x,si)=>{if((x+" "+g+" "+s.name).includes(v)&&out.length<40)out.push(`<a class="row" href="#/s/${s.id}/${gi}/${si}"><span>${x} · ${g}</span><i>‹</i></a>`)}))});document.getElementById("res").innerHTML=out.join("")||(v?'<p class="empty">لا توجد نتائج</p>':"")}
addEventListener("hashchange",route);route();
if("serviceWorker"in navigator)navigator.serviceWorker.register("sw.js");
