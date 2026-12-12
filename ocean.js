/* Ocean International – web dựng thử (12/12/2026). Chạy tĩnh, không máy chủ, không gửi dữ liệu đi đâu.
   ĐIỀN LIÊN HỆ Ở ĐÂY trước khi đưa lên mạng (để trống thì nút tự chuyển về trang Liên hệ): */
const CFG = {
  hotline: "",
  hotlineTen: "",   // ví dụ "Mr. Tuấn Anh"
  zalo: "",         // số Zalo, chỉ chữ số
  whatsapp: "",     
  email: "",        // email nhận báo giá
  dienThoaiVP: "",  // số máy bàn văn phòng
  taiKhoan: ""      // số tài khoản ACB (trang Thanh toán)
};

/* ---------- dữ liệu (lấy từ web hiện tại ocean-international.vn) ---------- */
const DV = [
  {s:"da-phuong-thuc", ten:"Vận chuyển đa phương thức & tiếp vận", ngan:"Một đầu mối lo trọn chặng: giao nhận, biển, bay, sắt, bộ, lưu kho, đóng gói, hải quan.", anh:"van-tai-da-phuong-thuc.jpg", chuLuc:true,
   mo:"Đây là hoạt động quan trọng nhất của Ocean. Chúng tôi nhận một phần hoặc toàn bộ chuỗi việc, từ lấy hàng tại kho người gửi đến giao tận tay người nhận, ở cả hai chiều xuất và nhập.",
   pham:["Giao nhận hàng tại kho người gửi","Vận chuyển bằng đường biển, hàng không, đường sắt, đường bộ","Xếp dỡ, lưu kho, đóng gói","Làm thủ tục hải quan","Điều phối phương tiện phù hợp để rút ngắn thời gian"],
   them:"Mạng lưới trung tâm logistics tại Hà Nội, Hải Phòng, Đà Nẵng, Quy Nhơn, Nha Trang và TP. Hồ Chí Minh."},
  {s:"hang-khong", ten:"Vận chuyển hàng không", ngan:"Từ Tân Sơn Nhất, Đà Nẵng, Nội Bài đi mọi nước và chiều ngược lại.", anh:"van-chuyen-duong-hang-khong.jpg",
   mo:"Ocean là đại lý, đối tác của nhiều hãng bay lớn. Chúng tôi tư vấn bay thẳng hay bay nối chuyến theo nhu cầu, đặt chỗ và theo dõi lô hàng trên từng chặng để hàng đến đúng giờ.",
   pham:["Đặt chỗ, gom hàng, làm chứng từ hàng không","Bay thẳng hoặc nối chuyến","Giao theo 4 kiểu: sân bay – sân bay, cửa – sân bay, sân bay – cửa, cửa – cửa"],
   hang:["Vietnam Airlines (VN)","Japan Airlines (JL)","Vietjet (VJ)","Etihad Cargo (EY)","Cathay Pacific (CX)","Emirates (EK)","United Cargo (UA)"],
   tuyen:[["Hàn Quốc","ICN"],["Nhật Bản","KIX, NRT, NGO, FUK"],["Thái Lan","BKK"],["Malaysia","KUL"],["Trung Quốc","PEK, PVG, CAN"],["Úc","MEL, SYD"],["Mỹ","LAX, SFO, JFK"],["Anh","LHR"],["Pháp","CDG"],["Đức","FRA"]]},
  {s:"duong-bien", ten:"Vận tải đường biển", ngan:"Nguyên container và hàng lẻ qua 4 cảng chính: Hải Phòng, Đà Nẵng, Quy Nhơn, TP.HCM.", anh:"van-tai-duong-bien.jpg",
   mo:"Với 4 cảng biển chính, hầu hết các hãng tàu quốc tế và đội ngũ nhiều kinh nghiệm, Ocean đưa ra phương án vận chuyển linh hoạt cho hàng xuất từ Việt Nam và hàng nhập về Việt Nam.",
   pham:["Nhận hàng, đóng gói","Hàng lẻ (LCL), nguyên container (FCL) và mọi loại hàng: nguy hiểm, quá khổ, siêu trọng, dễ hỏng","Giao tận nơi (door to door)","Xếp dỡ tại cảng và vận chuyển nội địa","Hàng dự án","Ủy thác thư tín dụng (L/C)","Lưu kho ngắn hạn và dài hạn"],
   cang:[["Trung Quốc","Đại Liên, Tân Cảng (Thiên Tân), Ninh Ba, Thanh Đảo, Thượng Hải, Hạ Môn"],["Đài Loan","Cao Hùng, Đài Trung, Cơ Long"],["Châu Âu","Felixstowe, Southampton, Genoa, Barcelona, Hamburg, Rotterdam, Piraeus, Thessaloniki"],["Nam Á","Nhava Sheva, New Delhi, Chennai, Colombo, Malé"],["Đông Nam Á","Bangkok, Jakarta, Semarang, Manila, Penang"],["Mỹ","Los Angeles, Chicago, Miami, New York, Oakland, Seattle"]]},
  {s:"kho-bai", ten:"Kho bãi & gom hàng lẻ", ngan:"Kho CFS, kho ngoại quan, kho lạnh; camera 24/24, phòng cháy đầy đủ.", anh:"dich-vu-kho-bai.jpg",
   mo:"Ocean có nhiều lựa chọn thuê kho. Các kho Ocean ký hợp đồng đều có camera giám sát 24/24, phòng cháy chữa cháy đầy đủ, đúng tiêu chuẩn.",
   pham:["Quản lý hàng xuất – nhập và lưu kho","Vận chuyển phân phối hàng tới người mua cuối","Kiểm kê hàng định kỳ","Sắp xếp, đưa hàng vào và ra kho","Đóng gói theo tiêu chuẩn","Thống kê, phân tích và dự báo tình hình xuất nhập theo từng loại hàng để khách lên kế hoạch"]},
  {s:"noi-dia", ten:"Vận tải nội địa", ngan:"Từ cảng tới chân công trình, nhận cả hàng siêu trường, siêu trọng.", anh:"van-tai-noi-dia.jpg",
   mo:"Ocean nhận chở bằng mọi loại hình: thủy nội địa, đường bộ, đường biển, đường sông, đường sắt, hàng không, từ cảng biển tới tận chân công trình. Hàng đi thẳng từ lúc xếp đến lúc dỡ, không qua trung gian.",
   pham:["Hàng thông thường, hàng đóng kiện","Hàng dự án, thiết bị","Hàng siêu trường, siêu trọng","Kết hợp kho vận và môi giới hàng xuất nhập khẩu"]},
  {s:"hai-quan", ten:"Thủ tục hải quan", ngan:"Đội môi giới hải quan có chứng chỉ, tư vấn và thông quan nhanh.", anh:"dich-vu-thu-tuc-hai-quan.jpg",
   mo:"Đội ngũ môi giới hải quan nhiều kinh nghiệm, có chứng chỉ, quen việc với hải quan địa phương, giúp hàng thông quan đúng luật và đúng hẹn.",
   pham:["Tư vấn xuất nhập khẩu và luật hải quan","Thông quan hàng xuất, hàng nhập","Thủ tục thuế nhập khẩu cho tài sản cố định","Hoàn thuế nhập khẩu, hoàn thuế VAT","Khai mọi loại hình tờ khai"]},
  {s:"bao-hiem", ten:"Bảo hiểm hàng hóa", ngan:"Giảm rủi ro mất mát, hư hỏng trên đường đi.", anh:"dich-vu-bao-hiem-hang-hoa.jpg",
   mo:"Trên đường vận chuyển, không ai chắc chắn 100% hàng sẽ tới nơi nguyên vẹn. Bảo hiểm hàng hóa là cách an toàn cho cả người gửi lẫn đơn vị vận tải, nhất là với hàng giá trị cao.",
   pham:["Bảo hiểm cho phương tiện chở hàng: khi có tai nạn, bên bảo hiểm bồi thường hàng trên xe và chi phí xếp dỡ, lưu kho, vận chuyển phát sinh","Bảo hiểm cho chủ hàng: số tiền bảo hiểm bằng giá trị hàng trên hóa đơn tại nơi đến, hoặc giá trị hàng cộng cước","Tư vấn chọn loại bảo hiểm phù hợp"]},
  {s:"xuyen-bien-gioi", ten:"Vận chuyển xuyên biên giới", ngan:"Đường bộ sang Lào, Campuchia, Trung Quốc; nguyên xe và hàng lẻ.", anh:"van-chuyen-xuyen-bien-gioi.jpg",
   mo:"Việt Nam là cửa ngõ Đông Dương, giáp nhiều nước. Ocean đã và đang xử lý nhiều đơn vận tải đường bộ xuyên Lào, Campuchia và Trung Quốc. Đi bộ nhanh hơn đường biển và rẻ hơn đường bay.",
   pham:["Nguyên container (FCL) và hàng lẻ (LCL)","Hai chiều: Việt Nam đi Lào, Campuchia, Trung Quốc và ngược lại","Kèm thủ tục hải quan tại cửa khẩu"]}
];
const LOGO = [["hang-tau-maersk-2.jpg","Maersk"],["hang-taucmacgm.jpg","CMA CGM"],["cosco-3.jpg","COSCO"],["oocl.jpg","OOCL"],["wanhai.jpg","Wan Hai"],["hang-tau-kmtc.jpg","KMTC"],["logo-apl.jpg","APL"]];
const VP = [
  {ten:"Trụ sở TP. Hồ Chí Minh", dc:"Phòng 1.5 Cao ốc Cửu Long, 351/31 Nơ Trang Long, Bình Thạnh, TP. Hồ Chí Minh"},
  {ten:"Chi nhánh Hà Nội – Hà Đông", dc:"CT7D, KĐT Dương Đình Hội 2, Phương Nội, Hà Đông, Hà Nội"},
  {ten:"Chi nhánh Hà Nội – Nội Bài", dc:"Phòng 203, Sky Coffee Building, đối diện kho hàng sân bay quốc tế Nội Bài, Phú Cường, Sóc Sơn, Hà Nội"},
  {ten:"Chi nhánh Hải Phòng", dc:"Phòng 102, Maritime Hotel, 282 Đà Nẵng, Ngô Quyền, Hải Phòng"},
  {ten:"Chi nhánh Đà Nẵng", dc:"Lầu 1, 66 Võ Văn Tần, Chính Gián, Thanh Khê, Đà Nẵng"}
];
const GIO = "Thứ 2 – Thứ 6: 8:00 – 17:00 · Thứ 7: 8:00 – 12:00";
const FAQ = [
  ["Vì sao web không đăng bảng giá cố định?","Cước vận tải thay đổi theo hãng tàu, hãng bay, mùa cao điểm và tuyến đường. Anh chị gửi yêu cầu báo giá (tuyến, loại hàng, khối lượng, ngày hàng sẵn sàng), Ocean sẽ báo giá theo đúng lô hàng."],
  ["Hàng lẻ đường biển (LCL) tính cước thế nào?","Thường tính theo W/M: lấy số lớn hơn giữa thể tích (CBM) và trọng lượng (tấn). Ví dụ 2,4 CBM nặng 1,1 tấn thì tính 2,4. Dùng mục Công cụ để tự tính thử."],
  ["Hàng air tính cân thế nào?","Lấy số lớn hơn giữa cân thực và cân thể tích. Cân thể tích = dài × rộng × cao (cm) ÷ 6.000 (hàng chuyển phát nhanh thường ÷ 5.000)."],
  ["Ocean có nhận hàng nguy hiểm, hàng dễ hỏng, hàng quá khổ không?","Có. Ocean có đội ngũ làm hàng nguy hiểm, hàng dễ hỏng, hàng siêu trường siêu trọng, hàng dự án và tài sản cố định của nhà đầu tư cần thiết bị chuyên dụng. Cần báo trước loại hàng để chuẩn bị chứng từ và phương tiện."],
  ["Tôi chỉ cần làm thủ tục hải quan, không thuê vận chuyển được không?","Được. Ocean nhận riêng phần tư vấn và thông quan, kể cả hoàn thuế nhập khẩu, hoàn thuế VAT và thủ tục cho tài sản cố định."],
  ["Có nên mua bảo hiểm hàng hóa không?","Bảo hiểm không bắt buộc nhưng nên mua với hàng giá trị cao hoặc đi đường dài. Số tiền bảo hiểm thường bằng giá trị hàng trên hóa đơn, có thể cộng cả cước."],
  ["Xe xuyên biên giới đi những nước nào?","Lào, Campuchia và Trung Quốc, cả hai chiều, nhận nguyên container và hàng lẻ, có làm thủ tục hải quan."],
  ["Thanh toán bằng cách nào?","Tiền mặt tại văn phòng TP.HCM, thu tận nơi trong nội thành TP.HCM, hoặc chuyển khoản ngân hàng ACB chi nhánh Đông Sài Gòn."]
];
const INCO = [
  ["EXW","Giao tại xưởng","Mọi phương thức","Người mua lo gần như toàn bộ, kể cả bốc hàng và thông quan xuất."],
  ["FCA","Giao cho người chở","Mọi phương thức","Người bán thông quan xuất, giao hàng cho người chở do người mua chỉ định."],
  ["CPT","Cước trả tới","Mọi phương thức","Người bán trả cước tới nơi đến; rủi ro sang người mua khi giao cho người chở đầu tiên."],
  ["CIP","Cước và bảo hiểm trả tới","Mọi phương thức","Như CPT, người bán mua thêm bảo hiểm mức cao (điều kiện A)."],
  ["DAP","Giao tại nơi đến","Mọi phương thức","Người bán chở tới nơi đến, hàng chưa dỡ; người mua lo thông quan nhập và thuế."],
  ["DPU","Giao tại nơi đến đã dỡ","Mọi phương thức","Như DAP nhưng người bán dỡ hàng tại nơi đến."],
  ["DDP","Giao đã nộp thuế","Mọi phương thức","Người bán lo hết, kể cả thông quan nhập và thuế nhập khẩu."],
  ["FAS","Giao dọc mạn tàu","Biển, thủy nội địa","Người bán đặt hàng dọc mạn tàu tại cảng đi."],
  ["FOB","Giao lên tàu","Biển, thủy nội địa","Người bán giao hàng lên tàu tại cảng đi; người mua trả cước biển."],
  ["CFR","Tiền hàng và cước","Biển, thủy nội địa","Người bán trả cước tới cảng đến; rủi ro sang người mua khi hàng lên tàu."],
  ["CIF","Tiền hàng, bảo hiểm và cước","Biển, thủy nội địa","Như CFR, người bán mua thêm bảo hiểm mức tối thiểu (điều kiện C)."]
];
const CONT = [
  ["20' thường (20DC)","5,90 × 2,35 × 2,39","≈ 33","≈ 25 – 28","≈ 28"],
  ["40' thường (40DC)","12,03 × 2,35 × 2,39","≈ 67","≈ 55 – 58","≈ 26,7"],
  ["40' cao (40HC)","12,03 × 2,35 × 2,69","≈ 76","≈ 65 – 68","≈ 26,5"]
];
const HANG_TAU = [
  [/^(MAEU|MSKU|MRKU|MSFU|MRSU)/,"Maersk","https://www.maersk.com/tracking/"],
  [/^(CMAU|CGMU|ECMU|TGHU)/,"CMA CGM","https://www.cma-cgm.com/ebusiness/tracking"],
  [/^(COSU|CBHU|CSNU|CCLU)/,"COSCO","https://elines.coscoshipping.com/ebusiness/cargoTracking"],
  [/^(OOLU|OOCU)/,"OOCL","https://www.oocl.com/eng/ourservices/eservices/cargotracking/"],
  [/^(WHLU|WHSU)/,"Wan Hai","https://www.wanhai.com/"],
  [/^(KMTU)/,"KMTC","https://www.ekmtc.com/"],
  [/^(APLU|APZU)/,"APL","https://www.apl.com/ebusiness/tracking"]
];

