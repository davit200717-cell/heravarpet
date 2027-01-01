const main=document.getElementById('main'),nav=document.getElementById('nav'),search=document.getElementById('search');
const href=(s,p)=>`#/${s.id}${p?'/'+p.id:''}`;
// Հիշողությունը կարող է արգելված լինել (private mode), այդ դեպքում կայքը աշխատում է առանց դրա
const store={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
const done=new Set((store.get('done')||'').split(',').filter(Boolean));
const flat=SITE.flatMap(s=>s.pages.map(p=>({s,p,key:s.id+'/'+p.id,text:(p.title+' '+p.html.replace(/<[^>]+>/g,' ')+(p.id==='all'?DICT.join(' '):'')).toLowerCase()})));

const likes=new Set((store.get('likes')||'').split(',').filter(Boolean));
const TIPS=['Բացելուց առաջ գրանցեք, թե ինչն է աշխատում։','Նախ անջատեք մարտկոցի կոնեկտորը, հետո մնացածը։','Փքված մարտկոցը մի լիցքավորեք։','Ω և բզզիչ ռեժիմները՝ միայն անջատած պլատայի վրա։','Ջրից հետո մի լիցքավորեք։ Բրինձը չի օգնում։','Պտուտակները դասավորեք ըստ տեղի։','Նոր էկրանը ստուգեք մինչև սոսնձելը։','Հավանական պատճառը դեռ հաստատված անսարքություն չէ։'];
document.getElementById('back').onclick=()=>history.back();
document.getElementById('share').onclick=async e=>{const d={title:document.title,url:location.href};try{if(navigator.share)await navigator.share(d);else{await navigator.clipboard.writeText(d.url);e.target.textContent='✓';setTimeout(()=>e.target.textContent='↪️',1500)}}catch(x){}};
const THEMES=[['light','Կանաչ','#7d9c88'],['carrot','Գազարագույն','#ff9f43'],['brown','Շագանակագույն','#a47551'],['grey','Մոխրագույն','#b9bec6'],['dark','Գիշեր','#1f3d2b']];
const theme=t=>{document.documentElement.dataset.theme=t;const c=THEMES.find(x=>x[0]===t);const m=document.querySelector('meta[name=theme-color]');if(c&&m)m.content=c[2]};
const saved=store.get('theme');
theme(THEMES.some(x=>x[0]===saved)?saved:(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light'));
const tb=document.getElementById('theme'),pal=document.createElement('div');
pal.id='palette';pal.hidden=true;
pal.innerHTML=THEMES.map(([k,n,c])=>`<button data-t="${k}"><i style="background:${c}"></i>${n}</button>`).join('');
document.body.appendChild(pal);
const mark=()=>pal.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.t===document.documentElement.dataset.theme));
tb.onclick=e=>{e.stopPropagation();pal.hidden=!pal.hidden;mark()};
pal.onclick=e=>{const x=e.target.closest('button');if(!x)return;theme(x.dataset.t);store.set('theme',x.dataset.t);mark();pal.hidden=true};
addEventListener('click',e=>{if(!pal.contains(e.target))pal.hidden=true});

function images(){
  main.querySelectorAll('figure[data-img]').forEach(f=>{
    const i=IMAGES[f.dataset.img];if(!i){f.remove();return}
    f.innerHTML=`<img src="${i.u}" alt="${f.dataset.cap}" loading="lazy"><figcaption>${f.dataset.cap} · <a href="${i.p}" target="_blank" rel="noopener">Wikimedia Commons</a>, ${i.a||'հեղինակը էջում'}, ${i.l}</figcaption>`;
  });
}
// ոչ մի էջ դեռ մասնագետի ստուգում չի անցել
function badge(s,p){
  if(['work','app','exam'].includes(s.id)||p.id==='find'||p.id==='progress')return '';
  const src=['docs','sources','shoptools','shopparts','buy'].some(k=>k===s.id||k===p.id);
  return src?'<a class="badge src" href="#/ref/status">աղբյուրով, մասնագետը չի ստուգել</a>':'<a class="badge no" href="#/ref/status">չստուգված</a>';
}
function render(){
  const [,sid,pid]=location.hash.split('/');
  const s=SITE.find(x=>x.id===sid),p=s&&(s.pages.find(x=>x.id===pid)||(s.pages.length===1?s.pages[0]:null));
  nav.innerHTML='<a href="#/">🏠 Գլխավոր</a>'+SITE.map(x=>`<a href="${href(x)}" class="${x===s&&!p?'on':''}">${x.icon} ${x.title}</a>`+(x===s&&x.pages.length>1?x.pages.map(y=>`<a class="sub ${y===p?'on':''} ${done.has(x.id+'/'+y.id)?'done':''}" href="${href(x,y)}">${y.title}</a>`).join(''):'')).join('');
  nav.classList.remove('open');search.value='';
  if(sid==='liked'){
    main.innerHTML='<h1>👍 Հավանած էջերը</h1>'+(flat.filter(x=>likes.has(x.key)).map(x=>`<a class="card" style="display:block" href="${href(x.s,x.p)}">${x.p.title}</a>`).join('')||'<p>Դեռ չկան։ Էջի ներքևում սեղմեք «Հավանել»։</p>');
  }else if(!s){
    const G=[['🔧','Վերանորոգում',['diag','board','guides','os','work','qa']],['🎓','Ուսուցում',['safety','basics','struct','comp','schemes','pro','learn','interactive','exam']],['🛒','Գնումներ',['buy','shoptools','shopparts','tools']],['📚','Տեղեկատու',['models','ref','dict','app','sources']]];
    const big=[['#/interactive/tree','🩺','Ախտորոշել'],['#/models/find','📱','Մոդելներ'],['#/schemes','🗺️','Սխեմաներ'],['#/shopparts','📦','Զապչաստ'],['#/buy/how','🛒','Որտեղ գնել'],['#/work/card','🗂️','Իմ քարտերը']];
    main.innerHTML=`<div class="home"><div id="askbox"></div>
    <div class="tiles">${big.map(([h,i,t])=>`<a class="tile" href="${h}"><span>${i}</span>${t}</a>`).join('')}</div>
    <h2>Բոլոր բաժինները</h2>${G.map(([i,t,ids])=>`<details class="group"><summary><span>${i}</span>${t}<small>${ids.length}</small></summary>${ids.map(id=>SITE.find(x=>x.id===id)).filter(Boolean).map(x=>`<a href="${href(x)}"><span>${x.icon}</span>${x.title}</a>`).join('')}</details>`).join('')}
    <div class="daily"><b>🌿 Օրվա խորհուրդը</b><p>${TIPS[Math.floor(Date.now()/864e5)%TIPS.length]}</p></div>
    <p class="links"><a href="#/liked">👍 Հավանած (${likes.size})</a><a href="#/learn/progress">📈 Իմ առաջընթացը</a></p><p class="vcard"><a href="card.html">💳 Վիզիտկա</a><button id="sendcard">Ուղարկել ↪️</button></p></div>`;
    askBox(main.querySelector('#askbox'));
    main.querySelector('#sendcard').onclick=async e=>{const u=new URL('card.html',location.href).href;try{if(navigator.share)await navigator.share({title:'ՀեռաՎարպետ',url:u});else{await navigator.clipboard.writeText(u);e.target.textContent='✓ Հղումը պատճենվեց'}}catch(x){}};
  }else if(!p){
    main.innerHTML=`<h1>${s.icon} ${s.title}</h1><p>${s.intro}</p><div class="grid">${s.pages.map(y=>`<a class="card" href="${href(s,y)}"><b>${y.title}</b>${done.has(s.id+'/'+y.id)?' <span class="ok">✓</span>':''}</a>`).join('')}</div>`;
  }else{
    const k=flat.findIndex(x=>x.p===p),a=flat[k-1],b=flat[k+1],key=flat[k].key;
    main.innerHTML=`<p><a href="${href(s)}">‹ ${s.title}</a></p><h1>${p.title}</h1><p style="text-align:center">${badge(s,p)}</p>${p.html}<p><button id="mark" class="${done.has(key)?'on':''}">✓ Ուսումնասիրեցի</button> <button id="like" class="${likes.has(key)?'on':''}">👍 Հավանել</button></p><div class="pager"><span>${a?`<a href="${href(a.s,a.p)}">← ${a.p.title}</a>`:''}</span><span>${b?`<a href="${href(b.s,b.p)}">${b.p.title} →</a>`:''}</span></div>`;
    main.querySelector('#mark').onclick=e=>{done.has(key)?done.delete(key):done.add(key);store.set('done',[...done].join(','));e.target.classList.toggle('on')};
    main.querySelector('#like').onclick=e=>{likes.has(key)?likes.delete(key):likes.add(key);store.set('likes',[...likes].join(','));e.target.classList.toggle('on')};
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
