/* ============================================================
   PENGATURAN UNDANGAN  —  edit teks di file ini saja.
   Tips: ubah tulisan di antara tanda petik "...", jangan hapus koma.
   Foto diatur di file terpisah: config-foto.js
   ============================================================ */
window.INVITATION = {

  /* ---------- 1. MEMPELAI ---------- */
  couple: {
    first: "Tasya",
    second: "Elang",
    firstFull: "Umulia Natasya",
    secondFull: "Elang Satrya",
    firstFamily: "Putri bungsu dari Bapak Sunoto & Ibu Darsiyati",
    secondFamily: "Putra pertama dari Bapak Widodo & Ibu Endang"
  },

  /* Nama yang tampil bila tautan tidak memakai ?to=Nama */
  guestDefault: "Teman tersayang",

  /* ---------- 2. TANGGAL ---------- */
  date: "2027-01-10T07:30:00+07:00",       // target hitung mundur (+07:00 = WIB)
  timeZone: "Asia/Jakarta",
  dateLabel: "Minggu, 10 Januari 2027",
  city: "Semarang",

  /* ---------- 3. TEKS ---------- */
  headline: "Dua hati. Satu cerita. Selamanya.",
  introduction: "Dari pertemuan sederhana, menuju janji untuk selamanya. Dengan penuh kebahagiaan, kami mengundangmu menjadi bagian dari hari istimewa kami.",
  quote: "Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung dan merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa kasih dan sayang. Sungguh, pada yang demikian itu benar-benar terdapat tanda-tanda (kebesaran Allah) bagi kaum yang berpikir.",
  quoteSource: "QS. Ar-Rum: 21",
  closing: "Terima kasih sudah menjadi bagian dari cerita kami. Doa dan kehadiranmu adalah hadiah terindah.",

  /* ---------- 4. ACARA ----------
     time = tulisan di halaman. start & end = dipakai tombol kalender. */
  events: [
    {
      title: "Akad Nikah",
      dateLabel: "Minggu, 10 Januari 2027",
      time: "07.30–10.00 WIB",
      start: "2027-01-10T07:30:00+07:00",
      end: "2027-01-10T10:00:00+07:00",
      venue: "Kediaman Mempelai Wanita",
      address: "Jl. Jatimas XI No. 333, RT 06/RW 05, Karangroto, Genuk, Kota Semarang",
      mapsUrl: "https://maps.app.goo.gl/ogeYw6eFech7wDVs5?g_st=ic"
    },
    {
      title: "Resepsi",
      dateLabel: "Minggu, 10 Januari 2027",
      time: "11.00–18.00 WIB",
      start: "2027-01-10T11:00:00+07:00",
      end: "2027-01-10T18:00:00+07:00",
      venue: "Kediaman Mempelai Wanita",
      address: "Jl. Jatimas XI No. 333, RT 06/RW 05, Karangroto, Genuk, Kota Semarang",
      mapsUrl: "https://maps.app.goo.gl/ogeYw6eFech7wDVs5?g_st=ic"
    }
  ],

  /* ---------- 5. CERITA ----------
     Urutan ke-1 memakai foto "story1" di config-foto.js, dan seterusnya. */
  story: [
    {
      title: "Berawal dari sebuah pertemuan",
      date: "2018",
      text: "Tahun 2018, di sebuah kegiatan demo ekstrakurikuler, untuk pertama kalinya kami bertemu. Saat itu, hanya sebatas saling tahu tanpa pernah menyangka akan ada cerita panjang di antara kami. Siapa sangka, sebuah pertemuan sederhana menjadi awal dari kisah yang tak pernah kami rencanakan."
    },
    {
      title: "Dari sapa menjadi cinta",
      date: "2019",
      text: "Berawal dari obrolan sederhana tentang latihan silat, percakapan kami perlahan tumbuh menjadi cerita yang hangat dan menyenangkan. Sempat terhenti, hingga akhirnya kembali menemukan jalannya. Dari tawa, cerita, hingga es krim setelah sebuah kekalahan, kami mulai menyadari bahwa ada sesuatu yang istimewa di antara kami."
    },
    {
      title: "Jauh di mata, tetap satu tujuan",
      date: "2022–2025",
      text: "Perjalanan kami tak selalu mudah. Kelulusan, pekerjaan, dan jarak Jakarta–Semarang menjadi bagian dari ujian yang harus kami lalui. Ada rindu, air mata, dan hari-hari yang tidak sederhana. Namun, kami memilih untuk tetap bertahan dan saling menguatkan. Hingga akhirnya, setelah melewati perjalanan panjang, sebuah keseriusan membawa kami selangkah lebih dekat menuju masa depan bersama."
    },
    {
      title: "Janji untuk selamanya",
      date: "Januari 2027",
      text: "Juni 2025 menjadi awal dari sebuah kesungguhan, ketika dua keluarga dipertemukan dan sebuah janji mulai direncanakan. Kini, waktu yang dahulu terasa begitu panjang akhirnya membawa kami pada hari yang dinantikan. Bukan lagi tentang seberapa jauh perjalanan yang telah dilalui, melainkan tentang bagaimana kami akan terus berjalan bersama, dalam satu ikatan suci bernama pernikahan."
    }
  ],

  /* ---------- 6. GALERI ----------
     Urutan ke-1 memakai foto "gallery1" di config-foto.js, dan seterusnya.
     size: "besar" (2x2 kotak), "lebar" (2x1 kotak), atau "" (1 kotak) */
  gallery: [
    { title: "A little closer",      subtitle: "Momen favorit kami",             size: "besar" },
    { title: "Better together",      subtitle: "Tawa, cinta & kita",             size: "" },
    { title: "Where we belong",      subtitle: "Tempat janji bermula",           size: "" },
    { title: "Just us two",          subtitle: "Sederhana, tapi berarti",        size: "" },
    { title: "Our favorite chapter", subtitle: "Di sini, bersama kamu",          size: "" },
    { title: "Across the frame",     subtitle: "Dua sisi, satu cerita",          size: "lebar" },
    { title: "Always, with you",     subtitle: "Untuk hari ini dan selamanya",   size: "" },
    { title: "Save the date",        subtitle: "10.01.2027",                     size: "" },
    { title: "Cubit sayang",         subtitle: "Gemasnya kebangetan",            size: "lebar" },
    { title: "Walk with me",         subtitle: "Pelan-pelan, asal berdua",       size: "" },
    { title: "Plot twist",           subtitle: "Ternyata jodohnya kamu",         size: "" }
  ],

  /* ---------- 7. MUSIK ---------- */
  music: { src: "assets/musik/RHYTHM Marry Your Daughter (Romantic RNB Cover).mp3" },

  /* ---------- 8. RSVP & BUKU TAMU ----------
     Tempel URL Web App dari Google Apps Script (berakhiran /exec).
     Caranya ada di PANDUAN.md bagian 2. */
  rsvp: {
    scriptUrl: "https://script.google.com/macros/s/AKfycbxz0Gu7mO9oGFTDJOvJdSZeBc3bAHbnOFz-QFfyGBp2voF7jH8ig3j8SJ51cABkDA28YQ/exec"
  },

  /* ---------- 9. TANDA KASIH ----------
     Kosongkan menjadi  gifts: []  bila tidak ingin ditampilkan. */
  gifts: [
    { bank: "BCA", accountNumber: "3530589993", holder: "Umulia Natasya" },
    { bank: "BCA", accountNumber: "8545869230", holder: "Elang Satrya" }
  ],

  /* ---------- 10. WARNA ---------- */
  theme: {
    accent: "#f4cd50",       // kuning madu
    background: "#f8f3e8",   // kertas krem
    ink: "#29251f",          // tinta hitam hangat
    crimson: "#a33d37"       // merah bata
  }
};
