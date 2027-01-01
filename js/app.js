const main=document.getElementById('main'),nav=document.getElementById('nav'),search=document.getElementById('search');
const href=(s,p)=>`#/${s.id}${p?'/'+p.id:''}`;
// Հիշողությունը կարող է արգելված լինել (private mode), այդ դեպքում կայքը աշխատում է առանց դրա
const store={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
const done=new Set((store.get('done')||'').split(',').filter(Boolean));
const flat=SITE.flatMap(s=>s.pages.map(p=>({s,p,key:s.id+'/'+p.id,text:(p.title+' '+p.html.replace(/<[^>]+>/g,' ')+(p.id==='all'?DICT.join(' '):'')).toLowerCase()})));

const likes=new Set((store.get('likes')||'').split(',').filter(Boolean));
document.getElementById('back').onclick=()=>history.back();
document.getElementById('share').onclick=async e=>{const d={title:document.title,url:location.href};try{if(navigator.share)await navigator.share(d);else{await navigator.clipboard.writeText(d.url);e.target.textContent='✓';setTimeout(()=>e.target.textContent='↪️',1500)}}catch(x){}};
// միայն ցերեկ և գիշեր
const tb=document.getElementById('theme');
const theme=t=>{document.documentElement.dataset.theme=t;tb.textContent=t==='dark'?'☀️':'🌙';tb.setAttribute('aria-label',t==='dark'?'Ցերեկային տեսք':'Գիշերային տեսք');const m=document.querySelector('meta[name=theme-color]');if(m)m.content=t==='dark'?'#18261d':'#ffffff'};
const saved=store.get('theme');
theme(saved==='dark'||saved==='light'?saved:(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light'));
tb.onclick=()=>{const t=document.documentElement.dataset.theme==='dark'?'light':'dark';theme(t);store.set('theme',t)};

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
// «Հետ» գնալիս որոնումն ու բացված խմբերը չեն կորում
const ui={groups:new Set(),q:''};
function render(){
  const [,sid,pid]=location.hash.split('/');
  const s=SITE.find(x=>x.id===sid),p=s&&(s.pages.find(x=>x.id===pid)||(s.pages.length===1?s.pages[0]:null));
  nav.innerHTML='<a href="#/">🏠 Գլխավոր</a>'+SITE.map(x=>`<a href="${href(x)}" class="${x===s&&!p?'on':''}">${x.icon} ${x.title}</a>`+(x===s&&x.pages.length>1?x.pages.map(y=>`<a class="sub ${y===p?'on':''} ${done.has(x.id+'/'+y.id)?'done':''}" href="${href(x,y)}">${y.title}</a>`).join(''):'')).join('');
  nav.classList.remove('open');search.value='';
  if(!location.hash.slice(2)&&ui.q){search.value=ui.q;search.oninput();return}
  if(sid==='liked'){
    main.innerHTML='<h1>👍 Հավանած էջերը</h1>'+(flat.filter(x=>likes.has(x.key)).map(x=>`<a class="card" style="display:block" href="${href(x.s,x.p)}">${x.p.title}</a>`).join('')||'<p>Դեռ չկան։ Էջի ներքևում սեղմեք «Հավանել»։</p>');
  }else if(!s){
    const G=[['🔧','Վերանորոգում',['diag','board','guides','os','work','qa']],['🎓','Ուսուցում',['safety','basics','struct','comp','schemes','pro','learn','interactive','exam']],['🛒','Գնումներ',['buy','shoptools','shopparts','tools']],['📚','Տեղեկատու',['tips','models','ref','dict','app','sources']]];
    const big=[['#/interactive/tree','🩺','Ախտորոշել'],['#/models/find','📱','Մոդելներ'],['#/schemes','🗺️','Սխեմաներ'],['#/shopparts','📦','Զապչաստ'],['#/buy/how','🛒','Որտեղ գնել'],['#/work/card','🗂️','Իմ քարտերը']];
    main.innerHTML=`<div class="home"><div id="askbox"></div>
    <div class="tiles">${big.map(([h,i,t])=>`<a class="tile" href="${h}"><span>${i}</span>${t}</a>`).join('')}</div>
    <h2>Բոլոր բաժինները</h2>${G.map(([i,t,ids])=>`<details class="group"><summary><span>${i}</span>${t}<small>${ids.length}</small></summary>${ids.map(id=>SITE.find(x=>x.id===id)).filter(Boolean).map(x=>`<a href="${href(x)}"><span>${x.icon}</span>${x.title}</a>`).join('')}</details>`).join('')}
    <p class="links"><a href="#/liked">👍 Հավանած (${likes.size})</a><a href="#/learn/progress">📈 Իմ առաջընթացը</a></p><p class="vcard"><button id="update">🔄 Թարմացնել հավելվածը</button></p></div>`;
    askBox(main.querySelector('#askbox'));
    main.querySelectorAll('details.group').forEach((d,i)=>{d.open=ui.groups.has(i);d.ontoggle=()=>d.open?ui.groups.add(i):ui.groups.delete(i)});
    main.querySelector('#update').onclick=async e=>{e.target.textContent='Թարմացվում է…';try{const files=['./',...[...document.querySelectorAll('script[src],link[rel=stylesheet]')].map(x=>x.src||x.href)];await Promise.all(files.map(u=>fetch(u,{cache:'reload'})))}catch(x){}location.replace(location.pathname+'?t='+Date.now()+'#/')};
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
  const q=search.value.trim().toLowerCase();ui.q=location.hash.slice(2)?'':search.value;if(!q){render();return}
  if(!window.MODELS)loadModels().then(()=>{if(search.value.trim())search.oninput()});
  const alt=(window.SYN||{})[q]||q,r=flat.filter(x=>x.text.includes(q)||x.text.includes(alt)),m=window.MODELS?modelSearch(MODELS,q).slice(0,8):[];
  main.innerHTML=`<h1>Որոնման արդյունք (${r.length})</h1>`+(r.map(x=>`<a class="card" style="display:block;text-decoration:none" href="${href(x.s,x.p)}"><b>${x.p.title}</b> <small class="cap">${x.s.title}</small></a>`).join('')||'<p>Էջերում ոչինչ չգտնվեց։</p>')+(m.length?`<h2>Մոդելներ</h2><p>${m.map(x=>x[0].replace(/</g,'&lt;')).join(' · ')}</p><p><a href="#/models/find">Բացել մոդելների որոնիչը →</a></p>`:'');
};
addEventListener('keydown',e=>{if(e.key==='/'&&!/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)){e.preventDefault();search.focus()}});
const menuBtn=document.getElementById('menuBtn');
menuBtn.onclick=()=>nav.classList.toggle('open');
addEventListener('click',e=>{if(!nav.contains(e.target)&&!menuBtn.contains(e.target))nav.classList.remove('open')});
// նույն հասցեի հղումը սեղմելիս hashchange չի լինում, ուստի էջը նորից ենք կառուցում
addEventListener('click',e=>{const x=e.target.closest('a[href^="#"]');if(!x)return;const h=x.getAttribute('href');if(h==='#/')ui.q='';if(h===(location.hash||'#/')){e.preventDefault();ui.q='';render()}});
addEventListener('hashchange',render);
render();
