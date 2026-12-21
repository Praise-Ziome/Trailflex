/* Renders the site from saved content; re-renders when admin saves. */
const $=s=>document.querySelector(s), e=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const isVid=s=>/^data:video|\.(mp4|webm)$/i.test(s);
const media=(s,alt)=>!s?'':isVid(s)?`<video src="${e(s)}" controls preload="metadata"></video>`:`<img src="${e(s)}" alt="${e(alt)}" loading="lazy" class="zoom" tabindex="0">`;
let timer,D;
async function render(){
 D=(await dbGet(KEY).catch(()=>null))||DEFAULTS;
 const {company:c,hero:h,about:a}=D, cats=[...new Set(D.gallery.map(g=>g.category))], nice=s=>s.replace(/_/g,' ');
 $('#logo').src=D.logo; $('footer .slogan').textContent=c.slogan;
 $('#wa').href=`https://wa.me/${c.whatsapp.replace(/\D/g,'')}?text=${encodeURIComponent('Hello TrailFlex Civil Works, I would like to enquire about your services.')}`;
 $('#app').innerHTML=`
<section id="home" class="hero">${h.video?`<video class="bg on" src="${e(h.video)}" poster="${e(h.poster)}" autoplay muted loop playsinline></video>`:h.slides.map((s,i)=>`<img class="bg${i?'':' on'}" src="${e(s)}" alt="">`).join('')}
<div><p class="slogan">${e(c.slogan)}</p><h1>${e(h.title)}</h1><p>${e(h.text)}</p><a class="btn" href="#contact">Request a Quotation</a> <a class="btn ghost" href="tel:${e(c.phone.replace(/\s/g,''))}">Call ${e(c.phone)}</a></div></section>
<p class="strip">${e(D.strip)}</p>
<section id="about"><h2>About Us</h2><p class="lead">${e(a.position)}</p><p class="lead">${e(a.clients)}</p><div class="cols"><article><h3>Mission</h3><p>${e(a.mission)}</p></article><article><h3>Vision</h3><p>${e(a.vision)}</p></article></div>
<h3>Core Values</h3><ul class="values">${a.values.map(v=>`<li>${e(v)}</li>`).join('')}</ul><blockquote>${e(a.brand)}</blockquote></section>
<section id="divisions" class="navy"><h2>Our Divisions</h2>${D.divisions.map(d=>`<article class="division${d.images.some(Boolean)?'':' plain'}"><div class="shots">${d.images.map(s=>media(s,d.title)).join('')}</div><div><h3>${e(d.title)}</h3><ul>${d.points.map(p=>`<li>${e(p)}</li>`).join('')}</ul></div></article>`).join('')}</section>
<section id="solutions"><h2>Products and Technical Solutions</h2><div class="cards">${D.solutions.map(x=>`<figure class="card">${media(x.image,x.name)}<figcaption>${e(x.name)}</figcaption></figure>`).join('')}</div></section>
<section id="projects"><h2>Projects and Installations</h2><div class="filters">${['all',...cats].map(x=>`<button data-f="${e(x)}">${e(nice(x))}</button>`).join('')}</div>
<div class="grid">${D.gallery.map(g=>`<figure data-c="${e(g.category)}">${media(g.src,'Trailflex '+nice(g.category))}</figure>`).join('')}</div></section>
<section id="process" class="alt"><h2>How We Work</h2><p class="lead">${e(D.process.intro)}</p><ol>${D.process.steps.map(s=>`<li><h3>${e(s.title)}</h3><p>${e(s.text)}</p>${media(s.image,s.title)}</li>`).join('')}</ol></section>
<section id="why"><h2>Why Choose Us</h2><ul class="why">${D.why.map(w=>`<li>${e(w)}</li>`).join('')}</ul></section>
<section id="contact" class="navy"><h2>Request a Quotation</h2><div class="cols"><address><p>${e(c.name)}</p><p>${e(c.location)}</p><p><a href="tel:${e(c.phone.replace(/\s/g,''))}">${e(c.phone)}</a></p>${c.email?`<p><a href="mailto:${e(c.email)}">${e(c.email)}</a></p>`:''}<p>${e(c.website)}</p></address>
<form><input name="n" placeholder="Your name" required><input name="p" placeholder="Phone or email" required><textarea name="m" rows="5" placeholder="Tell us about your project" required></textarea><button class="btn">Send by email</button></form></div></section>`;
 $('#app form').onsubmit=ev=>{ev.preventDefault();const f=ev.target,t=`${f.m.value}\n\n${f.n.value}\n${f.p.value}`;
  location.href=`mailto:${c.email}?subject=${encodeURIComponent('Quotation request from '+f.n.value)}&body=${encodeURIComponent(t)}`};
 clearInterval(timer);const sl=[...document.querySelectorAll('img.bg')];let i=0;
 if(sl.length>1)timer=setInterval(()=>{sl[i].classList.remove('on');i=(i+1)%sl.length;sl[i].classList.add('on')},6000);
}
const show=s=>{$('#box img').src=s;$('#box').hidden=false};
document.addEventListener('click',ev=>{const t=ev.target;
 if(t.matches('.zoom'))show(t.src);
 if(t.closest('#box')&&!t.matches('#box img'))$('#box').hidden=true;
 if(t.dataset.f)document.querySelectorAll('.grid figure').forEach(f=>f.hidden=t.dataset.f!=='all'&&f.dataset.c!==t.dataset.f);
 if(t.id==='burger')t.setAttribute('aria-expanded',$('nav').classList.toggle('open'));
 if(t.closest('nav a'))$('nav').classList.remove('open')});
document.addEventListener('keydown',ev=>{if(ev.key==='Escape')$('#box').hidden=true;if(ev.key==='Enter'&&ev.target.matches('.zoom'))show(ev.target.src)});
channel.onmessage=render;
addEventListener('storage',ev=>ev.key==='tf-updated'&&render());
document.addEventListener('visibilitychange',()=>document.hidden||render());
render().then(()=>location.hash&&$(location.hash)?.scrollIntoView());