/* ---------- tiện ích ---------- */
const $ = (s,el=document)=>el.querySelector(s);
const esc = s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const so = (x,d=2)=>Number.isFinite(x)?x.toLocaleString("vi-VN",{maximumFractionDigits:d}):"–";
function docSo(v){ // nhận "1,5" hoặc "1.5"
  v=String(v||"").trim().replace(/\s/g,""); if(!v) return NaN;
  if(/^\d+([.,]\d+)?$/.test(v)) return parseFloat(v.replace(",","."));
  return NaN;
}
function lienKet(){
  const m = {
    tel: CFG.hotline && ("tel:"+CFG.hotline.replace(/\D/g,"")),
    mail: CFG.email && ("mailto:"+CFG.email),
    zalo: CFG.zalo && ("https://zalo.me/"+CFG.zalo.replace(/\D/g,"")),
    wa: CFG.whatsapp && ("https://wa.me/"+CFG.whatsapp.replace(/\D/g,""))
  };
  document.querySelectorAll("[data-cfg]").forEach(a=>{
    const k=a.dataset.cfg;
    if(m[k]){ a.href=m[k]; a.classList.remove("cfg-missing"); if(k==="zalo"||k==="wa") a.target="_blank", a.rel="noopener";
      if(a.textContent==="Hotline") a.textContent="Hotline "+CFG.hotline+(CFG.hotlineTen?" ("+CFG.hotlineTen+")":"");
      if(a.textContent==="Email") a.textContent=CFG.email; }
    else { a.href="#/lien-he"; a.classList.add("cfg-missing"); }
  });
}
const anh = f=>"anh/"+f;
const theDV = d=>`<a class="card" href="#/dv/${d.s}"><img src="${anh(d.anh)}" alt="${esc(d.ten)}" loading="lazy"><div class="cb">${d.chuLuc?'<span class="tag">Chủ lực</span>':''}<h3>${esc(d.ten)}</h3><p>${esc(d.ngan)}</p><span class="more">Xem chi tiết →</span></div></a>`;
const bangCTA = (t="Lô hàng tiếp theo của anh chị đi đâu?",p="Gửi tuyến và loại hàng, Ocean báo giá theo đúng lô hàng.")=>`<div class="band"><div><h2>${t}</h2><p>${p}</p></div><div class="cta3" style="margin:0"><a href="#/bao-gia" class="btn btn-red">Nhận báo giá</a><a data-cfg="zalo" class="btn btn-ghost">Nhắn Zalo</a></div></div>`;
const phead = (crumb,h,p,img)=>`<div class="phead" style="background-image:url(${anh(img||"dich-vu-container.jpg")})"><div class="wrap"><div class="crumb"><a href="#/">Trang chủ</a> › ${crumb}</div><h1>${h}</h1>${p?`<p>${p}</p>`:""}</div></div>`;

