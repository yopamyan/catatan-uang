# Riwayat versi Cakeu Sehat (Catatan Keuangan Sehat)

Versi terbaru: **1.12**

## 1.12 – Perbaikan hasil audit

29 Desember 2026

**Baru**

- Pemasukan atau tagihan rutin yang baru sebagian bisa ditandai menyusul, dan sisanya dihitung di Proyeksi.
- Aplikasi bertanya kalau pengeluaran yang dicatat tampaknya tagihan rutin, supaya tidak terhitung dua kali.
- Isian yang belum disimpan bisa dilanjutkan setelah form tertutup, dan tombol Enter langsung menyimpan.

**Perubahan**

- Perubahan di Atur, termasuk tanggal saldo awal, bisa dibatalkan.
- Halaman yang dibiarkan terbuka memuat catatan dari perangkat lain tiap sekitar dua menit.
- Daftar kategori ikut disimpan di spreadsheet.

**Perbaikan**

- Penulisan ke spreadsheet tidak lagi mengosongkan tabel lebih dulu, jadi catatan lama aman kalau Google gagal di tengah jalan. Tabel juga bisa lebih dari 1.000 baris.
- HP dan laptop tidak lagi saling menimpa. Sebelum menyimpan, perubahan dari perangkat lain digabungkan dulu, dan cicilan yang sama tidak bisa tercatat dibayar dua kali.
- Menempel nominal seperti Rp15.000,00 sekarang terbaca lima belas ribu.
- Membuka berkas lain di alamat aplikasi tidak lagi mengganti tampilan yang dipakai saat offline.
- Transaksi bertanggal nanti ikut dihitung di Proyeksi.
- Dua tab yang sama-sama offline tidak lagi menghilangkan catatan.
- Teks dan tombol yang kurang jelas dibuat lebih kontras, dan semua kolom di Atur terbaca oleh pembaca layar.

## 1.11 – Kas awal per bulan

29 Desember 2026

**Baru**

- Kas awal tiap bulan di Proyeksi bisa memakai sisa bulan sebelumnya atau mulai dari 0.
- Tombol untuk mengubah kas awal semua bulan sekaligus.

## 1.10 – Bunga paylater

29 Desember 2026

**Baru**

- Pilihan Tanpa bunga atau Pakai bunga saat mencatat belanja paylater. Bisa diisi persen atau rupiahnya.
- Bunga awal per penyedia dan tenor bisa diatur di Atur, lengkap dengan penjelasan cara hitungnya.
- Panel Bunga paylater menunjukkan bunga yang sudah dan masih akan dibayar.

## 1.9 – Nama baru: Cakeu Sehat

28 Desember 2026

**Perubahan**

- Nama aplikasi berubah dari Catatan uang menjadi Cakeu Sehat, singkatan dari Catatan Keuangan Sehat. Alamat dan datanya tetap sama.

## 1.8 – Siap untuk pengguna baru

24 Desember 2026

**Baru**

- Panduan membuat spreadsheet sendiri di halaman sambungan, lengkap dengan tombol salin kode.
- Pengisian awal lima langkah untuk dompet, tagihan rutin, anggaran, dan paylater.
- Penyedia paylater bisa ditambah dan dihapus di Atur. Tab Paylater disembunyikan kalau tidak dipakai.
- Aplikasi bisa memberi tahu kalau kode Apps Script perlu diperbarui.

## 1.7 – Batang mendatar dan buka semua

24 Desember 2026

**Baru**

- Tombol untuk membuka atau menutup semua hari di daftar transaksi. Pilihannya ikut terbawa saat ganti bulan.

**Perubahan**

- Batang kas akhir di Proyeksi menjadi mendatar supaya tabelnya lebih pendek.

## 1.6 – Animasi tombol

24 Desember 2026

**Baru**

- Tombol memberi respons saat dipencet, dan bergoyang kalau isian belum lengkap.
- Setelah menyimpan, angka berjalan ke nilai barunya dan transaksi yang berubah disorot.
- Pindah halaman, buka tutup rincian, form, dan ganti tema bergerak halus.

**Perubahan**

- Animasi mati sendiri kalau perangkat diatur untuk mengurangi gerakan.

**Perbaikan**

- Ketuk ganda di tombol Simpan tidak lagi menekan menu di balik form.

## 1.5 – Riwayat versi

24 Desember 2026

**Baru**

- Halaman Riwayat versi, dibuka dari tulisan versi di bagian bawah tiap halaman.
- Aplikasi memberi tahu kalau ada versi yang lebih baru dari yang terpasang.

## 1.4 – Proyeksi mendatar

24 Desember 2026

**Baru**

- Selisih naik, turun, atau tetap dari bulan sebelumnya.
- Anggaran per bulan bisa diubah langsung dari tabel.

**Perubahan**

- Proyeksi 6 bulan menjadi tabel: bulan berjajar ke samping, komponennya ke bawah.

## 1.3 – Siklus tagihan paylater

24 Desember 2026

**Baru**

- Cicilan pertama mengikuti tanggal tagihan SPayLater dan GoPayLater, dan bisa diganti sendiri.
- Tab Paylater menandai belanja yang jadwalnya belum sesuai aturan tagihan.

**Perbaikan**

- Pemasukan rutin tidak lagi terhitung dua kali saat tanggal belanja paylater dimundurkan.
- Laporan selalu terbuka di bulan berjalan.

## 1.2 – Ubah transaksi dan tab Paylater

24 Desember 2026

**Baru**

- Semua jenis transaksi bisa diubah setelah dicatat, termasuk jenisnya.
- Tab Paylater: sisa utang, tagihan per bulan, kategori belanja, jadwal, dan riwayat pembayaran.

**Perubahan**

- Di HP, tombol hapus pindah ke dalam form ubah.

**Perbaikan**

- Menu di header tidak lagi berdempetan di jendela sempit.
- Angka di kotak Dana paylater tidak lagi keluar dari kotaknya.
- Pilihan penyedia paylater tidak lagi kembali ke SPayLater saat kategori diganti.

## 1.1 – Tampilan baru

23 Desember 2026

**Baru**

- Transaksi disusun per bulan dan per hari, lengkap dengan ringkasan dan saringan.

**Perubahan**

- Header tetap terlihat saat halaman digulir.
- Tiap bagian punya warna sendiri.
- Dashboard dihapus.

## 1.0 – Versi GitHub pertama

23 Desember 2026

**Baru**

- Bisa dipasang seperti aplikasi di HP dan laptop.
- Bisa mencatat saat offline, lalu terkirim sendiri saat tersambung lagi.
- Sambungan ke spreadsheet memakai kunci, dan bisa dipindah ke perangkat lain lewat QR.

**Perbaikan**

- Kategori yang ditambah setelah menekan Batalkan kini tersimpan.

## 0.9 – Versi Apps Script

20 Desember 2026

**Baru**

- Pencatatan, dompet, anggaran, dan proyeksi 6 bulan dengan data di Google Sheets.
- Paylater, dana yang disisihkan, dan rencana sekali.
- Laporan, warna kategori, dan mode gelap.

## Rencana pengembangan

- **Belanja barang** (Ditunda): Merencanakan pembelian dan melihat dampaknya ke kas. Contohnya sudah pernah dibuat, belum dipasang.
