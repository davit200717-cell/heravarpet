// 🌐 տերմինների անունների լեզուն. փոխվում են միայն տերմինները, ոչ ամբողջ տեքստը
(function(){
const KEY='termlang',get=()=>{try{return localStorage.getItem(KEY)}catch(e){return null}};
let lang=['hy','ru','en'].includes(get())?get():'';
const IDX={hy:0,en:1,ru:2};
const extra=[['Լիցքի միկրոսխեմա','Charger IC','Контроллер заряда'],['Լիցքի միկրոսխեմա','Charging IC','Контроллер заряда'],['Ռադիոմոդեմ','Baseband','Модем'],['Էկրանի լուսավորություն','Backlight','Подсветка'],['Պլատայի քարտեզ','Boardview','Бордвью'],['Վերատաքացում','Reflow','Прогрев'],['Ցատկիչ','Jumper','Перемычка']];
const terms=[...DICT,...extra];
// ընդհանուր իմաստ ունեցող բառերը տեքստում չեն փոխվում
const skip=new Set(['power','current','voltage drop']);
const esc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const variants=t=>t.split('/').flatMap(v=>{const m=v.match(/^(.*?)\s*\(([^)]*)\)\s*$/);return m?[m[1],m[2]]:[v]}).map(v=>v.trim()).filter(v=>v.length>1);
const name=r=>r[IDX[lang]].split('/')[0].replace(/\s*\([^)]*\)\s*$/,'').trim();
const byVar=new Map(),whole=new Map();
terms.forEach(r=>{[1,2,0].forEach(i=>variants(r[i]).forEach(v=>{const k=v.toLowerCase();if(!whole.has(k))whole.set(k,r);if(i===1&&!skip.has(k))byVar.set(k,r)}))});
const inline=new RegExp('(?<![A-Za-z0-9/_.-])('+[...byVar.keys()].sort((a,b)=>b.length-a.length).map(esc).join('|')+')(?![A-Za-z0-9/_]|-[A-Za-z])','gi');
// «Ռեզիստոր (Resistor / Резистор)» ձևը
const pair=/\(([A-Za-z][^()А-Яа-я]*?)\s*[\/,]\s*([А-Яа-яЁё][^()]*)\)/;
function convert(t){
  const w=t.trim(),r=whole.get(w.toLowerCase());
  if(r)return t.replace(w,()=>name(r));
  const m=t.match(pair);
  if(m){
    const before=t.slice(0,m.index).trimEnd(),after=t.slice(m.index+m[0].length);
    const pick={hy:'',en:m[1].trim(),ru:m[2].trim()}[lang];
    const short=before.length>0&&before.length<=45&&!/[։.:]/.test(before);
    const head=lang==='hy'?before:short?pick:before+' ('+pick+')';
    return head+(after?convert(after):'');
  }
  let out=t.replace(inline,x=>name(byVar.get(x.toLowerCase())));
  // «կառավարիչ-ի» → «կառավարիչի», «Մարտկոց (Մարտկոց)» → «Մարտկոց»
  if(lang==='hy')out=out.replace(/([\u0561-\u0587])-(?=[\u0561-\u0587])/g,(x,c,i)=>t.includes(x)?x:c).replace(/([աո])(ի)(?![\u0561-\u0587])|([աո])ից(?![\u0561-\u0587])/g,(x,v,i,v2)=>t.includes(x)?x:v?v+'յ'+i:v2+'յից').replace(/աը(?![\u0561-\u0587])/g,'ան').replace(/([\u0531-\u0587]{3,}) \(\1\)/gi,'$1');
  return out;
}
function apply(root){
  if(!lang)return;
  const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;
  while((n=w.nextNode())){
    const p=n.parentElement;
    if(!p||p.closest('svg,script,style,textarea,input,[data-tool="dict"],[data-tool="card"],[data-tool="compat"],[data-tool="suppliers"],[data-tool="stats"],figcaption'))continue;
    if(n.nodeValue.trim()){const v=convert(n.nodeValue);if(v!==n.nodeValue)n.nodeValue=v}
  }
}
const roots=['main','nav'].map(i=>document.getElementById(i));
new MutationObserver(list=>list.forEach(m=>m.addedNodes.forEach(x=>{if(x.nodeType===1)apply(x);else if(x.nodeType===3&&x.parentElement)apply(x.parentElement)}))).observe(document.querySelector('.layout'),{childList:true,subtree:true});

const btn=document.createElement('button');btn.id='lang';btn.textContent='🌐';btn.setAttribute('aria-label','Տերմինների լեզուն');
document.getElementById('theme').before(btn);
const menu=document.createElement('div');menu.id='langmenu';menu.hidden=true;
menu.innerHTML='<small>Տերմինների անունները</small>'+[['','Բոլորը (ինչպես գրված է)'],['hy','Հայերեն'],['ru','Русский'],['en','English']].map(([k,n])=>`<button data-l="${k}">${n}</button>`).join('');
document.body.appendChild(menu);
const mark=()=>menu.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===lang));
btn.onclick=e=>{e.stopPropagation();menu.hidden=!menu.hidden;mark()};
menu.onclick=e=>{const b=e.target.closest('button');if(!b)return;lang=b.dataset.l;try{localStorage.setItem(KEY,lang)}catch(x){}menu.hidden=true;render()};
addEventListener('click',e=>{if(!menu.contains(e.target))menu.hidden=true});
window.termConvert=(t,l)=>{const o=lang;lang=l;const v=convert(t);lang=o;return v};
})();
