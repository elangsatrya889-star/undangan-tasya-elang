(() => {
  const c = window.INVITATION;
  const esc = v => String(v ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const safe = v => {
    const s = String(v || '').trim();
    return !s || /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(s) ? '' : s;
  };
  const clamp = (v,min,max,fallback) => Number.isFinite(Number(v)) ? Math.min(max,Math.max(min,Number(v))) : fallback;
  const position = (key,mode) => {
    const p = c.photos[key]?.[mode] || c.photos[key]?.desktop || {};
    return {x:clamp(p.x,0,100,50),y:clamp(p.y,0,100,50),zoom:clamp(p.zoom,1,2.5,1)};
  };
  const style = (key) => ['desktop','mobile'].map(mode => {
    const p = position(key,mode);
    return `--${mode}-x:${p.x}%;--${mode}-y:${p.y}%;--${mode}-zoom:${p.zoom};`;
  }).join('');
  const image = (key,alt='',loading='lazy',full=false) => {
    const src = safe(c.photos[key]?.src);
    return `<span class="photo-slot${full?' full-photo':''}" data-photo-key="${esc(key)}" style="${style(key)}"><img src="${esc(src)}" alt="${esc(alt)}" loading="${loading==='eager'?'eager':'lazy'}" ${loading==='eager'?'fetchpriority="high"':''} decoding="async"><span class="photo-missing" hidden>Foto belum tersedia.<small>Pastikan folder Edited ada di samping index.html.</small></span></span>`;
  };
  const refresh = () => document.querySelectorAll('[data-photo-key]').forEach(slot => {
    const key = slot.dataset.photoKey, img = slot.querySelector('img'), src = safe(c.photos[key]?.src);
    slot.style.cssText = style(key);
    const missing = () => {slot.classList.add('is-missing');slot.querySelector('.photo-missing').hidden=false;};
    const loaded = () => {slot.classList.remove('is-missing');slot.querySelector('.photo-missing').hidden=true;};
    img.onerror = missing;
    img.onload = loaded;
    if (img.getAttribute('src') !== src) {loaded();img.src=src;}
    if (img.complete && !img.naturalWidth) missing();
  });
  window.InvitationPhotos = {image,refresh,position,safe,esc};
})();
