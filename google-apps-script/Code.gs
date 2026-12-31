/**
 * RSVP & BUKU TAMU — Tasya & Elang
 * Tempel seluruh isi file ini di Google Sheets > Ekstensi > Apps Script.
 * Langkah lengkap ada di PANDUAN.md bagian 2.
 */

var NAMA_SHEET = 'RSVP';
var ZONA_WAKTU = 'Asia/Jakarta';
var HEADER = ['Waktu', 'Nama', 'Kehadiran', 'Ucapan', 'ID'];
var MAKS_NAMA = 120;
var MAKS_UCAPAN = 1000;
var MAKS_DAFTAR = 500; // jumlah ucapan terbaru yang dikirim ke website

/** Jalankan SATU KALI dari editor untuk membuat sheet dan memberi izin. */
function setup() {
  SpreadsheetApp.getActiveSpreadsheet().setSpreadsheetTimeZone(ZONA_WAKTU);
  ambilSheet_();
}

/** Website memuat daftar ucapan. */
function doGet() {
  try {
    return json_({ ok: true, now: new Date().toISOString(), items: daftar_() });
  } catch (err) {
    console.error(err);
    return json_({ ok: false, error: 'Daftar ucapan belum bisa dimuat.' });
  }
}

/** Website mengirim RSVP baru. */
function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    var data = JSON.parse(e.postData.contents);
    if (data.website) return json_({ ok: true }); // kolom jebakan bot

    var nama = bersih_(data.nama, MAKS_NAMA).replace(/\s+/g, ' ');
    var ucapan = bersih_(data.ucapan, MAKS_UCAPAN);
    var hadir = data.kehadiran;
    var id = bersih_(data.id, 60);

    if (!nama) return json_({ ok: false, error: 'Nama belum diisi.' });
    if (!ucapan) return json_({ ok: false, error: 'Ucapan belum diisi.' });
    if (hadir !== 'Hadir' && hadir !== 'Tidak hadir') {
      return json_({ ok: false, error: 'Pilih kehadiran terlebih dahulu.' });
    }

    lock.waitLock(15000);
    var sheet = ambilSheet_();

    // Kiriman yang sama (mis. tombol ditekan ulang saat sinyal putus) tidak dicatat dua kali.
    if (!id || !sudahAda_(sheet, id)) {
      // Waktu dibuat oleh server Google, bukan oleh HP tamu.
      sheet.appendRow([new Date(), teks_(nama), hadir, teks_(ucapan), teks_(id)]);
      SpreadsheetApp.flush();
    }
    return json_({ ok: true, now: new Date().toISOString(), items: daftar_() });
  } catch (err) {
    console.error(err);
    return json_({ ok: false, error: 'RSVP belum tersimpan. Silakan coba lagi.' });
  } finally {
    lock.releaseLock();
  }
}

/* ---------- fungsi bantu ---------- */

function ambilSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(NAMA_SHEET) || ss.insertSheet(NAMA_SHEET);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADER);
    sheet.getRange(1, 1, 1, HEADER.length).setFontWeight('bold').setBackground('#f4cd50');
    sheet.getRange('A2:A').setNumberFormat('dd.MM.yyyy HH:mm:ss');
    sheet.setFrozenRows(1);
    sheet.setColumnWidth(1, 150);
    sheet.setColumnWidth(2, 200);
    sheet.setColumnWidth(4, 420);
  }
  return sheet;
}

/** Terbaru di atas. Waktu dibaca dari kolom A. Hapus baris di Sheet = hilang dari website. */
function daftar_() {
  var sheet = ambilSheet_();
  var akhir = sheet.getLastRow();
  if (akhir < 2) return [];
  var awal = Math.max(2, akhir - MAKS_DAFTAR + 1);
  return sheet.getRange(awal, 1, akhir - awal + 1, 4).getValues()
    .filter(function (r) { return r[1] !== '' && r[3] !== ''; })
    .map(function (r) {
      var waktu = r[0] ? new Date(r[0]) : null;
      return {
        waktu: waktu && !isNaN(waktu.getTime()) ? waktu.toISOString() : '',
        nama: String(r[1]),
        kehadiran: String(r[2]),
        ucapan: String(r[3])
      };
    })
    .reverse();
}

function sudahAda_(sheet, id) {
  var akhir = sheet.getLastRow();
  if (akhir < 2) return false;
  var awal = Math.max(2, akhir - 299);
  return sheet.getRange(awal, 5, akhir - awal + 1, 1).getValues()
    .some(function (r) { return String(r[0]) === id; });
}

function bersih_(nilai, maks) {
  return String(nilai == null ? '' : nilai).trim().slice(0, maks);
}

/** Tanda petik di depan membuat Sheets menyimpannya sebagai teks, bukan rumus atau angka. */
function teks_(nilai) {
  return /^[=+\-@'\d]/.test(nilai) ? "'" + nilai : nilai;
}

function json_(isi) {
  return ContentService.createTextOutput(JSON.stringify(isi))
    .setMimeType(ContentService.MimeType.JSON);
}