const QUY_TRINH = [["Nhận yêu cầu","Tuyến, loại hàng, khối lượng, ngày sẵn sàng"],["Báo giá & đặt chỗ","Chọn hãng tàu/hãng bay, lịch đi"],["Lấy hàng","Tại kho người gửi hoặc nhận tại kho CFS"],["Hải quan xuất","Khai và thông quan hàng xuất"],["Chặng chính","Biển, hàng không, đường bộ hoặc đường sắt"],["Hải quan nhập","Thông quan, thuế tại nước đến"],["Giao tận nơi","Tới kho người nhận hoặc chân công trình"]];

/* ---------- trang ---------- */
const TRANG = {};

TRANG[""] = ()=>`
<section class="hero"><div class="wrap">
  <div>
    <div class="eyebrow" style="color:#ffb4ad">Ocean International · từ Việt Nam ra thế giới</div>
    <h1>Hàng của bạn, <em>một đầu mối</em> lo trọn từ kho đi tới kho đến</h1>
    <p>Vận tải biển, hàng không, đa phương thức, kho bãi, hải quan, bảo hiểm và xe xuyên biên giới Lào – Campuchia – Trung Quốc. Văn phòng tại TP.HCM, Hà Nội, Hải Phòng, Đà Nẵng.</p>
    <div class="cta3"><a href="#/bao-gia" class="btn btn-red">Nhận báo giá</a><a href="#/cong-cu?tab=tra-cuu" class="btn btn-ghost">Tra cứu container</a><a data-cfg="tel" class="btn btn-ghost">Gặp chuyên viên</a></div>
  </div>
  <form class="qbox" id="q-nhanh">
    <h3>Báo giá nhanh</h3><p>Chọn cách đi, điền tuyến, Ocean báo giá cho anh chị.</p>
    <div class="modes">
      ${[["bien-fcl","🚢 Biển – nguyên cont"],["bien-lcl","📦 Biển – hàng lẻ"],["air","✈️ Hàng không"],["bien-gioi","🚛 Xuyên biên giới"]].map((m,i)=>`<label><input type="radio" name="mode" value="${m[0]}" ${i?"":"checked"}> ${m[1]}</label>`).join("")}
    </div>
    <div class="row2"><div><label class="f" for="qn-di">Đi từ</label><input id="qn-di" type="text" placeholder="VD: TP.HCM"></div><div><label class="f" for="qn-den">Đến</label><input id="qn-den" type="text" placeholder="VD: Tokyo"></div></div>
    <button class="btn btn-red" style="width:100%;margin-top:14px">Tiếp tục →</button>
  </form>
</div></section>

<div class="stats"><div class="wrap">
  <div><b>15+</b><span>năm kinh nghiệm logistics</span></div>
  <div><b>2.100+</b><span>khách hàng đã phục vụ</span></div>
  <div><b>4.000+</b><span>dự án đã thực hiện</span></div>
  <div><b>160+</b><span>đối tác tại 45 quốc gia</span></div>
</div></div>

<section><div class="wrap">
  <div class="eyebrow">Dịch vụ</div><h2>8 dịch vụ, đủ cho một lô hàng đi từ đầu đến cuối</h2>
  <p class="lead">Dùng riêng từng dịch vụ hoặc giao trọn gói cho Ocean.</p>
  <div class="grid g4" style="margin-top:24px">${DV.map(theDV).join("")}</div>
</div></section>

<section class="alt"><div class="wrap">
  <div class="eyebrow">Vì sao chọn Ocean</div><h2>Gọn một đầu mối, chắc từng khâu</h2>
  <div class="grid g3" style="margin-top:20px">
    ${[["🔗","Một đầu mối cho cả chuỗi","Lấy hàng, chặng chính, hải quan, kho, giao tận nơi: một người theo lô hàng của anh chị."],
       ["📍","Có mặt cả ba miền","Văn phòng TP.HCM, Hà Nội (có điểm ngay sân bay Nội Bài), Hải Phòng, Đà Nẵng."],
       ["✈️","Đại lý nhiều hãng bay lớn","Vietnam Airlines, Japan Airlines, Vietjet, Etihad, Cathay Pacific, Emirates, United Cargo."],
       ["🧾","Môi giới hải quan có chứng chỉ","Tư vấn luật, thông quan, hoàn thuế nhập khẩu và VAT, thủ tục tài sản cố định."],
       ["🏬","Kho an toàn","Kho CFS, ngoại quan, kho lạnh; camera 24/24, phòng cháy đúng tiêu chuẩn."],
       ["⚠️","Nhận cả hàng khó","Hàng nguy hiểm, dễ hỏng, siêu trường siêu trọng, hàng dự án, thiết bị."]]
      .map(x=>`<div class="icon-card"><div class="ic">${x[0]}</div><h3>${x[1]}</h3><p>${x[2]}</p></div>`).join("")}
  </div>
</div></section>

<section><div class="wrap">
  <div class="eyebrow">Quy trình cửa tới cửa</div><h2>Lô hàng đi qua 7 bước, Ocean lo được tất cả</h2>
  <div class="steps" style="margin-top:20px">${QUY_TRINH.map((s,i)=>`<div class="step ${i?"":"lead-step"}"><b>${s[0]}</b>${s[1]}</div>`).join("")}</div>
</div></section>

<section class="alt"><div class="wrap split">
  <img src="${anh("van-chuyen-xuyen-bien-gioi.jpg")}" alt="Xe container xuyên biên giới" loading="lazy">
  <div>
    <div class="eyebrow">Xuyên biên giới</div><h2>Đường bộ sang Lào, Campuchia, Trung Quốc</h2>
    <p class="lead">Nhanh hơn đường biển, rẻ hơn đường bay. Nhận nguyên container và hàng lẻ, hai chiều, có thủ tục hải quan tại cửa khẩu.</p>
    <ul class="checks"><li>Việt Nam ⇄ Lào</li><li>Việt Nam ⇄ Campuchia</li><li>Việt Nam ⇄ Trung Quốc</li></ul>
    <a href="#/bao-gia?mode=bien-gioi" class="btn btn-red">Hỏi giá xe xuyên biên giới</a>
  </div>
</div></section>

<section><div class="wrap">
  <div class="eyebrow">Mạng lưới</div><h2>Văn phòng trong nước, tuyến đi khắp thế giới</h2>
  <div class="map-wrap" style="margin-top:20px">
    ${banDo()}
    <div>
      <div class="grid g2">${VP.map(v=>`<div class="office"><h3>${v.ten}</h3><p>${esc(v.dc)}</p></div>`).join("")}</div>
      <div class="routes" style="margin-top:18px">
        <div><b>Hàng không</b><p>Hàn Quốc, Nhật Bản, Thái Lan, Malaysia, Trung Quốc, Úc, Mỹ, Anh, Pháp, Đức</p></div>
        <div><b>Đường biển</b><p>Trung Quốc, Đài Loan, châu Âu, Nam Á, Đông Nam Á, Mỹ</p></div>
        <div><b>Đường bộ</b><p>Lào, Campuchia, Trung Quốc</p></div>
      </div>
    </div>
  </div>
</div></section>

<section class="alt"><div class="wrap">
  <div class="eyebrow">Công cụ miễn phí</div><h2>Tự tính trước khi hỏi giá</h2>
  <div class="grid g3" style="margin-top:20px">
    <a class="icon-card card" href="#/cong-cu?tab=cbm"><div class="cb"><div class="ic">📐</div><h3>Tính CBM và cân tính cước</h3><p>Nhập kích thước, số kiện: ra thể tích, cân thể tích hàng air và W/M hàng lẻ.</p><span class="more">Mở công cụ →</span></div></a>
    <a class="icon-card card" href="#/cong-cu?tab=cont"><div class="cb"><div class="ic">📦</div><h3>Chọn cỡ container</h3><p>Hàng của anh chị vừa 20', 40' hay 40' cao? Xem bảng kích thước và tải trọng.</p><span class="more">Mở công cụ →</span></div></a>
    <a class="icon-card card" href="#/cong-cu?tab=tra-cuu"><div class="cb"><div class="ic">🔎</div><h3>Tra cứu container</h3><p>Gõ số container, web nhận ra hãng tàu và mở trang tra cứu của hãng.</p><span class="more">Mở công cụ →</span></div></a>
  </div>
</div></section>

<section><div class="wrap">
  <div class="eyebrow">Đối tác hãng tàu</div><h2>Làm việc với các hãng tàu lớn</h2>
  <div class="logos" style="margin-top:18px">${LOGO.map(l=>`<figure><img src="${anh(l[0])}" alt="${l[1]}" loading="lazy"><figcaption>${l[1]}</figcaption></figure>`).join("")}</div>
</div></section>

<section class="alt"><div class="wrap">
  <div class="eyebrow">Câu hỏi thường gặp</div><h2>Khách hàng hay hỏi</h2>
  <div style="margin-top:18px">${FAQ.slice(0,6).map(f=>`<details><summary>${f[0]}</summary><div class="ans">${f[1]}</div></details>`).join("")}</div>
  <div class="cta3"><a href="#/hoi-dap" class="btn btn-blue">Xem tất cả câu hỏi</a><button type="button" class="btn btn-line" onclick="tlMo(true)">💬 Hỏi trợ lý Ocean</button></div>
</div></section>

<section><div class="wrap">${bangCTA()}</div></section>`;

