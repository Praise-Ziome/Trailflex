/* Renders the site from saved content; re-renders only when that content changes. */
const $=s=>document.querySelector(s), e=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const isVid=s=>/^data:video|\.(mp4|webm)$/i.test(s);
const media=(s,alt)=>!s?'':isVid(s)?`<video src="${e(s)}" controls preload="metadata"></video>`:`<img src="${e(s)}" alt="${e(alt)}" loading="lazy" class="zoom" tabindex="0">`;
const nice=s=>s.replace(/_/g,' '), LIMIT=6;
let D,last,filter='all',all=false,opener;

function renderGallery(){
 const g=D.gallery;
 // "All" previews one photo per category; a category previews its first six.
 const preview=filter==='all'?g.filter((x,i)=>g.findIndex(y=>y.category===x.category)===i):g.filter(x=>x.category===filter);
 const full=filter==='all'?g:preview, items=all?full:preview.slice(0,LIMIT);
 $('.grid').innerHTML=items.map(x=>`<figure>${media(x.src,'Trailflex '+nice(x.category))}</figure>`).join('');
 const more=$('#more');more.hidden=full.length<=items.length&&!all;
 more.textContent=all?'Show fewer photos':`Show all ${full.length} photos`;
 document.querySelectorAll('[data-f]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.f===filter));
}

async function render(){
 const data=(await dbGet(KEY).catch(()=>null))||DEFAULTS, snap=JSON.stringify(data);
 if(snap===last)return; // keeps a half-typed enquiry and the chosen filter intact
 last=snap;D=data;
 const {company:c,hero:h,about:a}=D, tel=e(c.phone.replace(/\s/g,'')), photo=h.slides[0]||h.poster;
 const cats=[...new Set(D.gallery.map(g=>g.category))];
 $('#logo').src=D.logo;$('footer .slogan').textContent=c.slogan;
 $('#wa').href=`https://wa.me/${c.whatsapp.replace(/\D/g,'')}?text=${encodeURIComponent('Hello TrailFlex Civil Works, I would like to enquire about your services.')}`;
 $('#app').innerHTML=`
<section id="home" class="hero"><div class="hero-text"><p class="slogan">${e(c.slogan)}</p><h1>${e(h.title)}</h1><p>${e(h.text)}</p><div class="actions"><a class="btn" href="#contact">Request a Quotation</a><a class="btn ghost" href="tel:${tel}">Call ${e(c.phone)}</a></div></div>
${h.video?`<video class="hero-media" src="${e(h.video)}" poster="${e(h.poster)}" autoplay muted loop playsinline></video>`:`<img class="hero-media" src="${e(photo)}" alt="Trailflex site work">`}</section>
<ul class="strip">${D.strip.split('|').map(s=>`<li>${e(s.trim())}</li>`).join('')}</ul>
<section id="about" class="split"><h2>About Us</h2><div><p class="lead">${e(a.position)}</p><p class="lead">${e(a.clients)}</p><div class="cols"><article><h3>Mission</h3><p>${e(a.mission)}</p></article><article><h3>Vision</h3><p>${e(a.vision)}</p></article></div>
<h3>Core Values</h3><ul class="values">${a.values.map(v=>`<li>${e(v)}</li>`).join('')}</ul><blockquote>${e(a.brand)}</blockquote></div></section>
<section id="divisions" class="navy"><h2>Our Divisions</h2>${D.divisions.map(d=>{const img=d.images.find(Boolean);return `<article class="division${img?'':' plain'}"><div><h3>${e(d.title)}</h3><ul>${d.points.map(p=>`<li>${e(p)}</li>`).join('')}</ul></div>${media(img,d.title)}</article>`}).join('')}</section>
<section id="solutions"><h2>Products and Technical Solutions</h2><ul class="solutions">${D.solutions.map(x=>`<li>${e(x.name)}</li>`).join('')}</ul></section>
<section id="projects" class="alt"><h2>Projects and Installations</h2><div class="filters">${['all',...cats].map(x=>`<button data-f="${e(x)}">${e(nice(x))}</button>`).join('')}</div>
<div class="grid"></div><button id="more" class="btn outline"></button></section>
<section id="process"><h2>How We Work</h2><p class="lead">${e(D.process.intro)}</p><ol class="steps">${D.process.steps.map(s=>`<li><h3>${e(s.title)}</h3><p>${e(s.text)}</p></li>`).join('')}</ol></section>
<section id="why" class="split alt"><h2>Why Choose Us</h2><ul class="why">${D.why.map(w=>`<li>${e(w)}</li>`).join('')}</ul></section>
<section id="contact" class="navy"><h2>Request a Quotation</h2><div class="cols"><address><p>${e(c.name)}</p><p>${e(c.location)}</p><p><a href="tel:${tel}">${e(c.phone)}</a></p>${c.email?`<p><a href="mailto:${e(c.email)}">${e(c.email)}</a></p>`:''}<p>${e(c.website)}</p></address>
<form><input name="n" aria-label="Your name" placeholder="Your name" autocomplete="name" required><input name="p" aria-label="Phone or email" placeholder="Phone or email" required><textarea name="m" rows="5" aria-label="Your project" placeholder="Tell us about your project" required></textarea><button class="btn">Send by email</button></form></div></section>`;
 $('#app form').onsubmit=ev=>{ev.preventDefault();const f=ev.target,t=`${f.m.value}\n\n${f.n.value}\n${f.p.value}`;
  location.href=`mailto:${c.email}?subject=${encodeURIComponent('Quotation request from '+f.n.value)}&body=${encodeURIComponent(t)}`};
 if(!cats.includes(filter))filter='all';
 renderGallery();
}

const show=img=>{opener=img;$('#box img').src=img.src;$('#box img').alt=img.alt;$('#box').hidden=false;$('#box button').focus()};
const hide=()=>{if($('#box').hidden)return;$('#box').hidden=true;opener?.focus()};
const menu=open=>{$('nav').classList.toggle('open',open);$('#burger').setAttribute('aria-expanded',open)};
document.addEventListener('click',ev=>{const t=ev.target;
 if(t.matches('.zoom'))show(t);
 if(t.closest('#box')&&!t.matches('#box img'))hide();
 if(t.dataset.f){filter=t.dataset.f;all=false;renderGallery()}
 if(t.id==='more'){all=!all;renderGallery()}
 if(t.id==='burger')menu(!$('nav').classList.contains('open'));
 if(t.closest('nav a'))menu(false)});
document.addEventListener('keydown',ev=>{if(ev.key==='Escape'){hide();menu(false)}if(ev.key==='Enter'&&ev.target.matches('.zoom'))show(ev.target)});
channel.onmessage=render;
addEventListener('storage',ev=>ev.key==='tf-updated'&&render());
document.addEventListener('visibilitychange',()=>document.hidden||render());
render().then(()=>location.hash&&$(location.hash)?.scrollIntoView());
