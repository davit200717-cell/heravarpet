// 20 լրացումներ։ Օգտատիրոջ գրածը պահվում է միայն իր սարքում (localStorage), ոչ մի տեղ չի ուղարկվում։
(function(){
const U='<span class="badge no">չստուգված</span>';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const load=k=>{try{return JSON.parse(localStorage.getItem(k))||[]}catch(e){return []}};
const save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}};
const table=(head,rows)=>`<div class="tw"><table><tr>${head.map(h=>`<th>${h}</th>`).join('')}</tr>${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</table></div>`;
const a=(n,u)=>`<a target="_blank" rel="noopener" href="${u}">${n}</a>`;
const list=x=>`<ul>${x.map(i=>`<li>${i}</li>`).join('')}</ul>`;
const P=(id,title,html)=>({id,title,html});

const TESTS=['Էկրան և սենսոր','Տեսախցիկներ','Խոսափող և բարձրախոս','Wi-Fi և Bluetooth','Բջջային կապ, SIM','Լիցքավորում','Կոճակներ, թրթռիչ','Մատնահետք / Face ID','30 րոպե աշխատանք, տաքացում չկա'];
const FIELDS=[['client','Հաճախորդ (անուն կամ համար)'],['model','Մոդել'],['number','Model number'],['problem','Բողոք'],['look','Արտաքին վիճակ, վնասվածքներ'],['work','Հաստատված պատճառ և կատարված աշխատանք'],['supplier','Դետալ և մատակարար'],['price','Գումար (֏)']];

