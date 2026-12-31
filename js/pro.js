(function(){
// Սխեմաները գծվում են տվյալներից. nodes {id:[x,y,տեքստ]}, links [from,to,պիտակ]
function dia(w,h,nodes,links,cap){
  const W=130,H=42,c=k=>[nodes[k][0]+W/2,nodes[k][1]+H/2];
  const ln=links.map(([a,b,t])=>{const [x1,y1]=c(a),[x2,y2]=c(b),dx=x2-x1,dy=y2-y1;
    const s=Math.min(Math.abs(dx)?(W/2+4)/Math.abs(dx):9,Math.abs(dy)?(H/2+4)/Math.abs(dy):9);
    return `<line x1="${x1+dx*s}" y1="${y1+dy*s}" x2="${x2-dx*s}" y2="${y2-dy*s}" stroke="currentColor" stroke-width="1.8" marker-end="url(#ar)"/>${t?`<text x="${(x1+x2)/2}" y="${(y1+y2)/2-5}" text-anchor="middle" class="lbl">${t}</text>`:''}`}).join('');
  const nd=Object.values(nodes).map(([x,y,t])=>`<rect x="${x}" y="${y}" width="${W}" height="${H}" rx="9" class="nd"/><text x="${x+W/2}" y="${y+26}" text-anchor="middle">${t}</text>`).join('');
  return `<div class="dia"><svg viewBox="0 0 ${w} ${h}" style="min-width:${Math.min(w,540)}px" role="img" aria-label="${cap}"><defs><marker id="ar" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L8 4L0 8z" fill="currentColor"/></marker></defs>${ln}${nd}</svg><p class="cap">${cap}. Ուսուցողական պարզեցված սխեմա։</p></div>`;
}
const D={
charge:dia(720,200,{u:[5,20,'USB-C'],o:[195,20,'OVP պաշտպանիչ'],c:[385,20,'Charger IC'],s:[575,20,'VSYS'],b:[385,130,'Մարտկոց'],p:[5,130,'PD վերահսկիչ']},[['u','o','VBUS'],['o','c'],['c','s'],['c','b','VBAT'],['u','p','CC1/CC2'],['p','c','I²C']],'Լիցքավորման շղթա'),
power:dia(720,270,{b:[5,110,'VBAT'],p:[195,110,'PMIC'],a:[450,5,'BUCK՝ CPU core'],c:[450,75,'BUCK՝ RAM'],d:[450,145,'LDO՝ 1.8 V I/O'],e:[450,215,'LDO՝ տեսախցիկ'],k:[195,215,'PWR կոճակ']},[['b','p'],['p','a'],['p','c'],['p','d'],['p','e'],['k','p','PWR_KEY']],'Սնուցման ծառ (power tree)'),
boot:dia(720,200,{a:[5,20,'1. VBAT'],b:[195,20,'2. PWR_KEY'],c:[385,20,'3. PMIC գծեր'],d:[575,20,'4. CLK + RESET'],e:[575,130,'5. Boot ROM'],f:[385,130,'6. Bootloader'],g:[195,130,'7. Kernel'],h:[5,130,'8. Համակարգ']},[['a','b'],['b','c'],['c','d'],['d','e'],['e','f'],['f','g'],['g','h']],'Միանալու հաջորդականություն'),
display:dia(720,200,{s:[20,75,'SoC'],p:[20,150,'Display PMIC'],c:[290,75,'FPC կոնեկտոր'],d:[550,30,'OLED վահանակ'],t:[550,125,'Touch IC']},[['s','c','MIPI DSI'],['p','c','AVDD / ELVDD'],['c','d'],['c','t','I²C / SPI']],'Էկրանի շղթա'),
audio:dia(720,220,{s:[5,90,'SoC'],c:[195,90,'Audio codec'],a:[405,20,'Ուժեղացուցիչ'],p:[580,20,'Բարձրախոս'],m:[405,160,'Խոսափող']},[['s','c','I²S'],['c','a'],['a','p'],['m','c']],'Ձայնի շղթա'),
rf:dia(720,190,{b:[5,70,'Baseband'],t:[195,70,'RF transceiver'],p:[385,15,'PA (TX)'],l:[385,125,'LNA (RX)'],f:[575,70,'Switch → անտենա']},[['b','t'],['t','p'],['p','f'],['f','l'],['l','t']],'Ռադիոմաս'),
dmm:dia(720,180,{m:[20,70,'Մուլտիմետր V⎓'],g:[310,130,'GND (էկրան)'],t:[310,10,'Չափման կետ TP'],r:[570,70,'Պլատա՝ միացրած']},[['m','t','կարմիր'],['m','g','սև'],['t','r'],['g','r']],'Լարման չափում')
};
const fig=k=>D[k];
// USB-C pinout
const A=['GND','TX1+','TX1−','VBUS','CC1','D+','D−','SBU1','VBUS','RX2−','RX2+','GND'],B=['GND','RX1+','RX1−','VBUS','SBU2','D−','D+','CC2','VBUS','TX2−','TX2+','GND'];
const pins=`<div class="tw"><table class="pins"><tr><th>A</th>${A.map((x,i)=>`<td><b>${i+1}</b><br>${x}</td>`).join('')}</tr><tr><th>B</th>${B.map((x,i)=>`<td><b>${12-i}</b><br>${x}</td>`).join('')}</tr></table></div><p class="cap">USB-C բնիկի 24 ոտիկը (receptacle)։ B շարքը ցուցադրված է B12 → B1 հերթով։</p>`;

const add=(sec,pid,html)=>{const p=SITE.find(s=>s.id===sec).pages.find(p=>p.id===pid);p.html+=html};
add('struct','boot',fig('boot'));add('struct','parts',fig('power')+fig('display')+fig('audio')+fig('rf'));
add('basics','uir',fig('power'));add('comp','usb',pins+fig('charge'));add('diag','logic',fig('boot'));add('board','measure',fig('dmm'));
add('guides','screen',fig('display'));add('guides','port',pins);add('comp','ic',fig('power'));

SITE.push({id:'schemes',icon:'🗺️',title:'Սխեմաներ',intro:'Բոլոր հիմնական շղթաները մեկ տեղում։',pages:[
 ['charge','Լիցքավորում'],['power','Սնուցման ծառ'],['boot','Միանալու հաջորդականություն'],['display','Էկրան և սենսոր'],['audio','Ձայն'],['rf','Ռադիոմաս'],['dmm','Ճիշտ չափում']
].map(([id,title])=>({id,title,html:fig(id)})).concat({id:'usbc',title:'USB-C pinout',html:pins})});

SITE.push({id:'pro',icon:'🚀',title:'Ժամանակակից տեխնոլոգիաներ',intro:'Արագ լիցք, նոր էկրաններ, դետալների զուգավորում, պրոֆեսիոնալ մեթոդներ։',pages:[
{id:'pd',title:'USB PD, PPS և GaN',html:`<p><b>USB Power Delivery</b>-ում հեռախոսն ու լիցքավորիչը CC գծով պայմանավորվում են լարման և հոսանքի մասին։ <b>PPS</b>-ը թույլ է տալիս լարումը փոխել փոքր քայլերով և նվազեցնել հեռախոսի տաքացումը։ <b>GaN</b> լիցքավորիչները նույն հզորությունը տալիս են ավելի փոքր կորպուսով։</p><ul><li>Ախտորոշման համար օգտագործեք USB-C տեստեր, որը ցույց է տալիս բանակցված լարումը։</li><li>Միայն 5 V լինելը կարող է նշանակել CC գծի, լարի կամ PD վերահսկիչի խնդիր։</li><li>Որոշ արտադրողներ ունեն իրենց արագ լիցքի պրոտոկոլը, որը պահանջում է համատեղելի լար և ադապտեր։</li></ul>`+fig('charge')},
{id:'oled',title:'OLED, LTPO և օպտիկական սենսորներ',html:`<ul><li><b>OLED / AMOLED</b>՝ ամեն պիքսել ինքն է լուսարձակում, լուսարձակման շերտ չկա։</li><li><b>LTPO</b>՝ փոփոխական թարմացման հաճախություն, օրինակ 1–120 Hz։</li><li>Էկրանի տակի մատնահետքի սենսորը (օպտիկական կամ ուլտրաձայնային) էկրանը փոխելիս հաճախ պահանջում է <b>կարգաբերում (calibration)</b>։</li><li>Ոչ օրիգինալ էկրանը կարող է ունենալ ցածր պայծառություն և չաշխատող սենսոր։ Հաճախորդին զգուշացրեք նախապես։</li></ul>`},
{id:'parts',title:'Դետալների զուգավորում (parts pairing)',html:`<p>Ժամանակակից հեռախոսներում էկրանը, մարտկոցը կամ տեսախցիկը ունեն նույնականացում։ Փոխելուց հետո կարող է պահանջվել արտադրողի ծրագրային կարգաբերում։</p><ul><li>Apple՝ Repair Assistant և Self Service Repair։</li><li>Samsung և Google՝ սեփական self-repair ծրագրեր և կարգաբերման գործիքներ, ոչ բոլոր երկրներում։</li><li>Միշտ գրանցեք՝ օրիգինալ, օգտագործված օրիգինալ, թե համատեղելի դետալ է դրվել։</li></ul>`},
{id:'glue',title:'Նոր սոսինձներ և կառուցվածք',html:`<ul><li>iPhone 16 սերնդի որոշ մոդելներում մարտկոցի սոսինձը <b>թուլանում է ցածր լարման հոսանքով</b>։ Գործեք միայն Apple-ի ձեռնարկով։</li><li><b>Sandwich պլատա</b>՝ երկու հարկ իրար վրա զոդված։ Բաժանումը պահանջում է հատուկ ջերմահարթակ և փորձ։</li><li>Ծալովի հեռախոսներ՝ ճկուն էկրան, կախիչ (hinge) և ծալքով անցնող ճկուն լարեր։</li><li>ԵՄ-ի մարտկոցների կանոնակարգը 2027-ից պահանջում է ավելի հեշտ փոխարինվող մարտկոցներ (կան բացառություններ)։</li></ul>`},
{id:'methods',title:'Պրոֆեսիոնալ աշխատանքի հոսք',html:`<ol><li><b>Մուտքային թեստ</b>՝ բոլոր ֆունկցիաները, լուսանկարներ, ստացական։</li><li><b>Ոչ ինվազիվ ախտորոշում</b>՝ USB տեստեր, log-եր, սպասարկման մենյու։</li><li><b>DC վերլուծություն</b>՝ հոսանքի կորը համեմատել սարք սարքի հետ։</li><li><b>Ջերմատեսիլ</b>՝ տաքացող տարրի որոնում։</li><li><b>Boardview + schematic</b>՝ գծին հետևել ծրագրով (օրինակ՝ OpenBoardView)։</li><li><b>Միկրոզոդում</b>՝ մանրադիտակ, նախատաքացում, ճշգրիտ ֆեն։</li><li><b>Ելքային թեստ</b>՝ նույն ցանկը, ինչ մուտքում, և 30 րոպե ծանրաբեռնվածություն։</li></ol>`}
]});
})();
