/* Local admin: sign up, sign in, recovery code, content and media editor. */
const root=document.getElementById('root');let D;
const hash=async s=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)))].map(b=>b.toString(16).padStart(2,'0')).join('');
function el(tag,props={},...kids){const n=Object.assign(document.createElement(tag),props);n.append(...kids);return n}
async function auth(mode){
 const user=await dbGet('user');mode=mode||(user?'in':'up');
 if(user&&sessionStorage.tf)return editor();
 const email=el('input',{type:'email',placeholder:'Email',required:true}),pw=el('input',{type:'password',placeholder:mode==='reset'?'New password (8+ characters)':'Password (8+ characters)',minLength:8,required:true}),
  code=el('input',{placeholder:'Recovery code',required:mode==='reset',hidden:mode!=='reset'}),msg=el('p');
 const f=el('form',{},el('h1',{textContent:{up:'Create admin account',in:'Sign in',reset:'Reset password'}[mode]}),email,code,pw,el('button',{textContent:'Continue'}),msg);
 if(mode==='in')f.append(el('button',{type:'button',className:'link',textContent:'Forgot password?',onclick:()=>auth('reset')}));
 f.onsubmit=async ev=>{ev.preventDefault();const mail=email.value.toLowerCase();
  if(mode==='up'){const rc=crypto.randomUUID().slice(0,13),salt=crypto.randomUUID();
   await dbSet('user',{email:mail,salt,pw:await hash(salt+pw.value),rc:await hash(salt+rc)});
   sessionStorage.tf=1;root.replaceChildren(el('p',{textContent:'Write down your recovery code. It is shown once: '+rc}),el('button',{textContent:'I have saved it',onclick:editor}));return}
  const ok=user.email===mail&&(mode==='in'?await hash(user.salt+pw.value)===user.pw:await hash(user.salt+code.value.trim())===user.rc);
  if(!ok){msg.textContent='Those details do not match. Check them and try again.';return}
  if(mode==='reset')await dbSet('user',{...user,pw:await hash(user.salt+pw.value)});
  sessionStorage.tf=1;editor()};
 root.replaceChildren(f);
}
const isMedia=k=>/^(logo|image|images|src|video|poster|slides)$/.test(k);
function field(obj,key,parent){
 const v=obj[key],name=Array.isArray(obj)?'Item '+(+key+1):key;
 if(v&&typeof v==='object'){
  const box=el('details',{},el('summary',{textContent:name}));
  Object.keys(v).forEach(k=>box.append(field(v,k,key)));
  if(Array.isArray(v))box.append(el('button',{type:'button',textContent:'Add item',onclick:()=>{const t=v.at(-1)??({gallery:{src:'',category:'water_storage'},steps:{title:'',text:'',image:''},divisions:{title:'',images:[''],points:['']}}[key]??'');v.push(structuredClone(t));box.append(field(v,v.length-1,key));}}));
  if(Array.isArray(obj))box.append(el('button',{type:'button',className:'del',textContent:'Delete item',onclick:()=>{obj.splice(+key,1);editor()}}));
  return box}
 const media=isMedia(key)||isMedia(parent);
 const input=el(!media&&String(v).length>60?'textarea':'input',{value:String(v).startsWith('data:')?'(uploaded file)':v,readOnly:String(v).startsWith('data:'),oninput:()=>obj[key]=input.value});
 const lab=el('label',{},name,input);
 const pic=el('img',{src:media?v:'',hidden:!media||!v||String(v).startsWith('data:video')||/\.(mp4|webm)$/.test(v),width:140,alt:''});if(media)lab.append(pic);
 if(media)lab.append(el('input',{type:'file',accept:'image/*,video/mp4,video/webm',onchange:ev=>{const r=new FileReader();r.onload=()=>{obj[key]=r.result;input.value='(uploaded file)';input.readOnly=true;pic.src=r.result;pic.hidden=!r.result.startsWith('data:image')};r.readAsDataURL(ev.target.files[0])}}),el('button',{type:'button',className:'del',textContent:'Remove file',onclick:()=>{obj[key]='';input.value='';input.readOnly=false;pic.hidden=true}}));
 if(Array.isArray(obj))lab.append(el('button',{type:'button',className:'del',textContent:'Delete item',onclick:()=>{obj.splice(+key,1);editor()}}));
 return lab;
}
async function publish(data){try{await dbSet(KEY,data);announce();alert('Saved. The website is updated.')}catch(x){alert('Could not save: '+x.message)}}
async function editor(){
 D=D||(await dbGet(KEY))||structuredClone(DEFAULTS);
 const bar=el('nav',{},el('button',{textContent:'Save changes',onclick:()=>publish(D)}),el('a',{href:'index.html',target:'_blank',textContent:'View website'}),
  el('button',{textContent:'Export backup',onclick:()=>{el('a',{href:URL.createObjectURL(new Blob([JSON.stringify(D)])),download:'trailflex-content.json'}).click()}}),
  el('label',{},'Import backup',el('input',{type:'file',accept:'.json',onchange:async ev=>{D=JSON.parse(await ev.target.files[0].text());editor()}})),
  el('button',{textContent:'Sign out',onclick:()=>{delete sessionStorage.tf;D=null;auth('in')}}));
 root.replaceChildren(bar,...Object.keys(D).map(k=>field(D,k)));
}
auth();