function banDo(){
  // sơ đồ dọc Việt Nam (không theo tỉ lệ), chấm theo vĩ độ
  const pts=[["Hà Nội",21.03,150,true,"L"],["Hải Phòng",20.85,192,true,"R"],["Đà Nẵng",16.05,205,true,"L"],["Quy Nhơn",13.78,225,false,"L"],["Nha Trang",12.24,228,false,"L"],["TP.HCM",10.78,170,true,"R"]];
  const y=lat=>40+(23.4-lat)*30;
  return `<div class="vnmap"><svg viewBox="0 0 300 470" role="img" aria-label="Sơ đồ văn phòng và trung tâm logistics của Ocean tại Việt Nam">
   <path d="M120 30 C170 30 205 60 190 95 C175 120 150 140 165 175 C185 215 210 225 222 260 C235 300 236 340 220 375 C205 405 180 425 150 440" fill="none" stroke="#9cc3e6" stroke-width="22" stroke-linecap="round" opacity=".55"/>
   ${pts.map(p=>`<g><circle cx="${p[2]}" cy="${y(p[1])}" r="${p[3]?9:6}" fill="${p[3]?"#DB261A":"#0292DE"}" stroke="#fff" stroke-width="3"/><text x="${p[2]+(p[4]==="L"?-14:14)}" y="${y(p[1])+(p[0]==="Hà Nội"?-6:p[0]==="Hải Phòng"?12:5)}" font-size="14" font-weight="700" fill="#062B4F" text-anchor="${p[4]==="L"?"end":"start"}">${p[0]}</text></g>`).join("")}
   <g font-size="12" fill="#4A5866"><circle cx="22" cy="448" r="6" fill="#DB261A"/><text x="34" y="452">Văn phòng</text><circle cx="120" cy="448" r="5" fill="#0292DE"/><text x="130" y="452">Trung tâm logistics</text></g>
  </svg><p class="note" style="margin:4px 8px">Sơ đồ minh họa, không theo tỉ lệ.</p></div>`;
}

TRANG["dich-vu"] = ()=>phead("Dịch vụ","Dịch vụ của Ocean","Tám dịch vụ, dùng riêng hoặc trọn gói.","dich-vu-container.jpg")+
 `<section><div class="wrap"><div class="grid g4">${DV.map(theDV).join("")}</div></div></section><section class="alt"><div class="wrap">${bangCTA()}</div></section>`;

TRANG["dv"] = slug=>{
  const d=DV.find(x=>x.s===slug); if(!d) return TRANG["404"]();
  let them="";
  if(d.hang) them+=`<h2>Hãng bay đối tác</h2><div class="pills">${d.hang.map(h=>`<span>${h}</span>`).join("")}</div>`;
  if(d.tuyen) them+=`<h2>Tuyến bay đi nhiều</h2><div class="tbl-wrap"><table><tr><th>Nước</th><th>Sân bay</th></tr>${d.tuyen.map(t=>`<tr><td>${t[0]}</td><td class="mono">${t[1]}</td></tr>`).join("")}</table></div>`;
  if(d.cang) them+=`<h2>Cảng đến thường đi</h2><div class="routes">${d.cang.map(c=>`<div><b>${c[0]}</b><p>${c[1]}</p></div>`).join("")}</div>`;
  if(d.them) them+=`<p>${d.them}</p>`;
  const mode = {"hang-khong":"air","duong-bien":"bien-fcl","xuyen-bien-gioi":"bien-gioi","noi-dia":"noi-dia","hai-quan":"hai-quan","kho-bai":"kho"}[d.s]||"bien-fcl";
  return phead(`<a href="#/dich-vu">Dịch vụ</a> › ${esc(d.ten)}`,esc(d.ten),esc(d.ngan),d.anh)+
  `<section><div class="wrap content-grid"><article class="prose">
    ${d.chuLuc?'<span class="tag">Dịch vụ chủ lực</span>':''}
    <p class="lead" style="margin-top:10px">${esc(d.mo)}</p>
    <h2>Ocean làm gì cho anh chị</h2><ul class="checks">${d.pham.map(p=>`<li>${esc(p)}</li>`).join("")}</ul>
    ${them}
    <h2>Cách làm việc</h2>
    <div class="steps" style="grid-template-columns:repeat(4,1fr)">${[["Gửi yêu cầu","Tuyến, loại hàng, khối lượng, ngày sẵn sàng"],["Nhận báo giá","Ocean đưa phương án và giá theo lô hàng"],["Xác nhận","Đặt chỗ, chuẩn bị chứng từ"],["Theo dõi tới nơi","Ocean báo tình trạng tới khi giao xong"]].map((s,i)=>`<div class="step ${i?"":"lead-step"}"><b>${s[0]}</b>${s[1]}</div>`).join("")}</div>
    <h2>Giá phụ thuộc vào đâu</h2>
    <p>Tuyến đi – đến, loại hàng (thường, nguy hiểm, lạnh, quá khổ), khối lượng và thể tích, điều kiện giao hàng (Incoterms), mùa cao điểm và lịch tàu/chuyến bay. <a href="#/cong-cu?tab=cbm">Tự tính thể tích và cân tính cước →</a></p>
    <div style="margin-top:28px">${bangCTA("Hỏi giá "+d.ten.toLowerCase(),"Gửi thông tin lô hàng, Ocean báo lại theo đúng lô.")}</div>
  </article>
  <aside class="side">
    <div class="box"><h4>Dịch vụ khác</h4><ul>${DV.map(x=>`<li><a href="#/dv/${x.s}" class="${x.s===d.s?"on":""}">${esc(x.ten)}</a></li>`).join("")}</ul></div>
    <div class="box"><h4>Cần báo giá?</h4><p class="note">Trả lời 3 bước ngắn, gửi qua Zalo hoặc email.</p><a href="#/bao-gia?mode=${mode}" class="btn btn-red" style="width:100%;text-align:center">Nhận báo giá</a><p class="note" style="margin-top:10px">${GIO}</p></div>
  </aside></div></section>`;
};
TRANG["xuyen-bien-gioi"] = ()=>TRANG["dv"]("xuyen-bien-gioi");

TRANG["cong-cu"] = (_,q)=>{
  const tab=q.get("tab")||"cbm";
  return phead("Công cụ","Công cụ xuất nhập khẩu","Tự tính thể tích, cân tính cước, chọn cỡ container, tra cứu container. Tính ngay trên máy, không gửi dữ liệu đi đâu.","dich-vu-chi-tiet-dich-vu.jpg")+
  `<section><div class="wrap">
   <div class="tabs" role="tablist">${[["cbm","📐 CBM & cân tính cước"],["cont","📦 Cỡ container"],["tra-cuu","🔎 Tra cứu container"]].map(t=>`<button data-tab="${t[0]}" class="${t[0]===tab?"on":""}">${t[1]}</button>`).join("")}</div>
   <div id="tool-cbm" class="tool" ${tab!=="cbm"?"hidden":""}>
     <h3>Tính thể tích (CBM) và cân tính cước</h3><p class="note">Mỗi dòng là một loại kiện. Kích thước tính bằng cm, cân bằng kg mỗi kiện. Dùng dấu phẩy hay chấm đều được.</p>
     <div class="pk-row note"><b>Dài (cm)</b><b>Rộng (cm)</b><b>Cao (cm)</b><b>Kg/kiện</b><b>Số kiện</b><span></span></div>
     <div id="pk"></div>
     <button class="btn btn-line" id="pk-them" type="button">+ Thêm loại kiện</button>
     <div class="res" id="pk-kq"></div>
     <div class="formula">CBM = dài × rộng × cao (m) × số kiện · Cân thể tích air = D×R×C (cm) ÷ 6.000 · Chuyển phát nhanh ÷ 5.000 · Hàng lẻ biển tính W/M = số lớn hơn giữa CBM và tấn</div>
   </div>
   <div id="tool-cont" class="tool" ${tab!=="cont"?"hidden":""}>
     <h3>Kích thước container thường dùng</h3>
     <div class="tbl-wrap"><table><tr><th>Loại</th><th>Lòng cont D × R × C (m)</th><th>Thể tích (CBM)</th><th>Xếp thực tế (CBM)</th><th>Tải hàng tối đa (tấn)</th></tr>${CONT.map(c=>`<tr>${c.map((x,i)=>`<td${i?' class="mono"':""}>${x}</td>`).join("")}</tr>`).join("")}</table></div>
     <p class="note">Số liệu tham khảo, khác nhau theo hãng và đời container. Tải trọng thực còn tùy giới hạn đường bộ.</p>
     <label class="f" for="ct-cbm">Hàng của anh chị bao nhiêu CBM?</label>
     <div class="row2"><input id="ct-cbm" type="text" inputmode="decimal" placeholder="VD: 30"><input id="ct-tan" type="text" inputmode="decimal" placeholder="Tổng tấn, VD: 12"></div>
     <div class="res" id="ct-kq">Nhập thể tích để xem gợi ý.</div>
   </div>
   <div id="tool-tra-cuu" class="tool" ${tab!=="tra-cuu"?"hidden":""}>
     <h3>Tra cứu container</h3><p class="note">Gõ số container (4 chữ + 7 số, VD: MSKU1234565). Web nhận ra hãng tàu theo 4 chữ đầu và mở trang tra cứu của hãng.</p>
     <div class="row2"><input id="tc-so" class="mono" type="text" placeholder="MSKU1234565" maxlength="11" autocomplete="off"><button class="btn btn-blue" id="tc-nut" type="button">Tra cứu</button></div>
     <div class="res" id="tc-kq">Chưa có số container.</div>
     <p class="note">Số vận đơn của Ocean hoặc mã hãng khác: gửi cho chuyên viên qua <a data-cfg="zalo">Zalo</a> để được báo tình trạng.</p>
   </div>
  </div></section><section class="alt"><div class="wrap">${bangCTA()}</div></section>`;
};

TRANG["kien-thuc"] = ()=>phead("Kiến thức","Kiến thức xuất nhập khẩu","Những điều nên biết trước khi gửi hàng: điều kiện Incoterms, cách tính cước, vận đơn, câu hỏi thường gặp.","van-tai-duong-bien.jpg")+
 `<section><div class="wrap prose">
   <h2>Incoterms 2020 – ai lo phần nào?</h2>
   <p>Incoterms quy định người bán và người mua chia nhau chi phí, rủi ro và thủ tục ở đâu. Ghi rõ trong hợp đồng và báo cho Ocean khi hỏi giá.</p>
   <div class="tbl-wrap"><table><tr><th>Mã</th><th>Tên</th><th>Dùng cho</th><th>Ý chính</th></tr>${INCO.map(r=>`<tr><td class="mono"><b>${r[0]}</b></td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td></tr>`).join("")}</table></div>
   <h2>Vận đơn là gì?</h2>
   <p>Vận đơn (Bill of Lading, B/L) là chứng từ hãng vận tải cấp khi nhận hàng. Nó vừa là biên nhận hàng, vừa là bằng chứng hợp đồng vận chuyển, và với vận đơn gốc còn là chứng từ sở hữu hàng.</p>
   <ul><li><b>Vận đơn gốc (Original B/L):</b> người nhận phải xuất trình bản gốc để lấy hàng.</li><li><b>Vận đơn xuất trình (Surrendered B/L):</b> người gửi nộp lại bản gốc ở nước đi, người nhận lấy hàng không cần bản gốc.</li><li><b>Giấy gửi hàng đường biển (Sea Waybill):</b> không phải chứng từ sở hữu, giao cho đúng người nhận có tên.</li><li><b>Vận đơn chủ (MBL) và vận đơn nhà (HBL):</b> MBL do hãng tàu cấp, HBL do công ty giao nhận như Ocean cấp cho chủ hàng.</li><li><b>Vận đơn hàng không (AWB):</b> MAWB của hãng bay, HAWB của công ty giao nhận.</li></ul>
   <h2>Câu hỏi thường gặp</h2>
   ${FAQ.map(f=>`<details><summary>${f[0]}</summary><div class="ans">${f[1]}</div></details>`).join("")}
 </div></section><section class="alt"><div class="wrap">${bangCTA()}</div></section>`;

TRANG["gioi-thieu"] = ()=>phead("Giới thiệu","Về Ocean International","Công ty TNHH Thương mại Dịch vụ Vận tải Quốc tế Đại Dương","thuyen-lon.jpg")+
 `<section><div class="wrap split">
   <div class="prose">
     <div class="eyebrow">Chúng tôi là ai</div><h2>Công ty giao nhận vận tải, làm trọn mảng logistics</h2>
     <p>Ocean International cung cấp vận tải hàng không, đường biển, đường bộ, đa phương thức và các giải pháp kho bãi. Văn phòng tại TP. Hồ Chí Minh, Hà Nội, Hải Phòng và Đà Nẵng giúp phục vụ khách hàng kịp thời trên cả nước.</p>
     <p>Từ đầu năm 2021, Ocean mở rộng hợp tác với các đối tác trong mạng lưới logistics toàn cầu để làm việc sát hơn với khách hàng ở những khu vực có nhu cầu cao.</p>
     <p>Đội ngũ có trình độ và kinh nghiệm ở mọi phương thức giao nhận quốc tế: hàng không, đường biển, đường bộ, xuyên biên giới, mọi loại tờ khai hải quan, hàng nguy hiểm, hàng dễ hỏng và tài sản cố định của nhà đầu tư cần thiết bị chuyên dụng.</p>
     <p>Ocean cam kết lo trọn từ lập kế hoạch vận chuyển, đặt chỗ và điều phối thiết bị, chứng từ, đến mọi yêu cầu đặc biệt của khách hàng.</p>
   </div>
   <img src="${anh("b2.jpg")}" alt="Hoạt động logistics của Ocean" loading="lazy">
 </div></section>
 <section class="alt"><div class="wrap">
   <div class="eyebrow">Tầm nhìn và giá trị</div><h2>Ba điều Ocean theo đuổi</h2>
   <div class="grid g3" style="margin-top:18px">
     <div class="icon-card"><div class="ic">🎯</div><h3>Hướng về khách hàng</h3><p>Nghĩ điều khách hàng nghĩ.</p></div>
     <div class="icon-card"><div class="ic">🚀</div><h3>Tập trung phát triển</h3><p>Tinh thần khởi nghiệp và sáng tạo.</p></div>
     <div class="icon-card"><div class="ic">🤝</div><h3>Cùng có lợi</h3><p>Văn hóa đôi bên cùng thắng (win – win).</p></div>
   </div>
 </div></section>
 <div class="stats"><div class="wrap"><div><b>15+</b><span>năm kinh nghiệm</span></div><div><b>2.100+</b><span>khách hàng</span></div><div><b>4.000+</b><span>dự án</span></div><div><b>160+</b><span>đối tác, 45 quốc gia</span></div></div></div>
 <section><div class="wrap">${bangCTA()}</div></section>`;

TRANG["lien-he"] = ()=>phead("Liên hệ","Liên hệ Ocean International",GIO,"thuyen-lon.jpg")+
 `<section><div class="wrap">
   <div class="grid g3">
     <div class="icon-card"><div class="ic">☎</div><h3>Hotline</h3><p><a data-cfg="tel">Hotline</a></p></div>
     <div class="icon-card"><div class="ic">💬</div><h3>Zalo / WhatsApp</h3><p><a data-cfg="zalo">Nhắn Zalo</a> · <a data-cfg="wa">WhatsApp</a></p></div>
     <div class="icon-card"><div class="ic">✉️</div><h3>Email</h3><p><a data-cfg="mail">Email</a></p></div>
   </div>
   <h2 style="margin-top:40px">Văn phòng</h2>
   <div class="grid g2">${VP.map(v=>`<div class="office"><h3>${v.ten}</h3><p>${esc(v.dc)}</p><p class="note">${GIO}</p></div>`).join("")}</div>
   <div style="margin-top:36px">${bangCTA("Cần báo giá?","Trả lời 3 bước ngắn, gửi qua Zalo hoặc email.")}</div>
 </div></section>`;

TRANG["thanh-toan"] = ()=>phead("Phương thức thanh toán","Phương thức thanh toán","","thuyen-lon.jpg")+
 `<section><div class="wrap prose">
   <h2>1. Tiền mặt</h2><p><b>Tại văn phòng:</b> Phòng 1.5 Cao ốc Cửu Long, 351/31 Nơ Trang Long, Bình Thạnh, TP. Hồ Chí Minh.</p><p><b>Thu tận nơi:</b> chỉ áp dụng cho khách trong nội thành TP. Hồ Chí Minh.</p>
   <h2>2. Chuyển khoản</h2><p>Chuyển tại bất kỳ ngân hàng nào, không cần có tài khoản.</p>
   <table><tr><th>Chủ tài khoản</th><td>CÔNG TY TNHH THƯƠNG MẠI DỊCH VỤ VẬN TẢI QUỐC TẾ ĐẠI DƯƠNG</td></tr><tr><th>Số tài khoản</th><td class="mono">${CFG.taiKhoan?esc(CFG.taiKhoan):'<span class="note">(điền trong cấu hình)</span>'}</td></tr><tr><th>Ngân hàng</th><td>ACB – Ngân hàng TMCP Á Châu, chi nhánh Đông Sài Gòn</td></tr></table>
 </div></section>`;

TRANG["bao-mat"] = ()=>phead("Bảo mật thông tin","Chính sách bảo mật thông tin","","thuyen-lon.jpg")+
 `<section><div class="wrap prose">
  <h2>1. Thu thập thông tin gì</h2><p>Khi anh chị liên hệ hoặc đăng ký dịch vụ: họ tên, địa chỉ, điện thoại, email; và thông tin lô hàng (tên hàng, số lượng, thời gian và nơi giao). Ocean không bán, không chia sẻ, không trao đổi thông tin cá nhân của khách cho bên thứ ba.</p>
  <h2>2. Dùng để làm gì</h2><ul><li>Hỗ trợ khách hàng, báo giá và thực hiện dịch vụ</li><li>Gửi thông tin liên quan đến dịch vụ</li><li>Gửi tin dịch vụ mới, sự kiện, tuyển dụng nếu anh chị đăng ký nhận email</li><li>Xác nhận và thực hiện giao dịch thanh toán</li></ul>
  <h2>3. Lưu bao lâu</h2><p>Ocean chỉ xóa dữ liệu khi khách yêu cầu qua email của công ty.</p>
  <h2>4. Ai được xem</h2><p>Công ty TNHH Thương mại Dịch vụ Vận tải Quốc tế Đại Dương, và đối tác đã ký hợp đồng thực hiện một phần dịch vụ, chỉ trong phạm vi hợp đồng.</p>
  <h2>5. Đơn vị quản lý thông tin</h2><p>Phòng 1.5 Cao ốc Cửu Long, 351/31 Nơ Trang Long, Bình Thạnh, TP. Hồ Chí Minh · <a data-cfg="tel">Hotline</a> · <a data-cfg="mail">Email</a></p>
  <h2>6. Xem và sửa dữ liệu của mình</h2><p>Liên hệ hotline hoặc email ở trên để yêu cầu sửa hay xóa thông tin cá nhân.</p>
  <h2>7. Khiếu nại</h2><p>Ocean chỉ dùng thông tin để nâng chất lượng dịch vụ, giải quyết tranh chấp, khiếu nại, hoặc khi cơ quan pháp luật yêu cầu. Nếu thấy thông tin bị dùng sai mục đích, vui lòng báo qua hotline hoặc email.</p>
 </div></section>`;

TRANG["bao-gia"] = (_,q)=>phead("Nhận báo giá","Nhận báo giá trong 3 bước","Web không lưu và không gửi dữ liệu đi đâu. Bước cuối, anh chị bấm gửi qua Zalo hoặc email.","dich-vu-container.jpg")+
 `<section><div class="wrap"><form class="wiz" id="wiz" novalidate>
   <div class="wiz-steps"><span class="on"></span><span></span><span></span></div>
   <div data-b="1">
     <h3>1. Gửi hàng kiểu gì?</h3>
     <div class="modes" style="grid-template-columns:repeat(2,1fr)">
       ${[["bien-fcl","🚢 Biển – nguyên container"],["bien-lcl","📦 Biển – hàng lẻ"],["air","✈️ Hàng không"],["bien-gioi","🚛 Xuyên biên giới"],["noi-dia","🛣️ Nội địa"],["hai-quan","🧾 Chỉ làm hải quan"],["kho","🏬 Kho bãi"],["chua-biet","❓ Chưa biết, cần tư vấn"]].map(m=>`<label><input type="radio" name="mode" value="${m[0]}" ${m[0]===(q.get("mode")||"bien-fcl")?"checked":""}> ${m[1]}</label>`).join("")}
     </div>
     <div class="row2"><div><label class="f" for="w-di">Đi từ (thành phố/cảng) *</label><input id="w-di" type="text" value="${esc(q.get("di")||"")}"></div><div><label class="f" for="w-den">Đến (thành phố/cảng) *</label><input id="w-den" type="text" value="${esc(q.get("den")||"")}"></div></div>
   </div>
   <div data-b="2" hidden>
     <h3>2. Hàng hóa</h3>
     <label class="f" for="w-hang">Tên hàng *</label><input id="w-hang" type="text" placeholder="VD: đồ gỗ nội thất, cà phê nhân, linh kiện điện tử">
     <div class="row2">
       <div><label class="f" for="w-kl">Khối lượng / số container *</label><input id="w-kl" type="text" placeholder="VD: 2 × 40HC, hoặc 3,5 CBM / 1.200 kg"></div>
       <div><label class="f" for="w-inco">Điều kiện giao hàng</label><select id="w-inco"><option value="">Chưa rõ</option>${INCO.map(i=>`<option>${i[0]}</option>`).join("")}</select></div>
     </div>
     <div class="row2">
       <div><label class="f" for="w-ngay">Ngày hàng sẵn sàng</label><input id="w-ngay" type="date"></div>
       <div><label class="f" for="w-loai">Loại hàng đặc biệt</label><select id="w-loai"><option value="">Hàng thường</option><option>Hàng nguy hiểm</option><option>Hàng lạnh / dễ hỏng</option><option>Quá khổ / siêu trọng</option><option>Hàng dự án</option></select></div>
     </div>
     <label class="f" for="w-ghi">Ghi chú thêm</label><textarea id="w-ghi" rows="2" placeholder="VD: cần lấy hàng tại kho Bình Dương, cần mua bảo hiểm"></textarea>
   </div>
   <div data-b="3" hidden>
     <h3>3. Liên hệ của anh chị</h3>
     <div class="row2"><div><label class="f" for="w-ten">Họ tên *</label><input id="w-ten" type="text" autocomplete="name"></div><div><label class="f" for="w-cty">Công ty</label><input id="w-cty" type="text" autocomplete="organization"></div></div>
     <label class="f" for="w-lh">Điện thoại hoặc email *</label><input id="w-lh" type="text" autocomplete="tel">
     <label class="f">Nội dung sẽ gửi</label><div class="msg-preview" id="w-xem"></div>
     <div class="cta3"><button type="button" class="btn btn-blue" id="w-zalo">Chép nội dung &amp; mở Zalo</button><button type="button" class="btn btn-red" id="w-mail">Gửi qua email</button><button type="button" class="btn btn-line" id="w-chep">Chỉ chép nội dung</button></div>
     <p class="note" id="w-tb"></p>
   </div>
   <div class="err" id="w-loi"></div>
   <div class="wiz-nav"><button type="button" class="btn btn-line" id="w-lui" hidden>← Quay lại</button><button type="button" class="btn btn-red" id="w-tiep">Tiếp →</button></div>
 </form></div></section>`;

TRANG["404"] = ()=>phead("Không tìm thấy","Không tìm thấy trang","<a href='#/' style='color:#fff'>Về trang chủ</a>");

/* ---------- gắn sự kiện sau khi vẽ ---------- */
function ganCbm(){
  const box=$("#pk"); if(!box) return;
  const them=(v=["","","","","1"])=>{
    const r=document.createElement("div"); r.className="pk-row";
    r.innerHTML=["Dài","Rộng","Cao","Kg","Số kiện"].map((n,i)=>`<input type="text" inputmode="decimal" aria-label="${n}" value="${v[i]}" placeholder="${["120","80","100","250","1"][i]}">`).join("")+`<button type="button" aria-label="Xóa dòng">×</button>`;
    r.querySelector("button").onclick=()=>{r.remove();tinh();};
    box.appendChild(r);
  };
  const tinh=()=>{
    let cbm=0,kg=0,kien=0,loi=false;
    box.querySelectorAll(".pk-row").forEach(r=>{
      const v=[...r.querySelectorAll("input")].map(i=>docSo(i.value));
      if(v.slice(0,5).every(x=>isNaN(x))) return;
      if(v.slice(0,3).some(x=>!(x>0))||!(v[4]>0)||(!isNaN(v[3])&&v[3]<0)||!Number.isInteger(v[4])){loi=true;return;}
      cbm+=v[0]*v[1]*v[2]/1e6*v[4]; kg+=(isNaN(v[3])?0:v[3])*v[4]; kien+=v[4];
    });
    const kq=$("#pk-kq");
    if(loi){kq.innerHTML='<span style="color:var(--red)">Có ô chưa đúng: kích thước phải lớn hơn 0, số kiện là số nguyên.</span>';return;}
    if(!kien){kq.textContent="Nhập kích thước để xem kết quả.";return;}
    const air=cbm*1e6/6000, exp=cbm*1e6/5000, wm=Math.max(cbm,kg/1000);
    kq.innerHTML=`Tổng <b>${so(kien,0)}</b> kiện · thể tích <b>${so(cbm,3)} CBM</b> · cân thực <b>${so(kg,1)} kg</b><br>
      ✈️ Hàng không tính cước: <b>${so(Math.max(kg,air),1)} kg</b> <span class="note">(cân thể tích ${so(air,1)} kg)</span><br>
      📮 Chuyển phát nhanh: <b>${so(Math.max(kg,exp),1)} kg</b><br>
      🚢 Hàng lẻ đường biển (W/M): <b>${so(wm,3)}</b> ${cbm>=kg/1000?"CBM":"tấn"}<br>
      📦 ${cbm>25?`Gần ${so(cbm/58,1)} cont 40' – nên hỏi giá nguyên container.`:"Đi hàng lẻ (LCL) thường lợi hơn ở mức này."}`;
  };
  them(); $("#pk-them").onclick=()=>them(); box.addEventListener("input",tinh); tinh();
  const c=$("#ct-cbm"),t=$("#ct-tan");
  const goiY=()=>{
    const v=docSo(c.value), tan=docSo(t.value), kq=$("#ct-kq");
    if(!(v>0)){kq.textContent="Nhập thể tích để xem gợi ý.";return;}
    let s;
    if(v<=15) s="Thường đi <b>hàng lẻ (LCL)</b> sẽ rẻ hơn nguyên container.";
    else if(v<=28) s="Vừa <b>1 container 20'</b>.";
    else if(v<=58) s="Vừa <b>1 container 40'</b>.";
    else if(v<=68) s="Vừa <b>1 container 40' cao (40HC)</b>.";
    else { const n=Math.ceil(v/68); s=`Cần khoảng <b>${n} container 40HC</b> (hoặc kết hợp 40' và 20').`; }
    if(tan>0 && v<=28 && tan>25) s+=" Lưu ý: hàng nặng, có thể vượt tải 20' khi đi đường bộ – hỏi chuyên viên.";
    kq.innerHTML=s+' <a href="#/bao-gia?mode=bien-fcl">Hỏi giá →</a>';
  };
  c.oninput=t.oninput=goiY;
  const so_=$("#tc-so"),nut=$("#tc-nut");
  const tra=()=>{
    const v=so_.value.toUpperCase().replace(/[^A-Z0-9]/g,""); so_.value=v; const kq=$("#tc-kq");
    if(!v){kq.textContent="Chưa có số container.";return;}
    if(!/^[A-Z]{4}\d{7}$/.test(v)){kq.innerHTML='Số container gồm 4 chữ cái và 7 chữ số, VD: <span class="mono">MSKU1234565</span>.';return;}
    const h=HANG_TAU.find(x=>x[0].test(v));
    if(!h){kq.innerHTML=`Chưa nhận ra hãng của <span class="mono">${v}</span>. Gửi số này cho chuyên viên Ocean qua <a data-cfg="zalo">Zalo</a> để được tra giúp.`;lienKet();return;}
    const url=h[2]+(h[1]==="Maersk"?encodeURIComponent(v):"");
    kq.innerHTML=`Container <span class="mono"><b>${v}</b></span> thuộc hãng <b>${h[1]}</b>. <a href="${url}" target="_blank" rel="noopener">Mở trang tra cứu của ${h[1]} →</a>${h[1]!=="Maersk"?'<br><span class="note">Trang hãng mở ra, dán số container vào ô tra cứu.</span>':""}`;
  };
  nut.onclick=tra; so_.onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();tra();}};
  document.querySelectorAll(".tabs button").forEach(b=>b.onclick=()=>{location.hash="#/cong-cu?tab="+b.dataset.tab;});
}
function ganBaoGia(){
  const f=$("#wiz"); if(!f) return; let b=1;
  const loi=$("#w-loi"); const g=id=>$("#"+id).value.trim();
  const tenMode=()=>f.querySelector("input[name=mode]:checked").parentElement.textContent.trim();
  const noiDung=()=>[
    "YÊU CẦU BÁO GIÁ – OCEAN INTERNATIONAL",
    "Hình thức: "+tenMode(),
    "Tuyến: "+g("w-di")+" → "+g("w-den"),
    "Hàng: "+g("w-hang")+(g("w-loai")?" ("+g("w-loai")+")":""),
    "Khối lượng: "+g("w-kl"),
    g("w-inco")&&("Điều kiện: "+g("w-inco")),
    g("w-ngay")&&("Hàng sẵn sàng: "+g("w-ngay").split("-").reverse().join("/")),
    g("w-ghi")&&("Ghi chú: "+g("w-ghi")),
    "Người hỏi: "+g("w-ten")+(g("w-cty")?" – "+g("w-cty"):""),
    "Liên hệ: "+g("w-lh")
  ].filter(Boolean).join("\n");
  const kiem=()=>{
    const can={1:[["w-di","nơi đi"],["w-den","nơi đến"]],2:[["w-hang","tên hàng"],["w-kl","khối lượng"]],3:[["w-ten","họ tên"],["w-lh","điện thoại hoặc email"]]}[b];
    const thieu=can.filter(c=>!g(c[0]));
    if(thieu.length){loi.textContent="Vui lòng điền: "+thieu.map(c=>c[1]).join(", ")+"."; $("#"+thieu[0][0]).focus(); return false;}
    if(b===3){const lh=g("w-lh"); if(!/@/.test(lh) && lh.replace(/\D/g,"").length<9){loi.textContent="Điện thoại hoặc email chưa đúng."; return false;}}
    loi.textContent=""; return true;
  };
  const ve=()=>{
    f.querySelectorAll("[data-b]").forEach(x=>x.hidden=+x.dataset.b!==b);
    f.querySelectorAll(".wiz-steps span").forEach((s,i)=>s.classList.toggle("on",i<b));
    $("#w-lui").hidden=b===1; $("#w-tiep").hidden=b===3;
    if(b===3) $("#w-xem").textContent=noiDung();
  };
  $("#w-tiep").onclick=()=>{ if(kiem()){b++;ve();window.scrollTo({top:f.offsetTop-90});} };
  $("#w-lui").onclick=()=>{b--;loi.textContent="";ve();};
  f.addEventListener("input",()=>{ if(b===3) $("#w-xem").textContent=noiDung(); });
  const chep=async()=>{ try{await navigator.clipboard.writeText(noiDung());return true;}catch(e){return false;} };
  $("#w-chep").onclick=async()=>{ if(!kiem())return; $("#w-tb").textContent=(await chep())?"Đã chép. Dán vào Zalo, email hay tin nhắn đều được.":"Không chép tự động được, anh chị bôi đen khung trên để chép."; };
  $("#w-zalo").onclick=async()=>{ if(!kiem())return; const ok=await chep();
    if(CFG.zalo){ window.open("https://zalo.me/"+CFG.zalo.replace(/\D/g,""),"_blank","noopener"); $("#w-tb").textContent=ok?"Đã chép nội dung, Zalo đang mở: dán vào khung chat rồi gửi.":"Zalo đang mở: bôi đen khung trên để chép rồi dán vào chat."; }
    else $("#w-tb").textContent="Web chưa điền số Zalo (cấu hình). "+(ok?"Nội dung đã được chép.":""); };
  $("#w-mail").onclick=()=>{ if(!kiem())return;
    if(!CFG.email){$("#w-tb").textContent="Web chưa điền email nhận báo giá (cấu hình).";return;}
    location.href="mailto:"+CFG.email+"?subject="+encodeURIComponent("Yêu cầu báo giá: "+g("w-di")+" → "+g("w-den"))+"&body="+encodeURIComponent(noiDung()); };
  ve();
}
function ganTrangChu(){
  const f=$("#q-nhanh"); if(!f) return;
  f.onsubmit=e=>{e.preventDefault();
    const p=new URLSearchParams({mode:f.querySelector("input[name=mode]:checked").value,di:$("#qn-di").value.trim(),den:$("#qn-den").value.trim()});
    location.hash="#/bao-gia?"+p;};
}

/* ---------- trợ lý hỏi đáp (không AI, không gửi dữ liệu) ---------- */
const KHO = window.KHO_OCEAN || {muc:[],hoi_dap:[]};
function md(s){ // markdown nhẹ, an toàn: **đậm**, "- " gạch đầu dòng, xuống dòng
  const dong=esc(s).split("\n"); let out="", ul=false;
  for(let d of dong){
    d=d.replace(/\*\*(.+?)\*\*/g,"<b>$1</b>");
    if(/^\s*[-•]\s+/.test(d)){ if(!ul){out+="<ul>";ul=true;} out+="<li>"+d.replace(/^\s*[-•]\s+/,"")+"</li>"; }
    else { if(ul){out+="</ul>";ul=false;} if(d.trim()) out+="<p>"+d+"</p>"; }
  }
  return out+(ul?"</ul>":"");
}
function nutHtml(ds){
  const a=(ds||[]).map((n,i)=>n.loai==="zalo"?`<a data-cfg="zalo" class="${i?"phu":""}">${esc(n.nhan||"Nhắn Zalo")}</a>`:`<a href="${esc(n.gia_tri)}" class="${i?"phu":""}">${esc(n.nhan)}</a>`);
  return a.length?`<div class="tl-nut">${a.join("")}</div>`:"";
}
const GOI_Y_DAU = ["Gửi 1 container đi Mỹ hết bao nhiêu?","Hàng lẻ tính cước thế nào?","Tôi chưa xuất khẩu bao giờ, bắt đầu từ đâu?","Gửi hàng đi Campuchia bằng xe tải được không?","Hàng không tính cân thế nào?","Cần giấy tờ gì để làm hải quan?"];
const TL = {than:null, da:false};
function tlThem(html,ai){ const b=document.createElement("div"); b.className="tl-b "+ai; b.innerHTML=html; TL.than.appendChild(b); lienKet(); if(ai==="ocean") b.scrollIntoView({block:"start"}); else TL.than.scrollTop=TL.than.scrollHeight; return b; }
function tlChips(ds){ return `<div class="tl-chips">${ds.map(c=>`<button type="button" data-q="${esc(c)}">${esc(c)}</button>`).join("")}</div>`; }
function tlTraLoi(hd){
  const lq=KHO.hoi_dap.filter(x=>x.muc===hd.muc&&x.id!==hd.id).slice(0,3).map(x=>x.cau_hoi);
  tlThem(`<h5>${esc(hd.cau_hoi)}</h5>${md(hd.tra_loi)}${nutHtml(hd.nut)}${lq.length?`<p class="tl-nho" style="margin-top:10px">Câu liên quan:</p>${tlChips(lq)}`:""}`,"ocean");
}
function tlHoi(cau){
  cau=String(cau||"").trim().slice(0,300); if(!cau) return;
  tlThem(esc(cau),"khach");
  const exact=KHO.hoi_dap.find(x=>x.cau_hoi===cau);
  if(exact) return tlTraLoi(exact);
  const r=window.TroLyCore?TroLyCore.timTraLoi(cau,KHO):{ket_qua:"khong_biet",muc:[]};
  if(r.ket_qua==="khop") return tlTraLoi(r.muc[0].hd);
  if(r.ket_qua==="goi_y" && r.muc.length) return tlThem(`<p>Anh/chị muốn hỏi câu nào dưới đây?</p>${tlChips(r.muc.map(x=>x.hd.cau_hoi))}`,"ocean");
  tlThem(`<p>Câu này trợ lý chưa có câu trả lời soạn sẵn. Anh/chị nhắn thẳng chuyên viên Ocean, hoặc gửi yêu cầu báo giá để được tư vấn đúng lô hàng.</p><div class="tl-nut"><a data-cfg="zalo">Nhắn Zalo</a><a href="#/bao-gia" class="phu">Nhận báo giá</a><a href="#/hoi-dap" class="phu">Xem các câu hỏi</a></div>`,"ocean");
}
function tlMo(m){
  const w=$("#tl"); w.hidden=!m; $("#tl-mo").hidden=m; $("#tl-mo").setAttribute("aria-expanded",m);
  if(m && !TL.da){ TL.da=true; tlThem(`<p>Chào anh/chị, em là trợ lý của Ocean International. Anh/chị cứ gõ câu hỏi về gửi hàng: giá cước, thời gian, giấy tờ, hải quan, hàng lẻ, hàng không, xe đi Lào – Campuchia – Trung Quốc…</p><p class="tl-nho">Trợ lý trả lời theo nội dung soạn sẵn, không lưu và không gửi câu hỏi đi đâu.</p>${tlChips(GOI_Y_DAU)}`,"ocean"); }
  if(m) setTimeout(()=>$("#tl-o").focus(),50);
}
function ganTroLy(){
  TL.than=$("#tl-than");
  $("#tl-mo").onclick=()=>tlMo(true); $("#tl-dong").onclick=()=>tlMo(false);
  $("#tl-go").onsubmit=e=>{e.preventDefault(); const o=$("#tl-o"); tlHoi(o.value); o.value="";};
  TL.than.addEventListener("click",e=>{const b=e.target.closest("button[data-q]"); if(b) tlHoi(b.dataset.q); const a=e.target.closest("a[href^='#/']"); if(a && innerWidth<=620) tlMo(false);});
  document.addEventListener("keydown",e=>{ if(e.key==="Escape" && !$("#tl").hidden) tlMo(false); });
}
TRANG["hoi-dap"] = ()=>phead("Hỏi đáp","Hỏi đáp gửi hàng",`${KHO.hoi_dap.length} câu khách hàng hay hỏi về vận chuyển, hải quan, chứng từ, giá cước. Gõ để tìm, hoặc bấm “Hỏi Ocean” ở góc màn hình.`,"van-tai-duong-bien.jpg")+
 `<section><div class="wrap">
   <input id="hd-tim" class="hd-tim" type="text" placeholder="Tìm câu hỏi, VD: hàng lẻ, C/O form E, phí D/O…" autocomplete="off" aria-label="Tìm câu hỏi">
   <div class="pills" id="hd-muc-nut">${KHO.muc.map(m=>`<span><a href="#hd-${m.id}" style="text-decoration:none">${esc(m.ten)}</a></span>`).join("")}</div>
   <div id="hd-ds">${KHO.muc.map(m=>`<div class="hd-muc" id="hd-${m.id}"><h2>${esc(m.ten)}</h2>${KHO.hoi_dap.filter(h=>h.muc===m.id).map(h=>`<details data-id="${h.id}"><summary>${esc(h.cau_hoi)}</summary><div class="ans">${md(h.tra_loi)}${nutHtml(h.nut)}</div></details>`).join("")}</div>`).join("")}</div>
   <p id="hd-rong" class="note" hidden>Không thấy câu phù hợp. <a href="#/bao-gia">Gửi yêu cầu cho Ocean →</a></p>
 </div></section><section class="alt"><div class="wrap">${bangCTA()}</div></section>`;
function ganHoiDap(){
  const o=$("#hd-tim"); if(!o) return;
  document.querySelectorAll("#hd-muc-nut a").forEach(a=>a.onclick=e=>{e.preventDefault();document.getElementById(a.getAttribute("href").slice(1)).scrollIntoView({behavior:"smooth"});});
  o.oninput=()=>{
    const q=TroLyCore.tachTu(o.value); let n=0;
    document.querySelectorAll("#hd-ds details").forEach(d=>{
      const h=KHO.hoi_dap.find(x=>x.id===d.dataset.id);
      const hay=" "+TroLyCore.tachTu([h.cau_hoi].concat(h.cach_hoi_khac,h.tu_khoa).join(" ")).join(" ")+" ";
      const ok=!q.length||q.every(w=>hay.includes(" "+w)); d.hidden=!ok; if(ok) n++;
    });
    document.querySelectorAll(".hd-muc").forEach(m=>m.hidden=![...m.querySelectorAll("details")].some(d=>!d.hidden));
    $("#hd-rong").hidden=n>0;
  };
}

/* ---------- điều hướng ---------- */
function veTrang(){
  const h=location.hash.replace(/^#\/?/,""); const [duong,qs]=h.split("?"); const q=new URLSearchParams(qs||"");
  const [ten,tham]=duong.split("/");
  const fn=TRANG[ten]||TRANG["404"];
  $("#noi-dung").innerHTML=fn(tham,q);
  document.querySelectorAll(".nav a").forEach(a=>a.classList.toggle("on",a.getAttribute("href")==="#/"+ten||(ten==="dv"&&a.getAttribute("href")==="#/dich-vu")));
  const t=$("#noi-dung h1"); document.title=(t&&ten?t.textContent+" – ":"")+"Ocean International – Vận tải quốc tế, logistics trọn gói";
  $(".nav").classList.remove("open"); $(".menu-btn").setAttribute("aria-expanded","false");
  lienKet(); ganCbm(); ganBaoGia(); ganTrangChu(); ganHoiDap();
  if(!qs || !qs.includes("tab")) window.scrollTo(0,0);
}
$("#ftr-dv").innerHTML=DV.map(d=>`<li><a href="#/dv/${d.s}">${esc(d.ten)}</a></li>`).join("");
$(".menu-btn").onclick=()=>{const n=$(".nav");n.classList.toggle("open");$(".menu-btn").setAttribute("aria-expanded",n.classList.contains("open"));};
window.addEventListener("hashchange",veTrang); ganTroLy(); veTrang();
