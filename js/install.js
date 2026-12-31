// «Տեղադրել հավելվածը» էջը։ Օֆլայն ռեժիմ չկա (ծառայողական worker չի օգտագործվում)։
(function(){
let ask=null;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();ask=e;const b=document.getElementById('inst');if(b)b.hidden=false});
SITE.push({id:'app',icon:'📲',title:'Տեղադրել հեռախոսում',intro:'Բացեք որպես հավելված՝ գլխավոր էկրանից։',pages:[{id:'install',title:'Տեղադրել որպես հավելված',html:'<div data-tool="install"></div>'}]});
TOOLS.install=el=>{
  el.innerHTML=`<p><button id="inst" class="on" ${ask?'':'hidden'}>📲 Տեղադրել հիմա</button></p>
  <div class="card"><h3>Android (Chrome)</h3><ol><li>Բացեք կայքը Chrome-ով</li><li>Սեղմեք ⋮ մենյուն</li><li>Ընտրեք «Install app» կամ «Add to Home screen»</li></ol></div>
  <div class="card"><h3>iPhone / iPad (Safari)</h3><ol><li>Բացեք կայքը Safari-ով</li><li>Սեղմեք «Share» կոճակը</li><li>Ընտրեք «Add to Home Screen», հետո «Add»</li></ol></div>
  <p class="tip">Հավելվածին ինտերնետ է պետք. այն օֆլայն չի աշխատում։ Թարմացումները գալիս են ինքնաբերաբար։</p>`;
  el.querySelector('#inst').onclick=async()=>{if(!ask)return;ask.prompt();await ask.userChoice;ask=null;el.querySelector('#inst').hidden=true};
};
})();
