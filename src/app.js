/* ============================================================
   Portfolio logic — camera journey, language, theme, cases.
   ------------------------------------------------------------
   HOW IT WORKS:
   - render() builds the whole world from content.js (T[lang]).
     Switching language re-renders; switching theme only
     toggles body.dark (CSS variables do the rest).
   - The page is 1100vh tall; scroll progress drives a camera
     along `path`: center -> right -> left -> up -> down ->
     center. Each segment dwells 45% (rest) then glides.
   - Camera position is lerped every frame (inertia), so it
     floats after the scroll instead of locking to it.
   - localStorage is wrapped in try/catch: in sandboxed
     previews it can throw, and that must never break the site.
   TO EDIT: area positions = `path` + the el(...) coordinates
   in render() (vw/vh from center). Keep them in sync.
   ============================================================ */
const store={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
let lang=store.get('pf-lang')||'en';
const world=document.getElementById('world');
function el(html,x,y,r,cls,style){const d=document.createElement('div');d.className=cls||'item';
 d.style.left=x+'vw';d.style.top=y+'vh';d.style.setProperty('--r',(r||0)+'deg');
 if(style)d.style.cssText+=style; d.innerHTML=html; world.appendChild(d); return d}
function render(){
 const t=T[lang]; world.innerHTML='';
 document.documentElement.lang=lang; document.documentElement.dir=t.dir;
 document.getElementById('logo').textContent=t.logo;
 document.getElementById('langBtn').textContent=t.langBtn;
 document.getElementById('themeBtn').textContent=document.body.classList.contains('dark')?t.light:t.dark;
 [[-30,-35,-18,90,26],[45,30,-24,80,20],[-60,45,-14,70,18],[20,-70,-20,75,16]].forEach(a=>el('',a[0],a[1],a[2],'item band',`width:${a[3]}vw;height:${a[4]}vh`));
 for(let i=0;i<70;i++){const x=Math.random()*280-140,y=Math.random()*280-140;
  el('',x,y,-18,'streak',`width:${8+Math.random()*26}px;animation-duration:${6+Math.random()*7}s;opacity:${.2+Math.random()*.5}`)}
 const wave=w=>`<svg class="waves" width="${w}" height="220" viewBox="0 0 600 220" fill="none">${[0,1,2,3,4].map(i=>`<path d="M0 ${40+i*36} C 120 ${5+i*36}, 240 ${75+i*36}, 360 ${40+i*36} S 540 ${5+i*36}, 600 ${40+i*36}" stroke-width="1.4" opacity="${.55-i*.09}"/>`).join('')}</svg>`;
 [[-45,-55,640],[55,58,560],[-70,18,480],[70,-22,520],[0,82,600],[5,-88,600]].forEach(a=>el(wave(a[2]),a[0],a[1],-4));
 [['HCI',-52,-34,120],['UX',58,44,110]].forEach(a=>el(a[0],a[1],a[2],-5,'item bigword',`font-size:${a[3]}px`));
 [['تجربة',-38,-42,26],['بحث',48,38,20],['تصميم',-58,52,22],['إنسان',62,-48,24]].forEach(a=>el(a[0],a[1],a[2],-4,'item word',`font-size:${a[3]}px`));
 const chipPos=[[52,-26],[-55,-20],[40,55],[-45,30],[18,-58],[-25,62]];
 t.floatChips.forEach((c,i)=>el(`<span class="chip">${c}</span>`,chipPos[i][0],chipPos[i][1],i%2?4:-4));
 el('',3,4,-2,'item frame-deco','width:min(720px,92vw);height:520px');
 el('',-3,-4,1.5,'item frame-deco','width:min(720px,92vw);height:520px;opacity:.6');
 el(`<div id="hub" class="glass"><div class="accent-name">${t.accentName}</div><h1>${t.name}</h1><p>${t.bio}</p>
  <div>${t.chips.map(c=>`<span class="chip">${c}</span>`).join('')}</div>
  <div class="links"><a href="https://www.linkedin.com/in/mohammadangawi" target="_blank">LinkedIn</a><a href="https://www.behance.net/mohammadangawi" target="_blank">Behance</a><a href="https://x.com/mttangawi" target="_blank">X</a></div>
  <div class="hint">${t.hint}</div></div>`,0,0,0);
 PROJECTS.forEach((pr,i)=>{const slot=SLOTS[i%SLOTS.length];
  const c=el(`<div class="cover"><div class="frame"><img src="${pr.cover}" alt="${pr.title.en}"></div><h2>${pr.title[lang]} <span class="alt">${pr.alt[lang]}</span></h2><span class="view">${t.view}</span></div>`,slot[0],slot[1],i%2?2:-2);
  c.onclick=()=>openCase(pr.id)});
 el('',-11,-108,-2,'item frame-deco','width:min(660px,92vw);height:430px');
 el(`<div class="panel glass"><h2>${t.achTitle}</h2><div class="ach">${t.ach.map(a=>`<div>${a[0]}<small>${a[1]}</small></div>`).join('')}</div></div>`,-14,-112,-1);
 el(`<div class="panel glass"><h2>${t.toolsTitle}</h2><div>${t.tiles.map(x=>`<span class="tile">${x}</span>`).join('')}</div><p class="skills">${t.skills}</p></div>`,18,112,1);
}
const SLOTS=[[112,-8],[-112,10],[112,42],[-112,-42],[150,18],[-150,-18]];
const path=[[0,0],...PROJECTS.map((_,i)=>SLOTS[i%SLOTS.length]),[-14,-112],[18,112],[0,0]];
function stopLabel(i){const w=T[lang].where;
 if(i===0)return w.center;
 if(i<=PROJECTS.length)return PROJECTS[i-1].title[lang];
 if(i===PROJECTS.length+1)return w.ach;
 if(i===PROJECTS.length+2)return w.tools;
 return w.end}
let cx=0,cy=0,tx=0,ty=0,scale=1;
const where=document.getElementById('where'),fill=document.getElementById('fill');
const smooth=t=>t*t*(3-2*t);
function loop(){
 const max=document.body.scrollHeight-innerHeight;
 const p=Math.min(1,Math.max(0,scrollY/max));
 fill.style.height=(p*100)+'%';
 const seg=p*(path.length-1),i=Math.min(path.length-2,Math.floor(seg));
 let t=seg-i; t=t<0.45?0:smooth((t-0.45)/0.55);
 tx=path[i][0]+(path[i+1][0]-path[i][0])*t;
 ty=path[i][1]+(path[i+1][1]-path[i][1])*t;
 scale=1-Math.sin(t*Math.PI)*0.07;
 where.textContent=stopLabel(t<0.5?i:i+1);
 cx+=(tx-cx)*0.045; cy+=(ty-cy)*0.045;
 world.style.transform=`translate(${-cx}vw,${-cy}vh) scale(${scale})`;
 requestAnimationFrame(loop);
}
const caseEl=document.getElementById('case'),caseInner=document.getElementById('caseInner');
function openCase(id){const pr=PROJECTS.find(x=>x.id===id);caseInner.innerHTML=pr.case[lang];caseEl.scrollTop=0;caseEl.classList.add('open');document.body.classList.add('locked')}
document.getElementById('close').onclick=()=>{caseEl.classList.remove('open');document.body.classList.remove('locked')};
addEventListener('keydown',e=>{if(e.key==='Escape')document.getElementById('close').click()});
document.getElementById('langBtn').onclick=()=>{lang=lang==='ar'?'en':'ar';store.set('pf-lang',lang);render()};
document.getElementById('themeBtn').onclick=()=>{document.body.classList.toggle('dark');
 store.set('pf-theme',document.body.classList.contains('dark')?'dark':'light');render()};
if(store.get('pf-theme')==='dark')document.body.classList.add('dark');
render(); loop();
