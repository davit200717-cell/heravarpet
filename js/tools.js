window.TOOLS = {
ohm(el){
  el.innerHTML=`<div class="card">U (V) <input id="u" type="number" step="any"> I (A) <input id="i" type="number" step="any"> R (Ω) <input id="r" type="number" step="any"> <button>Հաշվել</button><p></p></div>`;
  el.querySelector('button').onclick=()=>{
    const [u,i,r]=['u','i','r'].map(k=>{const v=el.querySelector('#'+k).value;return v===''?null:+v});
    let t='Լրացրեք ուղիղ երկու դաշտ (բաժանարարը 0 չլինի)։';
    if([u,i,r].filter(v=>v!==null).length===2){
      if(u===null)t=`U = ${+(i*r).toPrecision(4)} V`;
      else if(i===null&&r!==0)t=`I = ${+(u/r).toPrecision(4)} A`;
      else if(r===null&&i!==0)t=`R = ${+(u/i).toPrecision(4)} Ω`;
    }
    el.querySelector('p').textContent=t;
  };
},
dict(el){
  el.innerHTML=`<input type="search" placeholder="Փնտրել բառ…"><div class="tw"><table></table></div>`;
  const draw=q=>{el.querySelector('table').innerHTML='<tr><th>Հայերեն</th><th>English</th><th>Русский</th></tr>'+DICT.filter(r=>r.join(' ').toLowerCase().includes(q.toLowerCase())).map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('')};
  el.querySelector('input').oninput=e=>draw(e.target.value);draw('');
},
schema(el){
  const N={bat:['Մարտկոց',20,110,'Տալիս է VBAT։ Կապված է լիցքի չիպին և PMIC-ին։'],usb:['USB բնիկ',20,20,'VBUS → լիցքի չիպ, D+/D− → SoC։'],chg:['Charger IC',185,20,'USB-ից լիցքավորում է մարտկոցը և սնուցում համակարգը։'],pmic:['PMIC',185,110,'Ձևավորում է սնուցման լարումների մեծ մասը և միացնում դրանք հերթով։'],soc:['SoC / CPU',350,110,'Կառավարում է ամեն ինչ։ Կապված է RAM-ին, հիշողությանը, էկրանին, տեսախցիկին։'],mem:['RAM + Storage',350,20,'Համակարգը և տվյալները։'],disp:['Էկրան, Touch',515,20,'Պատկերը SoC-ից (MIPI DSI), հպումը՝ I²C/SPI։'],cam:['Տեսախցիկ',515,110,'MIPI CSI դեպի SoC։'],rf:['Baseband, RF, PA',350,200,'Բջջային կապ, միացած անտենաներին։'],aud:['Audio codec',185,200,'Խոսափող և բարձրախոս։'],wifi:['Wi-Fi / BT',515,200,'Անլար կապ, առանձին անտենա։']};
  const L=[['usb','chg'],['chg','bat'],['chg','pmic'],['bat','pmic'],['pmic','soc'],['soc','mem'],['soc','disp'],['soc','cam'],['soc','rf'],['soc','aud'],['soc','wifi'],['pmic','aud']];
  el.innerHTML=`<div class="tw"><svg viewBox="0 0 660 260" style="min-width:560px">${L.map(([a,b])=>`<line x1="${N[a][1]+62}" y1="${N[a][2]+22}" x2="${N[b][1]+62}" y2="${N[b][2]+22}" stroke="currentColor" opacity=".35" stroke-width="2"/>`).join('')}${Object.entries(N).map(([k,n])=>`<g class="blk" data-k="${k}" tabindex="0"><rect x="${n[1]}" y="${n[2]}" width="125" height="44" rx="8"/><text x="${n[1]+62}" y="${n[2]+27}" text-anchor="middle">${n[0]}</text></g>`).join('')}</svg></div><div class="card">Ընտրեք բլոկ։</div>`;
  el.querySelectorAll('.blk').forEach(g=>g.onclick=g.onkeydown=()=>{el.querySelectorAll('.blk').forEach(x=>x.classList.toggle('on',x===g));const n=N[g.dataset.k];el.querySelector('.card').innerHTML=`<b>${n[0]}</b><br>${n[3]}`});
},
sim(el){
  // [անուն, V, Ω, դիոդ, բացատրություն]
  const P=[['Լիցքավորված մարտկոց','4.12','—','—','Աշխատող տիրույթ՝ մոտ 3.0–4.45 V (կախված մոդելից)։ Դիմադրություն մարտկոցի վրա չեն չափում։'],['Դատարկ մարտկոց','2.60','—','—','3 V-ից ցածր՝ խորը լիցքաթափում։'],['Ռեզիստոր 10 kΩ','0.00','10.00k','OL','Արժեքը համապատասխանում է։'],['Սարք դիոդ','0.00','OL','0.450','Հակառակ ուղղությամբ կլինի OL։'],['Ծակված կոնդենսատոր (գիծ–GND)','0.00','0.4','0.000','Կարճ միացում։ Բզզիչը հնչում է։'],['Սարք կոճ','0.00','0.2','0.001','Կոճը հաղորդիչ է, բզզալը նորմալ է։'],['Այրված ապահովիչ','0.00','OL','OL','Կտրվածք։ Փնտրել պատճառը։']];
  const M={v:'V⎓ լարում',o:'Ω դիմադրություն',d:'▶| դիոդ',b:'♪ բզզիչ'};let m='v';
  el.innerHTML=`<div class="card"><div class="lcd">----</div><p>${Object.entries(M).map(([k,v])=>`<button data-m="${k}">${v}</button>`).join(' ')}</p><p><select>${P.map((p,i)=>`<option value="${i}">${p[0]}</option>`).join('')}</select> <button id="go" class="on">Չափել</button></p><p id="ex"></p></div>`;
  const lcd=el.querySelector('.lcd'),ex=el.querySelector('#ex');
  const pick=()=>{el.querySelectorAll('[data-m]').forEach(b=>b.classList.toggle('on',b.dataset.m===m));lcd.textContent='----';ex.textContent=''};
  el.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{m=b.dataset.m;pick()});el.querySelector('select').onchange=pick;pick();
  el.querySelector('#go').onclick=()=>{const p=P[el.querySelector('select').value];let r;
    if(m==='v')r=p[1]+' V';
    else if(p[2]==='—'){lcd.textContent='⚠';ex.innerHTML='<span class="bad">Մարտկոցը լարման աղբյուր է. այս ռեժիմով չափել չի կարելի։</span>';return}
    else if(m==='o')r=p[2]+(p[2]==='OL'?'':' Ω');else if(m==='d')r=p[3];else r=parseFloat(p[2])<30&&!p[2].includes('k')?'♪ 000':'OL';
    lcd.textContent=r;ex.textContent=p[4]};
},
quiz(el){
  const Q=COMPONENTS.filter(c=>c.img&&IMAGES[c.img]);let score=0,n=0;
  const next=()=>{const a=Q[Math.random()*Q.length|0];const opts=[a,...Q.filter(x=>x!==a).sort(()=>Math.random()-.5).slice(0,3)].sort(()=>Math.random()-.5);
    el.innerHTML=`<div class="card"><p>Ճիշտ՝ <b>${score}</b> / ${n}</p><figure><img src="${IMAGES[a.img].u}" alt="Ի՞նչ տարր է"><figcaption>${IMAGES[a.img].a} · ${IMAGES[a.img].l}</figcaption></figure><p>${opts.map((o,i)=>`<button data-i="${i}">${o.title}</button>`).join(' ')}</p><p class="res"></p></div>`;
    el.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{const ok=opts[b.dataset.i]===a;n++;if(ok)score++;el.querySelectorAll('[data-i]').forEach(x=>x.disabled=true);el.querySelector('.res').innerHTML=(ok?'<span class="ok">✔ Ճիշտ է</span>':`<span class="bad">✘ Սա ${a.title} է</span>`)+' <button id="nx">Հաջորդը</button>';el.querySelector('#nx').onclick=next})};
  next();
},
viewer(el){
  const I={J1:'USB-C կոնեկտոր։ VBUS 5 V մուտք։',F1:'Ապահովիչ։ Կտրվածքի դեպքում U1-ը VBUS չի ստանում։',D1:'TVS դիոդ դեպի GND։ Ծակվելու դեպքում VBUS-ը կարճ է։',C1:'Մուտքի զտիչ կոնդենսատոր։',U1:'Լիցքի չիպ (Charger IC)։',L1:'Buck փոխարկիչի կոճ։',C2:'Ելքի կոնդենսատոր՝ VSYS գծի զտում։',BT1:'Մարտկոց՝ VBAT։'};
  const box=(k,x,y,w=60)=>`<g class="blk" data-k="${k}"><rect x="${x}" y="${y}" width="${w}" height="34" rx="5"/><text x="${x+w/2}" y="${y+22}" text-anchor="middle">${k}</text></g>`;
  el.innerHTML=`<p><button data-z="-1">−</button> <button data-z="1">+</button></p><div class="tw"><svg viewBox="0 0 640 240" width="640" style="max-width:none"><g stroke="currentColor" stroke-width="2" fill="none"><path d="M80 57H500M200 57V180M265 57V180M470 57V180M530 57V100M185 180H215M250 180H280M455 180H485M530 134V180M515 180H545"/></g><text x="90" y="45">VBUS</text><text x="440" y="45">VSYS</text><text x="540" y="80">VBAT</text><text x="185" y="200">GND</text><text x="250" y="200">GND</text><text x="455" y="200">GND</text><text x="515" y="200">GND</text>${box('J1',20,40)}${box('F1',110,40,50)}${box('D1',175,110,50)}${box('C1',240,110,50)}${box('U1',300,40,70)}${box('L1',390,40,50)}${box('C2',445,110,50)}${box('BT1',500,100)}</svg></div><div class="card">Ընտրեք տարրը։</div>`;
  let w=640;const s=el.querySelector('svg');
  el.querySelectorAll('[data-z]').forEach(b=>b.onclick=()=>{w=Math.min(1600,Math.max(320,w+160*b.dataset.z));s.setAttribute('width',w)});
  el.querySelectorAll('.blk').forEach(g=>g.onclick=()=>{el.querySelectorAll('.blk').forEach(x=>x.classList.toggle('on',x===g));el.querySelector('.card').innerHTML=`<b>${g.dataset.k}</b>. ${I[g.dataset.k]}`});
},
tree(el){
  const R=(p,c)=>({p,c});
  const Y=(q,y,n)=>({q,a:[['Այո',y],['Ոչ',n]]});
  const MAIN={q:'Ո՞րն է հիմնական խնդիրը',a:[
   ['Չի միանում',Y('Լիցքավորիչին միացնելիս որևէ նշան կա՞ (պատկերակ, թրթռոց, տաքացում)',Y('Ձայն կամ թրթռոց կա, բայց էկրանը սև՞ է',R('Էկրան, դրա կոնեկտոր կամ լուսավորություն','Հայտնի սարք էկրանով փորձարկել (լարը միացնել մարտկոցը անջատած)։'),R('Դատարկ կամ մաշված մարտկոց','Եթե մարտկոցը փքված, վնասված կամ տաք չէ (կասկածի դեպքում չլիցքավորել), 30 րոպե լիցքավորել հսկողության տակ, հետո բացել և չափել լարումը։ Տաքանալիս անմիջապես անջատել։ 1.5 V-ից ցածր և երկար այդպես մնացած մարտկոցը չ«արթնացնել», փոխել։')),R('Լիցքի շղթա, մարտկոց կամ պլատայի short','Ուրիշ լիցքավորիչ → մարտկոցի լարում → DC հոսանք → VPH–GND դիմադրություն։ DC սնուցումով և դիմադրությունը չափել միայն մարտկոցը անջատած։'))],
   ['Չի լիցքավորվում',Y('Ուրիշ լարով և լիցքավորիչով փորձե՞լ եք, և խնդիրը նույնն է',Y('Բնիկում փոշի, կոռոզիա կամ ծռված կոնտակտ կա՞',R('Բնիկի խնդիր','Մաքրել և կրկին փորձել, հետո փոխել բնիկը կամ ենթապլատան։'),R('Ենթապլատա, լար, charger IC կամ NTC','Չափել VBUS-ը պլատայի մոտ, փորձարկել հայտնի սարք ենթապլատայով։')),R('Լարը կամ լիցքավորիչը','Փորձել որակյալ լիցքավորիչով։'))],
   ['Արագ նստում կամ տաքանում է',Y('Safe mode-ում խնդիրը վերանո՞ւմ է',R('Երրորդ կողմի հավելված','Հեռացնել վերջին տեղադրվածները։'),Y('Անջատած վիճակում էլ է նստում կամ տաքանո՞ւմ',R('Հոսակորուստ պլատայում','Մարտկոցը անջատած՝ DC սնուցումով չափել հանգստի հոսանքը, ջերմային որոնում։ Անսովոր տաքանալու կամ փքվելու դեպքում դադարեցնել օգտագործումն ու լիցքավորումը։'),R('Մաշված մարտկոց կամ համակարգ','Battery health, սպառման վիճակագրություն, թարմացում (պահուստից և տիրոջ համաձայնությունից հետո)։ Անսովոր տաքանալու կամ փքվելու դեպքում դադարեցնել օգտագործումն ու լիցքավորումը։')))],
   ['Կապ չկա',Y('*#06#-ը ցույց տալի՞ս է IMEI',Y('Ուրիշ SIM-ով նույն՞ն է',R('Անտենայի լար, RF մաս կամ PA','Զննել անտենայի կոնտակտները։'),R('SIM քարտը կամ օպերատորը','Փոխել SIM-ը։')),R('Baseband կամ համակարգային խնդիր','Պահուստից և տիրոջ համաձայնությունից հետո թարմացնել ծրագիրը։ Չօգնելու դեպքում պլատայի ախտորոշում։'))]
  ]};
  const T=Y('Ջուր մտե՞լ է, մարտկոցը փքվա՞ծ կամ վնասվա՞ծ է, ծուխ, այրվածի հոտ կամ ուժեղ տաքացում կա՞',{stop:'Չլիցքավորել և չմիացնել։ Ծուխ կամ ֆշշոցի դեպքում հեռանալ և զանգել 112։ Ջրի դեպքում՝ <a href="#/guides/water">ուղեցույց</a>, մնացած դեպքերում դիմել մասնագետի (<a href="#/safety/rules">անվտանգության կանոններ</a>)։'},MAIN);
  let path=[];
  const show=node=>{let h='<div class="card">'+(path.length?`<p>${path.map(x=>x[1]).join(' → ')}</p>`:'');
    if(node.q)h+=`<h3>${node.q}</h3>`+node.a.map((a,i)=>`<button data-i="${i}">${a[0]}</button> `).join('');
    else if(node.stop)h+=`<p class="warn"><b>Կանգ առեք։</b> ${node.stop}</p>`;
    else h+=`<h3>Հավանական պատճառ. ${node.p}</h3><p><b>Հաստատելու համար.</b> ${node.c}</p><p class="bad">Սա դեռ հաստատված անսարքություն չէ։</p>`;
    el.innerHTML=h+'<p><button id="rs">↺ Սկզբից</button></p></div>';
    el.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{const a=node.a[b.dataset.i];path.push([node,a[0]]);show(a[1])});
    el.querySelector('#rs').onclick=()=>{path=[];show(T)}};
  show(T);
}
};