TOOLS.card=el=>{
  let cards=load('cards');
  // սևագիրը մնում է այս ներդիրում, մինչև քարտը պահվի
  const draft={get(){try{return JSON.parse(sessionStorage.getItem('carddraft'))}catch(e){return null}},set(v){try{v?sessionStorage.setItem('carddraft',JSON.stringify(v)):sessionStorage.removeItem('carddraft')}catch(e){}}};
  let d=draft.get()||{edit:-1,c:{}};d.edit=d.orig?cards.findIndex(x=>JSON.stringify(x)===d.orig):-1;
  const filled=c=>Object.keys(c).some(k=>c[k]);
  const draw=()=>{
    const old=d.edit>=0?cards[d.edit]:null;
    el.innerHTML=`<form class="card form">${old?`<p class="warn">Խմբագրում եք պահված քարտը՝ <b>${esc(old.model||old.problem||'Առանց մոդելի')}</b> (${esc(old.date)})։</p>`:''}${FIELDS.map(([k,n])=>`<label>${n}<input name="${k}" autocomplete="off"${k==='price'?' inputmode="numeric"':''}></label>`).join('')}
    <h3>Ընդունելիս աշխատում է</h3>${TESTS.map((t,i)=>`<label class="chk"><input type="checkbox" name="in${i}"> ${t}</label>`).join('')}
    <h3>Հանձնելիս աշխատում է</h3>${TESTS.map((t,i)=>`<label class="chk"><input type="checkbox" name="out${i}"> ${t}</label>`).join('')}
    <p class="err bad" role="alert"></p><button class="on">${old?'Թարմացնել քարտը':'Պահել քարտը'}</button> <button type="button" class="new">${old?'Չեղարկել / նոր քարտ':'Մաքրել'}</button> <button type="button" class="pr">🖨 Տպել</button></form>
    <h2>Պահված քարտեր (${cards.length})</h2>${cards.map((c,i)=>`<div class="card"><b>${esc(c.model||'Առանց մոդելի')}</b> <small>${esc(c.date)}</small><br>${esc(c.client)} · ${esc(c.problem)}<br><small>Ընդունելիս՝ ${TESTS.filter((t,j)=>c['in'+j]).length}/${TESTS.length}, հանձնելիս՝ ${TESTS.filter((t,j)=>c['out'+j]).length}/${TESTS.length}</small><br><button data-e="${i}">Բացել</button> <button data-d="${i}">Հեռացնել</button></div>`).join('')}`;
    const f=el.querySelector('form');
    [...f.elements].forEach(x=>{if(!x.name)return;if(x.type==='checkbox')x.checked=!!d.c[x.name];else x.value=d.c[x.name]||''});
    const read=()=>Object.fromEntries(new FormData(f));
    let dirty=false;
    f.oninput=()=>{dirty=true;d.c=read();d.dirty=true;draft.set(d)};
    dirty=!!d.dirty;
    const reset=()=>{d={edit:-1,c:{}};draft.set(null)};
    const ask=()=>!dirty||!filled(d.c)||confirm('Չպահված փոփոխությունները կկորչեն։ Շարունակե՞լ։');
    f.onsubmit=e=>{e.preventDefault();const c=read();
      if(!String(c.model||'').trim()&&!String(c.problem||'').trim()){f.querySelector('.err').textContent='Գրեք գոնե մոդելը կամ բողոքը։';return}
      c.date=d.edit>=0?cards[d.edit].date:new Date().toLocaleDateString('hy-AM');
      const next=load('cards'),j=d.orig?next.findIndex(x=>JSON.stringify(x)===d.orig):-1;if(j>=0)next[j]=c;else next.unshift(c);
      if(!save('cards',next)){alert('Չհաջողվեց պահել (գաղտնի ռեժի՞մ)');return}
      cards=next;reset();draw()};
    el.querySelector('.new').onclick=()=>{if(ask()){reset();draw()}};
    el.querySelector('.pr').onclick=()=>print();
    el.querySelectorAll('[data-e]').forEach(b=>b.onclick=()=>{if(!ask())return;const i=+b.dataset.e;d={edit:i,orig:JSON.stringify(cards[i]),c:{...cards[i]}};draft.set(d);draw();el.scrollIntoView()});
    el.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{if(confirm('Հեռացնե՞լ այս քարտը։')){const key=JSON.stringify(cards[+b.dataset.d]),next=load('cards'),j=next.findIndex(x=>JSON.stringify(x)===key);if(j>=0)next.splice(j,1);save('cards',next);cards=next;if(d.orig===key)reset();else d.edit=d.orig?cards.findIndex(x=>JSON.stringify(x)===d.orig):-1;draft.set(filled(d.c)?d:null);draw()}});
  };draw();
};
TOOLS.cost=el=>{
  const F=[['part','Դետալի գին'],['ship','Առաքում և մաքս'],['mat','Ծախսանյութ'],['rent','Այլ ծախս'],['work','Ձեր աշխատանքի գինը'],['war','Երաշխիքի պահուստ %']];
  el.innerHTML=`<div class="card form">${F.map(([k,n])=>`<label>${n}<input type="number" min="0" name="${k}" value="${k==='war'?5:0}"></label>`).join('')}<p class="res"></p></div>`;
  const calc=()=>{const v=k=>Math.max(0,+el.querySelector(`[name=${k}]`).value||0);const cost=v('part')+v('ship')+v('mat')+v('rent'),res=cost*v('war')/100,total=Math.round(cost+v('work')+res);el.querySelector('.res').innerHTML=`Ինքնարժեք՝ <b>${Math.round(cost)}</b> ֏<br>Հաճախորդին՝ <b>${total}</b> ֏<br>Ձեր վաստակը՝ <b>${total-Math.round(cost)}</b> ֏ (ներառյալ պահուստը)`};
  el.oninput=calc;calc();
};
TOOLS.stats=el=>{
  const c=load('cards'),count=k=>Object.entries(c.reduce((m,x)=>{const v=(x[k]||'—').trim()||'—';m[v]=(m[v]||0)+1;return m},Object.create(null))).sort((p,q)=>q[1]-p[1]).slice(0,10).map(([n,v])=>[esc(n),v]);
  el.innerHTML=c.length?`<p>Ձեր ${c.length} քարտի տվյալներով. ընդհանուր գումար՝ ${c.reduce((s,x)=>s+(+String(x.price||'').replace(/\D/g,'')||0),0)} ֏</p><h3>Մոդելներ</h3>${table(['Մոդել','Քանակ'],count('model'))}<h3>Բողոքներ</h3>${table(['Բողոք','Քանակ'],count('problem'))}`:'<p>Դեռ տվյալ չկա։ Լրացրեք <a href="#/work/card">վերանորոգման քարտերը</a>, և վիճակագրությունը կհաշվվի դրանցից։</p>';
};
// խմբագրվող աղյուսակ (համատեղելիություն, մատակարարներ)
const own=(key,cols)=>el=>{
  let rows=load(key);
  const draw=()=>{el.innerHTML=`<form class="card form">${cols.map((c,i)=>`<label>${c}<input name="c${i}" autocomplete="off"></label>`).join('')}<button class="on">Ավելացնել</button></form>${rows.length?table([...cols,''],rows.map((r,i)=>[...cols.map((c,j)=>esc(r[j])),`<button data-d="${i}" aria-label="Հեռացնել">✕</button>`])):'<p>Դեռ գրառում չկա։</p>'}`;
    el.querySelector('form').onsubmit=e=>{e.preventDefault();const d=new FormData(e.target),r=cols.map((c,i)=>d.get('c'+i));if(r.some(Boolean)){rows.push(r);save(key,rows);draw()}};
    el.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{if(confirm('Հեռացնե՞լ տողը։')){rows.splice(+b.dataset.d,1);save(key,rows);draw()}})};
  draw();
};
TOOLS.compat=own('compat',['Դետալ','Համապատասխան մոդելներ','Ստուգվա՞ծ (այո/ոչ)','Նշում']);
TOOLS.suppliers=own('suppliers',['Մատակարար','Որակ (1–5)','Երաշխիք և վերադարձ','Նշում']);
TOOLS.progress=el=>{
  const get=k=>{try{return localStorage.getItem(k)}catch(e){return null}};
  const rows=SITE.map(s=>{const n=s.pages.filter(p=>done.has(s.id+'/'+p.id)).length;return {s,n,r:n/s.pages.length}}).sort((p,q)=>p.r-q.r);
  el.innerHTML=`<p>Թեստի լավագույն արդյունք՝ <b>${esc(get('best-exam')??'—')}</b>/15, դեպքեր՝ <b>${esc(get('best-cases')??'—')}</b>/8</p>${table(['Բաժին (թույլերը վերևում)','Ուսումնասիրած'],rows.map(x=>[`<a href="#/${x.s.id}">${x.s.title}</a>`,`${x.n}/${x.s.pages.length}<div class="bar"><i style="width:${100*x.r}%"></i></div>`]))}`;
};
TOOLS.report=el=>{
  el.innerHTML=`<div class="card form"><label>Ո՞ր էջում է սխալը<input name="p"></label><label>Ի՞նչն է սխալ կամ հնացած, և ձեր աղբյուրը<textarea rows="5" name="t"></textarea></label><button class="on go">Ուղարկել GitHub-ով</button> <button class="cp">Պատճենել տեքստը</button><p class="cap">GitHub-ի հաղորդագրությունը հանրային է, անձնական տվյալ մի գրեք։ Պետք է GitHub հաշիվ։</p></div>`;
  const txt=()=>`Էջ՝ ${el.querySelector('[name=p]').value}\n\n${el.querySelector('[name=t]').value}`;
  el.querySelector('.go').onclick=()=>open('https://github.com/davit200717-cell/heravarpet/issues/new?title='+encodeURIComponent('Սխալ՝ '+el.querySelector('[name=p]').value)+'&body='+encodeURIComponent(txt()),'_blank','noopener');
  el.querySelector('.cp').onclick=async e=>{try{await navigator.clipboard.writeText(txt());e.target.textContent='✓ Պատճենվեց'}catch(x){}};
};

