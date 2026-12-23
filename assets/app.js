(function(){
const C=window.DOCS; const qs=new URLSearchParams(location.search);let lang=qs.get('lang')||localStorage.dl||((navigator.language||'').startsWith('ar')?'ar':'en');
let theme=localStorage.dt||'dark';
const $=s=>document.querySelector(s);
const t=o=>typeof o==='string'?o:(o[lang]||o.en);
function esc(s){return String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]))}
// reusable annotated screenshot component
// shot: {id, caption, marks:[{n,x,y,en,ar}]}; image assets/shots/<id>-<lang>.png is used only if it exists (real screenshot)
function Shot(page,shot){
  const f=document.createElement('div');f.className='shot';
  const frame=document.createElement('div');frame.className='shot-frame';
  frame.innerHTML='<span>'+esc(C.ui.placeholder[lang])+'<br><b>'+esc(t(shot.caption||page.title))+'</b></span>';
  const src='assets/shots/'+shot.id+'-'+lang+'.png';
  const img=new Image();img.alt=t(shot.caption||page.title);
  img.onload=()=>{frame.innerHTML='';frame.appendChild(img);(shot.marks||[]).forEach(m=>{if(m.x==null)return;const d=document.createElement('span');d.className='mark';d.style.left=m.x+'%';d.style.top=m.y+'%';d.textContent=m.n;frame.appendChild(d)})};
  img.src=src;
  const ol=document.createElement('ol');ol.className='shot-list';
  (shot.marks||[]).forEach(m=>{const li=document.createElement('li');li.innerHTML='<span class="n">'+m.n+'</span><span>'+t(m)+'</span>';ol.appendChild(li)});
  f.append(frame,ol);return f;
}
// screenshot gallery: [{src, caption:{en,ar}, text?}]
function Gallery(list){
  const g=document.createElement('div');g.className='gallery';
  list.forEach((it,i)=>{
    const fig=document.createElement('figure');
    const a=document.createElement('a');a.href=it.src;a.target='_blank';a.rel='noopener';
    const im=document.createElement('img');im.src=it.src;im.loading='lazy';im.decoding='async';im.alt=t(it.caption);
    a.appendChild(im);fig.appendChild(a);
    const cap=document.createElement('figcaption');
    const b=document.createElement('b');b.textContent=(i+1)+'. '+t(it.caption);cap.appendChild(b);
    if(it.text){const sp=document.createElement('span');sp.textContent=t(it.text);cap.appendChild(sp)}
    fig.appendChild(cap);g.appendChild(fig);
  });
  return g;
}
function render(){
  document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';
  document.documentElement.dataset.theme=theme;
  $('#lang').textContent=lang==='ar'?'EN':'AR';
  $('#search').placeholder=C.ui.search[lang];
  const id=(location.hash.replace('#/','')||'home');
  const page=C.pages.find(p=>p.id===id)||C.pages[0];
  // sidebar
  let h='',g='';
  C.pages.forEach(p=>{if(p.group!==g){g=p.group;h+='<h4>'+esc(t(C.groups[g]))+'</h4>'}
    h+='<a href="#/'+p.id+'" class="'+(p.id===page.id?'on':'')+'">'+esc(t(p.title))+'</a>'});
  $('#sidebar').innerHTML=h;
  // content
  const el=$('#content');el.innerHTML='';
  const h1=document.createElement('h1');h1.textContent=t(page.title);el.appendChild(h1);
  if(page.lead){const p=document.createElement('p');p.className='lead';p.textContent=t(page.lead);el.appendChild(p)}
  const toc=[];
  (page.sections||[]).forEach((s,i)=>{
    if(s.h){const e=document.createElement('h2');e.id='s'+i;e.textContent=t(s.h);el.appendChild(e);toc.push([e.id,t(s.h)])}
    if(s.p){const e=document.createElement('p');e.textContent=t(s.p);el.appendChild(e)}
    if(s.list){const u=document.createElement('ul');s.list.forEach(x=>{const li=document.createElement('li');li.textContent=t(x);u.appendChild(li)});el.appendChild(u)}
    if(s.steps){const u=document.createElement('ol');s.steps.forEach(x=>{const li=document.createElement('li');li.textContent=t(x);u.appendChild(li)});el.appendChild(u)}
    if(s.note){const e=document.createElement('div');e.className='note';e.textContent=t(s.note);el.appendChild(e)}
    if(s.shot){el.appendChild(Shot(page,s.shot))}
    if(s.gallery){el.appendChild(Gallery(s.gallery))}
    if(s.cards){const d=document.createElement('div');d.className='grid';s.cards.forEach(c=>{const a=document.createElement('a');a.className='card';a.href='#/'+c.to;a.innerHTML='<b>'+esc(t(c.title))+'</b><br><small>'+esc(t(c.text))+'</small>';d.appendChild(a)});el.appendChild(d)}
  });
  $('#toc').innerHTML=toc.length?'<b>'+esc(C.ui.onpage[lang])+'</b>'+toc.map(x=>'<a href="#'+'/'+page.id+'" data-s="'+x[0]+'">'+esc(x[1])+'</a>').join(''):'';
  document.querySelectorAll('#toc a').forEach(a=>a.onclick=e=>{e.preventDefault();document.getElementById(a.dataset.s).scrollIntoView({behavior:'smooth'})});
  document.title=t(page.title)+' - STELLARIS';
  $('#sidebar').classList.remove('open');
}
function words(p){let s=t(p.title)+' '+t(p.lead||'');(p.sections||[]).forEach(x=>{['h','p','note'].forEach(k=>{if(x[k])s+=' '+t(x[k])});(x.list||[]).concat(x.steps||[]).forEach(y=>s+=' '+t(y));if(x.shot)(x.shot.marks||[]).forEach(m=>s+=' '+t(m))});return s.toLowerCase()}
$('#search').addEventListener('input',e=>{
  const q=e.target.value.trim().toLowerCase(),r=$('#results');
  if(!q){r.hidden=true;return}
  const hits=C.pages.filter(p=>words(p).includes(q)).slice(0,12);
  r.innerHTML=hits.length?hits.map(p=>{const w=words(p),i=w.indexOf(q);return '<a href="#/'+p.id+'">'+esc(t(p.title))+'<small>'+esc(w.slice(Math.max(0,i-30),i+60))+'</small></a>'}).join(''):'<a>'+esc(C.ui.none[lang])+'</a>';
  r.hidden=false});
document.addEventListener('click',e=>{if(!e.target.closest('#results,#search'))$('#results').hidden=true;if(e.target.closest('#results a')){$('#search').value=''}});
$('#lang').onclick=()=>{lang=lang==='ar'?'en':'ar';localStorage.dl=lang;render()};
$('#theme').onclick=()=>{theme=theme==='dark'?'light':'dark';localStorage.dt=theme;render()};
function fitMenu(){const sb=$('#sidebar');if(!sb)return;const h=Math.max(200,(window.visualViewport?window.visualViewport.height:window.innerHeight)-56);sb.style.height=h+'px';sb.style.maxHeight=h+'px';}
$('#menuBtn').onclick=()=>{const sb=$('#sidebar');sb.classList.toggle('open');const open=sb.classList.contains('open');document.body.classList.toggle('menu-open',open);if(open)fitMenu();};
window.addEventListener('resize',fitMenu);
if(window.visualViewport)window.visualViewport.addEventListener('resize',fitMenu);
window.addEventListener('hashchange',()=>{render();window.scrollTo(0,0)});
render();
})();
