const Proj={open:null,
 prog(p){const t=Store.list('tasks').filter(x=>x.projectId==p.id),d=t.filter(x=>x.status=='completed').length;return{t:t.length,d,pct:t.length?Math.round(d/t.length*100):0}},
 bar(v,c){return `<div class="bar"><i style="width:${v}%;background:${c||'var(--pri)'}"></i></div>`},
 html(){const P=Store.list('projects');
  if(this.open){const p=P.find(x=>x.id==this.open);
   if(p){const g=this.prog(p),ts=Store.list('tasks').filter(t=>t.projectId==p.id);
    return `<button class="btn ghost sm" onclick="Proj.open=null;App.render()">← Kembali</button><h1 style="margin-top:12px">${esc(p.name)}</h1><p class="mut" style="margin-bottom:12px">${esc(p.description)}</p><div class="card">${this.bar(g.pct,p.color)}<small>${g.d}/${g.t} selesai · Deadline ${p.deadline||'-'}</small></div>${ts.map(t=>Tasks.item(t)).join('')||UI.empty('Belum ada tugas di project ini')}<button class="btn danger sm" onclick="Proj.del('${p.id}')">Hapus project</button>`}
   this.open=null}
  return `<div class="hd"><h1>Projects</h1><button class="btn sm" onclick="Proj.form()">+ Project</button></div>${P.map(p=>{const g=this.prog(p);return `<div class="card pc" tabindex="0" style="border-left:6px solid ${p.color}" onclick="Proj.open='${p.id}';App.render()" onkeydown="if(event.key=='Enter')this.click()"><b>${esc(p.name)}</b><small>${esc(p.description)}</small>${this.bar(g.pct,p.color)}<small>${g.d}/${g.t} tugas · ${g.pct}%</small></div>`}).join('')||UI.empty('Belum ada project')}`},
 form(){UI.sheet(`<h3>Project Baru</h3><form onsubmit="Proj.submit(event)"><label>Nama<input name="name" required maxlength="40"></label><label>Deskripsi<textarea name="description" rows="2"></textarea></label><div class="row"><label>Mulai<input type="date" name="startDate"></label><label>Deadline<input type="date" name="deadline"></label><label>Warna<input type="color" name="color" value="#7651E8"></label></div><button class="btn full">Simpan</button></form>`)},
 submit(e){e.preventDefault();const f=Object.fromEntries(new FormData(e.target));f.name=f.name.trim();if(!f.name)return UI.toast('Nama wajib diisi',true);Store.add('projects',f);UI.close();UI.toast('Project dibuat');App.render()},
 del(id){UI.confirm('Hapus project ini?',()=>{Store.remove('projects',id);Store.data.tasks.forEach(t=>{if(t.projectId==id)t.projectId=''});Store.save();this.open=null;UI.toast('Project dihapus');App.render()})}};