SITE.push({id:'work',icon:'🗂️',title:'Աշխատանքի գործիքներ',intro:'Քարտ, ընդունում, ելքային ստուգում, ծախս, վիճակագրություն, մատակարարներ։',pages:[
P('card','Վերանորոգման քարտ (ընդունում → հանձնում)',`<p class="warn">Տվյալները պահվում են միայն այս սարքում։ Բրաուզերի տվյալները ջնջելիս կկորչեն, կարևոր քարտը տպեք։ Հաճախորդի մասին գրեք միայն անհրաժեշտը։</p><div data-tool="card"></div>`),
P('cost','Ծախսի և գնի հաշվիչ','<div data-tool="cost"></div>'),
P('stats','Իմ անսարքությունների վիճակագրությունը','<p>Ընդհանուր շուկայի ստուգված վիճակագրություն չունենք, այդ պատճառով թվերը միայն ձեր քարտերից են։</p><div data-tool="stats"></div>'),
P('compat','Պահեստամասերի համատեղելիություն',`<p>Նույն անունով մոդելների դետալները կարող են չհամընկնել։ Համատեղելի համարեք միայն, երբ համընկնում են դետալի կոդը, կոնեկտորը, չափը և փորձարկել եք։ Արտաքին ցանկերը ${U} են։</p><div data-tool="compat"></div>`),
P('suppliers','Մատակարարների գնահատում',`<p>Գնահատեք ըստ ձեր փորձի. որակ, խոտանի քանակ, երաշխիք, վերադարձ, ժամկետ։</p><div data-tool="suppliers"></div>`),
P('privacy','Հաճախորդի տվյալների գաղտնիություն',list(['Գաղտնաբառ մի խնդրեք, եթե թեստի համար պետք չէ։ Կարելի է խնդրել, որ տերն ինքը բացի։','Լուսանկարներ, նամակներ, հավելվածներ մի բացեք։','Նախքան աշխատանքը առաջարկեք պահուստային պատճեն։','Տվյալներ պատճենել միայն տիրոջ հստակ խնդրանքով և հետո հեռացնել։','Հին դետալները և մնացած հիշողությունը վերադարձրեք կամ ոչնչացրեք համաձայնությամբ։','Հաճախորդների ցանկը ուրիշին մի փոխանցեք։'])),
P('report','Հաղորդել սխալի մասին','<div data-tool="report"></div>')
]});

