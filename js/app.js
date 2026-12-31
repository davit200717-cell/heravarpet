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
  if(sid==='liked'){
    main.innerHTML='<h1>👍 Հավանած էջերը</h1>'+(flat.filter(x=>likes.has(x.key)).map(x=>`<a class="card" style="display:block" href="${href(x.s,x.p)}">${x.p.title}</a>`).join('')||'<p>Դեռ չկան։ Էջի ներքևում սեղմեք «Հավանել»։</p>');
  }else if(!s){
    const n=flat.filter(x=>done.has(x.key)).length;
    const G=[['🔧 Վերանորոգել',['diag','board','guides','os','qa']],['🎓 Սովորել',['safety','basics','struct','comp','schemes','pro','exam','interactive']],['🛒 Գնել',['buy','shoptools','shopparts','tools']],['📚 Տեղեկատու',['models','dict','app','sources']]];
    const big=[['#/interactive/tree','🩺','Ախտորոշել'],['#/models/find','📱','Մոդելներ'],['#/shopparts','📦','Զապչաստ'],['#/buy','📍','Որտեղ գնել'],['#/shoptools','🧰','Գործիքներ'],['#/schemes','🗺️','Սխեմաներ'],['#/exam','🎓','Թեստ'],['#/safety','⚠️','Անվտանգություն'],['#/dict','📖','Բառարան']];
    main.innerHTML=`<div class="hero"><h1>Ի՞նչ ենք վերանորոգում այսօր</h1><p>Հարցրեք, ախտորոշեք կամ գտեք ձեր մոդելը</p><div id="askbox"></div></div>
    <div class="stats"><a href="#/liked">👍 <b>${likes.size}</b><small>Հավանած</small></a><a href="#/exam">🎓 <b>${n}</b><small>Ուսումնասիրած</small></a></div>
    <div class="daily"><b>🌿 Օրվա խորհուրդը</b><p>${TIPS[Math.floor(Date.now()/864e5)%TIPS.length]}</p></div>
    <div class="tiles">${big.map(([h,i,t],k)=>`<a class="tile c${k}" href="${h}"><span>${i}</span>${t}</a>`).join('')}</div>
    <p class="cap">Ուսումնասիրված է ${n} էջ ${flat.length}-ից</p><div class="bar"><i style="width:${100*n/flat.length}%"></i></div>
    ${G.map(([t,ids],k)=>`<h2>${t}</h2><div class="grid g${k}">${ids.map(id=>SITE.find(x=>x.id===id)).filter(Boolean).map(x=>`<a class="card sec" href="${href(x)}"><span class="ico">${x.icon}</span><span><b>${x.title}</b><small>${x.intro}</small></span></a>`).join('')}</div>`).join('')}`;
    askBox(main.querySelector('#askbox'));
  }else if(!p){
    main.innerHTML=`<h1>${s.icon} ${s.title}</h1><p>${s.intro}</p><div class="grid">${s.pages.map(y=>`<a class="card" href="${href(s,y)}"><b>${y.title}</b>${done.has(s.id+'/'+y.id)?' <span class="ok">✓</span>':''}</a>`).join('')}</div>`;
  }else{
    const k=flat.findIndex(x=>x.p===p),a=flat[k-1],b=flat[k+1],key=flat[k].key;
    main.innerHTML=`<p><a href="${href(s)}">‹ ${s.title}</a></p><h1>${p.title}</h1>${p.html}<p><button id="mark" class="${done.has(key)?'on':''}">✓ Ուսումնասիրեցի</button> <button id="like" class="${likes.has(key)?'on':''}">👍 Հավանել</button></p><div class="pager"><span>${a?`<a href="${href(a.s,a.p)}">← ${a.p.title}</a>`:''}</span><span>${b?`<a href="${href(b.s,b.p)}">${b.p.title} →</a>`:''}</span></div>`;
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
