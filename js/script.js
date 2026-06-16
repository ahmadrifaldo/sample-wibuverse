/**
 * WibuVerse - Custom Interactivity Script
 */

// ==========================================================================
// 1. Database Artikel WibuVerse (Konten Diperbanyak & Lengkap)
// ==========================================================================
const databaseArtikel = {
  // ==========================================
  // KANAL BERITA: INDUSTRI KOMIK
  // ==========================================
  "lord-of-the-mysteries": {
    judul: "Adaptasi Donghua Lord of the Mysteries Resmi Mengumumkan Sesi Panel Global",
    kategori: "komik",
    subKategori: "manhua",
    badgeClass: "bg-warning text-dark",
    tanggal: "11 Juni 2026",
    isi: "Pihak komite produksi resmi mengumumkan detail terbaru mengenai proyek adaptasi donghua dari novel populer Lord of the Mysteries. Dalam laporan korporatnya, proyek ini dipastikan mempertahankan hukum orisinal 22 Jalur Melampaui Batas (Pathway Urutan) serta estetika Victorian steampunk yang ketat. Pengumuman ini langsung memicu lonjakan angka pendaftaran prapeluncuran di platform streaming global.",
    gambar: "https://images.unsplash.com/photo-1518156677180-95a2893f3e9f?auto=format&fit=crop&w=800&q=80"
  },
  "reverend-insanity": {
    judul: "Diskusi Industri: Batasan Kreatif Dark Fantasy dan Regulasi Pasar Komik Xianxia",
    kategori: "komik",
    subKategori: "manhua",
    badgeClass: "bg-warning text-dark",
    tanggal: "11 Juni 2026",
    isi: "Para pengamat industri manhua minggu ini menggelar forum terbuka membahas masa depan komik dark fantasy, mengambil studi kasus perjalanan adaptasi novel Reverend Insanity (Gu Daoist Master). Forum menyoroti bagaimana strategi pembangunan karakter dingin seperti Fang Yuan menghadapi dinamika regulasi sensor, serta bagaimana sistem taktis serangga Gu dapat diintegrasikan dengan aman ke dalam hak kekayaan intelektual (IP) lintas negara.",
    gambar: "https://images.unsplash.com/photo-1509248961158-e54f6934749c?auto=format&fit=crop&w=800&q=80"
  },
  "wee-webtoon": {
    judul: "Komik Lokal 'WEE!!!' Tembus Rekor Pembaca Baru di Pasar Komik Digital Domestik",
    kategori: "komik",
    subKategori: "manhwa",
    badgeClass: "bg-danger",
    tanggal: "10 Juni 2026",
    isi: "Karya kreator Indonesia, Amoeba Winged, mencetak tonggak sejarah baru dalam industri kreatif lokal. Komik berseri 'WEE!!!' yang menceritakan dinamika sekolah karakter Amu, Toro, dan kawan-kawan dilaporkan berhasil menduduki peringkat atas tangga penjualan koin digital. Keberhasilan ini membuktikan bahwa format slice of life dengan penulisan realitas lokal memiliki daya jual tinggi yang mampu bersaing dengan IP internasional.",
    gambar: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80"
  },
  "pupus-putus-sekolah": {
    judul: "Gerakan Solidaritas Pembaca: Komik 'Pupus Putus Sekolah' Raih Penghargaan Isu Sosial Terbaik",
    kategori: "komik",
    subKategori: "manhwa",
    badgeClass: "bg-danger",
    tanggal: "10 Juni 2026",
    isi: "Asosiasi Jurnalis Industri Kreatif menganugerahi komik daring 'Pupus Putus Sekolah' karya kurnia_tg sebagai karya paling berdampak tahun ini. Dinilai lewat penyajian drama realisme sosial anak jalanan perkotaan secara jujur, komik ini dinilai berhasil menjembatani medium hiburan sebagai alat advokasi pemenuhan hak pendidikan anak dan penggalangan aksi sosial nyata di masyarakat.",
    gambar: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=800&q=80"
  },
  "power-system": {
    judul: "Riset Pasar: Mengapa Audiens Modern Lebih Memilih Sistem Kekuatan Logis",
    kategori: "komik",
    subKategori: "manhwa",
    badgeClass: "bg-danger",
    tanggal: "9 Juni 2026",
    isi: "Laporan tren jurnalisme komik terkini menunjukkan adanya pergeseran minat baca yang masif di platform manhwa. Era karakter utama yang mendadak kuat tanpa kompromi mulai ditinggalkan oleh pembaca. Data industri mengonfirmasi bahwa komik yang menyajikan aturan dunia yang ketat, seperti konsekuensi pembatasan energi atau hukum fisik magis, mengalami retensi pembaca jangka panjang 40% lebih tinggi.",
    gambar: "https://images.unsplash.com/photo-1618336753974-aae8e04506aa?auto=format&fit=crop&w=800&q=80"
  },
  "classic-manga": {
    judul: "Asosiasi Penerbit Jepang Laporkan Format Cetak Hitam Putih Masih Mendominasi Pasar Global",
    kategori: "komik",
    subKategori: "manga",
    badgeClass: "bg-dark",
    tanggal: "8 Juni 2026",
    isi: "Meskipun penetrasi pasar webtoon gulir vertikal berwarna tumbuh sangat agresif, format komik cetak hitam putih tradisional Jepang dilaporkan tetap kokoh. Berdasarkan data tahunan penerbit, kekuatan tata letak panel manual (paneling) serta teknik arsiran bayangan otentik khas para mangaka senior dinilai masih memegang nilai magis yang tak tergantikan bagi kolektor.",
    gambar: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=800&q=80"
  },

  // ==========================================
  // KANAL BERITA: INDUSTRI ANIMASI
  // ==========================================
  "cyberpunk-edgerunners": {
    judul: "Studio Trigger Angkat Bicara Mengenai Pengaruh Gaya Animasi Cyberpunk pada Tren Global",
    kategori: "animasi",
    subKategori: "anime",
    badgeClass: "bg-primary",
    tanggal: "11 Juni 2026",
    isi: "Dalam sesi wawancara eksklusif industri, jajaran sutradara Studio Trigger memaparkan rahasia di balik kesuksesan masif proyek adaptasi semesta distopia Night City. Pendekatan tempo pacing yang sangat cepat serta visualisasi sindrom cyberpsychosis yang radikal diakui telah mengubah standar baru bagaimana sebuah kekayaan intelektual (IP) video game harus dieksekusi ke dalam format animasi seri.",
    gambar: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=800&q=80"
  },
  "attack-on-titan": {
    judul: "Komite Produksi Attack on Titan Sampaikan Laporan Pendapatan Hak Siar Pasca-Ending",
    kategori: "animasi",
    subKategori: "anime",
    badgeClass: "bg-primary",
    tanggal: "9 Juni 2026",
    isi: "Studio MAPPA bersama komite terkait merilis metrik performa penayangan global babak akhir kisah Eren Yeager. Laporan tersebut menegaskan bahwa narasi geopolitik, tragedi rantai kebencian, serta eksekusi visual pertempuran kolosal berhasil menarik rekor jutaan penonton serentak, menjadikannya salah satu transaksi lisensi hak siar internasional paling menguntungkan dalam lima tahun terakhir.",
    gambar: "https://images.unsplash.com/photo-1560942485-b2a11cc13456?auto=format&fit=crop&w=800&q=80"
  },
  "link-click-donghua": {
    judul: "Studio LAN Umumkan Ekspansi Distribusi Internasional untuk Seri Original 'Link Click'",
    kategori: "animasi",
    subKategori: "donghua",
    badgeClass: "bg-info text-dark",
    tanggal: "9 Juni 2026",
    isi: "Industri animasi Tiongkok kembali mencetak prestasi lewat pengumuman resmi ekspansi penayangan seri orisinal 'Shiguang Dailiren' (Link Click). Menggunakan konsep fiksi ilmiah perjalanan waktu melewati medium cuplikan foto, donghua besutan Studio LAN ini sukses menarik perhatian distributor barat berkat perpaduan plot twist thriller psikologis yang kuat dan iringan musik elektro-pop modern.",
    gambar: "https://images.unsplash.com/photo-1500485035595-cbe6f645feb1?auto=format&fit=crop&w=800&q=80"
  },
  "studio-animasi": {
    judul: "Analisis Teknologi: Implementasi Dynamic Lighting dalam Efisiensi Produksi Animasi Musim Ini",
    kategori: "animasi",
    subKategori: "anime",
    badgeClass: "bg-primary",
    tanggal: "8 Juni 2026",
    isi: "Laporan teknis redaksi menyoroti lompatan kualitas visual pada penayangan animasi musim ini. Penggunaan teknologi pencahayaan dinamis (dynamic lighting) yang berpadu dengan teknik gambar 2D tradisional terbukti memangkas waktu pengerjaan pascaproduksi sekaligus menghasilkan kedalaman atmosfer sinematografi yang setara dengan kualitas film layar lebar.",
    gambar: "https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=800&q=80"
  },
  "donghua-3d-epic": {
    judul: "Investasi Masif Unreal Engine 5 Ubah Lanskap Persaingan Industri Donghua 3D",
    kategori: "animasi",
    subKategori: "donghua",
    badgeClass: "bg-info text-dark",
    tanggal: "7 Juni 2026",
    isi: "Lanskap industri animasi 3D global dilaporkan mengalami restrukturisasi besar. Berkat adopsi massal mesin grafis Unreal Engine terbaru oleh studio-studio besar di Tiongkok, visualisasi pertempuran mistis bergenre kultivasi kini dapat diproduksi dalam skala massal dengan detail CGI tingkat tinggi yang mematikan dominasi pasar animasi barat.",
    gambar: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=800&q=80"
  },
  "mengurus-sekolah": {
    judul: "Analisis Tren: Menjamurnya Sub-Genre Manajemen Organisasi di Pasar Animasi Asia",
    kategori: "animasi",
    subKategori: "anime",
    badgeClass: "bg-primary",
    tanggal: "7 Juni 2026",
    isi: "Data riset pasar menunjukkan kejenuhan penonton terhadap formula karakter utama yang terlalu dominan secara fisik (overpowered). Sebagai gantinya, komite produksi mulai gencar mendanai adaptasi sub-genre manajemen taktis, seperti pembangunan institusi sekolah sihir atau sekte yang hancur, yang mengedepankan strategi diplomasi politik.",
    gambar: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&w=800&q=80"
  }
};

