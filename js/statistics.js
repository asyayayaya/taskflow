const Stats={ch:null,
 calc(){const T=Store.list('tasks'),C=T.filter(t=>t.status=='completed'&&t.completedAt),now=new Date(),td=iso(now),by=Array(7).fill(0),N=['Minggu','Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'];
  C.forEach(t=>by[new Date(t.completedAt).getDay()]++);const mx=Math.max(...by),done=T.filter(t=>t.status=='completed').length;
  return{total:T.length,done,pending:T.length-done,rate:T.length?Math.round(done/T.length*100):0,
   daily:C.filter(t=>iso(new Date(t.completedAt))==td).length,weekly:C.filter(t=>Date.now()-t.completedAt<6048e5).length,
   monthly:C.filter(t=>{const d=new Date(t.completedAt);return d.getMonth()==now.getMonth()&&d.getFullYear()==now.getFullYear()}).length,
   best:mx?N[by.indexOf(mx)]:'-',C}},
 html(){const s=this.calc(),c=(l,v)=>`<div class="card stat"><small>${l}</small><b>${v}</b></div>`;
  return `<h1>Statistik</h1><div class="grid">${c('Total Tugas',s.total)}${c('Selesai',s.done)}${c('Pending',s.pending)}${c('Completion Rate',s.rate+'%')}${c('Selesai Hari Ini',s.daily)}${c('Minggu Ini',s.weekly)}${c('Bulan Ini',s.monthly)}${c('Hari Terproduktif',s.best)}</div><div class="card"><b>Tugas selesai, 7 hari terakhir</b><canvas id="ch" height="160"></canvas></div>`},
 chart(){const cv=$('#ch');if(!cv||!window.Chart)return;if(this.ch)this.ch.destroy();const s=this.calc(),L=[],V=[];
  for(let i=6;i>=0;i--){const d=new Date();d.setDate(d.getDate()-i);const k=iso(d);L.push(d.toLocaleDateString('id-ID',{weekday:'short'}));V.push(s.C.filter(t=>iso(new Date(t.completedAt))==k).length)}
  this.ch=new Chart(cv,{type:'bar',data:{labels:L,datasets:[{data:V,backgroundColor:'#A99AEF',borderRadius:8}]},options:{plugins:{legend:{display:false}},scales:{y:{beginAtZero:true,ticks:{precision:0}}}}})}};
