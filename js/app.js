const Notes={add(){Store.add('notes',{text:'',updated:Date.now()});App.render()},
 edit(id,v){Store.update('notes',id,{text:v,updated:Date.now()});const e=$('#nt'+id);if(e)e.textContent=new Date().toLocaleString('id-ID')},
 del(id){UI.confirm('Hapus catatan ini?',()=>{Store.remove('notes',id);App.render()})},
 html(){return `<div class="hd"><h2>Catatan</h2><button class="btn sm" onclick="Notes.add()">+ Catatan</button></div>`+(Store.list('notes').map(n=>`<div class="card note"><textarea rows="3" placeholder="Tulis catatan..." oninput="Notes.edit('${n.id}',this.value)">${esc(n.text)}</textarea><small>Diperbarui <span id="nt${n.id}">${new Date(n.updated).toLocaleString('id-ID')}</span> · <a href="#" onclick="Notes.del('${n.id}');return false">Hapus</a></small></div>`).join('')||UI.empty('Belum ada catatan'))}};
const App={page:'home',
 go(p){this.page=p;Proj.open=null;scrollTo(0,0);this.render()},
 render(){document.documentElement.dataset.theme=Store.data.settings.theme;
  $('#view').innerHTML=this.views[this.page]();
  document.querySelectorAll('#nav [data-p]').forEach(b=>b.classList.toggle('on',b.dataset.p==this.page||(this.page=='tasks'&&b.dataset.p=='home')));
  UI.icons();if(this.page=='profile')Stats.chart()},
 views:{home:()=>App.home(),tasks:()=>Tasks.page(),calendar:()=>Cal.html(),projects:()=>Proj.html(),profile:()=>Stats.html()+Notes.html()+App.settings()},
 home(){const T=Store.list('tasks'),n=new Date(),td=iso(n),h=n.getHours(),g=h<12?'Good Morning':h<18?'Good Afternoon':'Good Evening',done=T.filter(t=>t.status=='completed').length,pct=T.length?Math.round(done/T.length*100):0,
  up=T.filter(t=>t.status!='completed'&&t.date>=td).sort((a,b)=>(a.date+(a.startTime||'')).localeCompare(b.date+(b.startTime||''))).slice(0,4),
  c=(l,v,bg)=>`<div class="card sc" style="background:${bg}"><small style="color:#5b5b70">${l}</small><b>${v}</b></div>`;
  return `<small>${n.toLocaleDateString('id-ID',{weekday:'long',day:'numeric',month:'long',year:'numeric'})}</small><h1>${g}, ${esc(Store.data.settings.name)}</h1><div class="grid">${c("Today's Tasks",T.filter(t=>t.date==td).length,'var(--blue)')}${c('Completed',done,'var(--green)')}${c('Pending',T.length-done,'var(--peach)')}${c('Projects',Store.list('projects').length,'#E6DFFB')}</div><div class="card"><div class="hd" style="margin:0"><b>Progress</b><b>${pct}%</b></div>${Proj.bar(pct)}<small>${done} dari ${T.length} tugas selesai</small></div><div class="hd"><h2>Upcoming</h2><a href="#" onclick="App.go('tasks');return false">Lihat semua</a></div>${up.map(t=>Tasks.item(t)).join('')||UI.empty('Belum ada tugas mendatang')}`},
 settings(){const s=Store.data.settings;
  return `<h2 style="margin:18px 0 10px">Pengaturan</h2><div class="card"><label>Nama<input value="${esc(s.name)}" maxlength="30" onchange="App.set('name',this.value.trim()||'Friend')"></label><label>Tema<select onchange="App.set('theme',this.value)"><option value="light" ${s.theme=='light'?'selected':''}>Light</option><option value="dark" ${s.theme=='dark'?'selected':''}>Dark</option></select></label><label>Awal minggu<select onchange="App.set('weekStart',+this.value)"><option value="1" ${s.weekStart==1?'selected':''}>Senin</option><option value="0" ${s.weekStart==0?'selected':''}>Minggu</option></select></label><div class="row"><button class="btn ghost" onclick="App.export()">Export JSON</button><label class="btn ghost" style="flex:0 0 auto;color:var(--pri)">Import JSON<input type="file" accept=".json" hidden onchange="App.import(this.files[0])"></label></div><button class="btn danger full" onclick="App.reset()">Hapus semua data</button></div>`},
 set(k,v){Store.data.settings[k]=v;Store.save();this.render()},
 export(){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(Store.data,null,2)],{type:'application/json'}));a.download='taskflow-'+iso(new Date())+'.json';a.click();UI.toast('Data diekspor')},
 import(f){if(!f)return;const r=new FileReader();r.onload=()=>{try{const d=JSON.parse(r.result);if(!Array.isArray(d.tasks)||!Array.isArray(d.projects))throw 0;Store.data=d;Store.save();Store.load();UI.toast('Data diimpor');this.render()}catch(e){UI.toast('File JSON tidak valid',true)}};r.readAsText(f)},
 reset(){UI.confirm('Hapus semua data?',()=>{Store.data={tasks:[],projects:[],notes:[],settings:Store.data.settings};Store.save();UI.toast('Semua data dihapus');this.render()})},
 init(){Store.load();document.querySelectorAll('#nav [data-p]').forEach(b=>b.onclick=()=>this.go(b.dataset.p));this.render();
  if('serviceWorker' in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('service-worker.js').catch(()=>{})}};
document.addEventListener('DOMContentLoaded',()=>App.init());
