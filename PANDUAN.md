# Panduan — Undangan Tasya & Elang

Buka `index.html` di browser untuk melihat undangan. Tidak perlu instal apa pun.

## 1. Yang perlu diedit ada di mana?

| Ingin mengubah | File |
|---|---|
| Nama, orang tua, teks, tanggal, acara, cerita, rekening, warna | `config.js` |
| Foto dan posisi potongannya | `config-foto.js` (atau lewat mode edit, lihat bagian 3) |
| Musik | taruh MP3 di `assets/musik/`, lalu ubah `music.src` di `config.js` |
| Ornamen (lili, payung, lampu, dll.) | ganti file SVG di `assets/ornamen/` dengan nama yang sama |
| Ukuran, jarak, animasi | `css/style.css` |

Saat mengedit `config.js`: ubah tulisan di antara tanda petik `"..."`, jangan hapus koma, dan simpan cadangan dulu.

Jika jam acara berubah, ubah **empat** tempat: `date` (hitung mundur), lalu `time`, `start`, dan `end` pada acara terkait.

## 2. Mengaktifkan RSVP & buku tamu (wajib, sekali saja)

Sebelum langkah ini selesai, RSVP **belum bisa dikirim** dan website akan mengatakannya kepada tamu.

1. Buat Google Sheets baru di https://sheets.new, beri nama misalnya "RSVP Tasya Elang".
2. Klik **Ekstensi → Apps Script**.
3. Hapus isi `Code.gs`, lalu tempel seluruh isi `google-apps-script/Code.gs` dari folder ini. Simpan.
4. Pilih fungsi **setup** di bagian atas, klik **Jalankan**, lalu izinkan akses dengan akun Google kamu. Bila muncul peringatan "Google belum memverifikasi aplikasi ini", itu karena skripnya milikmu sendiri: klik **Lanjutan → Buka (tidak aman)**.
5. Sheet bernama **RSVP** akan muncul.
6. Klik **Deploy → Deployment baru → jenis: Aplikasi web**. Atur:
   - Jalankan sebagai: **Saya**
   - Yang memiliki akses: **Siapa saja** (bukan "Siapa saja yang memiliki akun Google")
7. Klik **Deploy**, salin **URL aplikasi web** yang berakhiran `/exec`.
8. Tempel di `config.js`:

```js
rsvp: {
  scriptUrl: "https://script.google.com/macros/s/XXXX/exec"
},
```

9. Buka undangan, kirim satu RSVP percobaan, pastikan muncul di Sheet dan di bawah form. Hapus barisnya dari Sheet jika sudah.

**Catatan**
- Waktu ucapan dibuat oleh server Google dan dibaca dari kolom A, bukan dari HP tamu.
- Menghapus baris di Sheet akan menghilangkan ucapan itu dari website.
- Semua orang yang punya tautan undangan bisa membaca ucapan. Hapus baris yang tidak pantas.
- Jika mengubah `Code.gs`: **Deploy → Kelola deployment → Edit → Versi baru**. URL tetap sama.

## 3. Mengatur foto secara visual

1. Buka undangan dengan `?edit=1` di akhir alamat.
2. Klik **Atur foto**, pilih panel, pilih file, lalu geser foto atau pakai slider. Posisi laptop dan HP disimpan terpisah.
3. Klik **Unduh config-foto.js**, lalu ganti file lama dengan hasil unduhan (nama harus tetap `config-foto.js`).

Folder `Edited` berisi 102 foto yang sudah dikecilkan untuk web. Simpan foto aslimu sebagai arsip. Untuk foto baru, kecilkan dulu (sisi terpanjang sekitar 1500 px) sebelum dimasukkan.

**Menambah foto galeri:** tambah satu baris di `gallery` (`config.js`), lalu tambah `"gallery12"` di `config-foto.js` dengan format yang sama seperti `"gallery11"`.

## 4. Mengunggah ke internet

Unggah **seluruh isi folder** ke hosting statis (Netlify, Vercel, Cloudflare Pages, GitHub Pages, atau hosting biasa). Huruf besar pada nama folder `Edited` harus tetap sama.

Agar foto muncul saat tautan dibagikan di WhatsApp, buka `index.html` dan ganti `og:image` dengan alamat lengkap, contoh `https://alamat-kamu.com/assets/preview.jpg`.

## 5. Tautan untuk tiap tamu

```
https://alamat-kamu.com/?to=Budi%20Santoso
```

Punya daftar nama di Google Sheets (kolom A)? Buat semua tautan sekaligus dengan rumus ini:

```
="https://alamat-kamu.com/?to="&ENCODEURL(A2)
```

Jangan membagikan tautan yang berisi `edit=1`.

## 6. Periksa sebelum dibagikan

- [ ] Ejaan nama mempelai dan orang tua
- [ ] Kedua nomor rekening
- [ ] Tombol peta mengarah ke rumah yang benar
- [ ] RSVP percobaan masuk ke Google Sheets
- [ ] Dibuka di HP Android dan iPhone sungguhan, termasuk musiknya
