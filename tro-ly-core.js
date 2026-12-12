/* Lõi trợ lý Ocean (lấy từ app Điện Dễ Hiểu, đổi phần từ ngữ cho ngành vận tải): chuẩn hóa chữ, so khớp mờ. Không dùng AI, không gửi dữ liệu. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.TroLyCore = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  // ---------- Chuẩn hóa tiếng Việt ----------
  function boDau(s) {
    return String(s || '')
      .normalize('NFD').replace(/[̀-ͯ]/g, '')
      .replace(/đ/g, 'd').replace(/Đ/g, 'D');
  }
  // Những từ đệm không mang nghĩa khi so khớp
  // Không bỏ "nha" (dễ là "nhà"), không bỏ "dien", "mat".
  var TU_DEM = ('a ah a oi oi da a nhe nhi the thi la ma co khong ko k hok hong ' +
    'toi minh em anh chi ban cho xin hoi giup voi duoc dc nao gi sao nhieu nay do kia ' +
    'cua va hay o tai de thi roi ah uh vay ha hen oi ne nhen').split(' ');
  var DEM = {};
  TU_DEM.forEach(function (w) { DEM[w] = true; });
  // Viết tắt hay gặp khi gõ điện thoại
  var VIET_TAT = { 'ko': 'khong', 'k': 'khong', 'dc': 'duoc', 'ng': 'nguoi', 'cty': 'cong ty',
    'cont': 'container', 'conts': 'container', 'ctn': 'container', 'cnt': 'container', 'cotainer': 'container', 'contaner': 'container',
    'hq': 'hai quan', 'xnk': 'xuat nhap khau', 'xk': 'xuat khau', 'nk': 'nhap khau', 'bl': 'van don', 'bill': 'van don',
    'awb': 'van don hangkhong', 'sdt': 'so dienthoai', 'dt': 'dienthoai', 'tg': 'thoi gian', 'sl': 'so luong', 'kl': 'khoi luong',
    'kg': 'kg', 'kgs': 'kg', 'ky': 'kg', 'ki': 'kg', 'cbm': 'cbm', 'khoi': 'cbm', 'tq': 'trung quoc', 'cpc': 'campuchia', 'cam': 'campuchia',
    'hcm': 'ho chi minh', 'sg': 'ho chi minh', 'hn': 'ha noi', 'hp': 'hai phong', 'dn': 'da nang', 'my': 'my', 'us': 'my', 'usa': 'my',
    'jp': 'nhat', 'kr': 'han quoc', 'eu': 'chau au', 'ship': 'gui', 'gia': 'gia', 'bnhieu': 'bao nhieu', 'bn': 'bao nhieu',
    'ok': 'duoc', 'oki': 'duoc', 'hs': 'hs', 'co': 'co', 'form': 'form' };
  function chuanHoa(s) {
    var t = boDau(s).toLowerCase().replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
    t = ' ' + t.split(' ').map(function (w) { return VIET_TAT[w] || w; }).join(' ') + ' ';
    // Cách nói khác nhau cùng một nghĩa
    t = t.replace(/ dien thoai /g, ' dienthoai ')
         .replace(/ c o /g, ' cxo ').replace(/ co form /g, ' cxo form ').replace(/ chung nhan xuat xu /g, ' cxo ')
         .replace(/ (lcl|hang xa|hang le) /g, ' hang le ')
         .replace(/ (fcl|nguyen container|nguyen cont) /g, ' nguyen container ')
         .replace(/ (may bay|duong bay|air|duong hang khong|hang khong) /g, ' hangkhong ')
         .replace(/ (tau bien|duong tau|sea) /g, ' duong bien ')
         .replace(/ (mat may ngay|bao lau|may ngay|bao nhieu ngay|mat bao lau|mat bao nhieu ngay) /g, ' bao lau ')
         .replace(/ (het |ton |gia |chi phi )?bao nhieu( tien)?(?= (?!ngay|kg|cbm|container|kien|tan|lau))/g, ' bao nhieu tien ')
         .replace(/ 40 ?(hc|hq|cao) /g, ' 40hc ').replace(/ 40 ?(dc|gp|feet|ft|thuong) /g, ' 40 ').replace(/ 20 ?(dc|gp|feet|ft|thuong) /g, ' 20 ');
    return t.trim();
  }
  function tachTu(s) {
    return chuanHoa(s).split(' ').filter(function (w) { return w && !DEM[w]; });
  }

  // ---------- So khớp mờ ----------
  function levenshtein(a, b) {
    if (a === b) return 0;
    var m = a.length, n = b.length;
    if (!m) return n; if (!n) return m;
    // Khoảng cách có tính hoán vị hai chữ kề nhau (gõ "dein" thay "dien")
    var d = [], i, j;
    for (i = 0; i <= m; i++) { d[i] = [i]; }
    for (j = 0; j <= n; j++) d[0][j] = j;
    for (i = 1; i <= m; i++) {
      for (j = 1; j <= n; j++) {
        var c = a.charCodeAt(i - 1) === b.charCodeAt(j - 1) ? 0 : 1;
        d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + c);
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1])
          d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
      }
    }
    return d[m][n];
  }
  // Hai từ có "gần giống" không (chịu lỗi gõ). Trả về 0..1.
  function giongTu(a, b) {
    if (a === b) return 1;
    var L = Math.max(a.length, b.length);
    if (L <= 2) return 0;
    // Sai chính tả thường giữ chữ đầu; khác chữ đầu (nhanh/thanh, vay/tay) coi là từ khác
    if (a[0] !== b[0]) return 0;
    var d = levenshtein(a, b);
    var cho = L >= 7 ? 2 : (L >= 4 ? 1 : 0);
    if (d <= cho) return 1 - d / (L + 1);
    return 0;
  }
  function trigram(s) {
    var t = '  ' + s + ' ', set = {};
    for (var i = 0; i < t.length - 2; i++) set[t.substr(i, 3)] = true;
    return set;
  }
  function dice(a, b) {
    var A = trigram(a), B = trigram(b), na = 0, nb = 0, chung = 0, k;
    for (k in A) na++;
    for (k in B) { nb++; if (A[k]) chung++; }
    return na + nb ? (2 * chung) / (na + nb) : 0;
  }
  // Điểm giữa câu hỏi người dùng và một câu mẫu.
  // W(từ) = trọng số: từ hiếm trong kho nặng ký hơn từ chung ("nha", "dien", "bi").
  function diemCau(tuHoi, cauMau, W) {
    W = W || function () { return 1; };
    var tuMau = tachTu(cauMau);
    if (!tuHoi.length || !tuMau.length) return 0;
    // Phủ: mỗi từ của câu mẫu có xuất hiện (gần giống) trong câu hỏi không
    var phuMau = 0, tongMau = 0;
    tuMau.forEach(function (m) {
      var best = 0, w = W(m);
      tuHoi.forEach(function (h) { var g = giongTu(h, m); if (g > best) best = g; });
      phuMau += best * w; tongMau += w;
    });
    var phuHoi = 0, tongHoi = 0;
    tuHoi.forEach(function (h) {
      var best = 0, w = W(h);
      tuMau.forEach(function (m) { var g = giongTu(h, m); if (g > best) best = g; });
      phuHoi += best * w; tongHoi += w;
    });
    var r = phuMau / tongMau, p = phuHoi / tongHoi;
    var f = r + p ? (2 * r * p) / (r + p) : 0;
    var d = dice(tuHoi.join(' '), tuMau.join(' '));
    return 0.75 * f + 0.25 * d;
  }

  // Tìm câu trả lời. Trả về { ket_qua: 'khop'|'goi_y'|'khong_biet', muc: [...] }
  var NGUONG_KHOP = 0.55, NGUONG_GOI_Y = 0.38;
  // Trọng số IDF tính một lần cho mỗi kho
  var BO_NHO_IDF = typeof WeakMap !== 'undefined' ? new WeakMap() : null;
  function layW(kho) {
    var c = BO_NHO_IDF && BO_NHO_IDF.get(kho);
    if (c) return c;
    var ds = kho.hoi_dap || [], N = ds.length || 1, df = {};
    ds.forEach(function (hd) {
      var set = {};
      [hd.cau_hoi].concat(hd.cach_hoi_khac || [], hd.tu_khoa || []).forEach(function (s) {
        tachTu(s).forEach(function (w) { set[w] = true; });
      });
      for (var w in set) df[w] = (df[w] || 0) + 1;
    });
    var laMax = Math.log(1 + N);
    var W = function (w) { return df[w] ? Math.log(1 + N / df[w]) : laMax; };
    if (BO_NHO_IDF) BO_NHO_IDF.set(kho, W);
    return W;
  }
  // Chủ đề rõ ràng ngoài vận tải: không trả lời, tránh khớp nhầm (vd "bảo hiểm nhân thọ")
  var NGOAI = / (gia vang|chung khoan|bitcoin|xo so|nhan tho|bao hiem y te|bao hiem xe|lai suat|vay tien|ket hon|thoi tiet|bong da|nau an|benh vien|tuyen dung|hoc tieng|mua nha|tien dien|xe may|ve may bay|dat ve) /;
  function timTraLoi(cauHoi, kho) {
    if (NGOAI.test(' ' + chuanHoa(cauHoi) + ' ')) return { ket_qua: 'khong_biet', muc: [] };
    var tuHoi = tachTu(cauHoi);
    if (!tuHoi.length) return { ket_qua: 'khong_biet', muc: [] };
    var W = layW(kho);
    var ds = (kho.hoi_dap || []).map(function (hd) {
      var mau = [hd.cau_hoi].concat(hd.cach_hoi_khac || []);
      var best = 0;
      mau.forEach(function (m) { var s = diemCau(tuHoi, m, W); if (s > best) best = s; });
      // Từ khóa: cụm từ khóa xuất hiện nguyên trong câu hỏi thì cộng điểm
      var cau = ' ' + tuHoi.join(' ') + ' ';
      (hd.tu_khoa || []).forEach(function (k) {
        var tk = tachTu(k), kk = tk.join(' ');
        // Chỉ cộng điểm cho cụm từ khóa từ 2 chữ trở lên; một chữ đơn ("mai", "app") dễ trùng nhầm
        if (tk.length >= 2 && cau.indexOf(' ' + kk + ' ') >= 0) best = Math.max(best, 0.5) + 0.15;
        else {
          var s = diemCau(tuHoi, k, W);
          if (s >= 0.8) best = Math.max(best, s * 0.7) + 0.05;
        }
      });
      return { hd: hd, diem: Math.min(best, 1.2) };
    }).sort(function (a, b) { return b.diem - a.diem; });
    var top = ds[0];
    if (!top || top.diem < NGUONG_GOI_Y) return { ket_qua: 'khong_biet', muc: [] };
    if (top.diem >= NGUONG_KHOP) {
      var second = ds[1];
      // Hai câu sát điểm nhau và khác mục: hỏi lại cho chắc
      if (second && second.diem >= NGUONG_KHOP && top.diem - second.diem < 0.04 && second.hd.muc !== top.hd.muc)
        return { ket_qua: 'goi_y', muc: ds.slice(0, 3).filter(function (x) { return x.diem >= NGUONG_GOI_Y; }) };
      // Kho lớn: chữ ngắn dễ "gần giống" nhầm (vay ~ thay, nhanh ~ nhan). Điểm sát ngưỡng mà phần lớn
      // chữ của câu hỏi (tính theo trọng số) không có NGUYÊN trong câu mẫu thì chỉ gợi ý, không trả lời luôn.
      if (top.diem < 0.7) {
        var tuMau = {};
        [top.hd.cau_hoi].concat(top.hd.cach_hoi_khac || [], top.hd.tu_khoa || []).forEach(function (m) { tachTu(m).forEach(function (w) { tuMau[w] = 1; }); });
        var co = 0, tong = 0;
        tuHoi.forEach(function (h) { var w = W(h); tong += w; if (tuMau[h]) co += w; });
        if (tong && co / tong < 0.5) return { ket_qua: 'goi_y', muc: ds.slice(0, 3).filter(function (x) { return x.diem >= NGUONG_GOI_Y; }) };
      }
      return { ket_qua: 'khop', muc: [top] };
    }
    return { ket_qua: 'goi_y', muc: ds.slice(0, 3).filter(function (x) { return x.diem >= NGUONG_GOI_Y; }) };
  }

  // ---------- Tính tiền điện ----------

  return { boDau: boDau, chuanHoa: chuanHoa, tachTu: tachTu, timTraLoi: timTraLoi, diemCau: diemCau, NGUONG_KHOP: NGUONG_KHOP, NGUONG_GOI_Y: NGUONG_GOI_Y };
});