SITE.push({id:'ref',icon:'📑',title:'Տեխնիկական տեղեկատու',intro:'Փաստաթղթեր, պլատայի տարբերակներ, չափումներ, անսարքություններ, հավաստիություն։',pages:[
P('status','Հավաստիության նշաններ',table(['Նշան','Իմաստ'],[['<span class="badge src">աղբյուրով</span>','Նշված է արտաքին աղբյուր, ինքներդ բացեք և համեմատեք'],[U,'Ընդհանուր գիտելիք, մասնագետը չի հաստատել']])+'<p>Այս կայքի <b>ոչ մի էջ</b> դեռ մասնագետի ստուգում չի անցել։</p>'),
P('docs','Արտադրողների պաշտոնական փաստաթղթեր',table(['Արտադրող','Որտեղ','Ինչ կա'],[[ 'Apple',a('support.apple.com/self-service-repair','https://support.apple.com/self-service-repair'),'Վերանորոգման ձեռնարկներ'],['Samsung',a('samsung.com/support','https://www.samsung.com/us/support/'),'Օգտատիրոջ ձեռնարկ, սպասարկում'],['Google',a('support.google.com/pixelphone','https://support.google.com/pixelphone'),'Pixel-ի օգնություն և վերանորոգման տեղեկություն'],['Google',a('Factory images','https://developers.google.com/android/images'),'Գործարանային ծրագրաշար'],['Xiaomi',a('mi.com/global/support','https://www.mi.com/global/support'),'Սպասարկում'],['Huawei',a('consumer.huawei.com/en/support','https://consumer.huawei.com/en/support/'),'Սպասարկում'],['Motorola',a('support.motorola.com','https://en-us.support.motorola.com/'),'Սպասարկում'],['FCC (ԱՄՆ)',a('fccid.io','https://fccid.io/'),'FCC ID-ով ներքին նկարներ (ոչ պաշտոնական հայելի)']])+'<p class="cap">Սխեմաները (schematic) արտադրողները սովորաբար հանրային չեն հրապարակում։</p>'),
P('boards','Model number և պլատայի տարբերակներ',`${list(['<b>Model number</b>-ը գտեք Կարգավորումներ → Հեռախոսի մասին բաժնում, կորպուսի կամ տուփի վրա։','Նույն անունով մոդելը կարող է ունենալ տարբեր պրոցեսոր, անտենա և SIM՝ ըստ տարածաշրջանի։','<b>Board revision</b>-ը գրված է պլատայի վրա։ Սխեման ընտրեք ըստ դրա։'])}${table(['Օրինակ','Ինչ է նշանակում',''],[['SM-…B / SM-…U (Samsung)','B՝ հաճախ միջազգային, U՝ ԱՄՆ',U],['A + 4 թիվ (iPhone)','Կորպուսի վրայի մոդելի կոդ, տարբեր է ըստ շուկայի',U],['Xiaomi՝ …G / …C վերջում','G՝ հաճախ գլոբալ, C՝ Չինաստան',U]])}`),
P('measure','Չափումների կողմնորոշիչ արժեքներ',`<p class="warn">Սրանք կողմնորոշիչ են և ${U}։ Վերանորոգման որոշում կայացրեք միայն մոդելի սխեմայով կամ նույն մոդելի սարք պլատայով։</p>${table(['Կետ','Կողմնորոշիչ','Նշան'],[['VBUS (առանց արագ լիցքի)','մոտ 5 V',U],['VBAT','3.0–4.45 V',U],['VBUS, դիոդ ռեժիմ','ընդհանուր նորմ չկա, համեմատել նույն մոդելի սարք պլատայի հետ',U],['USB D+ / D−, դիոդ ռեժիմ','իրար մոտ արժեքներ',U],['CC1 / CC2','իրար մոտ արժեքներ',U],['Բարձրախոսի դիմադրություն','հաճախ 6–8 Ω, բայց կախված է մոդելից',U],['I²C գծեր՝ SDA, SCL','հաճախ 1.8 V, կախված է շղթայի սնուցումից',U]])}`),
P('faults','Տիպային անսարքությունների բազա',`<p>Սրանք ընդհանուր օրինաչափություններ են, ոչ թե կոնկրետ մոդելի ապացուցված դեպքեր։</p>${table(['Խումբ','Ախտանիշ','Հաճախ հանդիպող պատճառ','Նշան'],[['Բոլորը','Լիցքը ընդհատվում է','Կեղտոտ կամ մաշված բնիկ',U],['Բոլորը','Ընկնելուց հետո չի միանում','Կոնեկտորի անջատում, պլատայի ճաք',U],['AMOLED հեռախոսներ','Կանաչ կամ վարդագույն գիծ','Էկրանի վահանակի կամ լարի վնաս',U],['Ծալովի','Գիծ ծալքի տեղում','Ճկուն էկրանի կամ լարի մաշում',U],['iPhone','Ինքնաբերաբար վերագործարկում','Սենսորի լարի խնդիր, ստուգել panic log-ը',U],['Հին մոդելներ','Հանկարծակի անջատում','Մաշված մարտկոց',U]])}<p><a href="#/diag/table">Ախտանիշների աղյուսակ →</a></p>`),
P('mistakes','Տարածված սխալներ',table(['Սխալ','Հետևանք','Ճիշտը'],[['Չիպ փոխել առանց չափելու','Նոր վնաս, ծախս','Նախ հաստատել պատճառը'],['Պտուտակները խառնել','Պլատան ծակվում է','Դասավորել ըստ տեղի'],['Մարտկոցը միացրած զոդել','Կարճ միացում','Նախ անջատել կոնեկտորը'],['Դետալ սոսնձել առանց փորձելու','Կրկնակի բացում','Փորձել մինչև փակելը'],['Բարձր ջերմաստիճան և երկար տաքացում','Պլատան շերտազատվում է','Նախատաքացում, չափավոր ջերմություն'],['Short գծին բարձր լարում տալ','Չիպը վառվում է','Գծի նորմալից ոչ բարձր'],['Ընդունելիս չթեստավորել','Վեճ հաճախորդի հետ','Լրացնել ընդունման քարտը'],['Անհայտ էժան մարտկոց','Փքում, հրդեհ','Ստուգված մատակարար']]))
]});

