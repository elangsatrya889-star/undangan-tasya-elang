/* RSVP & buku tamu: mengirim ke dan memuat dari Google Sheets lewat Apps Script. */
window.initGuestbook = ({ config, esc, icon, toast, celebrate }) => {
  const $ = s => document.querySelector(s);
  const endpoint = String(config.rsvp?.scriptUrl || "").trim();
  const ready = /^https?:\/\/\S+$/.test(endpoint);
  const form = $("#rsvp-form"), button = $("#rsvp-send"), note = $("#rsvp-note"), list = $("#wishes"), more = $("#wishes-more");
  const PAGE = 6;
  let items = [], shown = PAGE, requestId = "", busy = false;

  /* Jam acuan memakai waktu server Google, jadi tidak terpengaruh jam HP yang salah. */
  let serverNow = 0, readAt = 0;
  const now = () => serverNow + (performance.now() - readAt);

  const MIN = 60000, HOUR = 60 * MIN, DAY = 24 * HOUR;
  const timeAgo = iso => {
    const t = Date.parse(iso);
    if (!Number.isFinite(t)) return "";
    const d = now() - t;
    if (d < MIN) return "Baru saja";
    if (d < HOUR) return `${Math.floor(d / MIN)} menit yang lalu`;
    if (d < DAY) return `${Math.floor(d / HOUR)} jam yang lalu`;
    if (d < 7 * DAY) return `${Math.floor(d / DAY)} hari yang lalu`;
    const p = Object.fromEntries(new Intl.DateTimeFormat("en-GB", { day: "2-digit", month: "2-digit", year: "numeric", timeZone: config.timeZone || "Asia/Jakarta" }).formatToParts(t).map(x => [x.type, x.value]));
    return `${p.day}.${p.month}.${p.year}`;
  };

  const call = async (options = {}) => {
    const stop = new AbortController(), timer = setTimeout(() => stop.abort(), 30000);
    try {
      const url = options.method ? endpoint : `${endpoint}${endpoint.includes("?") ? "&" : "?"}t=${Date.now()}`;
      const res = await fetch(url, { ...options, signal: stop.signal, redirect: "follow" });
      const data = await res.json();
      if (!data.ok) throw Object.assign(new Error(data.error || "Gagal"), { fromServer: true });
      return data;
    } finally { clearTimeout(timer); }
  };

  const message = (text, retry = false) => {
    list.innerHTML = `<div class="wish-empty"><p>${esc(text)}</p>${retry ? '<button type="button" class="btn small" id="wish-retry">Coba lagi</button>' : ""}</div>`;
    more.hidden = true;
    $("#wish-retry")?.addEventListener("click", load);
  };

  const render = () => {
    $("#wish-count").textContent = items.length ? `${items.length} ucapan` : "";
    if (!items.length) return message("Belum ada ucapan. Jadi yang pertama menulis doa baik, yuk.");
    list.innerHTML = items.slice(0, shown).map(w => {
      const yes = w.kehadiran === "Hadir";
      return `<article class="wish"><div class="wish-bubble"><p>${esc(w.ucapan)}</p></div><footer><span class="wish-initial" aria-hidden="true">${esc(Array.from(w.nama)[0]?.toUpperCase() || "♥")}</span><div><h4>${esc(w.nama)}</h4><time datetime="${esc(w.waktu)}">${esc(timeAgo(w.waktu))}</time></div><span class="wish-tag ${yes ? "yes" : "no"}">${yes ? "Hadir" : "Tidak hadir"}</span></footer></article>`;
    }).join("");
    more.hidden = items.length <= shown;
  };

  const accept = data => {
    items = Array.isArray(data.items) ? data.items : [];
    serverNow = Date.parse(data.now) || Date.now();
    readAt = performance.now();
    render();
  };

  async function load() {
    if (!ready) return message("Buku tamu belum terhubung ke Google Sheets.");
    if (!items.length) list.innerHTML = '<div class="wish-empty" aria-busy="true"><span class="dots" aria-hidden="true"><i></i><i></i><i></i></span><p>Memuat ucapan…</p></div>';
    try { accept(await call()); }
    catch { if (!items.length) message("Ucapan belum bisa dimuat. Periksa koneksi internetmu.", true); }
  }

  const setNote = (text, type = "") => { note.textContent = text; note.className = `form-note ${type}`; };
  const setBusy = on => {
    busy = on; button.disabled = on;
    button.innerHTML = on ? "Mengirim…" : `${icon("send")} Kirim`;
  };

  /* Isi berubah = kiriman baru. Isi sama lalu ditekan ulang = tidak dicatat dobel. */
  form.addEventListener("input", () => { requestId = ""; });
  form.addEventListener("submit", async ev => {
    ev.preventDefault();
    if (busy) return;
    const fd = new FormData(form);
    const nama = String(fd.get("nama") || "").trim(), ucapan = String(fd.get("ucapan") || "").trim(), kehadiran = String(fd.get("kehadiran") || "");
    if (!nama || !ucapan) return setNote("Nama dan ucapan tidak boleh hanya berisi spasi.", "error");
    if (!ready) return setNote("RSVP belum aktif: URL Google Apps Script belum diisi di config.js. Ucapanmu belum terkirim.", "error");
    requestId = requestId || `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
    setNote(""); setBusy(true);
    try {
      /* text/plain menghindari preflight CORS yang tidak didukung Apps Script */
      const data = await call({ method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify({ id: requestId, nama, kehadiran, ucapan, website: fd.get("website") || "" }) });
      shown = PAGE; accept(data);
      form.elements.ucapan.value = ""; requestId = "";
      const thanks = kehadiran === "Hadir" ? "Sampai bertemu di hari bahagia kami!" : "Doamu sangat berarti untuk kami.";
      setNote(`Terkirim. ${thanks}`, "success");
      toast(`Terima kasih, ${nama}! RSVP & ucapanmu sudah terkirim.`);
      celebrate(button);
    } catch (err) {
      setNote(err.fromServer ? err.message : "Belum terkirim. Periksa koneksi lalu tekan Kirim lagi, tulisanmu masih tersimpan di sini.", "error");
    } finally { setBusy(false); }
  });

  more.addEventListener("click", () => { shown += PAGE; render(); });
  setInterval(() => document.querySelectorAll(".wish time").forEach(t => { t.textContent = timeAgo(t.dateTime); }), 30000);
  load();
};
