const main=document.getElementById('main'),nav=document.getElementById('nav'),search=document.getElementById('search');
const href=(s,p)=>`#/${s.id}${p?'/'+p.id:''}`;
// Հիշողությունը կարող է արգելված լինել (private mode), այդ դեպքում կայքը աշխատում է առանց դրա
const store={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
const done=new Set((store.get('done')||'').split(',').filter(Boolean));
const flat=SITE.flatMap(s=>s.pages.map(p=>({s,p,key:s.id+'/'+p.id,text:(p.title+' '+p.html.replace(/<[^>]+>/g,' ')+(p.id==='all'?DICT.join(' '):'')).toLowerCase()})));

const theme=t=>document.documentElement.dataset.theme=t;
theme(store.get('theme')||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light'));
document.getElementById('theme').onclick=()=>{const t=document.documentElement.dataset.theme==='dark'?'light':'dark';theme(t);store.set('theme',t)};

function images(){
  main.querySelectorAll('figure[data-img]').forEach(f=>{
    const i=IMAGES[f.dataset.img];if(!i){f.remove();return}
    f.innerHTML=`<img src="${i.u}" alt="${f.dataset.cap}" loading="lazy"><figcaption>${f.dataset.cap} · <a href="${i.p}" target="_blank" rel="noopener">Wikimedia Commons</a>, ${i.a||'հեղինակը էջում'}, ${i.l}</figcaption>`;
  });
}
function render(){
  const [,sid,pid]=location.hash.split('/');
  const s=SITE.find(x=>x.id===sid),p=s&&(s.pages.find(x=>x.id===pid)||(s.pages.length===1?s.pages[0]:null));
  nav.innerHTML='<a href="#/">🏠 Գլխավոր</a>'+SITE.map(x=>`<a href="${href(x)}" class="${x===s&&!p?'on':''}">${x.icon} ${x.title}</a>`+(x===s&&x.pages.length>1?x.pages.map(y=>`<a class="sub ${y===p?'on':''} ${done.has(x.id+'/'+y.id)?'done':''}" href="${href(x,y)}">${y.title}</a>`).join(''):'')).join('');
  nav.classList.remove('open');search.value='';
  if(!s){
    const n=flat.filter(x=>done.has(x.key)).length;
    main.innerHTML=`<div class="hero"><h1>Հեռախոսների ախտորոշում և վերանորոգում</h1>Զրոյից մինչև պրոֆեսիոնալ մակարդակ՝ սխեմաներով, սիմուլյատորով և ${window.MODELS?MODELS.length:''} մոդելի որոնիչով։<br><a href="#/interactive/tree">🩺 Ախտորոշել խնդիրը</a><a href="#/models/find">📱 Գտնել մոդելը</a><a href="#/safety/rules">▶ Սկսել սովորել</a></div>
    <p class="cap">Ուսումնասիրված է ${n} էջ ${flat.length}-ից</p><div class="bar"><i style="width:${100*n/flat.length}%"></i></div><br>
    <div class="grid">${SITE.map(x=>`<a class="card" href="${href(x)}"><div class="ico">${x.icon}</div><h3>${x.title}</h3>${x.intro}</a>`).join('')}</div>`;
  }else if(!p){
    main.innerHTML=`<h1>${s.icon} ${s.title}</h1><p>${s.intro}</p><div class="grid">${s.pages.map(y=>`<a class="card" href="${href(s,y)}"><b>${y.title}</b>${done.has(s.id+'/'+y.id)?' <span class="ok">✓</span>':''}</a>`).join('')}</div>`;
  }else{
    const k=flat.findIndex(x=>x.p===p),a=flat[k-1],b=flat[k+1],key=flat[k].key;
    main.innerHTML=`<p><a href="${href(s)}">‹ ${s.title}</a></p><h1>${p.title}</h1>${p.html}<p><button id="mark" class="${done.has(key)?'on':''}">✓ Ուսումնասիրեցի</button></p><div class="pager"><span>${a?`<a href="${href(a.s,a.p)}">← ${a.p.title}</a>`:''}</span><span>${b?`<a href="${href(b.s,b.p)}">${b.p.title} →</a>`:''}</span></div>`;
    main.querySelector('#mark').onclick=e=>{done.has(key)?done.delete(key):done.add(key);store.set('done',[...done].join(','));e.target.classList.toggle('on')};
    main.querySelectorAll('[data-tool]').forEach(el=>TOOLS[el.dataset.tool](el));
  }
  images();scrollTo(0,0);
}
search.oninput=()=>{
  const q=search.value.trim().toLowerCase();if(!q){render();return}
  const r=flat.filter(x=>x.text.includes(q)),m=(window.MODELS||[]).filter(x=>x[0].toLowerCase().includes(q)).slice(0,8);
  main.innerHTML=`<h1>Որոնման արդյունք (${r.length})</h1>`+(r.map(x=>`<a class="card" style="display:block;text-decoration:none" href="${href(x.s,x.p)}"><b>${x.p.title}</b> <small class="cap">${x.s.title}</small></a>`).join('')||'<p>Էջերում ոչինչ չգտնվեց։</p>')+(m.length?`<h2>Մոդելներ</h2><p>${m.map(x=>x[0].replace(/</g,'&lt;')).join(' · ')}</p><p><a href="#/models/find">Բացել մոդելների որոնիչը →</a></p>`:'');
};
addEventListener('keydown',e=>{if(e.key==='/'&&!/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)){e.preventDefault();search.focus()}});
document.getElementById('menuBtn').onclick=()=>nav.classList.toggle('open');
addEventListener('hashchange',render);
render();
