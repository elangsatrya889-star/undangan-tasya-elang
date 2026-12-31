(() => {
  if (new URLSearchParams(location.search).get('edit') !== '1') return;
  const c = window.INVITATION, api = window.InvitationPhotos;
  const original = JSON.parse(JSON.stringify(c.photos));
  const storageKey = `invitation-photo-editor-${c.couple.first}-${c.couple.second}`;
  let key = 'opening', mode = 'desktop', drag = null;
  const button = document.createElement('button');
  button.type='button';button.className='editor-launch';button.textContent='✎ Atur foto';button.setAttribute('aria-haspopup','dialog');
  const dialog = document.createElement('dialog');
  dialog.id='photo-editor';dialog.setAttribute('aria-labelledby','editor-heading');
  dialog.innerHTML=`<div class="editor-head"><div><small>STUDIO FOTO · MODE EDIT</small><h2 id="editor-heading">Atur panelmu.</h2></div><button type="button" class="icon-button" id="editor-close" aria-label="Tutup editor">×</button></div><p class="editor-intro">Geser foto, pilih titik fokus, lalu unduh konfigurasi. Foto asli tidak diubah.</p><label for="editor-slot">Foto yang diatur</label><select id="editor-slot">${Object.entries(c.photos).map(([id,p])=>`<option value="${api.esc(id)}">${api.esc(p.label)}</option>`).join('')}</select><label for="editor-source">File dari folder Edited</label><select id="editor-source">${[...new Set([...(window.INVITATION_PHOTO_FILES||[]),...Object.values(c.photos).map(p=>p.src)])].map(src=>`<option value="${api.esc(src)}">${api.esc(src.split('/').pop())}</option>`).join('')}</select><label for="editor-path">Atau tulis jalur foto sendiri</label><input id="editor-path" type="text" spellcheck="false" placeholder="Edited/IMG00150.jpg"><div class="editor-tabs" role="group" aria-label="Ukuran layar"><button type="button" data-mode="desktop" aria-pressed="true">Laptop / tablet</button><button type="button" data-mode="mobile" aria-pressed="false">HP ≤ 760px</button></div><div id="editor-stage"><span class="editor-crosshair" aria-hidden="true"></span></div><p class="editor-hint">Seret foto untuk memilih area potongan. Slider bisa dipakai dengan keyboard.</p>${[['x','Kiri ↔ kanan',0,100,1],['y','Atas ↔ bawah',0,100,1],['zoom','Zoom',1,2.5,0.01]].map(([id,label,min,max,step])=>`<label class="slider-label" for="editor-${id}">${label}<output id="value-${id}" for="editor-${id}"></output></label><input type="range" id="editor-${id}" min="${min}" max="${max}" step="${step}">`).join('')}<div class="editor-actions"><button type="button" class="btn" id="editor-reset">Reset posisi</button><button type="button" class="btn" id="editor-save">Simpan draf lokal</button><button type="button" class="btn" id="editor-load">Muat draf lokal</button><button type="button" class="btn primary" id="editor-export">Unduh config-foto.js ↓</button></div><p class="editor-status" id="editor-status" role="status" aria-live="polite"></p><p class="editor-footnote">Draf hanya di browser ini. Untuk hasil permanen, ganti config-foto.js dengan file unduhan. Mode edit bukan login admin.</p>`;
  document.body.append(button,dialog);
  const $ = s => dialog.querySelector(s);
  const status = msg => $('#editor-status').textContent=msg;
  const stage = $('#editor-stage');
  const update = () => {
    api.refresh();
    stage.innerHTML=api.image(key,c.photos[key].label,'eager')+'<span class="editor-crosshair" aria-hidden="true"></span>';
    const p = api.position(key,mode);
    const slot = stage.querySelector('.photo-slot');
    slot.style.setProperty('--x',p.x+'%');slot.style.setProperty('--y',p.y+'%');slot.style.setProperty('--zoom',p.zoom);
    ['x','y','zoom'].forEach(id=>{$('#editor-'+id).value=p[id];$('#value-'+id).value=id==='zoom'?p[id].toFixed(2)+'×':p[id]+'%';});
    const target = [...document.querySelectorAll('[data-photo-key]')].find(el=>el.dataset.photoKey===key&&!dialog.contains(el));
    let ratio = target ? target.getBoundingClientRect().width/Math.max(1,target.getBoundingClientRect().height) : 0.8;
    if (key==='cover') ratio=0.82; if (key==='opening') ratio=0.66;
    stage.style.aspectRatio=Math.max(0.6,Math.min(2.2,ratio));
    const img = stage.querySelector('img');
    img.onerror=()=>{slot.classList.add('is-missing');slot.querySelector('.photo-missing').hidden=false;};
  };
  const choose = () => {
    $('#editor-slot').value=key;
    $('#editor-source').value=c.photos[key].src;
    $('#editor-path').value=c.photos[key].src;
    status('');update();
  };
  button.addEventListener('click',()=>{dialog.showModal();choose();});
  $('#editor-close').addEventListener('click',()=>dialog.close());
  $('#editor-slot').addEventListener('change',e=>{key=e.target.value;choose();});
  $('#editor-source').addEventListener('change',e=>{c.photos[key].src=e.target.value;choose();});
  $('#editor-path').addEventListener('change',e=>{
    const src=api.safe(e.target.value);
    if(!src){status('Gunakan jalur file lokal, bukan URL eksternal.');return;}
    c.photos[key].src=src;choose();
  });
  dialog.querySelectorAll('[data-mode]').forEach(b=>b.addEventListener('click',()=>{
    mode=b.dataset.mode;dialog.querySelectorAll('[data-mode]').forEach(t=>t.setAttribute('aria-pressed',String(t===b)));update();
  }));
  ['x','y','zoom'].forEach(id=>$('#editor-'+id).addEventListener('input',e=>{
    c.photos[key][mode]={...api.position(key,mode),[id]:Number(e.target.value)};update();
  }));
  stage.addEventListener('pointerdown',e=>{
    drag={id:e.pointerId,px:e.clientX,py:e.clientY,...api.position(key,mode)};stage.setPointerCapture(e.pointerId);
  });
  stage.addEventListener('pointermove',e=>{
    if(!drag || e.pointerId!==drag.id)return;
    const rect=stage.getBoundingClientRect();
    c.photos[key][mode]={x:Math.round(Math.max(0,Math.min(100,drag.x-(e.clientX-drag.px)/rect.width*100))),y:Math.round(Math.max(0,Math.min(100,drag.y-(e.clientY-drag.py)/rect.height*100))),zoom:drag.zoom};update();
  });
  ['pointerup','pointercancel','lostpointercapture'].forEach(ev=>stage.addEventListener(ev,()=>drag=null));
  $('#editor-reset').addEventListener('click',()=>{c.photos[key][mode]={...original[key][mode]};update();status('Posisi panel ini dikembalikan ke pengaturan awal. File foto tidak diganti.');});
  $('#editor-save').addEventListener('click',()=>{try{localStorage.setItem(storageKey,JSON.stringify(c.photos));status('Draf disimpan di browser ini. Unduh config-foto.js untuk hasil permanen.');}catch{status('Penyimpanan browser tidak tersedia. Gunakan Unduh config-foto.js.');}});
  $('#editor-load').addEventListener('click',()=>{
    try{
      const draft=JSON.parse(localStorage.getItem(storageKey)||'null');
      if(!draft || typeof draft!=='object'){status('Belum ada draf lokal.');return;}
      Object.keys(c.photos).forEach(id=>{
        if(!draft[id] || !api.safe(draft[id].src))return;
        c.photos[id].src=api.safe(draft[id].src);
        ['desktop','mobile'].forEach(m=>{const p=draft[id][m];if(p&&['x','y','zoom'].every(k=>Number.isFinite(Number(p[k]))))c.photos[id][m]={x:Math.max(0,Math.min(100,Number(p.x))),y:Math.max(0,Math.min(100,Number(p.y))),zoom:Math.max(1,Math.min(2.5,Number(p.zoom)))};});
      });choose();status('Draf dimuat. Jangan lupa unduh config-foto.js setelah selesai.');
    }catch{status('Draf tidak bisa dibaca. File konfigurasi tidak diubah.');}
  });
  $('#editor-export').addEventListener('click',()=>{
    const blob=new Blob(['window.INVITATION.photos = '+JSON.stringify(c.photos,null,2)+';\n'],{type:'text/javascript;charset=utf-8'});
    const a=document.createElement('a'),href=URL.createObjectURL(blob);a.href=href;a.download='config-foto.js';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(href),3000);
    status('config-foto.js diunduh. Ganti file lama dengan unduhan ini, lalu buka ulang undangan.');
  });
})();