// ==========================================================================
// 2. Fungsi Komponen Eksternal (Navbar & Footer)
// ==========================================================================
function loadComponent(elementId, filePath) {
  fetch(filePath)
    .then(response => {
      if (!response.ok) throw new Error(`Gagal memuat komponen: ${filePath}`);
      return response.text();
    })
    .then(data => {
      document.getElementById(elementId).innerHTML = data;
    })
    .catch(error => console.error('Error:', error));
}

// ==========================================================================
// 2b. Komponen Komponen Card Tunggal (Pusat Kendali Desain Card)
// ==========================================================================
function buatKomponenCard(key, artikel) {
  return `
    <div class="col">
      <div class="card h-100 shadow-sm border-0 custom-card">
        <img src="${artikel.gambar}" class="card-img-top" alt="${artikel.judul}" style="height: 220px; object-fit: cover;">
        <div class="card-body">
          <span class="badge ${artikel.badgeClass} mb-2">${artikel.subKategori.toUpperCase()}</span>
          <h5 class="card-title fw-bold">${artikel.judul}</h5>
          <p class="card-text text-muted fs-6">${artikel.isi.substring(0, 100)}...</p>
        </div>
        <div class="card-footer bg-transparent border-0 pt-0 pb-3">
          <a href="baca.html?id=${key}" class="btn btn-sm btn-outline-danger">Selengkapnya</a>
        </div>
      </div>
    </div>
  `;
}

