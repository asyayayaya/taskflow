const $=(s,r=document)=>r.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const CATS={personal:['Personal','#DDF0FC'],school:['School','#E2F4E9'],work:['Work','#FCEBE3'],development:['Development','#E6DFFB'],meeting:['Meeting','#FFF1C7'],other:['Other','#EAEAF1']};
const PRI={low:'#42B883',medium:'#F0A04B',high:'#E66B75'};
const STAT={pending:'Pending','in-progress':'In Progress',completed:'Completed'};
const Store={key:'taskflow-v1',data:null,
 load(){try{this.data=JSON.parse(localStorage.getItem(this.key))}catch(e){this.data=null}
  const d=this.data;if(!d||!Array.isArray(d.tasks)||!Array.isArray(d.projects))this.data=this.seed();
  this.data.notes=Array.isArray(this.data.notes)?this.data.notes:[];
  this.data.settings=Object.assign({name:'Friend',theme:'light',weekStart:1},this.data.settings);this.save()},
 save(){try{localStorage.setItem(this.key,JSON.stringify(this.data))}catch(e){}},
 uid(){return Date.now().toString(36)+Math.random().toString(36).slice(2,7)},
 list(k){return this.data[k]},
 add(k,o){o.id=this.uid();this.data[k].push(o);this.save();return o},
 update(k,id,p){const o=this.data[k].find(x=>x.id==id);if(o)Object.assign(o,p);this.save()},
 remove(k,id){this.data[k]=this.data[k].filter(x=>x.id!=id);this.save()},
 seed(){const n=new Date(),now=Date.now(),day=o=>{const d=new Date(n);d.setDate(d.getDate()+o);return iso(d)};
  const t=(title,o,pr,cat,pid,st,s)=>({id:this.uid(),title,description:'',date:day(o),startTime:s,endTime:'',priority:pr,category:cat,projectId:pid,status:st,reminder:false,createdAt:now,completedAt:st=='completed'?now:null});
  return{projects:[{id:'p1',name:'School Assignment',description:'Tugas sekolah',color:'#7651E8',startDate:day(-7),deadline:day(14)},{id:'p2',name:'Web Development',description:'Belajar dan proyek web',color:'#42B883',startDate:day(-3),deadline:day(30)}],
  tasks:[t('Finish Website Project',0,'high','development','p2','pending','09:00'),t('Kerjakan tugas Matematika',1,'medium','school','p1','pending','13:00'),t('Meeting tim',2,'low','meeting','p2','in-progress','10:00'),t('Olahraga pagi',-1,'low','personal','','completed','06:00')],
  notes:[],settings:{name:'Friend',theme:'light',weekStart:1}}}};
