/**
 * WibuVerse - Logika Sistem Dashboard Penulis (Statis)
 */

// 1. Database Lokal Sementara Khusus Berita Milik Akun Penulis Ini
let beritaSaya = [
  {
    id: "lord-of-the-mysteries",
    judul: "Adaptasi Donghua Lord of the Mysteries Resmi Mengumumkan Sesi Panel Global",
    subKategori: "manhua",
    status: "Published"
  },
  {
    id: "wee-webtoon",
    judul: "Komik Lokal 'WEE!!!' Tembus Rekor Pembaca Baru di Pasar Komik Digital Domestik",
    subKategori: "manhwa",
    status: "Published"
  },
  {
    id: "draft-berita-baru",
    judul: "Bocoran Proyek Rahasia Studio MAPPA Musim Gugur Mendatang",
    subKategori: "anime",
    status: "Draft"
  }
];

// 2. Fungsi Mekanisme Pindah Halaman SPA (Single Page Application)
function pindahHalaman(idHalamanTarget, elemenMenu) {
  // Sembunyikan seluruh halaman kontainer
  const semuaHalaman = document.querySelectorAll('.konten-halaman');
  semuaHalaman.forEach(hal => hal.classList.remove('aktif'));

  // Tampilkan halaman target yang dipilih
  document.getElementById(idHalamanTarget).classList.add('aktif');

  // Atur efek aktif warna merah pada menu sidebar yang diklik
  const semuaMenu = document.querySelectorAll('.nav-link-custom');
  semuaMenu.forEach(menu => menu.classList.remove('active'));
  elemenMenu.classList.add('active');
}

// 3. Fungsi Menghitung Angka Kotak Ringkasan Statistik
function updateAngkaStatistik() {
  const totalBerita = beritaSaya.length;
  // Menghitung jumlah berita yang statusnya bukan 'Published'
  const pendingBerita = beritaSaya.filter(b => b.status !== 'Published').length;

  document.getElementById('stat-total-berita').innerText = totalBerita;
  document.getElementById('stat-pending-berita').innerText = pendingBerita;
}

// 4. Fungsi Merender Data Array Menjadi Baris Tabel Kelola Berita
function renderTabelKelolaBerita() {
  const tbody = document.getElementById('tabel-list-berita');
  if (!tbody) return;

  tbody.innerHTML = ''; // Kosongkan tabel lama

  beritaSaya.forEach((berita, index) => {
    // Penentuan warna badge sesuai status publikasi berita
    let badgeClass = 'bg-secondary';
    if (berita.status === 'Published') badgeClass = 'bg-success';
    if (berita.status === 'Draft') badgeClass = 'bg-warning text-dark';

    tbody.innerHTML += `
      <tr>
        <td>${index + 1}</td>
        <td class="fw-semibold">${berita.judul}</td>
        <td><span class="badge bg-dark">${berita.subKategori.toUpperCase()}</span></td>
        <td><span class="badge ${badgeClass}">${berita.status}</span></td>
        <td class="text-center">
          <button class="btn btn-sm btn-outline-primary me-1" onclick="aksiEdit()"><i class="bi bi-pencil-square"></i></button>
          <button class="btn btn-sm btn-outline-danger" onclick="aksiHapus('${berita.id}')"><i class="bi bi-trash"></i></button>
        </td>
      </tr>
    `;
  });
}

// 5. Fungsi Fungsi Aksi: Simpan Form Konten Berita Baru
function simpanBeritaBaru(event) {
  event.preventDefault(); // Menghentikan reload halaman submit

  const judulInput = document.getElementById('form-judul').value;
  const subInput = document.getElementById('form-sub').value;

  // Membuat ID unik slug buatan berdasarkan text judul
  const generateId = judulInput.toLowerCase().replace(/[^a-z0-Warm0-9]+/g, '-');

  // Masukkan data form baru ke dalam database array sementara
  beritaSaya.unshift({
    id: generateId,
    judul: judulInput,
    subKategori: subInput,
    status: "Draft" // Otomatis berstatus Draft / Menunggu Validasi admin
  });

  // Reset form isian menjadi kosong kembali
  document.getElementById('form-tulis-berita').reset();

  // Sinkronisasikan ulang visual tampilan data terbaru
  updateAngkaStatistik();
  renderTabelKelolaBerita();

  // UX Feedback: Alihkan otomatis ke halaman tabel kelola berita agar penulis tahu datanya masuk
  alert("Berita berhasil diajukan ke antrean validasi Super Admin!");
  const menuKelola = document.querySelectorAll('.nav-link-custom')[2];
  pindahHalaman('halaman-kelola', menuKelola);
}

// 6. Fungsi Fungsi Aksi: Hapus Data Berita Dari Tabel
function aksiHapus(idBerita) {
  if (confirm("Apakah kamu yakin ingin menghapus arsip berita ini?")) {
    // Filter array untuk membuang ID yang dihapus
    beritaSaya = beritaSaya.filter(b => b.id !== idBerita);
    
    // Perbarui visual data
    updateAngkaStatistik();
    renderTabelKelolaBerita();
  }
}

function aksiEdit() {
  alert("Fitur pengeditan isi form draf berita akan aktif sepenuhnya saat migrasi database di Laravel!");
}

// 7. Jalankan Fungsi Inisialisasi Saat Dokumen Selesai Dimuat
document.addEventListener("DOMContentLoaded", function() {
  updateAngkaStatistik();
  renderTabelKelolaBerita();
});