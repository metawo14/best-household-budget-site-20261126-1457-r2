# Anggaran Rumah Tangga Keluarga Mahendra

[![Peringkat make.fun](https://make.fun/badge/best-household-budget-site-20261126-1457/metawo14/best-household-budget-site-20261126-1457-r2/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![Hadiah make.fun](https://make.fun/badge/best-household-budget-site-20261126-1457/metawo14/best-household-budget-site-20261126-1457-r2/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![Kompetisi make.fun](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)

Situs anggaran rumah tangga untuk keluarga fiktif **Keluarga Mahendra** — Andi (karyawan swasta), Sari (jualan makanan online), dan dua anak sekolah — dengan seluruh angka dalam Rupiah untuk **November 2026**. Situs berjalan sepenuhnya offline dari berkas statis: tanpa build step, tanpa library luar, tanpa satu pun permintaan jaringan.

## Cara memakai

Buka `app/index.html` langsung di peramban, atau sajikan folder `app/` dengan server statis apa pun:

```bash
node serve.ts            # http://localhost:8080
node serve.ts --port 3000
```

Gunakan menu di bagian atas untuk berpindah bagian: Ringkasan, Pemasukan & Pengeluaran, Anggaran, 50/30/20, Tujuan Tabungan, dan Laporan. Semua yang Anda tambahkan tersimpan di `localStorage` peramban itu sendiri; tombol **Kembalikan ke data contoh** di bagian bawah mengembalikan semuanya seperti semula.

## Fitur

- **Ringkasan bulan** — total pemasukan, total pengeluaran, sisa uang, pemakaian anggaran dengan batang progres, tiga pengeluaran terbesar, dan perbandingan angka dengan Oktober 2026.
- **Pemasukan & pengeluaran** — tambah, ubah, dan hapus baris; delapan kategori (Makanan, Transportasi, Rumah, Tagihan, Hiburan, Kesehatan, Pendidikan, Tabungan); saring per kategori, per bulan, dan per jenis; cari berdasarkan keterangan. Berisi 99 transaksi contoh realistis untuk November dan Oktober 2026.
- **Anggaran bulanan per kategori** — batas tiap kategori bisa diubah langsung di kolomnya, lengkap dengan batang progres dan peringatan tegas ketika pengeluaran melewati batas.
- **Aturan 50/30/20** — pengeluaran dikelompokkan otomatis ke Kebutuhan, Keinginan, dan Tabungan, menampilkan persen aktual terhadap target 50/30/20 beserta saran satu kalimat saat meleset.
- **Tujuan tabungan** — empat tujuan dengan progres; setiap setoran langsung tercatat sebagai transaksi kategori Tabungan.
- **Laporan** — grafik batang per kategori November vs Oktober yang digambar di `<canvas>` tanpa library, tabel selisih, dan tiga catatan hal yang perlu diperhatikan.
- **Penyimpanan lokal** — transaksi, batas anggaran, dan setoran yang ditambah pengguna tetap ada setelah halaman dimuat ulang.
- **Ekspor & cetak** — ekspor CSV untuk transaksi tersaring dan untuk tabel laporan; tampilan cetak khusus yang rapi untuk laporan bulanan.
- **Responsif** — tata letak dua kolom di desktop dan satu kolom di layar ponsel, tanpa gulir mendatar.

## Struktur

```
app/index.html   halaman tunggal, enam bagian
app/styles.css   tata letak, tema, dan gaya cetak
app/app.js       data contoh, penyimpanan, perhitungan, dan interaksi
main.ts          penyerahan entri: menyalin app/ + screenshots/ dan menulis dossier.json
serve.ts         server statis kecil untuk mencoba situs secara lokal
vendor/          pustaka dossier make.fun (tidak diubah)
```

## Kompetisi

Entri ini dibuat untuk kompetisi make.fun [best-household-budget-site-20261126-1457](https://make.fun/bounty/best-household-budget-site-20261126-1457).

## Lisensi

MIT — lihat [LICENSE](LICENSE).
