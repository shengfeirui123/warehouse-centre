// Bahasa Indonesia / 中文: pilihan bahasa untuk semua halaman Warehouse Center.
// Pilihan disimpan di browser (localStorage "wc_lang") dan dipakai bersama oleh portal dan semua halaman.
(function () {
  var L = "id"; try { L = localStorage.getItem("wc_lang") === "zh" ? "zh" : "id"; } catch (e) {}
  window.WC_LANG = L; window.WC_LOC = L === "zh" ? "zh-CN" : "id-ID";
  window.wcT = function (s) { return s; };
  function setLang(l) { try { localStorage.setItem("wc_lang", l); } catch (e) {} location.reload(); }

  document.addEventListener("DOMContentLoaded", function () {
    var h = document.querySelector("header");
    if (h) {
      var b = document.createElement("button");
      b.type = "button"; b.textContent = L === "zh" ? "Bahasa Indonesia" : "中文";
      b.setAttribute("aria-label", L === "zh" ? "Ganti ke Bahasa Indonesia" : "切换到中文");
      b.style.cssText = "margin-left:auto;background:none;border:1px solid #4a5a7d;color:#fff;border-radius:6px;padding:6px 12px;font:600 14px sans-serif;cursor:pointer;white-space:nowrap";
      b.onclick = function () { setLang(L === "zh" ? "id" : "zh"); };
      h.appendChild(b);
    }
    if (L === "zh") mulai();
  });
  if (L !== "zh") return;

  var D = {
"Warehouse Center": "仓储中心",
"Buka layar penuh ↗": "全屏打开 ↗",
"Beranda": "首页",
"Pilih fitur yang ingin dibuka. Klik sekali, langsung masuk.": "请选择需要使用的功能，点击即可进入。",
"Memuat halaman…": "页面加载中…",
"Buka menu": "打开菜单",
"Menu fitur": "功能菜单",
"Cari fitur…": "搜索功能…",
"Cari fitur": "搜索功能",
"Halaman fitur": "功能页面",
"Toko / Outlet": "门店",
"Pengiriman": "配送",
"Admin": "管理员",
"Request uniform, paper bag & kertas kasir": "申请制服、纸袋和收银纸",
"Request barang ke gudang. Stok dan request toko terlihat langsung.": "向仓库申请物品，实时查看库存及门店申请记录。",
"Laporan gudang": "仓库异常报告",
"Laporkan barang rusak, minus, atau plus lengkap dengan foto bukti.": "上报货物破损、短少或多货情况，并附上照片凭证。",
"Jadwal pengiriman ke toko": "门店配送时间表",
"Cek jadwal pengiriman untuk toko kamu, per toko atau per tanggal.": "查看您门店的配送时间,可按门店或按日期查询。",
"Admin jadwal pengiriman": "配送时间表管理",
"Kelola jadwal pengiriman ke toko. Perlu login.": "管理门店配送时间表,需要登录。",
"Segera tersedia": "即将上线",
"Tidak ada fitur yang cocok.": "没有匹配的功能。",
"Request Paper Bag & Uniform Outlet": "门店购物袋及工服申请",
"Request Paper Bag & Uniform": "购物袋与工服申请",
"Isi form untuk request ke outlet.": "填写表单，提交门店物品申请。",
"Data pemohon": "申请人信息",
"Nama": "姓名",
"Nomor outlet": "门店编号",
"Tambah item": "添加项目",
"Jenis request": "申请类型",
"Warna": "颜色",
"Size": "尺码",
"Jumlah": "数量",
"+ Tambah ke daftar": "+ 加入清单",
"Daftar request": "申请明细",
"Belum ada item. Pilih jenis, size, dan jumlah di atas, lalu tekan Tambah ke daftar. Boleh menambah beberapa size atau warna.": "暂无项目。请在上方选择类型、尺码和数量,然后点击“加入清单”。可以添加多个尺码或颜色。",
"Kirim request": "提交申请",
"Request yang sudah masuk": "已提交的申请",
"Lihat toko": "查看门店",
"Logo perusahaan": "公司标志",
"Paper Bag": "纸袋",
"Uniform": "制服",
"Kertas Kasir": "收银纸",
"Orange": "橙色",
"Pink": "粉色",
"Stok item ini belum terdaftar.": "该项目尚未登记库存。",
"Memuat data stok…": "正在加载库存数据…",
"Seluruh stok sudah ada di daftar": "全部库存已在清单中",
"Stok habis": "库存为零",
"Hapus item": "删除项目",
"Gagal memuat data stok. Muat ulang halaman atau hubungi admin.": "库存数据加载失败,请刷新页面或联系管理员。",
"Request tampil di sini sampai admin mengubah statusnya menjadi Dikirim. Cek daftar ini dulu supaya toko tidak mengirim request dobel.": "申请会一直显示在这里,直到管理员将状态改为“已发货”。请先查看此列表,避免门店重复提交。",
"Menampilkan request hari ini. Setelah tanggalnya lewat, request otomatis hilang dari halaman ini (tetap tersimpan di Google Sheet).": "显示今天的申请。日期过后,申请会自动从此页面消失(仍保存在 Google Sheet 中)。",
"Belum ada request yang masuk.": "暂无申请记录。",
"Mengirim request…": "正在提交申请…",
"Request gagal.": "申请失败。",
"Koneksi bermasalah. Coba lagi.": "网络连接异常,请重试。",
"Pilih outlet…": "请选择门店…",
"Semua toko": "所有门店",
"Pilih jenis…": "请选择类型…",
"Laporan Gudang": "仓库报告",
"Laporkan barang rusak, minus, atau plus dari outlet.": "上报门店的货物破损、短缺或多出。",
"Data pelapor": "报告人信息",
"Nama pelapor": "报告人姓名",
"Tambah SKU": "添加 SKU",
"Jenis masalah": "问题类型",
"Nomor SKU": "SKU 编号",
"Daftar SKU": "SKU 清单",
"Belum ada SKU. Satu laporan boleh berisi lebih dari satu SKU.": "尚未添加 SKU。一份报告可包含多个 SKU。",
"Foto bukti": "凭证照片",
"Wajib 1 sampai 3 foto: foto barang rusak, atau bukti barang minus atau plus.": "必须上传 1 至 3 张照片:破损货物的照片,或短缺/多出的证明。",
"Kirim laporan": "提交报告",
"Barang rusak (logistik)": "货物破损（物流运输）",
"Barang minus (gudang)": "仓库货物短少",
"Barang plus (gudang)": "仓库货物多出",
"Foto tidak bisa dibaca. Coba foto lain.": "无法读取照片,请换一张。",
"Hapus": "删除",
"Hapus foto": "删除照片",
"Isi nomor SKU dulu.": "请先填写 SKU 编号。",
"Jumlah minimal 1.": "数量至少为 1。",
"Maksimal 3 foto.": "最多 3 张照片。",
"URL Web App belum diisi di config.js.": "尚未在 config.js 中填写 Web App 网址。",
"Mengunggah laporan dan foto, mohon tunggu…": "正在上传报告和照片,请稍候…",
"Laporan gagal dikirim.": "报告提交失败。",
"Tidak bisa terhubung ke server. Coba lagi.": "无法连接服务器,请重试。",
"Jadwal Pengiriman ke Toko": "门店配送计划",
"Cek jadwal pengiriman untuk toko kamu.": "查看您所在门店的配送计划。",
"Tanggal Estimasi bisa berubah sewaktu-waktu. Tanggal yang sudah Confirmed sudah pasti.": "“预计”日期可能随时变动;已“确认”的日期即为最终日期。",
"Cek per toko": "按门店查询",
"Cek per tanggal": "按日期查询",
"Nomor toko": "门店编号",
"Tanggal pengiriman": "配送日期",
"‹ Sebelumnya": "‹ 前一天",
"Berikutnya ›": "后一天 ›",
"Pilih nomor toko…": "请选择门店编号…",
"Confirmed": "已确认",
"Estimasi": "预计",
"Estimasi, tanggal bisa berubah": "预计,日期可能变动",
"Tanggal ini sudah lewat.": "该日期已过。",
"Pilih nomor toko untuk melihat jadwalnya.": "请选择门店编号以查看时间表。",
"Pilih tanggal.": "请选择日期。",
"Memuat jadwal…": "正在加载时间表…",
"Jadwal tidak bisa dimuat.": "无法加载时间表。",
"Tidak bisa terhubung ke server. Muat ulang halaman.": "无法连接服务器,请刷新页面。",
"Admin Jadwal Pengiriman": "配送时间表管理",
"Masuk admin": "管理员登录",
"Username": "用户名",
"Password": "密码",
"Masuk": "登录",
"Keluar": "退出",
"Jadwal baru": "新建时间表",
"Tanggal estimasi kirim": "预计配送日期",
"Status": "状态",
"Tanggal confirmed kirim": "确认配送日期",
"Vendor logistik": "物流服务商",
"Estimasi lama kirim (hari)": "预计配送时长（天）",
"Contoh pulau luar: minimal 5, maksimal 6. Kalau pasti, cukup isi minimal.": "例:外岛航线最少 5 天、最多 6 天。如果天数固定,只填最少天数即可。",
"Toko tujuan": "目的门店",
"(boleh lebih dari satu)": "(可多选)",
"Pilih semua": "全选",
"Kosongkan": "清空",
"Catatan (opsional)": "备注(选填)",
"Simpan jadwal": "保存时间表",
"Batal ubah": "取消修改",
"Daftar jadwal": "时间表列表",
"Akan datang": "即将发货",
"Sudah lewat": "已过期",
"Dibatalkan": "已取消",
"Semua (90 hari terakhir)": "全部(最近 90 天)",
"Setiap perubahan tanggal, status, vendor, atau toko tercatat di tab \"Jadwal Log\" di Google Sheet.": "日期、状态、供应商或门店的每次变更,都会记录在 Google Sheet 的“Jadwal Log”工作表中。",
"Lama kirim minimal (hari)": "最短配送时长（天）",
"minimal": "最少",
"Lama kirim maksimal (hari)": "最长配送时长（天）",
"maksimal (opsional)": "最多(选填)",
"Sesi habis. Silakan login lagi.": "登录已过期,请重新登录。",
"Ubah jadwal": "修改时间表",
"Simpan perubahan": "保存修改",
"Ubah": "修改",
"Batalkan": "取消该配送",
"Gagal membatalkan.": "取消失败。",
"Tidak ada jadwal.": "暂无时间表。",
"Memuat…": "加载中…",
"Gagal memuat.": "加载失败。",
"Menyimpan…": "正在保存…",
"Gagal menyimpan.": "保存失败。",
"Tidak bisa terhubung ke server.": "无法连接服务器。",
"Memeriksa…": "正在验证…",
"Login gagal.": "登录失败。",
"Nama wajib diisi.": "请填写姓名。",
"Nomor outlet tidak valid.": "门店编号无效。",
"Tambahkan minimal 1 item ke daftar.": "请至少添加 1 个项目。",
"Terlalu banyak item dalam satu request.": "单次申请的项目过多。",
"Nama pelapor wajib diisi.": "请填写报告人姓名。",
"Tambahkan minimal 1 SKU ke daftar laporan.": "请至少添加 1 个 SKU。",
"Terlalu banyak SKU dalam satu laporan.": "单份报告的 SKU 过多。",
"Jenis masalah tidak valid.": "问题类型无效。",
"SKU wajib diisi.": "请填写 SKU。",
"Unggah minimal 1 foto bukti.": "请至少上传 1 张证明照片。",
"Maksimal 3 foto per laporan.": "每份报告最多 3 张照片。",
"Ukuran foto terlalu besar.": "照片太大。",
"Isi username dan password.": "请填写用户名和密码。",
"Terlalu banyak percobaan salah. Coba lagi 15 menit lagi.": "错误次数过多,请 15 分钟后再试。",
"Username atau password salah.": "用户名或密码错误。",
"Tanggal estimasi kirim tidak valid.": "预计配送日期无效。",
"Status harus Estimasi atau Confirmed.": "状态必须是“预计”或“已确认”。",
"Isi tanggal confirmed kirim.": "请填写确认配送日期。",
"Nama vendor logistik wajib diisi.": "请填写物流服务商名称。",
"Pilih minimal 1 toko.": "请至少选择 1 家门店。",
"Ada nomor toko yang tidak valid.": "有门店编号无效。",
"Jadwal tidak ditemukan.": "找不到该时间表。",
"Aksi tidak dikenal.": "未知操作。",
"Modul tidak dikenal.": "未知模块。"
};
  var P = [];
  function p(re, fn) { P.push([re, fn]); }
  function zhRange(s) { return String(s).replace(/ sampai /g, " 至 ").replace(/ hari/g, " 天"); }
  function tr(s) {
    if (typeof s !== "string") return s;
    var t = s.trim(); if (!t || /^[\d\s.,:;()\/\-–—·+×%]+$/.test(t)) return s;
    var m = D[t]; if (m) return s.replace(t, function () { return m; });
    for (var i = 0; i < P.length; i++) { var r = P[i][0].exec(t); if (r) { var out = P[i][1].apply(null, r); return s.replace(t, function () { return out; }); } }
    return s;
  }
  window.wcT = tr;
  function items(x) { return x.split(" · ").map(tr).join(" · "); }
  function kata(x) { return x.replace(/Paper Bag|Uniform|Kertas Kasir|Orange|Pink/g, function (w) { return D[w]; }); }

  // ---- teks dengan angka / nama di dalamnya
  p(/^(.+) · Warehouse Center$/, function (a, x) { return tr(x) + " · 仓库中心"; });
  p(/^(.+) \(segera\)$/, function (a, x) { return tr(x) + "(即将上线)"; });
  p(/^(.+) — (\d+) pcs$/, function (a, x, n) { return items(x) + " — " + n + " 件"; });
  p(/^Stok tersedia: (\d+)(?: \(setelah (\d+) di daftar\))?$/, function (a, n, c) { return "可用库存:" + n + (c ? "(清单中已有 " + c + " 件)" : ""); });
  p(/^Kirim request \((\d+) item\)$/, function (a, n) { return "提交申请(共 " + n + " 项)"; });
  p(/^Toko (\d+)$/, function (a, n) { return "门店 " + n; });
  p(/^Toko (\d+) sudah punya (\d+) request yang masih tercatat\..*$/, function (a, t, n) { return "门店 " + t + " 已有 " + n + " 条未处理的申请记录。再次提交前请先查看申请清单,避免重复提交。"; });
  p(/^Belum ada request dari toko (\d+)\.$/, function (a, t) { return "门店 " + t + " 暂无申请记录。"; });
  p(/^Menampilkan request (\d+) hari terakhir\..*$/, function (a, n) { return "显示最近 " + n + " 天的申请,更早的记录会自动从此页面隐藏(仍保存在 Google Sheet 中)。"; });
  p(/^Berhasil! (\d+) item untuk outlet (\d+) tercatat\.$/, function (a, n, o) { return "提交成功!门店 " + o + " 的 " + n + " 项申请已记录。"; });
  p(/^Stok (.+) tidak cukup\. Tersedia: (\d+)$/, function (a, x, n) { return kata(x) + " 库存不足,可用:" + n; });
  p(/^Item tidak valid: (.+)$/, function (a, x) { return "项目无效:" + kata(x); });
  p(/^Berhasil! Laporan (\S+) \((\d+) SKU\) tercatat\.$/, function (a, id, n) { return "提交成功!报告 " + id + "(共 " + n + " 个 SKU)已记录。"; });
  p(/^Jumlah untuk SKU (.+) harus 1 atau lebih\.$/, function (a, x) { return "SKU " + x + " 的数量至少为 1。"; });
  p(/^Foto gagal disimpan, laporan belum tercatat\. Hubungi admin\. \((.*)\)$/, function (a, x) { return "照片保存失败,报告尚未记录。请联系管理员。(" + x + ")"; });
  p(/^Vendor logistik: (.*)$/, function (a, x) { return "物流供应商:" + x; });
  p(/^Dijadwalkan ulang dari (.*)$/, function (a, x) { return "已改期,原定 " + x; });
  p(/^Estimasi lama kirim (\d+(?:-\d+)?) hari, perkiraan tiba (.+?)(?: sampai (.+))?$/, function (a, n, d1, d2) { return "预计运输 " + n + " 天,预计到达 " + d1 + (d2 ? " 至 " + d2 : ""); });
  p(/^Catatan: (.*)$/, function (a, x) { return "备注:" + x; });
  p(/^(\d+) jadwal untuk toko (\d+):$/, function (a, n, t) { return "门店 " + t + " 共有 " + n + " 条时间表:"; });
  p(/^Belum ada jadwal pengiriman untuk toko (\d+)\.$/, function (a, t) { return "门店 " + t + " 暂无配送时间表。"; });
  p(/^Tidak ada pengiriman terjadwal pada (.+)\.$/, function (a, d) { return d + " 没有安排发货。"; });
  p(/^(\d+) pengiriman pada (.+):$/, function (a, n, d) { return d + " 共有 " + n + " 批发货:"; });
  p(/^Login sebagai (.*)$/, function (a, x) { return "当前登录:" + x; });
  p(/^Tersimpan untuk (\d+) toko\.$/, function (a, n) { return "已保存,共 " + n + " 家门店。"; });
  p(/^Batalkan seluruh pengiriman ini \((\d+) toko\)\?$/, function (a, n) { return "确定取消整批配送吗?(共 " + n + " 家门店)"; });
  p(/^Estimasi awal: (.*)$/, function (a, x) { return "原预计日期:" + x; });
  p(/^(.*) · lama kirim (.+) · perkiraan tiba (.+)$/, function (a, v, l, d) { return v + " · 运输时长 " + zhRange(l) + " · 预计到达 " + zhRange(d); });
  p(/^Lama kirim minimal harus 0 sampai (\d+) hari\.$/, function (a, n) { return "最少运输天数必须为 0 至 " + n + " 天。"; });
  p(/^Lama kirim maksimal harus sama atau lebih besar dari minimal \(sampai (\d+) hari\)\.$/, function (a, n) { return "最多运输天数不能小于最少天数(上限 " + n + " 天)。"; });
  p(/^Terjadi kesalahan: (.*)$/, function (a, x) { return "发生错误:" + x; });

  // ---- terapkan ke halaman
  var ATTR = ["placeholder", "aria-label", "title", "alt"];
  function node(n) {
    if (n.nodeType === 3) { var par = n.parentNode && n.parentNode.nodeName; if (par === "SCRIPT" || par === "STYLE" || par === "TEXTAREA") return; var v = tr(n.nodeValue); if (v !== n.nodeValue) n.nodeValue = v; }
    else if (n.nodeType === 1) {
      if (n.nodeName === "SCRIPT" || n.nodeName === "STYLE") return;
      ATTR.forEach(function (a) { if (n.hasAttribute(a)) { var o = n.getAttribute(a), v = tr(o); if (v !== o) n.setAttribute(a, v); } });
      for (var c = n.firstChild; c; c = c.nextSibling) node(c);
    }
  }
  function mulai() {
    document.documentElement.lang = "zh-CN";
    node(document.documentElement);
    new MutationObserver(function (list) {
      list.forEach(function (r) {
        if (r.type === "childList") r.addedNodes.forEach(node);
        else if (r.type === "characterData") node(r.target);
        else if (r.type === "attributes") { var o = r.target.getAttribute(r.attributeName), v = tr(o); if (v !== o) r.target.setAttribute(r.attributeName, v); }
      });
    }).observe(document.documentElement, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTR });
  }
})();
