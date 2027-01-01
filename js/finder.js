// Մոդելների որոնիչ (տվյալները՝ models.js, Wikidata CC0)
SITE.find(s=>s.id==='models').pages.unshift({id:'find',title:'🔎 Բոլոր մոդելները',html:'<div data-tool="models"></div>'});
TOOLS.models=el=>{
  const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
  if(!window.MODELS){el.innerHTML='<p>Մոդելների բազան բեռնվում է…</p>';loadModels().then(()=>window.MODELS?TOOLS.models(el):el.innerHTML='<p>Մոդելների բազան չբեռնվեց։ Թարմացրեք էջը։</p>');return}
  const brands=[...new Set(MODELS.map(m=>m[1]))].sort();
  const PAGE={Samsung:'samsung',Apple:'apple',Xiaomi:'xiaomi',POCO:'xiaomi',Redmi:'redmi',Huawei:'huawei',Honor:'honor',Motorola:'moto',Google:'pixel'};
  el.innerHTML=`<div class="filters"><input type="search" placeholder="Մոդել, օր. Galaxy S21, iPhone 13…"><select><option value="">Բոլոր ապրանքանիշերը (${MODELS.length})</option>${brands.map(b=>`<option value="${esc(b)}">${esc(b)} (${MODELS.filter(m=>m[1]===b).length})</option>`).join('')}</select></div><p class="cap"></p><div class="grid"></div><p><button class="more">Ցույց տալ ավելին</button></p><p class="cap">Տվյալները՝ <a href="https://www.wikidata.org" target="_blank" rel="noopener">Wikidata</a> (CC0), նկարները՝ Wikimedia Commons։ Ցանկը կարող է թերի լինել։</p>`;
  const [inp,sel]=el.querySelectorAll('input,select'),grid=el.querySelector('.grid'),more=el.querySelector('.more');let n=24;
  const draw=()=>{
    const q=inp.value.trim().toLowerCase(),r=MODELS.filter(m=>(!sel.value||m[1]===sel.value)&&m[0].toLowerCase().includes(q)).sort((a,b)=>(b[2]||0)-(a[2]||0)||a[0].localeCompare(b[0]));
    el.querySelector('.cap').textContent=`Գտնվեց՝ ${r.length}`;more.hidden=r.length<=n;
    grid.innerHTML=r.slice(0,n).map(([name,b,y,soc,img])=>{const u=encodeURIComponent(name);return `<div class="card model">${img?`<a href="${esc(img)}" target="_blank" rel="noopener"><img loading="lazy" src="${esc(img)}?width=240" alt="${esc(name)}"></a>`:'<div class="ph">📱</div>'}<b>${esc(name)}</b><small>${esc(b)}${y?' · '+y:''}${soc?'<br>'+esc(soc):''}</small><span><a target="_blank" rel="noopener" href="https://www.ifixit.com/Search?query=${u}">Վերանորոգում</a> · <a target="_blank" rel="noopener" href="https://www.gsmarena.com/res.php3?sSearch=${u}">Բնութագիր</a>${PAGE[b]?` · <a href="#/models/${PAGE[b]}">Կոդեր</a>`:''}</span></div>`}).join('');
  };
  inp.oninput=sel.onchange=()=>{n=24;draw()};more.onclick=()=>{n+=48;draw()};draw();
};

// մեծ ֆայլը բեռնվում է միայն երբ պետք է, որ կայքը արագ բացվի
let modelsLoading;
function loadModels(){return modelsLoading||(modelsLoading=new Promise(done=>{const x=document.createElement('script');x.src='js/models.js?v=20270105';x.onload=done;x.onerror=()=>{modelsLoading=null;x.remove();done()};document.body.appendChild(x)}))}