// ==========================================================================
// 3. Fungsi Render Artikel Dinamis (baca.html)
// ==========================================================================
function renderArtikelDinamis() {
  const urlParams = new URLSearchParams(window.location.search);
  const artikelId = urlParams.get('id');
  const txtJudul = document.getElementById('art-judul');
  
  if (!txtJudul) return;

  if (artikelId && databaseArtikel[artikelId]) {
    const artikel = databaseArtikel[artikelId];

    txtJudul.innerText = artikel.judul;
    document.title = `${artikel.judul} - WibuVerse`; 
    
    const badge = document.getElementById('art-badge');
    badge.innerText = artikel.subKategori.toUpperCase();
    badge.className = `badge ${artikel.badgeClass}`;

    document.getElementById('art-tanggal').innerHTML = `<i class="bi bi-calendar3 me-2"></i> Dipublikasikan pada: ${indigo=artikel.tanggal}`;
    
    const imgCover = document.getElementById('art-gambar');
    imgCover.src = artikel.gambar;
    imgCover.alt = artikel.judul;

    document.getElementById('art-isi').innerText = artikel.isi;
  } else {
    txtJudul.innerText = "Artikel Tidak Ditemukan";
    document.getElementById('art-isi').innerText = "Maaf, artikel yang kamu cari tidak tersedia atau sudah dihapus.";
  }
}