const pic=k=>IMAGES[k]?`<img loading="lazy" src="${IMAGES[k].u}" alt="" title="${esc(IMAGES[k].a)} · ${esc(IMAGES[k].l)}">`:'';
SITE.push({id:'learn',icon:'🧪',title:'Լաբորատորիա և լրացումներ',intro:'Վարժություններ, պատկերազարդ բառարան, ժամանակագրություն, առաջընթաց, մարտկոցի անվտանգություն։',pages:[
P('battery','🔋 Մարտկոցի անվտանգություն',`<h2>Վնասման նշաններ</h2>${list(['Փքվածություն, բարձրացած էկրան կամ կափարիչ','Քաղցրավուն կամ քիմիական հոտ','Ծակված, ծալված, ճմռթված թաղանթ','Անսովոր տաքացում'])}<h2>Պահպանում</h2>${list(['Զով, չոր տեղ, արևից և տաքությունից հեռու','Մետաղե իրերից առանձին, կոնտակտները փակ','Վնասվածները՝ ավազով մետաղե տարայում, լավ օդափոխվող տեղում','Երկար պահելիս մոտ 40–60% լիցք'])}<h2>Տեղափոխում</h2><p>Լիթիումային մարտկոցը առաքման ժամանակ վտանգավոր բեռ է. փոխադրողի կանոնները նախօրոք ճշտեք։ Վնասվածը փոստով մի ուղարկեք։</p>`),
P('lab','Ուսումնական լաբորատորիա',`<p>Կատարեք <b>անսարք դոնոր</b> սարքերի վրա, առանց մարտկոցի (բացի 1-ին առաջադրանքից)։</p><p class="warn">Դոնորը բացելիս նախ անջատեք և հանեք մարտկոցը՝ ըստ <a href="#/guides/battery">«Մարտկոցի փոխարինում»</a> ուղեցույցի։ Փքված մարտկոցով դոնոր մի վերցրեք։ Զոդեք միայն մարտկոցից անջատված պլատայի վրա։</p><ol>${['Չափեք սարք մարտկոցի լարումը և գրանցեք','Բզզիչով գտեք 5 GND կետ','Բացեք դոնոր հեռախոս և գծեք պտուտակների քարտեզը','Դիոդ ռեժիմով չափեք լիցքի կոնեկտորի բոլոր ոտիկները','Հանեք և նորից զոդեք 10 SMD տարր','Օպլետկայով մաքրեք կոնտակտները առանց հետք պոկելու','Փոխեք լիցքի ենթապլատա','Գտեք boardview-ում մեկ net և պլատայի վրա դրա 3 կետերը'].map(x=>`<li><label><input type="checkbox"> ${x}</label></li>`).join('')}</ol>`),
P('pics','Պատկերազարդ բառարան',`<div class="grid">${[['resistor','Ռեզիստոր','Resistor','Резистор'],['capacitor','Կոնդենսատոր','Capacitor','Конденсатор'],['inductor','Կոճ','Inductor','Катушка'],['diode','Դիոդ','Diode','Диод'],['transistor','Տրանզիստոր','Transistor','Транзистор'],['ic','BGA գնդիկներ','BGA','Микросхема BGA'],['crystal','Քվարց','Crystal','Кварц'],['usbc','USB-C','USB-C','Разъём USB-C'],['multimeter','Մուլտիմետր','Multimeter','Мультиметр'],['station','Զոդման կայան','Soldering station','Паяльная станция'],['flux','Ֆլյուս / կանիֆոլ','Flux','Флюс'],['sim','SIM','SIM card','SIM-карта']].map(([k,h,e,r])=>`<div class="card model">${pic(k)}<b>${h}</b><small>${e} · ${r}</small></div>`).join('')}</div><p class="cap">Նկարները՝ Wikimedia Commons, հեղինակն ու լիցենզիան՝ մկնիկը նկարի վրա պահելիս և համապատասխան էջերում։</p>`),
P('time','Տեխնոլոգիաների ժամանակագրություն',`<p>Տարեթվերը մոտավոր են ${U}։</p>${table(['Տարի','Տեխնոլոգիա'],[['2007','Առաջին iPhone, micro-USB-ի տարածման սկիզբ'],['2012','Lightning, USB Power Delivery'],['2014','USB Type-C'],['2015','UFS հիշողություն դրոշակակիր հեռախոսներում'],['2017','PPS (USB PD 3.0), Face ID'],['2019','Ծալովի սմարթֆոններ, LPDDR5-ի սկիզբ'],['2021','LTPO էկրանների լայն տարածում, USB PD 3.1'],['2023','iPhone-ի անցումը USB-C-ի'],['2024','Էլեկտրական հոսանքով անջատվող մարտկոցի սոսինձ']])}`),
P('progress','Իմ առաջընթացը և թույլ կողմերը','<div data-tool="progress"></div>')
]});

