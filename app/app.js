(function () {
  "use strict";

  var STORAGE_KEY = "mahendra-anggaran-v1";
  var BULAN_AKTIF_AWAL = "2026-11";

  var KATEGORI = [
    { nama: "Makanan", kelompok: "kebutuhan", warna: "#b4551f" },
    { nama: "Transportasi", kelompok: "kebutuhan", warna: "#2f6f8f" },
    { nama: "Rumah", kelompok: "kebutuhan", warna: "#6b5b3e" },
    { nama: "Tagihan", kelompok: "kebutuhan", warna: "#7a4b8f" },
    { nama: "Hiburan", kelompok: "keinginan", warna: "#c05a7a" },
    { nama: "Kesehatan", kelompok: "kebutuhan", warna: "#2f8f6f" },
    { nama: "Pendidikan", kelompok: "kebutuhan", warna: "#4a6fa5" },
    { nama: "Tabungan", kelompok: "tabungan", warna: "#1f7a4d" }
  ];

  var KELOMPOK = [
    { kunci: "kebutuhan", nama: "Kebutuhan", target: 50, warna: "#0f5c4d", ket: "Makanan, transportasi, rumah, tagihan, kesehatan, pendidikan" },
    { kunci: "keinginan", nama: "Keinginan", target: 30, warna: "#b4551f", ket: "Hiburan dan pengeluaran tidak wajib" },
    { kunci: "tabungan", nama: "Tabungan", target: 20, warna: "#4a6fa5", ket: "Setoran tujuan tabungan" }
  ];

  var NAMA_BULAN = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];

  var ANGGARAN_AWAL = {
    Makanan: 3200000,
    Transportasi: 900000,
    Rumah: 700000,
    Tagihan: 1100000,
    Hiburan: 450000,
    Kesehatan: 400000,
    Pendidikan: 1800000,
    Tabungan: 1500000
  };

  var TUJUAN_AWAL = [
    { id: "g1", nama: "Dana Darurat", target: 20000000, saldoAwal: 8900000, warna: "#0f5c4d" },
    { id: "g2", nama: "Pendidikan Anak", target: 25000000, saldoAwal: 6150000, warna: "#4a6fa5" },
    { id: "g3", nama: "Liburan Keluarga", target: 8000000, saldoAwal: 2150000, warna: "#b4551f" },
    { id: "g4", nama: "Renovasi Dapur", target: 12000000, saldoAwal: 1500000, warna: "#7a4b8f" }
  ];

  var TRANSAKSI_AWAL = [
    ["2026-11-25", "Gaji bulanan Andi", "masuk", "Pemasukan", 7800000],
    ["2026-11-25", "Tunjangan kinerja", "masuk", "Pemasukan", 450000],
    ["2026-11-02", "Hasil jualan katering Sari", "masuk", "Pemasukan", 720000],
    ["2026-11-06", "Hasil jualan katering Sari", "masuk", "Pemasukan", 850000],
    ["2026-11-11", "Pesanan nasi kotak kantor", "masuk", "Pemasukan", 640000],
    ["2026-11-16", "Hasil jualan katering Sari", "masuk", "Pemasukan", 930000],
    ["2026-11-20", "Pesanan tumpeng arisan", "masuk", "Pemasukan", 780000],
    ["2026-11-26", "Hasil jualan katering Sari", "masuk", "Pemasukan", 1030000],

    ["2026-11-01", "Belanja bulanan di pasar", "keluar", "Makanan", 985000],
    ["2026-11-03", "Belanja daging ayam dan ikan", "keluar", "Makanan", 285000],
    ["2026-11-05", "Sayur dan buah mingguan", "keluar", "Makanan", 142000],
    ["2026-11-07", "Belanja kebutuhan dapur", "keluar", "Makanan", 96000],
    ["2026-11-09", "Pasar pagi: telur, tempe, tahu", "keluar", "Makanan", 88000],
    ["2026-11-11", "Jajanan anak sepulang sekolah", "keluar", "Makanan", 25000],
    ["2026-11-12", "Belanja sayur dan bumbu", "keluar", "Makanan", 76000],
    ["2026-11-14", "Daging sapi satu kilogram", "keluar", "Makanan", 165000],
    ["2026-11-16", "Belanja mingguan di pasar", "keluar", "Makanan", 210000],
    ["2026-11-18", "Susu dan roti untuk anak", "keluar", "Makanan", 132000],
    ["2026-11-21", "Beras sepuluh kilogram", "keluar", "Makanan", 148000],
    ["2026-11-23", "Sayur, buah, dan lauk", "keluar", "Makanan", 158000],
    ["2026-11-25", "Belanja dapur akhir bulan", "keluar", "Makanan", 360000],
    ["2026-11-27", "Ikan segar dan sayur", "keluar", "Makanan", 124000],
    ["2026-11-29", "Belanja buah akhir bulan", "keluar", "Makanan", 60000],

    ["2026-11-01", "Bensin motor Andi", "keluar", "Transportasi", 55000],
    ["2026-11-04", "Ojek online ke kantor", "keluar", "Transportasi", 32000],
    ["2026-11-06", "Bensin mobil", "keluar", "Transportasi", 300000],
    ["2026-11-10", "Servis motor ringan", "keluar", "Transportasi", 85000],
    ["2026-11-13", "Ojek online antar anak les", "keluar", "Transportasi", 28000],
    ["2026-11-15", "Parkir motor di pasar", "keluar", "Transportasi", 5000],
    ["2026-11-17", "Bensin motor", "keluar", "Transportasi", 52000],
    ["2026-11-22", "Tol dan parkir luar kota", "keluar", "Transportasi", 73000],
    ["2026-11-24", "Bensin mobil", "keluar", "Transportasi", 220000],
    ["2026-11-28", "Ojek online ke pasar", "keluar", "Transportasi", 30000],

    ["2026-11-05", "Perbaikan keran dapur", "keluar", "Rumah", 145000],
    ["2026-11-15", "Cat tembok kamar anak", "keluar", "Rumah", 380000],
    ["2026-11-26", "Ganti lampu dan kabel", "keluar", "Rumah", 125000],

    ["2026-11-08", "Listrik PLN", "keluar", "Tagihan", 335000],
    ["2026-11-08", "Air PDAM", "keluar", "Tagihan", 128000],
    ["2026-11-10", "Internet rumah", "keluar", "Tagihan", 350000],
    ["2026-11-18", "Pulsa dan paket data", "keluar", "Tagihan", 100000],
    ["2026-11-20", "Iuran RT", "keluar", "Tagihan", 50000],
    ["2026-11-25", "Token listrik darurat", "keluar", "Tagihan", 50000],

    ["2026-11-06", "Langganan streaming film", "keluar", "Hiburan", 186000],
    ["2026-11-14", "Makan malam keluarga di luar", "keluar", "Hiburan", 205000],
    ["2026-11-23", "Tiket bioskop anak", "keluar", "Hiburan", 120000],
    ["2026-11-29", "Sewa film online", "keluar", "Hiburan", 35000],

    ["2026-11-09", "Vitamin dan obat batuk", "keluar", "Kesehatan", 135000],
    ["2026-11-19", "Periksa gigi anak", "keluar", "Kesehatan", 150000],
    ["2026-11-27", "Obat di apotek", "keluar", "Kesehatan", 65000],

    ["2026-11-02", "SPP sekolah anak", "keluar", "Pendidikan", 1200000],
    ["2026-11-07", "Buku pelajaran", "keluar", "Pendidikan", 165000],
    ["2026-11-09", "Kertas dan pulpen", "keluar", "Pendidikan", 20000],
    ["2026-11-12", "Iuran kegiatan sekolah", "keluar", "Pendidikan", 75000],
    ["2026-11-16", "Alat tulis dan tas", "keluar", "Pendidikan", 145000],
    ["2026-11-21", "Les matematika", "keluar", "Pendidikan", 120000],
    ["2026-11-28", "Fotokopi dan print tugas", "keluar", "Pendidikan", 35000],

    ["2026-11-05", "Setoran Dana Darurat", "keluar", "Tabungan", 700000, "g1"],
    ["2026-11-12", "Setoran Pendidikan Anak", "keluar", "Tabungan", 450000, "g2"],
    ["2026-11-22", "Setoran Liburan Keluarga", "keluar", "Tabungan", 350000, "g3"],

    ["2026-10-25", "Gaji bulanan Andi", "masuk", "Pemasukan", 7800000],
    ["2026-10-25", "Tunjangan kinerja", "masuk", "Pemasukan", 450000],
    ["2026-10-03", "Hasil jualan katering Sari", "masuk", "Pemasukan", 1250000],
    ["2026-10-12", "Hasil jualan katering Sari", "masuk", "Pemasukan", 1050000],
    ["2026-10-19", "Pesanan nasi kotak kantor", "masuk", "Pemasukan", 980000],
    ["2026-10-27", "Hasil jualan katering Sari", "masuk", "Pemasukan", 1070000],

    ["2026-10-01", "Belanja bulanan di pasar", "keluar", "Makanan", 680000],
    ["2026-10-06", "Belanja daging dan ikan", "keluar", "Makanan", 175000],
    ["2026-10-10", "Sayur dan buah mingguan", "keluar", "Makanan", 150000],
    ["2026-10-13", "Belanja kebutuhan dapur", "keluar", "Makanan", 92000],
    ["2026-10-17", "Belanja mingguan di pasar", "keluar", "Makanan", 205000],
    ["2026-10-21", "Susu dan roti untuk anak", "keluar", "Makanan", 138000],
    ["2026-10-25", "Belanja dapur akhir bulan", "keluar", "Makanan", 380000],
    ["2026-10-29", "Belanja bulanan di pasar", "keluar", "Makanan", 1160000],

    ["2026-10-02", "Bensin motor Andi", "keluar", "Transportasi", 55000],
    ["2026-10-05", "Bensin mobil", "keluar", "Transportasi", 250000],
    ["2026-10-09", "Servis motor ringan", "keluar", "Transportasi", 85000],
    ["2026-10-13", "Ojek online ke kantor", "keluar", "Transportasi", 30000],
    ["2026-10-18", "Bensin motor", "keluar", "Transportasi", 52000],
    ["2026-10-22", "Tol dan parkir luar kota", "keluar", "Transportasi", 78000],
    ["2026-10-28", "Bensin mobil", "keluar", "Transportasi", 390000],

    ["2026-10-04", "Servis AC kamar", "keluar", "Rumah", 420000],
    ["2026-10-21", "Perbaikan pintu belakang", "keluar", "Rumah", 200000],

    ["2026-10-08", "Listrik PLN", "keluar", "Tagihan", 375000],
    ["2026-10-08", "Air PDAM", "keluar", "Tagihan", 125000],
    ["2026-10-10", "Internet rumah", "keluar", "Tagihan", 350000],
    ["2026-10-18", "Pulsa dan paket data", "keluar", "Tagihan", 90000],
    ["2026-10-20", "Iuran RT", "keluar", "Tagihan", 50000],

    ["2026-10-06", "Langganan streaming film", "keluar", "Hiburan", 186000],
    ["2026-10-17", "Makan keluarga di luar", "keluar", "Hiburan", 150000],
    ["2026-10-24", "Rekreasi taman kota", "keluar", "Hiburan", 74000],

    ["2026-10-09", "Vitamin keluarga", "keluar", "Kesehatan", 120000],
    ["2026-10-15", "Obat di apotek", "keluar", "Kesehatan", 75000],
    ["2026-10-26", "Cek tekanan darah", "keluar", "Kesehatan", 80000],

    ["2026-10-02", "SPP sekolah anak", "keluar", "Pendidikan", 1200000],
    ["2026-10-07", "Buku pelajaran", "keluar", "Pendidikan", 210000],
    ["2026-10-14", "Seragam sekolah", "keluar", "Pendidikan", 300000],
    ["2026-10-21", "Les matematika", "keluar", "Pendidikan", 110000],

    ["2026-10-05", "Setoran Dana Darurat", "keluar", "Tabungan", 700000, "g1"],
    ["2026-10-12", "Setoran Pendidikan Anak", "keluar", "Tabungan", 500000, "g2"]
  ];

  var state = null;
  var filterState = { bulan: BULAN_AKTIF_AWAL, kategori: "semua", cari: "", jenis: "semua" };
  var editingId = null;
  var toastTimer = null;

  function buatStateAwal() {
    var transaksi = TRANSAKSI_AWAL.map(function (row, i) {
      return {
        id: "s" + (i + 1),
        tanggal: row[0],
        keterangan: row[1],
        jenis: row[2],
        kategori: row[3],
        jumlah: row[4],
        goalId: row[5] || null
      };
    });
    return {
      versi: 1,
      transaksi: transaksi,
      anggaran: JSON.parse(JSON.stringify(ANGGARAN_AWAL)),
      tujuan: JSON.parse(JSON.stringify(TUJUAN_AWAL)),
      bulanAktif: BULAN_AKTIF_AWAL
    };
  }

  function muatState() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        var awal = buatStateAwal();
        try { localStorage.setItem(STORAGE_KEY, JSON.stringify(awal)); } catch (e) { /* penyimpanan penuh atau diblokir */ }
        return awal;
      }
      var parsed = JSON.parse(raw);
      if (!parsed || !Array.isArray(parsed.transaksi) || !parsed.anggaran || !Array.isArray(parsed.tujuan)) {
        return buatStateAwal();
      }
      return parsed;
    } catch (e) {
      return buatStateAwal();
    }
  }

  function simpanState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      return true;
    } catch (e) {
      return false;
    }
  }

  function el(id) { return document.getElementById(id); }

  function esc(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  var rupiah = new Intl.NumberFormat("id-ID", { maximumFractionDigits: 0 });
  var desimal = new Intl.NumberFormat("id-ID", { maximumFractionDigits: 1 });

  function rp(n) { return "Rp " + rupiah.format(Math.round(n || 0)); }
  function rpRingkas(n) { return rupiah.format(Math.round(n || 0)); }
  function persen(n) { return desimal.format(Math.round(n * 10) / 10) + "%"; }

  function namaBulan(kunci) {
    if (!kunci || kunci.indexOf("-") < 0) return kunci || "";
    var bagian = kunci.split("-");
    return NAMA_BULAN[parseInt(bagian[1], 10) - 1] + " " + bagian[0];
  }

  function bulanDariTanggal(tanggal) { return String(tanggal).slice(0, 7); }

  function bulanSebelum(kunci) {
    var b = kunci.split("-");
    var tahun = parseInt(b[0], 10);
    var bulan = parseInt(b[1], 10) - 1;
    if (bulan === 0) { bulan = 12; tahun -= 1; }
    return tahun + "-" + (bulan < 10 ? "0" + bulan : String(bulan));
  }

  function hariIniISO() {
    var d = new Date();
    var bulan = d.getMonth() + 1;
    return d.getFullYear() + "-" + (bulan < 10 ? "0" + bulan : bulan) + "-" + (d.getDate() < 10 ? "0" + d.getDate() : d.getDate());
  }

  function tanggalUntukBulan(kunci) {
    var hariIni = hariIniISO();
    if (bulanDariTanggal(hariIni) === kunci) return hariIni;
    return kunci + "-15";
  }

  function hariTerakhirBulan(kunci) {
    var b = kunci.split("-");
    return new Date(parseInt(b[0], 10), parseInt(b[1], 10), 0).getDate();
  }

  function kategoriInfo(nama) {
    for (var i = 0; i < KATEGORI.length; i++) if (KATEGORI[i].nama === nama) return KATEGORI[i];
    return null;
  }

  function ringkasBulan(kunci) {
    var hasil = { masuk: 0, keluar: 0, perKategori: {}, jumlahTransaksi: 0, pengeluaran: [] };
    KATEGORI.forEach(function (k) { hasil.perKategori[k.nama] = 0; });
    state.transaksi.forEach(function (t) {
      if (bulanDariTanggal(t.tanggal) !== kunci) return;
      hasil.jumlahTransaksi += 1;
      if (t.jenis === "masuk") {
        hasil.masuk += t.jumlah;
      } else {
        hasil.keluar += t.jumlah;
        if (hasil.perKategori[t.kategori] === undefined) hasil.perKategori[t.kategori] = 0;
        hasil.perKategori[t.kategori] += t.jumlah;
        hasil.pengeluaran.push(t);
      }
    });
    return hasil;
  }

  function totalAnggaran() {
    var total = 0;
    KATEGORI.forEach(function (k) { total += Number(state.anggaran[k.nama] || 0); });
    return total;
  }

  function totalTerkumpul(goal) {
    var total = Number(goal.saldoAwal) || 0;
    state.transaksi.forEach(function (t) {
      if (t.goalId === goal.id && t.jenis === "keluar") total += t.jumlah;
    });
    return total;
  }

  function tampilkanToast(pesan) {
    var t = el("toast");
    t.textContent = pesan;
    t.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.hidden = true; }, 2600);
  }

  /* ---------- Ringkasan ---------- */

  function renderRingkasan() {
    var kunci = state.bulanAktif;
    var kini = ringkasBulan(kunci);
    var laluKunci = bulanSebelum(kunci);
    var lalu = ringkasBulan(laluKunci);
    var sisa = kini.masuk - kini.keluar;
    var anggaran = totalAnggaran();
    var pakai = anggaran > 0 ? (kini.keluar / anggaran) * 100 : 0;

    el("ringkasan-bulan").textContent = namaBulan(kunci);
    el("label-bulan-aktif").textContent = namaBulan(kunci);

    el("stat-masuk").textContent = rp(kini.masuk);
    el("stat-masuk-note").textContent = kini.masuk > 0
      ? kini.jumlahTransaksi + " transaksi tercatat bulan ini"
      : "Belum ada pemasukan bulan ini";

    el("stat-keluar").textContent = rp(kini.keluar);
    el("stat-keluar-note").textContent = "Dari anggaran " + rp(anggaran);

    el("stat-sisa").textContent = rp(sisa);
    el("stat-sisa-note").textContent = sisa >= 0
      ? "Masih tersisa " + persen(kini.masuk > 0 ? (sisa / kini.masuk) * 100 : 0) + " dari pemasukan"
      : "Pengeluaran melebihi pemasukan bulan ini";

    el("stat-pakai").textContent = persen(pakai);
    var bar = el("stat-pakai-bar");
    bar.style.width = Math.min(100, pakai) + "%";
    bar.className = pakai > 100 ? "is-over" : (pakai > 85 ? "is-warn" : "");
    el("stat-pakai-note").textContent = pakai > 100
      ? "Melewati anggaran " + rp(kini.keluar - anggaran)
      : "Sisa anggaran " + rp(Math.max(0, anggaran - kini.keluar));

    var top = kini.pengeluaran.slice().sort(function (a, b) { return b.jumlah - a.jumlah; }).slice(0, 3);
    var topHtml = top.map(function (t, i) {
      return "<li><span class=\"rank\">" + (i + 1) + "</span><span class=\"top-body\">" +
        "<span class=\"top-name\">" + esc(t.keterangan) + "</span>" +
        "<span class=\"meta\">" + esc(t.kategori) + " &middot; " + esc(t.tanggal) + "</span></span>" +
        "<span class=\"amount\">" + rp(t.jumlah) + "</span></li>";
    }).join("");
    el("top-list").innerHTML = topHtml || "<li class=\"muted\">Belum ada pengeluaran bulan ini.</li>";

    var deltaMasuk = kini.masuk - lalu.masuk;
    var deltaKeluar = kini.keluar - lalu.keluar;
    var deltaSisa = sisa - (lalu.masuk - lalu.keluar);
    function deltaKelas(n, baikNaik) {
      if (n === 0) return "";
      var baik = baikNaik ? n > 0 : n < 0;
      return baik ? "delta-down" : "delta-up";
    }
    el("compare-list").innerHTML =
      "<li><span>Pemasukan</span><span class=\"" + deltaKelas(deltaMasuk, true) + "\">" + rp(kini.masuk) + " <small>(" + (deltaMasuk >= 0 ? "+" : "−") + rpRingkas(Math.abs(deltaMasuk)) + ")</small></span></li>" +
      "<li><span>Pengeluaran</span><span class=\"" + deltaKelas(deltaKeluar, false) + "\">" + rp(kini.keluar) + " <small>(" + (deltaKeluar >= 0 ? "+" : "−") + rpRingkas(Math.abs(deltaKeluar)) + ")</small></span></li>" +
      "<li><span>Sisa uang</span><span>" + rp(sisa) + " <small>(" + (deltaSisa >= 0 ? "+" : "−") + rpRingkas(Math.abs(deltaSisa)) + ")</small></span></li>";
    el("compare-note").textContent = "Dibanding " + namaBulan(laluKunci) +
      (lalu.jumlahTransaksi === 0 ? ": belum ada catatan bulan lalu." : ": " + lalu.jumlahTransaksi + " transaksi tercatat.");
  }

  /* ---------- Transaksi ---------- */

  function isiPilihanKategori() {
    var select = el("f-kategori");
    select.innerHTML = KATEGORI.map(function (k) {
      return "<option value=\"" + esc(k.nama) + "\">" + esc(k.nama) + "</option>";
    }).join("");
    var filter = el("filter-kategori");
    var nilai = filter.value || "semua";
    filter.innerHTML = "<option value=\"semua\">Semua kategori</option>" +
      KATEGORI.map(function (k) {
        return "<option value=\"" + esc(k.nama) + "\">" + esc(k.nama) + "</option>";
      }).join("");
    filter.value = nilai;
  }

  function isiPilihanBulan() {
    var ada = {};
    state.transaksi.forEach(function (t) { ada[bulanDariTanggal(t.tanggal)] = true; });
    ada["2026-11"] = true;
    ada["2026-10"] = true;
    var daftar = Object.keys(ada).sort().reverse();
    var select = el("filter-bulan");
    select.innerHTML = "<option value=\"semua\">Semua bulan</option>" + daftar.map(function (k) {
      return "<option value=\"" + k + "\">" + namaBulan(k) + "</option>";
    }).join("");
    select.value = filterState.bulan;
    if (!select.value) { select.value = "semua"; filterState.bulan = "semua"; }
  }

  function transaksiTersaring() {
    var cari = filterState.cari.trim().toLowerCase();
    return state.transaksi.filter(function (t) {
      if (filterState.bulan !== "semua" && bulanDariTanggal(t.tanggal) !== filterState.bulan) return false;
      if (filterState.kategori !== "semua" && t.kategori !== filterState.kategori) return false;
      if (filterState.jenis !== "semua" && t.jenis !== filterState.jenis) return false;
      if (cari && t.keterangan.toLowerCase().indexOf(cari) < 0) return false;
      return true;
    }).sort(function (a, b) {
      if (a.tanggal === b.tanggal) return a.id < b.id ? 1 : -1;
      return a.tanggal < b.tanggal ? 1 : -1;
    });
  }

  function renderTransaksi() {
    var daftar = transaksiTersaring();
    var tbody = el("tbody-transaksi");
    if (!daftar.length) {
      tbody.innerHTML = "<tr><td colspan=\"5\" class=\"muted\">Tidak ada transaksi yang cocok dengan saringan ini.</td></tr>";
    } else {
      tbody.innerHTML = daftar.map(function (t) {
        var masuk = t.jenis === "masuk";
        return "<tr>" +
          "<td>" + esc(t.tanggal) + "</td>" +
          "<td>" + esc(t.keterangan) + (t.goalId ? " <span class=\"pill\">tujuan</span>" : "") + "</td>" +
          "<td><span class=\"pill " + (masuk ? "pill-masuk" : "pill-keluar") + "\">" + esc(masuk ? "Pemasukan" : t.kategori) + "</span></td>" +
          "<td class=\"num " + (masuk ? "amt-masuk" : "amt-keluar") + "\">" + (masuk ? "+" : "−") + " " + rp(t.jumlah) + "</td>" +
          "<td class=\"no-print\"><div class=\"row-actions\">" +
          "<button type=\"button\" class=\"btn btn-mini btn-ghost\" data-aksi=\"ubah\" data-id=\"" + esc(t.id) + "\">Ubah</button>" +
          "<button type=\"button\" class=\"btn btn-mini btn-danger\" data-aksi=\"hapus\" data-id=\"" + esc(t.id) + "\">Hapus</button>" +
          "</div></td>" +
          "</tr>";
      }).join("");
    }

    var masukTotal = 0, keluarTotal = 0;
    daftar.forEach(function (t) { if (t.jenis === "masuk") masukTotal += t.jumlah; else keluarTotal += t.jumlah; });
    el("table-foot").textContent = daftar.length + " transaksi ditampilkan · pemasukan " + rp(masukTotal) +
      " · pengeluaran " + rp(keluarTotal) + " · selisih " + rp(masukTotal - keluarTotal);
  }

  function resetForm() {
    editingId = null;
    el("form-judul").textContent = "Tambah transaksi";
    el("btn-simpan-transaksi").textContent = "Simpan";
    el("btn-batal-edit").hidden = true;
    el("f-ket").value = "";
    el("f-jumlah").value = "";
    el("f-jenis").value = "keluar";
    el("f-kategori").disabled = false;
    el("f-kategori").value = "Makanan";
    el("f-tanggal").value = tanggalUntukBulan(state.bulanAktif);
    el("form-msg").textContent = "";
    el("form-msg").className = "form-msg";
  }

  function mulaiUbah(id) {
    var t = null;
    state.transaksi.forEach(function (x) { if (x.id === id) t = x; });
    if (!t) return;
    editingId = id;
    el("form-judul").textContent = "Ubah transaksi";
    el("btn-simpan-transaksi").textContent = "Simpan perubahan";
    el("btn-batal-edit").hidden = false;
    el("f-tanggal").value = t.tanggal;
    el("f-ket").value = t.keterangan;
    el("f-jenis").value = t.jenis;
    el("f-kategori").disabled = t.jenis === "masuk";
    el("f-kategori").value = t.kategori === "Pemasukan" ? "Makanan" : t.kategori;
    el("f-jumlah").value = t.jumlah;
    el("form-msg").textContent = "Menyunting: " + t.keterangan;
    el("form-msg").className = "form-msg ok";
    el("form-transaksi").scrollIntoView({ behavior: "smooth", block: "center" });
    el("f-ket").focus({ preventScroll: true });
  }

  function simpanTransaksi(ev) {
    ev.preventDefault();
    var tanggal = el("f-tanggal").value;
    var keterangan = el("f-ket").value.trim();
    var jenis = el("f-jenis").value;
    var kategori = jenis === "masuk" ? "Pemasukan" : el("f-kategori").value;
    var jumlah = Math.round(Number(el("f-jumlah").value));
    var msg = el("form-msg");

    if (!tanggal) { msg.textContent = "Tanggal wajib diisi."; msg.className = "form-msg err"; return; }
    if (!keterangan) { msg.textContent = "Keterangan wajib diisi."; msg.className = "form-msg err"; return; }
    if (!isFinite(jumlah) || jumlah <= 0) { msg.textContent = "Jumlah harus lebih dari nol."; msg.className = "form-msg err"; return; }

    if (editingId) {
      state.transaksi.forEach(function (t) {
        if (t.id === editingId) {
          t.tanggal = tanggal;
          t.keterangan = keterangan;
          t.jenis = jenis;
          t.kategori = kategori;
          t.jumlah = jumlah;
          if (jenis === "masuk") t.goalId = null;
        }
      });
      tampilkanToast("Transaksi diperbarui.");
    } else {
      var baru = {
        id: "u" + Date.now() + Math.floor(Math.random() * 1000),
        tanggal: tanggal,
        keterangan: keterangan,
        jenis: jenis,
        kategori: kategori,
        jumlah: jumlah,
        goalId: null
      };
      state.transaksi.push(baru);
      tampilkanToast("Transaksi ditambahkan.");
    }

    simpanState();
    resetForm();
    renderSemua();
  }

  function hapusTransaksi(id) {
    var t = null;
    state.transaksi.forEach(function (x) { if (x.id === id) t = x; });
    if (!t) return;
    if (!window.confirm("Hapus transaksi \"" + t.keterangan + "\" sebesar " + rp(t.jumlah) + "?")) return;
    state.transaksi = state.transaksi.filter(function (x) { return x.id !== id; });
    if (editingId === id) resetForm();
    simpanState();
    renderSemua();
    tampilkanToast("Transaksi dihapus.");
  }

  /* ---------- Anggaran ---------- */

  function renderAnggaran() {
    var kunci = state.bulanAktif;
    var data = ringkasBulan(kunci);
    var total = totalAnggaran();
    var terpakai = 0;
    var lewat = [];

    el("budget-list").innerHTML = KATEGORI.map(function (k) {
      var batas = Number(state.anggaran[k.nama] || 0);
      var pakai = data.perKategori[k.nama] || 0;
      terpakai += pakai;
      var rasio = batas > 0 ? (pakai / batas) * 100 : (pakai > 0 ? 999 : 0);
      var kelas = rasio > 100 ? "is-over" : (rasio > 85 ? "is-warn" : "");
      var status;
      if (batas <= 0) {
        status = "<span class=\"warn\">Batas belum diisi</span>";
      } else if (pakai > batas) {
        status = "<span class=\"over\">Lewat " + rp(pakai - batas) + "</span>";
        lewat.push(k.nama + " (" + rp(pakai - batas) + ")");
      } else {
        status = "<span class=\"ok\">Sisa " + rp(batas - pakai) + "</span>";
      }
      var peringatan = pakai > batas && batas > 0
        ? "<p class=\"budget-alert\" role=\"alert\">Peringatan: pengeluaran " + esc(k.nama) + " sudah melewati batas anggaran sebesar " + rp(pakai - batas) + ". Kurangi pengeluaran kategori ini atau naikkan batasnya.</p>"
        : "";
      return "<div class=\"budget-row\">" +
        "<div class=\"budget-name\"><span class=\"dot\" style=\"background:" + k.warna + "\"></span>" + esc(k.nama) + "</div>" +
        "<div class=\"budget-mid\">" +
          "<div class=\"bar\"><span class=\"" + kelas + "\" style=\"width:" + Math.min(100, rasio) + "%\"></span></div>" +
          "<small>" + rp(pakai) + " dari " + rp(batas) + " &middot; " + persen(rasio) + "</small>" +
        "</div>" +
        "<div class=\"budget-input\">" +
          "<input type=\"number\" min=\"0\" step=\"50000\" value=\"" + batas + "\" data-kategori=\"" + esc(k.nama) + "\" aria-label=\"Batas anggaran " + esc(k.nama) + "\">" +
          "<span>Rp</span>" +
        "</div>" +
        "<div class=\"budget-status\">" + status + "</div>" +
        peringatan +
      "</div>";
    }).join("");

    var sisa = total - terpakai;
    el("budget-total").innerHTML =
      "<span>Total anggaran " + rp(total) + "</span>" +
      "<span>Terpakai " + rp(terpakai) + " (" + persen(total > 0 ? (terpakai / total) * 100 : 0) + ")</span>" +
      "<span>" + (sisa >= 0 ? "Sisa " + rp(sisa) : "Lewat " + rp(-sisa)) + "</span>";
    el("budget-list").setAttribute("data-lewat", lewat.length);
  }

  function ubahAnggaran(input) {
    var nama = input.getAttribute("data-kategori");
    var nilai = Math.round(Number(input.value));
    if (!isFinite(nilai) || nilai < 0) nilai = 0;
    state.anggaran[nama] = nilai;
    simpanState();
    renderAnggaran();
    renderRingkasan();
    tampilkanToast("Batas " + nama + " diubah menjadi " + rp(nilai) + ".");
  }

  /* ---------- 50/30/20 ---------- */

  function hitungKelompok(kunci) {
    var data = ringkasBulan(kunci);
    var hasil = {};
    KELOMPOK.forEach(function (g) { hasil[g.kunci] = { jumlah: 0, kategori: [] }; });
    KATEGORI.forEach(function (k) {
      var jumlah = data.perKategori[k.nama] || 0;
      if (jumlah > 0 && hasil[k.kelompok]) {
        hasil[k.kelompok].jumlah += jumlah;
        hasil[k.kelompok].kategori.push({ nama: k.nama, jumlah: jumlah });
      }
    });
    return { masuk: data.masuk, kelompok: hasil };
  }

  function renderRasio() {
    var kunci = state.bulanAktif;
    var hitung = hitungKelompok(kunci);
    var masuk = hitung.masuk;
    el("rasio-bulan").textContent = namaBulan(kunci);

    el("ratio-grid").innerHTML = KELOMPOK.map(function (g) {
      var jumlah = hitung.kelompok[g.kunci].jumlah;
      var aktual = masuk > 0 ? (jumlah / masuk) * 100 : 0;
      var targetRp = masuk * (g.target / 100);
      var selisih = aktual - g.target;
      var kelas = Math.abs(selisih) <= 3 ? "ok" : (selisih > 0 ? "bad" : "warn");
      var teks;
      if (masuk === 0) teks = "Belum ada pemasukan bulan ini.";
      else if (Math.abs(selisih) <= 3) teks = "Sesuai target " + g.target + "%.";
      else if (selisih > 0) teks = persen(Math.abs(selisih)) + " poin di atas target " + g.target + "% (" + rp(jumlah - targetRp) + ").";
      else teks = persen(Math.abs(selisih)) + " poin di bawah target " + g.target + "% (" + rp(targetRp - jumlah) + ").";
      return "<article class=\"ratio-card\" style=\"border-top:4px solid " + g.warna + "\">" +
        "<h3>" + esc(g.nama) + "</h3>" +
        "<p class=\"ratio-sub\">" + esc(g.ket) + "</p>" +
        "<p class=\"ratio-figure\">" + persen(aktual) + "</p>" +
        "<p class=\"ratio-target\">Target " + g.target + "% &middot; " + rp(targetRp) + "</p>" +
        "<div class=\"bar\"><span class=\"" + (selisih > 3 ? "is-over" : "") + "\" style=\"width:" + Math.min(100, aktual) + "%;background:" + g.warna + "\"></span></div>" +
        "<p class=\"ratio-verdict " + kelas + "\">" + teks + "</p>" +
        "</article>";
    }).join("");

    el("rasio-saran").textContent = saranRasio(hitung);
    el("rasio-dasar").textContent = masuk > 0
      ? "Dihitung dari pemasukan " + namaBulan(kunci) + " sebesar " + rp(masuk) + "; pengeluaran " + rp(hitung.kelompok.kebutuhan.jumlah + hitung.kelompok.keinginan.jumlah + hitung.kelompok.tabungan.jumlah) + "."
      : "Tambahkan pemasukan pada bulan ini agar persentase bisa dihitung.";

    var baris = "";
    KELOMPOK.forEach(function (g) {
      var isi = hitung.kelompok[g.kunci];
      if (!isi.kategori.length) {
        baris += "<tr><td><strong>" + esc(g.nama) + "</strong></td><td class=\"muted\">Belum ada</td><td class=\"num\">Rp 0</td><td class=\"num\">0%</td></tr>";
        return;
      }
      isi.kategori.forEach(function (k, i) {
        baris += "<tr>" +
          (i === 0 ? "<td rowspan=\"" + isi.kategori.length + "\"><strong>" + esc(g.nama) + "</strong><br><small class=\"muted\">target " + g.target + "%</small></td>" : "") +
          "<td>" + esc(k.nama) + "</td>" +
          "<td class=\"num\">" + rp(k.jumlah) + "</td>" +
          "<td class=\"num\">" + persen(masuk > 0 ? (k.jumlah / masuk) * 100 : 0) + "</td>" +
          "</tr>";
      });
    });
    el("tbody-rasio").innerHTML = baris;
  }

  function saranRasio(hitung) {
    var masuk = hitung.masuk;
    if (masuk <= 0) return "Catat pemasukan bulan ini lebih dulu supaya saran 50/30/20 bisa dihitung.";
    var kebutuhan = (hitung.kelompok.kebutuhan.jumlah / masuk) * 100;
    var keinginan = (hitung.kelompok.keinginan.jumlah / masuk) * 100;
    var tabungan = (hitung.kelompok.tabungan.jumlah / masuk) * 100;
    var klausa = [];
    var tabunganKurang = tabungan < 17;
    if (kebutuhan > 53) klausa.push("kebutuhan " + persen(kebutuhan) + " melebihi target 50% sekitar " + rp(hitung.kelompok.kebutuhan.jumlah - masuk * 0.5));
    if (keinginan > 33) klausa.push("keinginan " + persen(keinginan) + " melebihi target 30% sekitar " + rp(hitung.kelompok.keinginan.jumlah - masuk * 0.3));
    if (tabunganKurang) klausa.push("tabungan baru " + persen(tabungan) + " dari target 20%");
    if (!klausa.length) klausa.push("porsi kebutuhan, keinginan, dan tabungan sudah dekat dengan target 50/30/20");
    var tindakan = tabunganKurang
      ? "sisihkan selisihnya ke tabungan di awal bulan depan"
      : "pertahankan pola ini dan tinjau lagi bulan depan";
    return "Bulan ini " + klausa.join(", ") + ", jadi " + tindakan + ".";
  }

  /* ---------- Tujuan tabungan ---------- */

  function renderTujuan() {
    el("goal-grid").innerHTML = state.tujuan.map(function (g) {
      var terkumpul = totalTerkumpul(g);
      var rasio = g.target > 0 ? (terkumpul / g.target) * 100 : 0;
      var selesai = rasio >= 100;
      var kurang = Math.max(0, g.target - terkumpul);
      return "<article class=\"goal-card" + (selesai ? " is-done" : "") + "\" data-goal=\"" + esc(g.id) + "\">" +
        "<div class=\"goal-head\"><h3>" + esc(g.nama) + "</h3><span class=\"goal-target\">" + (selesai ? "Tercapai" : "Target " + rp(g.target)) + "</span></div>" +
        "<p class=\"goal-amount\">" + rp(terkumpul) + " <small>dari " + rp(g.target) + "</small></p>" +
        "<div class=\"bar\"><span style=\"width:" + Math.min(100, rasio) + "%;background:" + g.warna + "\"></span></div>" +
        "<div class=\"goal-meta\"><span>" + persen(rasio) + " terkumpul</span><span>" + (selesai ? "Selesai" : "Kurang " + rp(kurang)) + "</span></div>" +
        "<form class=\"goal-form\" data-goal-form=\"" + esc(g.id) + "\" autocomplete=\"off\">" +
          "<label class=\"sr-only\" for=\"setor-" + esc(g.id) + "\">Jumlah setoran untuk " + esc(g.nama) + "</label>" +
          "<input type=\"number\" id=\"setor-" + esc(g.id) + "\" min=\"1000\" step=\"1\" inputmode=\"numeric\" placeholder=\"Jumlah setoran\">" +
          "<button type=\"submit\" class=\"btn btn-primary btn-mini\">Setor</button>" +
        "</form>" +
        "<p class=\"goal-msg\" data-goal-msg=\"" + esc(g.id) + "\" role=\"status\" aria-live=\"polite\"></p>" +
        "</article>";
    }).join("");
  }

  function setorTujuan(ev, goalId) {
    ev.preventDefault();
    var form = ev.target;
    var input = form.querySelector("input");
    var pesan = document.querySelector("[data-goal-msg=\"" + goalId + "\"]");
    var jumlah = Math.round(Number(input.value));
    var goal = null;
    state.tujuan.forEach(function (g) { if (g.id === goalId) goal = g; });
    if (!goal) return;
    if (!isFinite(jumlah) || jumlah < 1000) {
      if (pesan) { pesan.textContent = "Setoran minimal Rp 1.000."; pesan.className = "goal-msg err"; }
      return;
    }
    var kunci = state.bulanAktif;
    var hari = hariIniISO();
    var tanggal = bulanDariTanggal(hari) === kunci ? hari : kunci + "-" + hariTerakhirBulan(kunci);
    state.transaksi.push({
      id: "u" + Date.now() + Math.floor(Math.random() * 1000),
      tanggal: tanggal,
      keterangan: "Setoran " + goal.nama,
      jenis: "keluar",
      kategori: "Tabungan",
      jumlah: jumlah,
      goalId: goal.id
    });
    simpanState();
    renderSemua();
    var pesanBaru = document.querySelector("[data-goal-msg=\"" + goalId + "\"]");
    if (pesanBaru) {
      pesanBaru.textContent = "Setoran " + rp(jumlah) + " tercatat sebagai transaksi Tabungan tanggal " + tanggal + ".";
      pesanBaru.className = "goal-msg ok";
    }
    tampilkanToast("Setoran " + rp(jumlah) + " untuk " + goal.nama + " tercatat.");
  }

  /* ---------- Laporan ---------- */

  function dataLaporan() {
    var nov = ringkasBulan("2026-11");
    var okt = ringkasBulan("2026-10");
    return KATEGORI.map(function (k) {
      var a = nov.perKategori[k.nama] || 0;
      var b = okt.perKategori[k.nama] || 0;
      return { nama: k.nama, warna: k.warna, nov: a, okt: b, selisih: a - b, perubahan: b > 0 ? ((a - b) / b) * 100 : (a > 0 ? 100 : 0) };
    });
  }

  function renderLaporan() {
    var data = dataLaporan();
    var totalNov = 0, totalOkt = 0;
    data.forEach(function (d) { totalNov += d.nov; totalOkt += d.okt; });

    el("tbody-selisih").innerHTML = data.map(function (d) {
      var kelas = d.selisih > 0 ? "amt-keluar" : (d.selisih < 0 ? "amt-masuk" : "");
      var tanda = d.selisih > 0 ? "+" : (d.selisih < 0 ? "−" : "");
      return "<tr>" +
        "<td><span class=\"dot\" style=\"background:" + d.warna + ";margin-right:.4rem\"></span>" + esc(d.nama) + "</td>" +
        "<td class=\"num\">" + rp(d.nov) + "</td>" +
        "<td class=\"num\">" + rp(d.okt) + "</td>" +
        "<td class=\"num " + kelas + "\">" + tanda + rp(Math.abs(d.selisih)) + "</td>" +
        "<td class=\"num " + kelas + "\">" + (d.okt === 0 && d.nov === 0 ? "—" : (d.perubahan > 0 ? "+" : "") + persen(d.perubahan)) + "</td>" +
        "</tr>";
    }).join("");

    var selisihTotal = totalNov - totalOkt;
    el("tfoot-selisih").innerHTML = "<tr>" +
      "<td>Total pengeluaran</td>" +
      "<td class=\"num\">" + rp(totalNov) + "</td>" +
      "<td class=\"num\">" + rp(totalOkt) + "</td>" +
      "<td class=\"num\">" + (selisihTotal > 0 ? "+" : (selisihTotal < 0 ? "−" : "")) + rp(Math.abs(selisihTotal)) + "</td>" +
      "<td class=\"num\">" + (totalOkt > 0 ? (selisihTotal > 0 ? "+" : "") + persen((selisihTotal / totalOkt) * 100) : "—") + "</td>" +
      "</tr>";

    el("catatan-laporan").innerHTML = catatanLaporan(data, totalNov, totalOkt).map(function (c) {
      return "<li>" + esc(c) + "</li>";
    }).join("");

    gambarGrafik(data);
  }

  function catatanLaporan(data, totalNov, totalOkt) {
    var catatan = [];

    var naik = data.slice().sort(function (a, b) { return b.selisih - a.selisih; })[0];
    var turun = data.slice().sort(function (a, b) { return a.selisih - b.selisih; })[0];
    if (naik && naik.selisih > 0) {
      catatan.push("Pengeluaran " + naik.nama + " naik " + rp(naik.selisih) + " (" + persen(naik.perubahan) + ") dibanding Oktober; periksa apakah kenaikan ini perlu dipertahankan bulan depan.");
    } else if (turun && turun.selisih < 0) {
      catatan.push("Pengeluaran " + turun.nama + " turun " + rp(-turun.selisih) + " dibanding Oktober; kenaikan November terjadi di kategori lain.");
    } else {
      catatan.push("Tidak ada kenaikan pengeluaran per kategori dibanding Oktober.");
    }

    var lewat = [];
    KATEGORI.forEach(function (k) {
      var batas = Number(state.anggaran[k.nama] || 0);
      var pakai = 0;
      data.forEach(function (d) { if (d.nama === k.nama) pakai = d.nov; });
      if (batas > 0 && pakai > batas) lewat.push(k.nama + " lewat " + rp(pakai - batas));
    });
    if (lewat.length) {
      catatan.push(lewat.length + " kategori melewati batas anggaran November: " + lewat.join(", ") + "; tinjau batasnya atau tekan pengeluaran kategori itu.");
    } else {
      catatan.push("Semua kategori masih di dalam batas anggaran November; jaga agar pengeluaran akhir bulan tidak menembus batas.");
    }

    var hitung = hitungKelompok("2026-11");
    var porsiTabungan = hitung.masuk > 0 ? (hitung.kelompok.tabungan.jumlah / hitung.masuk) * 100 : 0;
    if (porsiTabungan < 20) {
      catatan.push("Tabungan baru " + persen(porsiTabungan) + " dari pemasukan November, di bawah target 20%; tambahkan sekitar " + rp(hitung.masuk * 0.2 - hitung.kelompok.tabungan.jumlah) + " setoran agar target 50/30/20 terpenuhi.");
    } else {
      catatan.push("Tabungan " + persen(porsiTabungan) + " dari pemasukan November sudah memenuhi target 20%; pertahankan setoran rutin bulan depan.");
    }
    return catatan.slice(0, 3);
  }

  function gambarGrafik(data) {
    var canvas = el("grafik");
    if (!canvas) return;
    var lebar = canvas.clientWidth;
    var tinggi = canvas.clientHeight;
    if (!lebar || !tinggi) return;

    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(lebar * dpr);
    canvas.height = Math.round(tinggi * dpr);
    var ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, lebar, tinggi);

    var kiri = lebar < 520 ? 40 : 54;
    var kanan = 6;
    var atas = 12;
    var bawah = lebar < 520 ? 58 : 40;
    var plotW = lebar - kiri - kanan;
    var plotH = tinggi - atas - bawah;

    var maks = 0;
    data.forEach(function (d) { maks = Math.max(maks, d.nov, d.okt); });
    if (maks <= 0) maks = 1000000;
    var langkah = 500000;
    var batasAtas = Math.ceil(maks / langkah) * langkah;
    if (batasAtas === maks) batasAtas += langkah;

    ctx.font = "11px 'Segoe UI', Arial, sans-serif";
    ctx.textBaseline = "middle";
    ctx.strokeStyle = "#e6e0d4";
    ctx.fillStyle = "#6b7780";
    ctx.lineWidth = 1;

    var garis = 4;
    for (var i = 0; i <= garis; i++) {
      var y = atas + plotH - (plotH * i) / garis;
      ctx.beginPath();
      ctx.moveTo(kiri, Math.round(y) + 0.5);
      ctx.lineTo(kiri + plotW, Math.round(y) + 0.5);
      ctx.stroke();
      var nilai = (batasAtas * i) / garis;
      ctx.textAlign = "right";
      ctx.fillText(nilai >= 1000000 ? desimal.format(nilai / 1000000) + " jt" : rpRingkas(nilai), kiri - 6, y);
    }

    var grupW = plotW / data.length;
    var barW = Math.min(26, Math.max(7, grupW * 0.3));
    var jarak = Math.max(2, barW * 0.16);

    data.forEach(function (d, idx) {
      var pusat = kiri + grupW * idx + grupW / 2;
      var tinggiNov = (d.nov / batasAtas) * plotH;
      var tinggiOkt = (d.okt / batasAtas) * plotH;
      ctx.fillStyle = "#0f5c4d";
      ctx.fillRect(pusat - barW - jarak / 2, atas + plotH - tinggiNov, barW, tinggiNov);
      ctx.fillStyle = "#c9a24a";
      ctx.fillRect(pusat + jarak / 2, atas + plotH - tinggiOkt, barW, tinggiOkt);

      ctx.fillStyle = "#3d4a50";
      ctx.textAlign = "center";
      if (lebar < 520) {
        ctx.save();
        ctx.translate(pusat, atas + plotH + 8);
        ctx.rotate(-Math.PI / 4);
        ctx.textAlign = "right";
        ctx.font = "10px 'Segoe UI', Arial, sans-serif";
        ctx.fillText(d.nama, 0, 0);
        ctx.restore();
      } else {
        ctx.font = "11px 'Segoe UI', Arial, sans-serif";
        ctx.fillText(d.nama, pusat, atas + plotH + 16);
      }
    });

    ctx.strokeStyle = "#b9b2a3";
    ctx.beginPath();
    ctx.moveTo(kiri, atas + plotH + 0.5);
    ctx.lineTo(kiri + plotW, atas + plotH + 0.5);
    ctx.stroke();

    canvas.setAttribute("aria-label", "Grafik batang pengeluaran per kategori November 2026 dan Oktober 2026. " +
      data.map(function (d) { return d.nama + ": November " + rp(d.nov) + ", Oktober " + rp(d.okt); }).join(". "));
  }

  /* ---------- CSV & cetak ---------- */

  function unduhBerkas(namaBerkas, isi, tipe) {
    var blob = new Blob(["\uFEFF" + isi], { type: tipe || "text/csv;charset=utf-8" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = namaBerkas;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
  }

  function selCSV(nilai) {
    var s = String(nilai == null ? "" : nilai);
    if (/[";\n\r]/.test(s)) return "\"" + s.replace(/"/g, "\"\"") + "\"";
    return s;
  }

  function eksporTransaksiCSV() {
    var daftar = transaksiTersaring();
    var baris = ["Tanggal;Keterangan;Jenis;Kategori;Jumlah"];
    daftar.forEach(function (t) {
      baris.push([t.tanggal, t.keterangan, t.jenis === "masuk" ? "Pemasukan" : "Pengeluaran", t.kategori, t.jumlah].map(selCSV).join(";"));
    });
    var nama = "transaksi-" + (filterState.bulan === "semua" ? "semua-bulan" : filterState.bulan) + ".csv";
    unduhBerkas(nama, baris.join("\r\n"));
    tampilkanToast("CSV " + daftar.length + " transaksi diunduh.");
  }

  function eksporLaporanCSV() {
    var data = dataLaporan();
    var baris = ["Kategori;November 2026;Oktober 2026;Selisih;Perubahan persen"];
    var totalNov = 0, totalOkt = 0;
    data.forEach(function (d) {
      totalNov += d.nov; totalOkt += d.okt;
      baris.push([d.nama, d.nov, d.okt, d.selisih, Math.round(d.perubahan * 10) / 10].map(selCSV).join(";"));
    });
    baris.push(["Total", totalNov, totalOkt, totalNov - totalOkt, totalOkt > 0 ? Math.round(((totalNov - totalOkt) / totalOkt) * 1000) / 10 : 0].map(selCSV).join(";"));
    unduhBerkas("laporan-november-2026.csv", baris.join("\r\n"));
    tampilkanToast("CSV laporan bulanan diunduh.");
  }

  function cetakLaporan() {
    bukaPanel("laporan", false);
    el("ringkasan").classList.add("print-target");
    el("laporan").classList.add("print-target");
    gambarGrafik(dataLaporan());
    setTimeout(function () {
      window.print();
      el("ringkasan").classList.remove("print-target");
      el("laporan").classList.remove("print-target");
    }, 60);
  }

  /* ---------- Navigasi ---------- */

  var PANEL = ["ringkasan", "transaksi", "anggaran", "rasio", "tujuan", "laporan"];

  function bukaPanel(nama, perbaruiHash) {
    if (PANEL.indexOf(nama) < 0) nama = "ringkasan";
    PANEL.forEach(function (p) {
      var bagian = el(p);
      if (bagian) bagian.hidden = p !== nama;
    });
    var tautan = document.querySelectorAll(".nav-scroll a");
    for (var i = 0; i < tautan.length; i++) {
      tautan[i].classList.toggle("is-active", tautan[i].getAttribute("data-panel") === nama);
    }
    if (perbaruiHash !== false && window.location.hash !== "#" + nama) {
      window.location.hash = nama;
    }
    if (nama === "laporan") setTimeout(function () { gambarGrafik(dataLaporan()); }, 20);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderSemua() {
    renderRingkasan();
    renderTransaksi();
    renderAnggaran();
    renderRasio();
    renderTujuan();
    renderLaporan();
  }

  function ubahBulan(kunci) {
    state.bulanAktif = kunci;
    filterState.bulan = kunci;
    simpanState();
    var tombol = document.querySelectorAll(".month-btn");
    for (var i = 0; i < tombol.length; i++) {
      tombol[i].classList.toggle("is-active", tombol[i].getAttribute("data-bulan") === kunci);
    }
    isiPilihanBulan();
    el("filter-bulan").value = kunci;
    if (!editingId) el("f-tanggal").value = tanggalUntukBulan(kunci);
    renderSemua();
    tampilkanToast("Bulan aktif: " + namaBulan(kunci) + ".");
  }

  function pasangPeristiwa() {
    var tautan = document.querySelectorAll(".nav-scroll a");
    for (var i = 0; i < tautan.length; i++) {
      tautan[i].addEventListener("click", function (ev) {
        ev.preventDefault();
        bukaPanel(this.getAttribute("data-panel"));
      });
    }

    var tombolBulan = document.querySelectorAll(".month-btn");
    for (var j = 0; j < tombolBulan.length; j++) {
      tombolBulan[j].addEventListener("click", function () {
        ubahBulan(this.getAttribute("data-bulan"));
      });
    }

    el("form-transaksi").addEventListener("submit", simpanTransaksi);
    el("btn-batal-edit").addEventListener("click", function () {
      resetForm();
      tampilkanToast("Penyuntingan dibatalkan.");
    });
    el("f-jenis").addEventListener("change", function () {
      var masuk = this.value === "masuk";
      el("f-kategori").disabled = masuk;
      if (masuk) el("f-kategori").value = "Makanan";
    });

    el("tbody-transaksi").addEventListener("click", function (ev) {
      var tombol = ev.target.closest ? ev.target.closest("button[data-aksi]") : null;
      if (!tombol) return;
      var id = tombol.getAttribute("data-id");
      if (tombol.getAttribute("data-aksi") === "ubah") mulaiUbah(id);
      else hapusTransaksi(id);
    });

    el("filter-bulan").addEventListener("change", function () {
      filterState.bulan = this.value;
      renderTransaksi();
    });
    el("filter-kategori").addEventListener("change", function () {
      filterState.kategori = this.value;
      renderTransaksi();
    });
    el("filter-jenis").addEventListener("change", function () {
      filterState.jenis = this.value;
      renderTransaksi();
    });
    el("filter-cari").addEventListener("input", function () {
      filterState.cari = this.value;
      renderTransaksi();
    });

    el("budget-list").addEventListener("change", function (ev) {
      var input = ev.target;
      if (input && input.getAttribute("data-kategori")) ubahAnggaran(input);
    });

    el("goal-grid").addEventListener("submit", function (ev) {
      var form = ev.target;
      if (!form || !form.getAttribute("data-goal-form")) return;
      setorTujuan(ev, form.getAttribute("data-goal-form"));
    });

    el("btn-csv-transaksi").addEventListener("click", eksporTransaksiCSV);
    el("btn-csv-laporan").addEventListener("click", eksporLaporanCSV);
    el("btn-cetak").addEventListener("click", cetakLaporan);
    el("btn-cetak-ringkas").addEventListener("click", cetakLaporan);
    el("btn-ke-transaksi").addEventListener("click", function () { bukaPanel("transaksi"); });

    el("btn-reset").addEventListener("click", function () {
      if (!window.confirm("Kembalikan semua data ke contoh awal? Transaksi, batas anggaran, dan setoran yang Anda tambahkan akan hilang.")) return;
      try { localStorage.removeItem(STORAGE_KEY); } catch (e) { /* penyimpanan tidak tersedia */ }
      state = buatStateAwal();
      simpanState();
      filterState = { bulan: state.bulanAktif, kategori: "semua", cari: "", jenis: "semua" };
      el("filter-cari").value = "";
      el("filter-kategori").value = "semua";
      el("filter-jenis").value = "semua";
      resetForm();
      isiPilihanBulan();
      isiPilihanKategori();
      var tombol = document.querySelectorAll(".month-btn");
      for (var k = 0; k < tombol.length; k++) {
        tombol[k].classList.toggle("is-active", tombol[k].getAttribute("data-bulan") === state.bulanAktif);
      }
      renderSemua();
      tampilkanToast("Data contoh dipulihkan.");
    });

    window.addEventListener("hashchange", function () {
      bukaPanel(String(window.location.hash).replace("#", ""), false);
    });

    window.addEventListener("resize", function () {
      if (!el("laporan").hidden) gambarGrafik(dataLaporan());
    });
    window.addEventListener("beforeprint", function () { gambarGrafik(dataLaporan()); });
  }

  function mulai() {
    state = muatState();
    if (!state.bulanAktif) state.bulanAktif = BULAN_AKTIF_AWAL;
    filterState.bulan = state.bulanAktif;

    isiPilihanKategori();
    isiPilihanBulan();
    el("filter-bulan").value = filterState.bulan;
    resetForm();
    pasangPeristiwa();

    var tombol = document.querySelectorAll(".month-btn");
    for (var i = 0; i < tombol.length; i++) {
      tombol[i].classList.toggle("is-active", tombol[i].getAttribute("data-bulan") === state.bulanAktif);
    }

    renderSemua();
    bukaPanel(String(window.location.hash).replace("#", "") || "ringkasan", false);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mulai);
  } else {
    mulai();
  }
})();