// ==========================================================================
// 3b. Fungsi Render Semua Review Berdasarkan Kategori Utama (review.html)
// ==========================================================================
function renderSemuaReview() {
  const gridAnimasi = document.getElementById('grid-animasi');
  const gridKomik = document.getElementById('grid-komik');

  if (!gridAnimasi || !gridKomik) return;

  // Baca parameter '?cari=...' dari URL browser
  const urlParams = new URLSearchParams(window.location.search);
  const kataKunciUrL = urlParams.get('cari');

  gridAnimasi.innerHTML = '';
  gridKomik.innerHTML = '';

  // Jika sedang dalam mode mencari, ubah sub-header informasi jika diperlukan
  if (kataKunciUrL) {
    const headerPustaka = document.querySelector('header h1');
    if (headerPustaka) headerPustaka.innerText = `Hasil Cari: "${kataKunciUrL}"`;
  }

  let adaDataAnimasi = false;
  let adaDataKomik = false;

  for (const key in databaseArtikel) {
    const artikel = databaseArtikel[key];
    
    // Logika Filter Pencarian (Mencocokkan kata kunci ke Judul atau Isi Berita)
    if (kataKunciUrL) {
      const kataKunciLower = kataKunciUrL.toLowerCase();
      const cocokJudul = artikel.judul.toLowerCase().includes(kataKunciLower);
      const cocokIsi = artikel.isi.toLowerCase().includes(kataKunciLower);
      
      // Jika tidak cocok dua-duanya, lewati artikel ini (jangan di-render)
      if (!cocokJudul && !cocokIsi) continue;
    }

    const cardHTML = buatKomponenCard(key, artikel);

    if (artikel.kategori === 'animasi') {
      gridAnimasi.innerHTML += cardHTML;
      adaDataAnimasi = true;
    } else if (artikel.kategori === 'komik') {
      gridKomik.innerHTML += cardHTML;
      adaDataKomik = true;
    }
  }

  // Penanganan UX jika hasil pencarian kosong/tidak ditemukan
  if (!adaDataAnimasi && kataKunciUrL) {
    gridAnimasi.innerHTML = `<div class="col-12 text-muted"><i class="bi bi-exclamation-circle me-2"></i>Tidak ada berita industri animasi yang cocok.</div>`;
  }
  if (!adaDataKomik && kataKunciUrL) {
    gridKomik.innerHTML = `<div class="col-12 text-muted"><i class="bi bi-exclamation-circle me-2"></i>Tidak ada berita industri komik yang cocok.</div>`;
  }
}

// ==========================================================================
// 3c. Fungsi Render Halaman Spesifik (animasi.html & komik.html)
// ==========================================================================
function filterKategoriKhusus(kategoriUtama, sub) {
  const grid = document.getElementById('grid-kategori-page');
  if (!grid) return;

  const buttons = document.querySelectorAll('.nav-pills .nav-link');
  buttons.forEach(btn => {
    btn.classList.remove('active');
    if (btn.innerText.toLowerCase().includes(sub) || (sub === 'semua' && btn.innerText.toLowerCase() === 'semua')) {
      btn.classList.add('active');
    }
  });

  grid.innerHTML = '';
  
  for (const key in databaseArtikel) {
    const artikel = databaseArtikel[key];
    
    if (artikel.kategori === kategoriUtama && (sub === 'semua' || artikel.subKategori === sub)) {
      grid.innerHTML += buatKomponenCard(key, artikel); // Menggunakan fungsi terpusat
    }
  }
}

// ==========================================================================
// 4. Inisialisasi Event Listener Utama (DOM Ready)
// ==========================================================================
document.addEventListener("DOMContentLoaded", function() {
  loadComponent('navbar-placeholder', 'layout/navbar.html');
  loadComponent('footer-placeholder', 'layout/footer.html');
  
  renderArtikelDinamis();
  renderSemuaReview();

  if (window.location.pathname.includes('animasi.html')) {
    filterKategoriKhusus('animasi', 'semua');
  } else if (window.location.pathname.includes('komik.html')) {
    filterKategoriKhusus('komik', 'semua');
  }
});

// ==========================================================================
// 5. UX Mobile: Auto-Close Hamburger Menu Dropdown
// ==========================================================================
document.addEventListener("click", function (e) {
  const navbarCollapse = document.querySelector(".navbar-collapse");
  const toggleButton = document.querySelector(".navbar-toggler");
  
  if (navbarCollapse && navbarCollapse.classList.contains("show")) {
    if (!navbarCollapse.contains(e.target) && !toggleButton.contains(e.target)) {
      const bsCollapse = new bootstrap.Collapse(navbarCollapse);
      bsCollapse.hide();
    }
  }
});
// ==========================================================================
// 6. Fitur Sistem Pencarian Global Portal Berita
// ==========================================================================
function prosesPencarianNavbar(event) {
  event.preventDefault(); // Mencegah halaman reload saat form disubmit
  const kataKunci = document.getElementById('input-cari-navbar').value.trim();
  
  if (kataKunci) {
    // Alihkan user ke halaman review.html sambil membawa query kata kunci
    window.location.href = `review.html?cari=${encodeURIComponent(kataKunci)}`;
  }
}