// Մոդելների որոնիչ (տվյալները՝ models.js, Wikidata CC0)
// որոնում անունով և ապրանքանիշով. 2՝ բոլոր բառերը լրիվ համընկնում են, 1՝ բառի սկիզբը, 0՝ չկա
const WORDS={'айфон':'iphone','самсунг':'samsung','галакси':'galaxy','редми':'redmi','ксиаоми':'xiaomi','сяоми':'xiaomi','поко':'poco','хонор':'honor','хуавей':'huawei','мото':'moto','пиксель':'pixel','плюс':'plus','про':'pro','макс':'max','ультра':'ultra','ноут':'note','այֆոն':'iphone','սամսունգ':'samsung','ռեդմի':'redmi','քսիաոմի':'xiaomi','պոկո':'poco','հոնոր':'honor','պլյուս':'plus','պրո':'pro','մաքս':'max','ուլտրա':'ultra'};
const modelWords=t=>t.toLowerCase().replace(/\+/g,' plus ').replace(/[\p{L}]+/gu,w=>WORDS[w]||w).replace(/galaxy/g,' ').split(/[\s(),\/]+/).filter(Boolean);
function modelMatch(m,q){
  // «s 21» → «s21»
  const want=modelWords(q).reduce((r,w)=>{if(/^\d/.test(w)&&r.length&&/^\p{L}$/u.test(r[r.length-1]))r[r.length-1]+=w;else r.push(w);return r},[]);
  const have=modelWords((/^(Redmi|POCO)$/.test(m[1])?'Xiaomi ':'')+m[1]+' '+m[0]);
  // հնարավոր սկիզբներ՝ ամեն բառ և տառից թվի անցում (s21 → 21)
  const from=have.flatMap((w,i)=>{const rest=have.slice(i).join(''),k=w.search(/(?<=\p{L})\d/u);return k>0?[[w,rest],[w.slice(k),rest.slice(k)]]:[[w,rest]]});
  let score=2;
  for(const w of want){
    if(from.some(([word,rest])=>word===w||word.replace(/^\p{L}+/u,'')===w)){continue}
    // մեկ տառը՝ միայն ամբողջ բառ. թվով վերջացողից հետո ուրիշ թիվ չլինի (s21 ≠ S211)
    if(w.length<2||!from.some(([,rest])=>rest.startsWith(w)&&!(/\d$/.test(w)&&/^\d/.test(rest.slice(w.length)))))return 0;
    score=1;
  }
  return want.length?score:1;
}
const modelSearch=(list,q)=>list.map(m=>[modelMatch(m,q),m]).filter(x=>x[0]).sort((a,b)=>b[0]-a[0]||(b[1][2]||0)-(a[1][2]||0)||a[1][0].localeCompare(b[1][0])).map(x=>x[1]);
SITE.find(s=>s.id==='models').pages.unshift({id:'find',title:'🔎 Բոլոր մոդելները',html:'<div data-tool="models"></div>'});
TOOLS.models=el=>{
  const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
  if(!window.MODELS){el.innerHTML='<p>Մոդելների բազան բեռնվում է…</p>';loadModels().then(()=>window.MODELS?TOOLS.models(el):el.innerHTML='<p>Մոդելների բազան չբեռնվեց։ Թարմացրեք էջը։</p>');return}
  const brands=[...new Set(MODELS.map(m=>m[1]))].sort();
  const PAGE={Samsung:'samsung',Apple:'apple',Xiaomi:'xiaomi',POCO:'xiaomi',Redmi:'redmi',Huawei:'huawei',Honor:'honor',Motorola:'moto',Google:'pixel',Oppo:'other',Vivo:'other',Realme:'other',OnePlus:'other',Tecno:'other',Infinix:'other'};
  el.innerHTML=`<div class="filters"><input type="search" placeholder="Մոդել, օր. Galaxy S21, iPhone 13…"><select><option value="">Բոլոր ապրանքանիշերը (${MODELS.length})</option>${brands.map(b=>`<option value="${esc(b)}">${esc(b)} (${MODELS.filter(m=>m[1]===b).length})</option>`).join('')}</select></div><p class="cap"></p><div class="grid"></div><p><button class="more">Ցույց տալ ավելին</button></p><p class="cap">Տվյալները՝ <a href="https://www.wikidata.org" target="_blank" rel="noopener">Wikidata</a> (CC0), նկարները՝ Wikimedia Commons։ Ցանկը թերի է։ Որոնումը անունով է. model number-ով (SM-…, A2633) որոնում չկա։</p>`;
  const [inp,sel]=el.querySelectorAll('input,select'),grid=el.querySelector('.grid'),more=el.querySelector('.more');let n=24;
  const draw=()=>{
    const q=inp.value.trim(),r=modelSearch(MODELS.filter(m=>!sel.value||m[1]===sel.value),q);
    el.querySelector('.cap').textContent=`Գտնվեց՝ ${r.length}`;more.hidden=r.length<=n;
    grid.innerHTML=r.slice(0,n).map(([name,b,y,soc,img])=>{const u=encodeURIComponent(name);return `<div class="card model">${img?`<a href="${esc(img)}" target="_blank" rel="noopener"><img loading="lazy" src="${esc(img)}?width=240" alt="${esc(name)}"></a>`:'<div class="ph">📱</div>'}<b>${esc(name)}</b><small>${esc(b)}${y?' · '+y:''}${soc?'<br>'+esc(soc):''}</small><span><a target="_blank" rel="noopener" href="https://www.ifixit.com/Search?query=${u}">Վերանորոգում</a> · <a target="_blank" rel="noopener" href="https://www.gsmarena.com/res.php3?sSearch=${u}">Բնութագիր</a>${PAGE[b]?` · <a href="#/models/${PAGE[b]}">Կոդեր</a>`:''}</span></div>`}).join('');
  };
  inp.oninput=sel.onchange=()=>{n=24;draw()};more.onclick=()=>{n+=48;draw()};draw();
};

// մեծ ֆայլը բեռնվում է միայն երբ պետք է, որ կայքը արագ բացվի
let modelsLoading;
function loadModels(){return modelsLoading||(modelsLoading=new Promise(done=>{const x=document.createElement('script');x.src='js/models.js?v=20270107';x.onload=done;x.onerror=()=>{modelsLoading=null;x.remove();done()};document.body.appendChild(x)}))}