SITE.find(s=>s.id==='buy').pages.unshift(P('how','🧾 Ինչ, որտեղից և ինչպես գնել',`${table(['Ինչ','Որտեղից','Ինչպես'],[['Մարտկոց','Տեղում՝ list.am կամ ծանոթ մատակարար','Կոդով, երաշխիքով, ստուգել փքվածությունը'],['Էկրան','Տեղի վաճառող կամ մեծածախ','Մոդելի կոդ + որակի տեսակ, փորձել մինչև սոսնձելը'],['Բնիկ, լարեր, կամերա','Մեծածախ կամ AliExpress','Համեմատել նկարը ձեր հանած դետալի հետ'],['Ձեռքի գործիք','AliExpress, տեղի խանութ','Բարձր վարկանիշ, նկարով կարծիք'],['Կայան, մուլտիմետր, մանրադիտակ','Հայտնի վաճառող','Ստուգել 220 V, խրոցը, պահեստային ծայրերը, երաշխիքը'],['Ֆլյուս, զոդ, IPA','Տեղում (IPA), մասնագիտացված խանութ','Անվանի արտադրող, ժամկետ']])}
<h2>Տեղում (list.am, խանութ)</h2><ol><li>Գրեք model number-ը և դետալի կոդը</li><li>Հարցրեք որակի տեսակը և երաշխիքը</li><li>Ստուգեք տեղում, հետո վճարեք</li></ol>
<h2>Օնլայն (AliExpress, Ozon, Wildberries)</h2><ol><li>Համեմատեք 3 վաճառողի</li><li>Կարդացեք նկարով կարծիքները, հատկապես վատերը</li><li>Ստուգեք առաքումը Հայաստան և վերջնական գինը</li><li>Վճարեք միայն հարթակի ներսում</li><li>Բացելիս տեսանկարահանեք, խոտանը բողոքարկեք ժամկետում</li></ol>
<h2>Ռուսաստանից կամ Չինաստանից մեծածախ</h2><ol><li>Գրեք մատակարարին՝ առաքո՞ւմ է Հայաստան</li><li>Եթե ոչ, օգտվեք բեռնափոխադրող միջնորդից</li><li>Ճշտեք մարտկոցի առաքման սահմանափակումը</li><li>Առաջինը փորձնական փոքր պատվեր</li></ol>
<h2>Մաքս</h2><p>Անձնական օգտագործման ծանրոցի (փոստ կամ կուրիեր) անմաքս շեմը եղել է 200 եվրո և 31 կգ (${a('ԵԱՏՄ թիվ 107 որոշում','https://eec.eaeunion.org/upload/medialibrary/f10/20q0ib40qipuw2rqxux3giq629afbkij/Prilozhenie-1_107.pdf')})։</p><p>${U}. ինտերնետ-գնումների համար 2027 թ. հունվարի 1-ից ${a('նախատեսվել էր նոր կարգ','https://eec.eaeunion.org/hy/news/novye-pravila-regulirovaniya-vneshney-elektronnoy-torgovli-zarabotayut-s-1-yanvarya-2027-goda/')} (անմաքս շեմ 200 եվրո, 5%, ոչ պակաս 1 եվրո/կգ)։ Ուժի մեջ մտնելը <b>չի հաստատվել</b>. պատվիրելուց առաջ ճշտեք ${a('ՊԵԿ-ի կայքում','https://src.am/')}։ Վաճառքի կամ բիզնեսի համար ներմուծումն այլ կարգով է։</p>`));
const tipList=x=>`<ul class="tips">${x.map(t=>`<li>${t}</li>`).join('')}</ul>`;
SITE.push({id:'tips',icon:'🌿',title:'Խորհուրդներ',intro:'Բոլոր խորհուրդները մեկ տեղում։',pages:[{id:'all',title:'Բոլոր խորհուրդները',html:[['🔧 Հիմնական',['Բացելուց առաջ գրանցեք, թե ինչն է աշխատում։','Նախ անջատեք մարտկոցի կոնեկտորը, հետո մնացածը։','Փքված մարտկոցը մի լիցքավորեք։','Ω, բզզիչ և դիոդ ռեժիմները՝ միայն անջատած պլատայի վրա (մարտկոցն էլ անջատած)։','Ջրից հետո մի լիցքավորեք։ Բրինձը չի օգնում։','Պտուտակները դասավորեք ըստ տեղի։','Նոր էկրանը ստուգեք մինչև սոսնձելը։','Հավանական պատճառը դեռ հաստատված անսարքություն չէ։']],['🛡️ Անվտանգություն',['Մարտկոցի տակ մետաղե լծակ մի մտցրեք։','Ծուխ կամ կտրուկ տաքացում լինելիս հեռացեք և օդափոխեք։','Զոդելիս միացրեք ծխի արտածիչը կամ օդափոխեք։','Աշխատեք հակաստատիկ գորգի վրա։']],['🔍 Ախտորոշում',['Նախ ստուգեք լիցքավորիչն ու լարը, հետո բացեք հեռախոսը։','Համեմատեք չափումը նույն մոդելի սարք պլատայի հետ։','Մի փոխեք չիպը առանց չափումով հաստատելու։']],['🤝 Հաճախորդ',['Վերանորոգումից առաջ խնդրեք պահուստային պատճեն։','Գինը և ժամկետը համաձայնեցրեք նախքան աշխատելը։','Հաճախորդի լուսանկարներն ու նամակները մի բացեք։']]].map(([h,x])=>`<h2>${h}</h2>`+tipList(x)).join('')}]});
})();
