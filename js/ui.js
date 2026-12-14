const UI={
 icons(){window.lucide&&lucide.createIcons()},
 toast(m,bad){const e=document.createElement('div');e.className='toast'+(bad?' bad':'');e.textContent=m;$('#toast').append(e);setTimeout(()=>e.remove(),2600)},
 sheet(h){$('#modal').innerHTML=`<div class="ov" onclick="if(event.target==this)UI.close()"><div class="sheet" role="dialog" aria-modal="true">${h}</div></div>`;UI.icons();const i=$('#modal input,#modal button');i&&i.focus()},
 close(){$('#modal').innerHTML=''},
 confirm(msg,fn){UI.sheet(`<h3>${esc(msg)}</h3><p class="mut" style="margin-bottom:16px">Tindakan ini tidak bisa dibatalkan.</p><div class="row"><button class="btn ghost" onclick="UI.close()">Batal</button><button class="btn danger" id="yes">Hapus</button></div>`);$('#yes').onclick=()=>{UI.close();fn()}},
 empty(t){return `<div class="empty"><i data-lucide="inbox"></i><p>${t}</p></div>`}};
document.addEventListener('keydown',e=>{if(e.key=='Escape')UI.close()});
