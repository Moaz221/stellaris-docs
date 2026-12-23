(function(){
const C=window.DOCS;
const qs=new URLSearchParams(location.search);
let lang=qs.get('lang')||localStorage.dl||((navigator.language||'').startsWith('ar')?'ar':'en');
let theme=localStorage.dt||'dark';
const expanded=new Set();
const $=s=>document.querySelector(s);
const t=o=>typeof o==='string'?o:(o&&(o[lang]||o.en))||'';
const esc=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const L={prev:{en:'Previous',ar:'السابق'},next:{en:'Next',ar:'التالي'},crumb:{en:'Guide',ar:'الدليل'},
 top:{en:'Back to top',ar:'لأعلى'},close:{en:'Close',ar:'إغلاق'},pages:{en:'pages',ar:'صفحة'},
 shot:{en:'Real screenshot',ar:'لقطة من التطبيق'},design:{en:'Screen design',ar:'تصميم الشاشة'}};
const finePointer=window.matchMedia('(hover:hover) and (pointer:fine)').matches;
document.documentElement.classList.add('js');

/* ---------- annotated screenshot ---------- */
function Shot(page,shot){
  const f=document.createElement('div');f.className='shot';
  const frame=document.createElement('div');frame.className='shot-frame';
  frame.innerHTML='<span>'+esc(C.ui.placeholder[lang])+'<br><b>'+esc(t(shot.caption||page.title))+'</b></span>';
  const src='assets/shots/'+shot.id+'.jpg';
  const img=new Image();img.alt=t(shot.caption||page.title);img.loading='lazy';
  img.onload=()=>{frame.innerHTML='';frame.appendChild(img);(shot.marks||[]).forEach(m=>{if(m.x==null)return;const d=document.createElement('span');d.className='mark';d.style.left=m.x+'%';d.style.top=m.y+'%';d.textContent=m.n;frame.appendChild(d)})};
  img.src=src;
  const ol=document.createElement('ol');ol.className='shot-list';
  (shot.marks||[]).forEach(m=>{const li=document.createElement('li');li.innerHTML='<span class="n">'+m.n+'</span><span>'+esc(t(m))+'</span>';ol.appendChild(li)});
  f.append(frame,ol);return f;
}

/* ---------- screenshot gallery ---------- */
function Gallery(list){
  const g=document.createElement('div');g.className='gallery';
  list.forEach((it,i)=>{
    const fig=document.createElement('figure');
    const a=document.createElement('a');a.href=it.src;a.target='_blank';a.rel='noopener';
    const im=document.createElement('img');im.src=it.src;im.loading='eager';im.decoding='async';im.alt=t(it.caption);
    a.appendChild(im);fig.appendChild(a);
    const cap=document.createElement('figcaption');
    const b=document.createElement('b');b.textContent=(i+1)+'. '+t(it.caption);cap.appendChild(b);
    if(it.text){const sp=document.createElement('span');sp.textContent=t(it.text);cap.appendChild(sp)}
    fig.appendChild(cap);g.appendChild(fig);
  });
  return g;
}

/* ---------- video player ---------- */
function VideoBlock(v){
  const wrap=document.createElement('div');wrap.className='player-wrap';
  const box=document.createElement('div');box.className=v.vertical?'phone-frame':'player';
  const vid=document.createElement('video');
  vid.controls=true;vid.playsInline=true;vid.preload='none';
  vid.poster=v.poster;vid.src=v.src;vid.setAttribute('playsinline','');
  vid.setAttribute('preload','none');
  if(v.ratio){box.style.setProperty('--ratio',v.ratio)}
  box.appendChild(vid);
  const btn=document.createElement('button');
  btn.type='button';btn.className='play-btn';
  btn.setAttribute('aria-label',t({en:'Play video',ar:'شغّل الفيديو'}));
  btn.innerHTML='<span></span>';
  btn.onclick=()=>{box.classList.add('started');const p=vid.play();if(p&&p.catch)p.catch(()=>{})};
  vid.addEventListener('play',()=>box.classList.add('started'));
  box.appendChild(btn);
  wrap.appendChild(box);
  if(v.caption){const c=document.createElement('p');c.className='player-note';c.textContent=t(v.caption);wrap.appendChild(c)}
  return wrap;
}

/* ---------- 3D particle globe (hero) ---------- */
function startGlobe(canvas,art){
  const ctx=canvas.getContext('2d');
  if(!ctx) return;
  const N=window.innerWidth<760?96:190;
  const pts=[];
  for(let i=0;i<N;i++){
    const y=1-(i/(N-1))*2;
    const r=Math.sqrt(Math.max(0,1-y*y));
    const th=i*2.399963229728653;
    pts.push([Math.cos(th)*r,y,Math.sin(th)*r]);
  }
  const rings=[[0,0,1,0],[0,0.6,0.75,0.35],[0,-0.55,0.8,-0.3]];
  let W=1,H=1,cx=0,cy=0,R=120, mobile=false;
  let px=0,py=0,tx=0,ty=0,scrollRot=0,visible=true;
  function resize(){
    const dpr=Math.min(window.devicePixelRatio||1,2);
    const w=canvas.clientWidth||canvas.parentElement.clientWidth||1;
    const h=canvas.clientHeight||canvas.parentElement.clientHeight||1;
    W=w;H=h;canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);
    ctx.setTransform(dpr,0,0,dpr,0,0);
    mobile=!art||getComputedStyle(art).display==='none'||art.offsetWidth===0;
    const b=canvas.getBoundingClientRect();
    if(mobile){
      cx=w*0.5;cy=h*0.46;R=Math.min(w,h)*0.44;
    }else{
      const a=art.getBoundingClientRect();
      cx=a.left-b.left+a.width/2;cy=a.top-b.top+a.height/2;R=Math.min(a.width,a.height)*0.44;
    }
  }
  function frame(ts){
    if(!visible){return}
    const time=reduceMotion?0:ts*0.00022;
    px+=(tx-px)*0.05;py+=(ty-py)*0.05;
    const ay=px+time+scrollRot, ax=py;
    const cosY=Math.cos(ay),sinY=Math.sin(ay),cosX=Math.cos(ax),sinX=Math.sin(ax);
    ctx.clearRect(0,0,W,H);
    ctx.globalCompositeOperation='lighter';
    const scale=mobile?1.5:1.75;
    for(let i=0;i<pts.length;i++){
      const p=pts[i];
      let x=p[0],y=p[1],z=p[2];
      let x1=x*cosY+z*sinY, z1=-x*sinY+z*cosY;
      let y1=y*cosX-z1*sinX, z2=y*sinX+z1*cosX;
      const persp=1/(2.35-z2);
      const sx=cx+x1*R*persp*scale, sy=cy+y1*R*persp*scale;
      const depth=(z2+1)/2;
      const alpha=(0.10+depth*0.85)*(mobile?0.75:1);
      const rad=(0.5+depth*1.9)*(mobile?0.85:1);
      ctx.beginPath();
      ctx.fillStyle=depth>0.52
        ? 'rgba(108,192,238,'+alpha.toFixed(3)+')'
        : 'rgba(142,211,247,'+alpha.toFixed(3)+')';
      ctx.arc(sx,sy,rad,0,6.28318);
      ctx.fill();
    }
    for(let r=0;r<rings.length;r++){
      const ring=rings[r],tilt=ring[1],rr=ring[2],off=ring[3];
      const cr=Math.cos(tilt),sr=Math.sin(tilt);
      ctx.beginPath();
      for(let k=0;k<=72;k++){
        const a=(k/72)*6.28318+off;
        let x=Math.cos(a)*rr, y=Math.sin(a)*rr*0.28+tilt*0.0, z=Math.sin(a)*rr*0.6;
        let y2=y*cr-z*sr, z2=y*sr+z*cr;
        let x1=x*cosY+z2*sinY, zz=-x*sinY+z2*cosY;
        let y3=y2*cosX-zz*sinX, z3=y2*sinX+zz*cosX;
        const persp=1/(2.35-z3);
        const sx=cx+x1*R*persp*scale, sy=cy+y3*R*persp*scale;
        if(k===0){ctx.moveTo(sx,sy)}else{ctx.lineTo(sx,sy)}
      }
      ctx.strokeStyle='rgba(108,192,238,'+(r===0?0.30:0.16)+')';
      ctx.lineWidth=1;
      ctx.stroke();
    }
    ctx.globalCompositeOperation='source-over';
    requestAnimationFrame(frame);
  }
  function onScroll(){
    const y=window.scrollY||0;
    scrollRot=y*0.0016;
    canvas.style.opacity=mobile?String(Math.max(0.18,0.5-Math.min(0.35,y/1200))):String(Math.max(0.25,0.55-Math.min(0.3,y/1400)));
  }
  function onMove(e){
    tx=(e.clientX/window.innerWidth-0.5)*1.15;
    ty=(e.clientY/window.innerHeight-0.5)*0.75;
  }
  resize();onScroll();
  if('ResizeObserver' in window){try{new ResizeObserver(()=>resize()).observe(canvas)}catch(e){}}
  requestAnimationFrame(()=>resize());
  window.addEventListener('resize',resize,{passive:true});
  window.addEventListener('scroll',onScroll,{passive:true});
  if(!reduceMotion&&finePointer) window.addEventListener('pointermove',onMove,{passive:true});
  if('IntersectionObserver' in window){
    new IntersectionObserver(es=>{es.forEach(e=>{visible=e.isIntersecting})},{threshold:0}).observe(canvas);
  }
  requestAnimationFrame(frame);
}

/* ---------- hero ---------- */
function Hero(page){
  const h=C.hero||{};
  const sec=document.createElement('section');sec.className='hero';
  const canvas=document.createElement('canvas');canvas.className='hero-canvas';canvas.setAttribute('aria-hidden','true');
  const inner=document.createElement('div');inner.className='hero-inner';
  const copy=document.createElement('div');copy.className='hero-copy';
  copy.innerHTML='<span class="kicker">'+esc(t(h.kicker))+'</span>'
    +'<h1 class="hero-title">'+esc(t(h.title))+'</h1>'
    +'<p class="hero-lead">'+esc(t(h.lead||page.lead))+'</p>'
    +'<div class="hero-cta">'
      +'<a class="btn btn-primary" href="#/start-here">'+esc(t(h.cta1))+'</a>'
      +'<button class="btn btn-ghost" type="button" data-goto="watch"><span class="play-tri"></span>'+esc(t(h.cta2))+'</button>'
    +'</div>'
    +'<ul class="hero-chips">'+(h.chips||[]).map(c=>'<li>'+esc(t(c))+'</li>').join('')+'</ul>';
  const art=document.createElement('div');art.className='hero-art';art.setAttribute('aria-hidden','true');
  inner.append(copy,art);sec.append(canvas,inner);
  const go=copy.querySelector('[data-goto]');
  if(go) go.onclick=()=>{const w=document.getElementById('watch');if(w)w.scrollIntoView({behavior:reduceMotion?'auto':'smooth',block:'start'})};
  startGlobe(canvas,art);
  return sec;
}

/* ---------- tilt ---------- */
function tilt(el){
  if(!finePointer||reduceMotion) return;
  el.classList.add('tilt');
  el.addEventListener('pointermove',e=>{
    const r=el.getBoundingClientRect();
    const dx=(e.clientX-r.left)/r.width-0.5;
    const dy=(e.clientY-r.top)/r.height-0.5;
    el.style.transform='perspective(900px) rotateY('+(dx*7).toFixed(2)+'deg) rotateX('+(-dy*7).toFixed(2)+'deg) translateY(-3px)';
  });
  el.addEventListener('pointerleave',()=>{el.style.transform=''});
}

/* ---------- page render ---------- */
let io=null;
function render(){
  document.documentElement.lang=lang;
  document.documentElement.dir=lang==='ar'?'rtl':'ltr';
  document.documentElement.dataset.theme=theme;
  $('#lang').textContent=lang==='ar'?'EN':'AR';
  $('#search').placeholder=C.ui.search[lang];
  const id=(location.hash.replace('#/','')||'home');
  const page=C.pages.find(p=>p.id===id)||C.pages[0];
  const order=[];C.pages.forEach(p=>{if(order.indexOf(p.group)<0)order.push(p.group)});
  expanded.add(page.group);
  // ---- top navigation ----
  let tn='';
  order.forEach(g=>{
    const on=page.group===g;
    tn+='<button type="button" class="tn-g'+(on?' on':'')+'" data-g="'+esc(g)+'" aria-expanded="false" aria-controls="tnPanel"><span>'+esc(t(C.groups[g]))+'</span><em>'+C.pages.filter(p=>p.group===g).length+'</em></button>';
  });
  $('#tnScroll').innerHTML=tn;
  const panel=$('#tnPanel');
  window.__tnOpen=null;
  window.__tnClose=function(){
    if(!panel)return;
    panel.hidden=true;window.__tnOpen=null;
    document.querySelectorAll('.tn-g').forEach(b=>{b.classList.remove('open');b.setAttribute('aria-expanded','false')});
  };
  const openTn=(g,btn)=>{
    const pages=C.pages.filter(p=>p.group===g);
    panel.innerHTML='<div class="tn-panel-in"><b>'+esc(t(C.groups[g]))+'</b><div class="tn-grid">'
      +pages.map(p=>'<a href="#/'+p.id+'" class="'+(p.id===page.id?'on':'')+'"'+(p.id===page.id?' aria-current="page"':'')+'>'+esc(t(p.title))+'</a>').join('')
      +'</div></div>';
    panel.hidden=false;window.__tnOpen=g;btn.classList.add('open');btn.setAttribute('aria-expanded','true');
    panel.querySelectorAll('a').forEach(x=>x.onclick=()=>window.__tnClose());
  };
  document.querySelectorAll('.tn-g').forEach(b=>{
    b.onclick=()=>{const g=b.dataset.g;if(window.__tnOpen===g){window.__tnClose()}else{openTn(g,b)}};
    if(b.classList.contains('on')&&b.scrollIntoView){b.scrollIntoView({block:'nearest',inline:'center'})}
  });
  const el=$('#content');el.innerHTML='';
  const toc=[];
  if(page.id==='home'){
    el.appendChild(Hero(page));
  }else{
    const crumb=document.createElement('nav');crumb.className='crumb';crumb.setAttribute('aria-label',t(L.crumb));
    crumb.innerHTML='<a href="#/home">'+esc(t(L.crumb))+'</a><i aria-hidden="true">\u203a</i><span>'+esc(t(C.groups[page.group]))+'</span><i aria-hidden="true">\u203a</i><b aria-current="page">'+esc(t(page.title))+'</b>';
    el.appendChild(crumb);
    const h1=document.createElement('h1');h1.textContent=t(page.title);el.appendChild(h1);
    if(page.lead){const p=document.createElement('p');p.className='lead';el.appendChild(p);p.textContent=t(page.lead)}
  }
  (page.sections||[]).forEach((s,i)=>{
    let head=null;
    if(s.h){head=document.createElement('h2');head.id='s'+i;head.textContent=t(s.h);el.appendChild(head);toc.push([head.id,t(s.h)])}
    if(s.p){const e=document.createElement('p');e.textContent=t(s.p);el.appendChild(e)}
    if(s.list){const u=document.createElement('ul');s.list.forEach(x=>{const li=document.createElement('li');li.textContent=t(x);u.appendChild(li)});el.appendChild(u)}
    if(s.steps){const u=document.createElement('ol');s.steps.forEach(x=>{const li=document.createElement('li');li.textContent=t(x);u.appendChild(li)});el.appendChild(u)}
    if(s.note){const e=document.createElement('div');e.className='note';e.textContent=t(s.note);el.appendChild(e)}
    if(s.shot){el.appendChild(Shot(page,s.shot))}
    if(s.gallery){el.appendChild(Gallery(s.gallery))}
    if(s.video){const w=document.createElement('div');if(s.id)w.id=s.id;w.appendChild(VideoBlock(s.video));el.appendChild(w)}
    if(s.videos){const w=document.createElement('div');w.className='video-pair';if(s.id)w.id=s.id;s.videos.forEach(v=>w.appendChild(VideoBlock(v)));el.appendChild(w)}
    if(s.cards){const d=document.createElement('div');d.className='grid';s.cards.forEach(c=>{const a=document.createElement('a');a.className='card';a.href='#/'+c.to;a.innerHTML='<b>'+esc(t(c.title))+'</b><small>'+esc(t(c.text))+'</small>';d.appendChild(a);tilt(a)});el.appendChild(d)}
  });
  const idx=C.pages.indexOf(page);
  const pv=C.pages[idx-1],nx=C.pages[idx+1];
  if(pv||nx){
    const nav=document.createElement('nav');nav.className='pager';nav.setAttribute('aria-label',t(L.next));
    if(pv)nav.innerHTML+='<a class="pg" href="#/'+pv.id+'"><small>'+esc(t(L.prev))+'</small><b>'+esc(t(pv.title))+'</b></a>';
    if(nx)nav.innerHTML+='<a class="pg nxt" href="#/'+nx.id+'"><small>'+esc(t(L.next))+'</small><b>'+esc(t(nx.title))+'</b></a>';
    el.appendChild(nav);
  }
  $('#toc').innerHTML=toc.length?'<b>'+esc(C.ui.onpage[lang])+'</b>'+toc.map(x=>'<a href="#/'+page.id+'" data-s="'+x[0]+'">'+esc(x[1])+'</a>').join(''):'';
  document.querySelectorAll('#toc a').forEach(a=>a.onclick=e=>{e.preventDefault();const s=document.getElementById(a.dataset.s);if(s)s.scrollIntoView({behavior:reduceMotion?'auto':'smooth'})});
  document.title=t(page.title)+' - STELLARIS';
  if(window.__tnClose)window.__tnClose();
  document.body.classList.remove('menu-open');
  // reveal animations
  if(io)io.disconnect();
  const kids=[...el.children].filter(n=>n.tagName!=='SECTION'||!n.classList.contains('hero'));
  kids.forEach((n,i)=>{n.classList.add('reveal');n.style.transitionDelay=Math.min(i*40,240)+'ms'});
  el.classList.remove('page-in');void el.offsetWidth;el.classList.add('page-in');
  if('IntersectionObserver' in window && !reduceMotion){
    io=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -4% 0px',threshold:.02});
    kids.forEach(n=>io.observe(n));
    kids.forEach(n=>{const r=n.getBoundingClientRect();if(r.top<window.innerHeight*1.2)n.classList.add('in')});
    clearTimeout(window.__revealTimer);
    window.__revealTimer=setTimeout(()=>{kids.forEach(n=>n.classList.add('in'))},900);
  }else{kids.forEach(n=>n.classList.add('in'))}
  onScrollUI();
}

/* ---------- search ---------- */
function norm(x){
  return String(x==null?'':x).toLowerCase()
    .replace(/[\u064B-\u0652\u0670\u0640]/g,'')
    .replace(/[\u0623\u0625\u0622]/g,'\u0627')
    .replace(/\u0649/g,'\u064A').replace(/\u0629/g,'\u0647')
    .replace(/[^\p{L}\p{N}]+/gu,' ')
    .replace(/\s+/g,' ').trim();
}
function rawOf(o){return o&&(o[lang]||o.en||o.ar||'')||''}
function buildIndex(){
  const idx=[];
  C.pages.forEach(p=>{
    const parts=[p.lead].filter(Boolean);
    idx.push({id:p.id,si:-1,pt:t(p.title),h:t(p.title),parts,ar:norm(t(p.title)+' '+t(p.lead||'')),en:norm(t(p.title)+' '+t(p.lead||''))});
    (p.sections||[]).forEach((s,i)=>{
      const parts=[];
      ['h','p','note'].forEach(k=>{if(s[k])parts.push(s[k])});
      (s.list||[]).concat(s.steps||[]).forEach(y=>parts.push(y));
      if(s.shot)(s.shot.marks||[]).forEach(m=>parts.push({en:m.en,ar:m.ar}));
      if(s.gallery)s.gallery.forEach(g=>parts.push(g.caption));
      if(s.videos)s.videos.forEach(v=>{if(v.caption)parts.push(v.caption)});
      if(s.video&&s.video.caption)parts.push(s.video.caption);
      if(s.cards)s.cards.forEach(c=>parts.push(c.title,c.text));
      if(!parts.length)return;
      const ar=norm(parts.map(x=>x&&x.ar||'').join(' '));
      const en=norm(parts.map(x=>x&&x.en||'').join(' '));
      idx.push({id:p.id,si:i,pt:t(p.title),h:t(s.h||p.title),parts,ar,en});
    });
  });
  return idx;
}
let INDEX=null;
function snippet(entry,q){
  const toks=norm(q).split(' ').filter(Boolean);
  for(const part of entry.parts){
    const raw=rawOf(part);if(!raw)continue;
    const words=raw.split(/\s+/);
    for(let i=0;i<words.length;i++){
      const nw=norm(words[i]);
      if(toks.some(tk=>nw.indexOf(tk)>=0)){
        return words.slice(Math.max(0,i-8),i+16).join(' ');
      }
    }
  }
  return rawOf(entry.parts[0]||{}).slice(0,110);
}
const SYN={'دوا':['دواء','ادويه'],'دواء':['دوا','ادويه'],'ادويه':['دواء','دوا'],
 'اشعه':['تحليل','صوره'],'تحليل':['اشعه'],'مواعيد':['موعد','ميعاد'],'موعد':['مواعيد','ميعاد'],
 'ميعاد':['موعد','مواعيد'],'دكتور':['طبيب'],'طبيب':['دكتور'],'سجلات':['سجل'],'سجل':['سجلات'],
 'مخاطر':['خطر'],'خطر':['مخاطر'],'تقييم':['مخاطر'],'صوره':['اشعه'],'ادويه':['دواء']};
function expand(toks){return toks.map(function(tk){return [tk].concat(SYN[tk]||[])});}
function score(entry,grps,phrase){
  let n=0;for(const g of grps){if(g.some(function(tk){return entry.ar.includes(tk)||entry.en.includes(tk)}))n++;}
  if(n<grps.length)return -1;
  let sc=n*10;
  if(phrase&&(entry.ar.includes(phrase)||entry.en.includes(phrase)))sc+=25;
  if(entry.si===-1)sc+=3;
  if(entry.h&&phrase&&norm(entry.h).includes(phrase))sc+=20;
  return sc;
}
/* ---------- search overlay ---------- */
const ov=document.createElement('div');
ov.id='searchOverlay';ov.className='soverlay';ov.hidden=true;
ov.innerHTML='<div class="soverlay-inner" role="dialog" aria-modal="true">'
 +'<div class="soverlay-head"><input id="soverlayInput" type="text" inputmode="search" autocomplete="off" spellcheck="false">'
 +'<button type="button" class="soverlay-x" aria-label="Close">&#10005;</button></div>'
 +'<div id="soverlayResults" class="soverlay-results"></div>'
 +'<div class="soverlay-foot"><span>&#8593; &#8595;</span><span>Enter</span><span>Esc</span></div></div>';
document.body.appendChild(ov);
const ovInput=ov.querySelector('#soverlayInput');
const ovResults=ov.querySelector('#soverlayResults');
function openSearch(){
  ov.hidden=false;document.body.classList.add('search-open');
  ovInput.placeholder=C.ui.search[lang];
  ovInput.value='';ovResults.innerHTML='';ovResults.dataset.empty='1';
  setTimeout(()=>{try{ovInput.focus()}catch(e){}},30);
}
function closeSearch(){ov.hidden=true;document.body.classList.remove('search-open')}
function runSearch(q){
  if(!q){ovResults.innerHTML='';return}
  if(!INDEX)INDEX=buildIndex();
  const toks=norm(q).split(' ').filter(Boolean),phrase=norm(q);
  const hits=[];
  const grps=expand(toks);
  INDEX.forEach(e=>{const sc=score(e,grps,phrase);if(sc>=0)hits.push([sc,e])});
  hits.sort((a,b)=>b[0]-a[0]);
  const top=hits.slice(0,24);
  ovResults.innerHTML=top.length?top.map(([sc,e])=>
    '<a href="#/'+e.id+'" data-page="'+e.id+'" data-s="'+e.si+'"><b>'+esc(e.si===-1||e.h===e.pt?e.pt:e.pt+' · '+e.h)+'</b>'
    +'<small>'+esc(snippet(e,q))+'</small></a>').join('')
    :'<p class="soverlay-none">'+esc(C.ui.none[lang])+'</p>';
}
let searchTimer=null;
ovInput.addEventListener('input',e=>{
  clearTimeout(searchTimer);
  const q=e.target.value.trim();
  searchTimer=setTimeout(()=>runSearch(q),80);
});
ovInput.addEventListener('keydown',e=>{
  const links=[...ovResults.querySelectorAll('a[data-page]')];
  if(!links.length)return;
  let i=links.findIndex(a=>a.classList.contains('on'));
  if(e.key==='ArrowDown'){e.preventDefault();i=Math.min(links.length-1,i+1)}
  else if(e.key==='ArrowUp'){e.preventDefault();i=Math.max(0,i-1)}
  else if(e.key==='Enter'){e.preventDefault();(links[i]||links[0]).click();return}
  else return;
  links.forEach(a=>a.classList.remove('on'));
  links[i].classList.add('on');
  links[i].scrollIntoView({block:'nearest'});
});
ov.addEventListener('click',e=>{
  if(e.target===ov||e.target.closest('.soverlay-x')){closeSearch();return}
  const a=e.target.closest('a[data-page]');
  if(a){
    e.preventDefault();
    const pg=a.dataset.page,si=Number(a.dataset.s);
    closeSearch();
    const go=()=>{
      if(si<0)return;
      const el=document.getElementById('s'+si);
      if(!el)return;
      el.scrollIntoView({behavior:reduceMotion?'auto':'smooth',block:'start'});
      el.classList.add('flash');
      setTimeout(()=>el.classList.remove('flash'),1800);
    };
    if((location.hash.replace('#/','')||'home')===pg){go()}
    else{location.hash='#/'+pg;setTimeout(go,80)}
  }
});
const headSearch=$('#search');
headSearch.readOnly=true;
headSearch.addEventListener('focus',()=>{headSearch.blur();openSearch()});
headSearch.addEventListener('click',openSearch);
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){
    if(!ov.hidden){closeSearch();return}
    if(window.__tnClose)window.__tnClose();
    return;
  }
  const typing=e.target&&(e.target.tagName==='INPUT'||e.target.tagName==='TEXTAREA');
  if(!typing&&(e.key==='/'||((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'))){e.preventDefault();openSearch()}
});
$('#lang').addEventListener('click',()=>{INDEX=null});

/* ---------- controls ---------- */
$('#lang').onclick=()=>{lang=lang==='ar'?'en':'ar';localStorage.dl=lang;render()};
$('#theme').onclick=()=>{
  theme=theme==='dark'?'light':'dark';localStorage.dt=theme;
  document.documentElement.dataset.theme=theme;
  const m=document.querySelector('meta[name=theme-color]');
  if(m)m.setAttribute('content',theme==='dark'?'#050d16':'#f3f7fd');
  render();
};
if($('#menuBtn')){$('#menuBtn').onclick=()=>{const s=$('#tnScroll');if(s)s.scrollIntoView({block:'nearest'})};}

/* ---------- scroll UI ---------- */
function onScrollUI(){
  const doc=document.documentElement;
  const max=Math.max(1,doc.scrollHeight-window.innerHeight);
  const pct=Math.min(100,Math.max(0,((window.scrollY||0)/max)*100));
  $('#progress').style.width=pct+'%';
  if(typeof syncTop==='function')syncTop();
  const links=[...document.querySelectorAll('#toc a')];
  if(links.length){
    let active=null;
    links.forEach(a=>{const s=document.getElementById(a.dataset.s);if(s&&s.getBoundingClientRect().top<=140)active=a});
    links.forEach(a=>a.classList.toggle('on',a===active));
  }
}
const toTop=document.createElement('button');
toTop.type='button';toTop.id='toTop';toTop.className='totop';toTop.setAttribute('aria-label',t(L.top));
toTop.innerHTML='<span aria-hidden="true">\u2191</span>';
toTop.onclick=()=>window.scrollTo({top:0,behavior:reduceMotion?'auto':'smooth'});
document.body.appendChild(toTop);
function syncTop(){const y=window.scrollY||0;toTop.classList.toggle('on',y>520)}
window.addEventListener('scroll',syncTop,{passive:true});
window.addEventListener('scroll',onScrollUI,{passive:true});
window.addEventListener('resize',onScrollUI,{passive:true});
window.addEventListener('hashchange',()=>{render();window.scrollTo({top:0,behavior:'auto'})});

document.documentElement.dataset.theme=theme;
render();
})();

document.addEventListener('click',e=>{if(window.__tnOpen&&!e.target.closest('.topnav')&&window.__tnClose)window.__tnClose()},true);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&window.__tnClose)window.__tnClose()});
window.addEventListener('hashchange',()=>{if(window.__tnClose)window.__tnClose()});
