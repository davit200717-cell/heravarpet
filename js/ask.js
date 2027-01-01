// Գլխավոր էջի «Հարցրեք» դաշտը. փնտրում է կայքի էջերում (AI չէ) և տալիս արտաքին հղումներ։
(function(){
const STOP=new Set('ինչ ինչու ինչպես եմ է են որ ու և կամ իմ այս այն դեպքում անել պետք չի չեմ հեռախոս հեռախոսը հեռախոսի как что почему телефон не на the how my phone is'.split(' '));
const SYN={'заряжается':'լիցքավոր','зарядка':'լիցքավոր','charging':'լիցքավոր','включается':'միան','экран':'էկրան','дисплей':'էկրան','screen':'էկրան','батарея':'մարտկոց','аккумулятор':'մարտկոց','battery':'մարտկոց','вода':'ջուր','water':'ջուր','греется':'տաքան','камера':'տեսախցիկ','camera':'տեսախցիկ','звук':'լսվ','динамик':'բարձրախոս','сеть':'կապ','паять':'զոդ','гին':'գին','цена':'գին','купить':'գնել','ցանց':'կապ','ցանցը':'կապ'};
window.SYN=SYN;
const stem=w=>w.length>5?w.slice(0,w.length-2):w;
const esc=s=>s.replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
window.askFind=function(q){
  const words=(q.toLowerCase().match(/[\p{L}\p{N}]+/gu)||[]).filter(w=>w.length>1&&!STOP.has(w)).map(w=>SYN[w]||stem(w));
  if(!words.length)return [];
  return flat.map(x=>{const t=x.p.title.toLowerCase();let sc=0,hit=0;
    for(const w of words){const n=Math.min(x.text.split(w).length-1,5);if(n)hit++;sc+=n+(t.includes(w)?8:0)}
    return {x,sc:sc+hit*10,hit}}).filter(r=>r.hit).sort((a,b)=>b.sc-a.sc).slice(0,6).map(r=>{
      const plain=r.x.p.html.replace(/<svg[\s\S]*?<\/svg>/g,' ').replace(/<\/?(?:b|i|a|small|code|span)\b[^>]*>/g,'').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim(),low=plain.toLowerCase();
      const i=Math.max(0,Math.min(...words.map(w=>{const k=low.indexOf(w);return k<0?1e9:k}).filter(k=>k<1e9),plain.length)-60);
      return {...r.x,snip:(i?'…':'')+plain.slice(i===plain.length-60?0:i,(i===plain.length-60?0:i)+170)+'…'}});
};
let lastQ='';
window.askBox=function(el){
  el.innerHTML=`<div class="card ask"><h3>Ի՞նչ ենք վերանորոգում այսօր</h3><form><input type="search" placeholder="Օրինակ՝ Redmi-ն չի լիցքավորվում, ի՞նչ ստուգեմ" aria-label="Ձեր հարցը"><button class="on">Փնտրել</button></form><p class="chips">${['Չի միանում','Չի լիցքավորվում','Ջուր է մտել','Տաքանում է','Սև էկրան','Մարտկոցի գին'].map(c=>`<button type="button">${c}</button>`).join('')}</p><div class="answers" aria-live="polite"></div></div>`;
  const f=el.querySelector('form'),inp=el.querySelector('input'),out=el.querySelector('.answers');
  const go=()=>{const q=inp.value.trim();lastQ=q;if(!q){out.innerHTML='';return}
    const r=askFind(q),e=encodeURIComponent(q),ai=encodeURIComponent('Ես հեռախոս վերանորոգող եմ։ Պատասխանիր հայերեն, քայլ առ քայլ, նշիր անվտանգության ռիսկերը։ Հարց՝ '+q);
    out.innerHTML=(r.length?'<p class="cap">Կայքից՝ ամենահամապատասխան էջերը</p>'+r.map(x=>`<a class="hit" href="${href(x.s,x.p)}"><b>${x.p.title}</b> <small class="cap">${x.s.title}</small><br><span>${esc(x.snip)}</span></a>`).join(''):'<p>Կայքում պատասխան չգտա։ Փորձեք ավելի կարճ հարց կամ հղումները ստորև։</p>')
    +`<p>Փնտրել նաև՝ <a target="_blank" rel="noopener" href="https://chatgpt.com/?q=${ai}">Հարցնել ChatGPT-ին</a> · <a target="_blank" rel="noopener" href="https://www.youtube.com/results?search_query=${e}">YouTube</a> · <a target="_blank" rel="noopener" href="https://www.ifixit.com/Search?query=${e}">iFixit</a> · <a target="_blank" rel="noopener" href="https://www.google.com/search?q=${e}">Google</a></p><p class="cap">AI-ի պատասխանը կարող է սխալ լինել, ստուգեք նախքան պլատային դիպչելը։</p>`;
  };
  f.onsubmit=e=>{e.preventDefault();go()};
  if(lastQ){inp.value=lastQ;go()}
  el.querySelectorAll('.chips button').forEach(b=>b.onclick=()=>{inp.value=b.textContent;go()});
};
})();
