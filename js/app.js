/* Tampilan undangan. Isi teks ada di config.js, foto di config-foto.js. */
(() => {
  const c = window.INVITATION;
  const { image: photo, refresh, esc } = window.InvitationPhotos;
  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];
  const params = new URLSearchParams(location.search);
  const editing = params.get("edit") === "1";
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Ikon & bantuan kecil ---------- */
  const paths = {
    home: '<path d="m3 11 9-8 9 8v10h-6v-7H9v7H3z"/>',
    couple: '<circle cx="8" cy="8" r="3.5"/><circle cx="17" cy="9" r="2.8"/><path d="M2 21c0-5 2.500-7 6-7s6 2 6 7M16 14.500c3.500-.5 6 1.500 6 6.500"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 11h18"/><path d="m9 16 2 2 4-4"/>',
    book: '<path d="M12 6c-3-2-6-2-9-1v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1zM12 6v14"/>',
    photos: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m4 19 6-6 4 4 3-3 4 4"/>',
    mail: '<rect x="2.500" y="5" width="19" height="14" rx="2"/><path d="m3 7 9 7 9-7"/>',
    pin: '<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
    arrow: '<path d="M5 12h14m-5-5 5 5-5 5"/>',
    back: '<path d="M19 12H5m5-5-5 5 5 5"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    copy: '<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M16 8V3H3v13h5"/>',
    send: '<path d="m22 2-7 20-4-9L2 9 22 2ZM22 2 11 13"/>',
    music: '<path d="M9 18V5l12-3v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="15" r="3"/>',
    mute: '<path d="M9 18V5l12-3v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="15" r="3"/><path d="M3 3l18 18" stroke-width="2.500"/>'
  };
  const icon = n => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${paths[n]}</svg>`;
  const orn = (name, cls) => `<img class="orn ${cls}" src="assets/ornamen/${name}.svg" alt="" aria-hidden="true">`;
  const link = v => /^https:\/\//i.test(String(v || "").trim()) ? esc(String(v).trim()) : "";
  const two = n => String(n).padStart(2, "0");

  const A = esc(c.couple.first), B = esc(c.couple.second);
  const names = `${c.couple.first} & ${c.couple.second}`;
  const invited = (params.get("to") || "").trim().slice(0, 120);
  const guest = invited || c.guestDefault;
  const year = String(c.date).slice(0, 4);

  document.title = `${names} — Our New Episode`;
  Object.entries({ accent: "--accent", background: "--bg", ink: "--ink", crimson: "--crimson" })
    .forEach(([k, v]) => c.theme?.[k] && document.documentElement.style.setProperty(v, c.theme[k]));

  /* ---------- Potongan tampilan ---------- */
  let bab = 0;
  const head = (title, caption) => `<header class="bab r"><span class="bab-no">Bab ${two(++bab)}</span><h2>${title}</h2><p class="hand">${caption}</p></header>`;

  const opening = `
  <div class="opening" id="opening" role="dialog" aria-modal="true" aria-label="Sampul undangan ${esc(names)}">
    <div class="rays" aria-hidden="true"></div>
    ${orn("awan", "op-cloud1")}${orn("awan", "op-cloud2")}${orn("lili", "op-lily")}${orn("payung", "op-parasol")}
    <div class="book">
      <div class="book-page" aria-hidden="true"><span class="hand">dan cerita pun<br>dimulai…</span></div>
      <div class="book-cover">
        ${photo("opening", "", "eager")}
        <div class="book-mast"><strong>OUR NEW EPISODE</strong><span>Vol. 01 / ${year}</span></div>
        <p class="book-title">${A}<i>&</i>${B}</p>
        <div class="book-foot">
          <p class="book-guest${guest.length > 30 ? " long" : ""}"><small>Kepada Yth.</small><strong>${esc(guest)}</strong></p>
          <button type="button" class="btn primary" id="open-invitation">Open Invitation ${icon("arrow")}</button>
        </div>
      </div>
    </div>
    <span class="op-sfx" aria-hidden="true">DEG!<small>DEG!</small></span>
  </div>`;

  const hero = `
  <section class="hero" id="home" data-nav="home">
    <div class="wrap hero-grid">
      <div class="hero-copy">
        <div class="hero-top"><span class="tag dark">THE WEDDING COMIC</span><span class="vol">Vol. 01 / ${year}</span></div>
        <h1 tabindex="-1" id="hero-title">${A} <i>&</i><br>${B}<b>.</b></h1>
        <p class="hand hero-sub">Bukan tamat. Ini awal cerita kita.</p>
        <p class="hero-intro">${esc(c.introduction)}</p>
        <div class="hero-meta"><p><small>Tayang perdana</small><strong>${esc(c.dateLabel)}</strong></p><p><small>Dibaca khusus oleh</small><strong>${esc(guest)}</strong></p></div>
      </div>
      <div class="hero-art">
        ${orn("payung", "hero-parasol")}
        <div class="frame hero-frame">${photo("cover", `${names}, foto prewedding`, "eager")}<p class="frame-title">THE BEGINNING<br>OF <em>FOREVER.</em></p></div>
        ${orn("lili", "hero-lily")}
        <span class="sfx hero-sfx" aria-hidden="true">DEG!<small>DEG!</small></span>
        <span class="speech hero-speech">Akhirnya<br>kita menikah!</span>
      </div>
    </div>
  </section>`;

  const ticker = `<div class="ticker" aria-hidden="true"><div>${Array(4).fill("<span>ONE LOVE STORY</span>✦<span>TWO MAIN CHARACTERS</span>✦<span>A LIFETIME TOGETHER</span>✦").join("")}</div></div>`;

  const prolog = `
  <section class="prolog" id="prolog" data-nav="home">
    <div class="wrap strip">
      <div class="frame strip-photo r pop">${photo("prolog", `${names} tertawa bersama`)}<span class="speech strip-speech">Siap masuk<br>bab baru?</span></div>
      <div class="frame strip-title r pop"><p class="tag">KAMI MENIKAH</p><h2>${esc(c.headline)}</h2>${orn("hati", "strip-heart")}</div>
      <blockquote class="frame strip-quote r pop">${orn("kilau", "strip-star")}<p>${esc(c.quote)}</p><cite>${esc(c.quoteSource)}</cite></blockquote>
    </div>
  </section>`;

  const couple = `
  <section class="couple" id="mempelai" data-nav="mempelai">
    <div class="wrap">
      ${head("Mempelai", "perkenalkan, para tokoh utama…")}
      <div class="cast">
        ${["first", "second"].map((p, i) => `
        <article class="actor actor-${i + 1} r pop">
          <div class="actor-art">${orn(i ? "ledakan-merah" : "ledakan", "actor-burst")}<div class="frame">${photo(p, c.couple[p + "Full"])}</div><span class="speech">Hai, aku ${esc(c.couple[p])}!</span></div>
          <p class="tag">${i ? "Mempelai pria" : "Mempelai wanita"}</p>
          <h3>${esc(c.couple[p + "Full"])}</h3>
          <p>${esc(c.couple[p + "Family"])}</p>
        </article>`).join('<span class="cast-and" aria-hidden="true">&</span>')}
      </div>
    </div>
  </section>`;

  const countdown = `
  <section class="count" data-nav="acara" aria-label="Hitung mundur">
    <div class="wrap"><p class="hand" id="count-label">tayang dalam…</p>
    <div class="count-grid" id="countdown">${[["days", "Hari"], ["hours", "Jam"], ["minutes", "Menit"], ["seconds", "Detik"]].map(([id, l]) => `<div><b id="${id}">00</b><span>${l}</span></div>`).join("")}</div></div>
  </section>`;

  const events = `
  <section class="events" id="acara" data-nav="acara">
    ${orn("lampu", "lamp lamp-l")}${orn("lampu", "lamp lamp-r")}
    <div class="wrap">
      ${head("Detail acara", "catat waktu dan tempatnya, ya…")}
      <div class="scene-grid">
        ${(c.events || []).map((e, i) => `
        <article class="scene r pop">
          <div class="scene-head"><span>Scene ${two(i + 1)}</span><h3>${esc(e.title)}</h3></div>
          <div class="scene-body">
            <p class="scene-time">${esc(e.time)}</p><p class="scene-date">${esc(e.dateLabel)}</p>
            <p class="scene-venue"><strong>${esc(e.venue)}</strong>${esc(e.address)}</p>
            <div class="scene-actions">${link(e.mapsUrl) ? `<a class="btn primary" href="${link(e.mapsUrl)}" target="_blank" rel="noopener noreferrer">${icon("pin")} Buka peta</a>` : ""}<button type="button" class="btn" data-calendar="${i}">${icon("calendar")} Simpan ke kalender</button></div>
          </div>
        </article>`).join("")}
      </div>
    </div>
  </section>`;

  const story = `
  <section class="story" id="cerita" data-nav="cerita">
    <div class="wrap">
      ${head("Cerita kita", "dari satu sapaan, jadi selamanya…")}
      <ol class="episodes">
        ${(c.story || []).map((s, i, all) => `
        <li class="episode">
          <div class="frame episode-photo r ${i % 2 ? "from-right" : "from-left"}">${photo("story" + (i + 1), s.title)}<span class="stamp">${i === all.length - 1 ? "NEXT CHAPTER!" : "TO BE CONTINUED…"}</span></div>
          <div class="episode-text r ${i % 2 ? "from-left" : "from-right"}"><p class="episode-meta"><span>Episode ${two(i + 1)}</span>${esc(s.date)}</p><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></div>
        </li>`).join("")}
      </ol>
    </div>
  </section>`;

  const gallery = `
  <section class="gallery" id="galeri" data-nav="galeri">
    <div class="wrap">
      ${head("Galeri", "potongan panel favorit kita…")}
      <div class="mosaic">
        ${(c.gallery || []).map((g, i) => `<button type="button" class="tile ${g.size === "besar" ? "big" : g.size === "lebar" ? "wide" : ""} r pop" data-gallery="${i}" aria-label="Lihat foto: ${esc(g.title)}">${photo("gallery" + (i + 1), "")}<span>${esc(g.title)}</span></button>`).join("")}
      </div>
      <p class="mosaic-note">Ketuk foto untuk melihat versi utuh.</p>
    </div>
  </section>`;

  const rsvp = `
  <section class="rsvp" id="rsvp" data-nav="rsvp">
    ${orn("payung", "rsvp-parasol")}
    <div class="wrap narrow">
      ${head("Berkenan hadir?", "jadi bagian dari kisah kami…")}
      <form class="card form r" id="rsvp-form">
        <div class="field"><label for="guest-name">Nama tamu</label><input id="guest-name" name="nama" autocomplete="name" maxlength="120" required placeholder="Tulis namamu" value="${esc(invited)}"></div>
        <fieldset class="field"><legend>Kehadiran</legend><div class="choices">
          <label><input type="radio" name="kehadiran" value="Hadir" required><span>Hadir</span></label>
          <label><input type="radio" name="kehadiran" value="Tidak hadir"><span>Tidak hadir</span></label></div></fieldset>
        <div class="field"><label for="wish">Ucapan dan doa</label><textarea id="wish" name="ucapan" rows="4" maxlength="1000" required placeholder="Tulis doa terbaikmu untuk kami…"></textarea></div>
        <div class="trap" aria-hidden="true"><label>Jangan diisi<input name="website" tabindex="-1" autocomplete="off"></label></div>
        <button class="btn crimson" id="rsvp-send" type="submit">${icon("send")} Kirim</button>
        <p class="form-note" id="rsvp-note" role="status" aria-live="polite"></p>
      </form>
      <div class="wish-head"><h3>Komentar pembaca</h3><span id="wish-count"></span></div>
      <div class="wishes" id="wishes"></div>
      <button type="button" class="btn small" id="wishes-more" hidden>Tampilkan ucapan lainnya</button>
    </div>
  </section>`;

  const gifts = (c.gifts || []).filter(g => g.accountNumber);
  const gift = gifts.length ? `
  <section class="gift" id="kado" data-nav="rsvp">
    <div class="wrap narrow">
      ${head("Tanda kasih", "kehadiranmu adalah hadiah terindah…")}
      <p class="gift-text r">Doa dan kehadiranmu sudah lebih dari cukup. Untuk teman yang ingin berbagi tanda kasih, berikut informasinya.</p>
      <div class="coupons">${gifts.map((g, i) => `<article class="coupon r pop"><span class="coupon-bank">${esc(g.bank)}</span><div><strong>${esc(g.accountNumber)}</strong><p>a.n. ${esc(g.holder)}</p><button type="button" class="btn small" data-copy="${i}">${icon("copy")} Salin rekening</button></div></article>`).join("")}</div>
    </div>
  </section>` : "";

  const closing = `
  <section class="closing" id="penutup" data-nav="rsvp">
    <div class="rays" aria-hidden="true"></div>
    <div class="wrap closing-grid">
      <div class="closing-art r pop"><div class="frame">${photo("closing", `${names} berjalan bersama`)}</div>${orn("lili", "closing-lily")}<span class="speech">Sampai<br>bertemu!</span></div>
      <div class="closing-copy r">
        <h2>Terima<br>kasih!</h2>
        <p>${esc(c.closing)}</p>
        <div class="ticket"><small>Special guest</small><strong>${esc(guest)}</strong><span>${esc(c.dateLabel)} · ${esc(c.city)}</span></div>
        <p class="closing-names">${esc(names)}</p>
        <span class="stamp">BERSAMBUNG… SELAMANYA ♥</span>
      </div>
    </div>
  </section>`;

  const menu = [["home", "home", "Home"], ["mempelai", "couple", "Mempelai"], ["acara", "calendar", "Acara"], ["cerita", "book", "Cerita"], ["galeri", "photos", "Galeri"], ["rsvp", "mail", "RSVP"]];
  const chrome = `
  <nav class="navbar" aria-label="Navigasi undangan">${menu.map(([id, ic, label]) => `<a href="#${id}" data-menu="${id}">${icon(ic)}<span>${label}</span></a>`).join("")}</nav>
  ${c.music?.src ? `<button type="button" class="music" id="music" aria-label="Putar musik" aria-pressed="false">${icon("mute")}</button>` : ""}
  <dialog class="viewer" id="viewer" aria-label="Foto galeri"><div class="viewer-stage" id="viewer-stage"></div><p id="viewer-text"></p><div class="viewer-nav"><button type="button" id="prev" aria-label="Foto sebelumnya">${icon("back")}</button><button type="button" id="viewer-close" aria-label="Tutup foto">${icon("close")}</button><button type="button" id="next" aria-label="Foto berikutnya">${icon("arrow")}</button></div></dialog>
  <div class="toast" id="toast" role="status" aria-live="polite"></div>`;

  $("#app").innerHTML = `${editing ? "" : opening}<div id="site"><main>${hero}${ticker}${prolog}${couple}${countdown}${events}${story}${gallery}${rsvp}${gift}${closing}</main>${chrome}</div>`;
  refresh();

  /* ---------- Notifikasi & konfeti ---------- */
  let toastTimer;
  const toast = text => {
    const t = $("#toast"); t.textContent = text; t.classList.add("show");
    clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("show"), 5000);
  };
  const celebrate = from => {
    if (calm || !from.animate) return;
    const box = from.getBoundingClientRect();
    for (let i = 0; i < 26; i++) {
      const el = document.createElement("img");
      el.src = `assets/ornamen/${["hati", "kilau", "kelopak"][i % 3]}.svg`; el.alt = ""; el.className = "confetti";
      el.style.left = `${box.left + box.width / 2}px`; el.style.top = `${box.top}px`;
      document.body.append(el);
      const x = (Math.random() - .5) * 420, y = -160 - Math.random() * 260, turn = (Math.random() - .5) * 720;
      el.animate([
        { transform: "translate(-50%,-50%) scale(.3)", opacity: 1 },
        { transform: `translate(${x * .7}px,${y}px) rotate(${turn / 2}deg) scale(1)`, opacity: 1, offset: .45, easing: "ease-in" },
        { transform: `translate(${x}px,${y + 460}px) rotate(${turn}deg) scale(.9)`, opacity: 0 }
      ], { duration: 1800 + Math.random() * 900, easing: "cubic-bezier(.15,.7,.4,1)" }).onfinish = () => el.remove();
    }
  };

  /* ---------- Musik ---------- */
  const audio = new Audio(); audio.loop = true; audio.preload = "none"; audio.volume = .6;
  if (c.music?.src) audio.src = c.music.src;
  const playMusic = () => c.music?.src ? audio.play().catch(() => {}) : null;
  const musicButton = $("#music");
  if (musicButton) {
    const sync = () => {
      const on = !audio.paused;
      musicButton.innerHTML = icon(on ? "music" : "mute");
      musicButton.classList.toggle("on", on);
      musicButton.setAttribute("aria-pressed", on);
      musicButton.setAttribute("aria-label", on ? "Jeda musik" : "Putar musik");
    };
    ["play", "pause"].forEach(e => audio.addEventListener(e, sync));
    musicButton.addEventListener("click", () => audio.paused ? playMusic() : audio.pause());
    let resume = false;
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) { resume = !audio.paused; audio.pause(); } else if (resume) playMusic();
    });
  }

  /* ---------- Muncul saat di-scroll ---------- */
  const startReveal = () => {
    if (calm || editing || !("IntersectionObserver" in window)) return $$(".r").forEach(e => e.classList.add("in"));
    const io = new IntersectionObserver(list => list.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px", threshold: .08 });
    $$(".r").forEach(e => io.observe(e));
  };

  /* ---------- Sampul pembuka ---------- */
  const cover = $("#opening"), site = $("#site"), root = document.documentElement;
  if (cover) {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    root.classList.add("locked"); site.inert = true;
    $("#open-invitation").addEventListener("click", ev => {
      ev.currentTarget.disabled = true;
      playMusic();
      scrollTo(0, 0);
      cover.classList.add("is-open");
      setTimeout(() => { site.classList.add("ready"); startReveal(); }, calm ? 0 : 1100);
      setTimeout(() => {
        cover.remove(); root.classList.remove("locked"); site.inert = false;
        $("#hero-title").focus({ preventScroll: true });
      }, calm ? 350 : 2100);
    });
  } else { site.classList.add("ready"); startReveal(); }

  /* ---------- Navbar: smooth scroll & menu aktif ---------- */
  const zones = $$("[data-nav]"), items = $$("[data-menu]");
  let active = "", ticking = false;
  const mark = () => {
    ticking = false;
    const line = innerHeight * .42;
    let now = zones[0].dataset.nav;
    zones.forEach(z => { if (z.getBoundingClientRect().top <= line) now = z.dataset.nav; });
    if (now === active) return;
    active = now;
    items.forEach(a => a.dataset.menu === now ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"));
  };
  addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(mark); } }, { passive: true });
  addEventListener("resize", mark); mark();
  items.forEach(a => a.addEventListener("click", ev => {
    ev.preventDefault();
    $("#" + a.dataset.menu).scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "start" });
  }));

  /* ---------- Hitung mundur ---------- */
  const start = new Date(c.date).getTime(), end = new Date(c.events?.at(-1)?.end || c.date).getTime();
  const tick = () => {
    const left = Math.max(0, start - Date.now());
    if (!left) $("#count-label").textContent = Date.now() < end ? "hari ini episodenya tayang!" : "episode ini sudah tayang. Terima kasih!";
    const v = { days: left / 864e5, hours: left / 36e5 % 24, minutes: left / 6e4 % 60, seconds: left / 1e3 % 60 };
    Object.entries(v).forEach(([id, n]) => {
      const el = $("#" + id), text = two(Math.floor(n));
      if (el.textContent !== text) { el.textContent = text; if (!calm) { el.classList.remove("tick"); void el.offsetWidth; el.classList.add("tick"); } }
    });
  };
  tick(); setInterval(tick, 1000);

  /* ---------- Galeri layar penuh ---------- */
  const viewer = $("#viewer"); let at = 0;
  const show = i => {
    const all = c.gallery; at = (i + all.length) % all.length;
    const src = window.InvitationPhotos.safe(c.photos["gallery" + (at + 1)]?.src);
    $("#viewer-stage").innerHTML = `<img src="${esc(src)}" alt="${esc(all[at].title)}">`;
    $("#viewer-text").innerHTML = `<strong>${esc(all[at].title)}</strong><span>${esc(all[at].subtitle)}</span><small>${at + 1} / ${all.length}</small>`;
  };
  $$("[data-gallery]").forEach(b => b.addEventListener("click", () => { show(+b.dataset.gallery); viewer.showModal(); }));
  $("#prev").addEventListener("click", () => show(at - 1));
  $("#next").addEventListener("click", () => show(at + 1));
  $("#viewer-close").addEventListener("click", () => viewer.close());
  viewer.addEventListener("click", e => { if (e.target === viewer || e.target.id === "viewer-stage") viewer.close(); });
  viewer.addEventListener("keydown", e => { if (e.key === "ArrowLeft") show(at - 1); if (e.key === "ArrowRight") show(at + 1); });
  let touchX = null;
  viewer.addEventListener("touchstart", e => { touchX = e.touches.length === 1 ? e.touches[0].clientX : null; }, { passive: true });
  viewer.addEventListener("touchend", e => {
    if (touchX === null) return;
    const d = e.changedTouches[0].clientX - touchX; touchX = null;
    if (Math.abs(d) > 50) show(at + (d < 0 ? 1 : -1));
  });

  /* ---------- Salin rekening ---------- */
  const copy = async text => {
    try { await navigator.clipboard.writeText(text); return true; }
    catch {
      const t = document.createElement("textarea"); t.value = text; t.style.cssText = "position:fixed;top:0;opacity:0";
      document.body.append(t); t.select(); const ok = document.execCommand("copy"); t.remove(); return ok;
    }
  };
  $$("[data-copy]").forEach(b => b.addEventListener("click", async () => {
    const g = gifts[+b.dataset.copy];
    toast(await copy(g.accountNumber) ? `Rekening ${g.bank} a.n. ${g.holder} tersalin.` : "Belum bisa menyalin. Salin nomor secara manual, ya.");
  }));

  /* ---------- Simpan ke kalender (.ics) ---------- */
  const icsText = s => String(s).replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/([,;])/g, "\\$1");
  const icsDate = v => new Date(v).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const fold = line => {
    const out = []; let part = "", size = 0;
    for (const ch of line) { const n = new TextEncoder().encode(ch).length; if (size + n > 73) { out.push(part); part = " "; size = 1; } part += ch; size += n; }
    return [...out, part].join("\r\n");
  };
  $$("[data-calendar]").forEach(b => b.addEventListener("click", () => {
    const i = +b.dataset.calendar, e = c.events[i];
    const body = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Our New Episode//ID", "CALSCALE:GREGORIAN", "METHOD:PUBLISH", "BEGIN:VEVENT",
      `UID:wedding-${icsDate(e.start)}-${i}@our-new-episode`, `DTSTAMP:${icsDate(Date.now())}`, `DTSTART:${icsDate(e.start)}`, `DTEND:${icsDate(e.end)}`,
      `SUMMARY:${icsText(`${e.title} — ${names}`)}`, `LOCATION:${icsText(`${e.venue}, ${e.address}`)}`, `DESCRIPTION:${icsText(e.mapsUrl || "")}`, "END:VEVENT", "END:VCALENDAR"].map(fold).join("\r\n") + "\r\n";
    const url = URL.createObjectURL(new Blob([body], { type: "text/calendar;charset=utf-8" }));
    const a = Object.assign(document.createElement("a"), { href: url, download: `${e.title.toLowerCase().replace(/\W+/g, "-")}-tasya-elang.ics` });
    document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 3000);
    toast("File kalender diunduh. Buka filenya untuk menambahkan acara.");
  }));

  window.initGuestbook({ config: c, esc, icon, toast, celebrate });
})();
