const Cal={y:new Date().getFullYear(),m:new Date().getMonth(),sel:iso(new Date()),
 go(n){this.m+=n;if(this.m<0){this.m=11;this.y--}if(this.m>11){this.m=0;this.y++}App.render()},
 pick(d){this.sel=d;App.render()},
 html(){const ws=+Store.data.settings.weekStart,first=(new Date(this.y,this.m,1).getDay()-ws+7)%7,days=new Date(this.y,this.m+1,0).getDate(),today=iso(new Date()),T=Store.list('tasks'),N=['Min','Sen','Sel','Rab','Kam','Jum','Sab'];
  const hd=[...Array(7)].map((_,i)=>`<span>${N[(i+ws)%7]}</span>`).join('');let cells='<i></i>'.repeat(first);
  for(let d=1;d<=days;d++){const k=`${this.y}-${String(this.m+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`;
   cells+=`<button class="day ${k==today?'today':''} ${k==this.sel?'sel':''}" onclick="Cal.pick('${k}')" aria-label="${k}">${d}${T.some(t=>t.date==k)?'<u></u>':''}</button>`}
  const list=T.filter(t=>t.date==this.sel).sort((a,b)=>(a.startTime||'').localeCompare(b.startTime||''));
  return `<div class="hd"><button class="btn ghost sm" onclick="Cal.go(-1)" aria-label="Bulan lalu">‹</button><h2>${new Date(this.y,this.m).toLocaleDateString('id-ID',{month:'long',year:'numeric'})}</h2><button class="btn ghost sm" onclick="Cal.go(1)" aria-label="Bulan depan">›</button></div><div class="card cal"><div class="wk">${hd}</div><div class="days">${cells}</div></div><div class="hd"><b>${this.sel}</b><button class="btn sm" onclick="Tasks.form('','${this.sel}')">+ Tugas</button></div>${list.map(t=>Tasks.item(t)).join('')||UI.empty('Tidak ada tugas di tanggal ini')}`}};
