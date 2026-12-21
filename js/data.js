/* Default content (from the company brief) + shared storage. Edit here or in admin.html. */
const G='gallery/', cb=n=>G+'carbon_boxes/carbon_boxes'+n+'.jpg';
const DEFAULTS={
 logo:G+'logo/logo.jpg',
 company:{name:'Trailflex Civil Works Pvt Ltd',slogan:'STRENGTH IN EVERY JOURNEY',website:'www.trailflex.co.zw',location:'Harare, Zimbabwe',phone:'+263 776 527 312',whatsapp:'263776527312',email:'infobluepeaksolutions@proton.me'},
 hero:{title:'Engineering Solutions. Building the Future.',text:'From concept to completion, we deliver infrastructure and engineering solutions built to last.',video:'',poster:G+'leach_pads/leach_pads.jpg',slides:[G+'leach_pads/leach_pads.jpg',G+'galvanized/galvanised2.jpg']},
 strip:'Civil Construction | Mining Infrastructure | Water Engineering | Industrial Solutions',
 about:{clients:'We work with mining companies, agricultural enterprises, commercial organisations, institutions and private clients. Our capabilities cover project requirements, procurement, construction, installation and commissioning.',position:'Trailflex Civil Works Pvt Ltd is a multidisciplinary engineering, construction and infrastructure solutions company operating in Zimbabwe. We specialise in delivering integrated solutions across civil construction, mining infrastructure, water engineering, industrial fabrication and agricultural infrastructure.',
  mission:'To deliver reliable, innovative and cost-effective engineering and infrastructure solutions through technical excellence, quality workmanship and professional project execution.',
  vision:'To become a recognised and trusted engineering, construction and infrastructure solutions provider in Zimbabwe and the wider Southern African region.',
  values:['Quality and Excellence','Integrity and Accountability','Innovation and Practical Solutions','Reliability and Efficiency','Safety and Professionalism','Customer Satisfaction'],
  brand:'At Trailflex Civil Works, we engineer solutions, build infrastructure and deliver lasting value. From mining operations and water infrastructure to civil construction and industrial solutions, we bring expertise, reliability and practical execution to every project.'},
 divisions:[
  {title:'Civil Engineering & Construction',images:[],points:['General civil construction and building works','Concrete works, foundations and structural installations','Infrastructure development','Construction and rehabilitation projects','Industrial and commercial construction']},
  {title:'Mining Engineering & Infrastructure',images:[G+'leaching_tanks/leaching_tanks7.jpg',G+'leaching_tanks/leaching_tanks5.jpg',G+'leaching_tanks/wa0067.jpg',G+'leach_pads/leach_pads.jpg'],points:['Gold leaching tanks and complete leaching systems','Heap leach infrastructure','Carbon boxes, clarifiers and return tanks','Mining water storage systems','Mining infrastructure installations','Equipment supply and commissioning']},
  {title:'Water Engineering & Storage Solutions',images:[G+'dam_liners/dam_liners.jpg',G+'dam_liners/dam_liners2.jpg',G+'water_storage/wa0083.jpg',G+'water_storage/wa0078.jpg'],points:['Galvanised steel water reservoirs','PVC-lined steel water storage tanks','Movable and underground reservoirs','Industrial and agricultural water storage','Water reticulation systems','Artificial dams and water-retention structures']},
  {title:'Agriculture Infrastructure',images:[],points:['Irrigation systems and water distribution','Agricultural water reservoirs','Fish ponds and aquaculture infrastructure','Water management solutions']},
  {title:'Industrial Fabrication & Tarpaulin Solutions',images:[G+'side_curtains_tiller_covers/covers1.jpg',G+'carbon_boxes/wa0090.jpg',G+'carbon_boxes/carbon_boxes2.jpg',G+'galvanized/wa0071.jpg'],points:['Truck and tipper side curtains','Trailer and industrial covers','Heavy-duty tarpaulins','Customised canvas products','Tank liners and protective coverings','Fabrication, repairs and installations']}],
 solutions:[
  {name:'Gold leaching tanks and complete leaching systems',image:G+'leaching_tanks/leaching_tanks7.jpg'},
  {name:'Carbon boxes, clarifiers and return tanks',image:G+'carbon_boxes/wa0090.jpg'},
  {name:'Galvanised steel water reservoirs',image:G+'galvanized/wa0071.jpg'},
  {name:'PVC-lined steel water storage tanks',image:G+'water_storage/wa0078.jpg'},
  {name:'Truck and tipper side curtains',image:G+'side_curtains_tiller_covers/covers1.jpg'},
  {name:'Heavy-duty tarpaulins',image:G+'dam_liners/dam_liners2.jpg'}],
 process:{intro:'How a job moves from your site requirements to a working installation.',steps:[
  {title:'Project requirements',text:'We confirm what your site in Harare or elsewhere in Zimbabwe needs.',image:''},
  {title:'Procurement',text:'We source the materials and specialised equipment for the job.',image:''},
  {title:'Construction',text:'Fabrication and site works by our team.',image:cb(7)},
  {title:'Installation',text:'We install on your site.',image:G+'galvanized/galavanised.jpg'},
  {title:'Commissioning',text:'We commission the system for use.',image:G+'galvanized/galvanised2.jpg'}]},
 why:['Complete projects covering requirements, procurement, construction, installation and commissioning','Supply of specialised equipment','Customised technical solutions','Multidisciplinary engineering, construction and infrastructure company','Quality workmanship and professional project execution'],
 gallery:[
  {src:G+'carbon_boxes/carbon_boxes1.jpg',category:'carbon_boxes'},
  {src:G+'carbon_boxes/carbon_boxes2.jpg',category:'carbon_boxes'},
  {src:G+'carbon_boxes/carbon_boxes3.jpg',category:'carbon_boxes'},
  {src:G+'carbon_boxes/carbon_boxes4.jpg',category:'carbon_boxes'},
  {src:G+'carbon_boxes/carbon_boxes5.jpg',category:'carbon_boxes'},
  {src:G+'carbon_boxes/carbon_boxes6.jpg',category:'carbon_boxes'},
  {src:G+'carbon_boxes/carbon_boxes7.jpg',category:'carbon_boxes'},
  {src:G+'carbon_boxes/carbon_boxes8.jpg',category:'carbon_boxes'},
  {src:G+'carbon_boxes/carbon_boxes9.jpg',category:'carbon_boxes'},
  {src:G+'carbon_boxes/wa0090.jpg',category:'carbon_boxes'},
  {src:G+'dam_liners/dam_liners.jpg',category:'dam_liners'},
  {src:G+'dam_liners/dam_liners2.jpg',category:'dam_liners'},
  {src:G+'galvanized/galavanised.jpg',category:'galvanized'},
  {src:G+'galvanized/galvanised2.jpg',category:'galvanized'},
  {src:G+'galvanized/wa0071.jpg',category:'galvanized'},
  {src:G+'leach_pads/leach_pads.jpg',category:'leach_pads'},
  {src:G+'leaching_tanks/leaching_tanks1.jpg',category:'leaching_tanks'},
  {src:G+'leaching_tanks/leaching_tanks2.jpg',category:'leaching_tanks'},
  {src:G+'leaching_tanks/leaching_tanks3.jpg',category:'leaching_tanks'},
  {src:G+'leaching_tanks/leaching_tanks5.jpg',category:'leaching_tanks'},
  {src:G+'leaching_tanks/leaching_tanks6.jpg',category:'leaching_tanks'},
  {src:G+'leaching_tanks/leaching_tanks7.jpg',category:'leaching_tanks'},
  {src:G+'leaching_tanks/leaching_tanks8.jpg',category:'leaching_tanks'},
  {src:G+'leaching_tanks/leaching_tanks9.jpg',category:'leaching_tanks'},
  {src:G+'leaching_tanks/wa0067.jpg',category:'leaching_tanks'},
  {src:G+'leaching_tanks/wa0087.jpg',category:'leaching_tanks'},
  {src:G+'leaching_tanks/wa0088.jpg',category:'leaching_tanks'},
  {src:G+'side_curtains_tiller_covers/covers1.jpg',category:'side_curtains_tiller_covers'},
  {src:G+'side_curtains_tiller_covers/covers2.jpg',category:'side_curtains_tiller_covers'},
  {src:G+'water_storage/wa0078.jpg',category:'water_storage'},
  {src:G+'water_storage/wa0083.jpg',category:'water_storage'},
  {src:G+'water_storage/wa0089.jpg',category:'water_storage'}]
};
const idb=()=>new Promise((ok,no)=>{const r=indexedDB.open('trailflex',1);r.onupgradeneeded=()=>r.result.createObjectStore('s');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
async function dbGet(k){const d=await idb();return new Promise(ok=>{const r=d.transaction('s').objectStore('s').get(k);r.onsuccess=()=>ok(r.result)})}
async function dbSet(k,v){const d=await idb();return new Promise((ok,no)=>{const t=d.transaction('s','readwrite');t.objectStore('s').put(v,k);t.oncomplete=ok;t.onerror=()=>no(t.error)})}
const KEY='site3', channel=new BroadcastChannel('trailflex');
function announce(){channel.postMessage(1);try{localStorage.setItem('tf-updated',Date.now())}catch(x){}}
