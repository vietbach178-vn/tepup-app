/* ============================================================================
   Tepup-app · Demo Multi-Agent — Dữ liệu mẫu (FAKE)
   ----------------------------------------------------------------------------
   Toàn bộ kết quả phân tích ở đây là FAKE, dựng tay khớp với bài mẫu
   "Kể chuyện cho mấy cháu ít hiểu biết" (example.md).

   Khi cắm agent THẬT vào: chỉ cần thay hàm runAnalysis() trong app.js để
   trả về đúng cấu trúc object như SAMPLE bên dưới (paragraphs + analysis).
   ============================================================================ */

/* --- 1. Bài gốc nguyên văn (chia theo đoạn) -------------------------------- */
const PARAGRAPHS = [
  `KỂ CHUYỆN CHO MẤY CHÁU ÍT HIỂU BIẾT`,
  `(bài khá dài)`,
  `Bữa nay Chúa Nhật, nhân việc nghỉ xả hơi giữa buổi, bèn viết vài dòng nói về vụ phân biệt vùng miền.`,
  `Đây là việc mà tui nghĩ là tui phải có đôi lời, vì tui là dân Bắc kỳ chính hiệu, lại ăn cơm, uống nước Nam kỳ suốt gần 47 năm qua, cho nên tự tin là có đôi chút hiểu biết để nói vài điều.`,
  `Vừa rồi có 1 em (/cháu) trai lên mạng chê và mạt sát "dân miền Nam" thậm tệ, khiến cho dân mạng nổi sóng. Cháu đó sai hoàn toàn. Nhưng bài viết này không phải để mắng mỏ hay trách tội cháu trai kia, mà để nói vài điều chính tôi, mắt thấy tai nghe trong vòng gần nửa thế kỷ mà thôi.`,
  `Tôi theo gia đình vô Rạch Giá từ năm 4 tuổi, vào khoảng tháng 10 năm 1980, cái tuổi mà không nhiều đứa bé hiểu chuyện; nhưng tôi, chắc không giống ai, mà đã nhớ những chuyện từ lúc 2 tuổi, đi mẫu giáo trường làng ra sao, lớp có bao nhiêu bạn, hay mặc áo gì đến lớp, đến bây giờ tôi vẫn kể vanh vách.`,
  `À, kể dài dòng vậy chỉ để thấy rằng, tôi "khôn" từ bé, cho nên chú ý, học hỏi được những điều mà ngay cả người lớn cũng bỏ qua. Và thật may mắn, tôi sống ở 1 cộng đồng rất ít người Bắc, cho nên toàn bộ tuổi thơ của tôi được thở trong một bầu không khí phải nói rằng thuần chất Nam bộ. Và cái không khí ấy luôn được "đối chất" hàng ngày với không gian trong gia đình tôi, vốn là 1 gia đình cán bộ ngoài Bắc (được "tăng cường" vào Nam từ 1976) cho nên tôi thấy và so sánh được những điều không phải ai cũng thấy.`,
  `Và tôi học được rất nhiều điều khi bên cạnh nhà tôi là 1 nhà "địa chủ" người Hoa khai khẩn đất Nam kỳ; còn sau lưng là một xóm người Khmer làm nghề đi biển.`,
  `— — —`,
  `… Ba mẹ tui khi vô Nam, được nhà nước cấp cho cái nhà gỗ 28m2 nằm ở góc vườn (chắc hơn 2000m2) của ông "địa chủ" người Hoa. Căn nhà này được coi như nhà hoang, khi người coi vườn tạ thế cách đó vài năm. Thế là nhà nước lấy lại, mang đi cấp cho cha mẹ tui.`,
  `Cần nhớ là đó là những năm 1980s, khi cả nước ăn đói; nhà tui tuy không đến nỗi đói, nhưng ăn cá khô mục và gạo đỏ trộn bông cỏ từ ngày này qua tháng khác. Thật khác với bữa cơm bên nhà ông Tư, nó gần giống như là bữa trong hoàng cung: trên cái bàn cẩn xà cừ là khoảng chục loại canh khác nhau trong các chén nhỏ; có vài món xào, vài món kho, dưa, ăn với 1 chén cơm gạo Thái Lan thơm phức.`,
  `Cũng ở gian bếp đó tui được biết cái chén Gia Long, cái tô Minh Mạng, đôi đũa kim giao mà chỉ có vua chúa mới biết. Tôi cũng được dạy cách cầm đũa hoa sen, cách lấy canh vào chén, cách ngồi ăn, ăn cái gì trước, ăn cái gì sau; đến những chữ Hán đầu đời trong Tam Thiên Tự.`,
  `— — —`,
  `Ở phía sau nhà tui là 1 xóm ghe lưới. Hầu như là người Khmer. Chị Ngọc và bà Sáu nấu ăn ngon không thể tả. Người Khmer nấu ăn ngon lắm. Họ giỏi kinh khủng khi nấu cho 1 "đội quân" (có cả cháu) đến ăn và cùng làm. Mà họ không nấu 1 món, đủ thứ các loại bánh, chè, cháo, gỏi…, món nào cũng ngon; tui sống gần họ gần 15 năm, mà vẫn chưa ăn hết món họ nấu.`,
  `Cho nên DẸP cái tư tưởng con gái miền Tây lười và vụng đi. Ngay như mẹ tui và các cô tui, những người phụ nữ đảm, thì cũng chỉ biết loanh quanh mấy món như gà luộc, xôi gấc, giò chả, miến măng, là… hết bài. Còn họ không chịu cực, không lam lũ hả? Hãy xuống bến cảng mà coi phụ nữ họ cào cá, khiêng, cân, vác mấy cái cần xé 50-70kg, v.v. coi đàn ông miền Bắc mấy người kham nổi? Còn không biết tính toán ư? Hãy xuôi về Tân Châu, Hồng Ngự…, thử coi các bà chủ nhà bè buôn tấn lắc đeo đỏ tay, coi họ tính toán và điều hành công việc ra sao nha.`,
  `Bác ruột tui ở miền Bắc vô chơi. Ông là thợ mộc có tiếng trong làng sau khi phục viên. Mới đầu vào, cũng như những người Bắc ít khi ra khỏi luỹ tre làng, hay chê. Khi thấy ông Sáu với cái búa và bộ đồ mộc cà tàng, bác tui lại chê. Tui bèn dẫn bác tui ra sau nhà, nơi có cái xưởng đóng ghe "tại gia" của ông Sáu Khmer. Nhìn mấy cái ghe (tàu) gỗ 150 tấn với cái máy dầu bự chảng do ông Sáu và mấy người con ông đóng — bác tui kể từ đó không còn chê nữa.`,
  `Tui cũng dẫn bác tui đi coi người ta đào hầm (ao). Thấy cả đám cả người Việt lẫn Khmer đào đất mà đứng ở dưới sâu cả chục mét, quay lưng lại đào và hất… lên trời ra phía sau lưng, cục đất vuông vắn nặng cả 5-7 ký rơi xuống xếp đều tăm táp như mái ngói ở mé ao. Về sau không thấy chê người miền Tây không biết làm lụng chi nữa.`,
  `— — —`,
  `Khép lại cái bài đã quá dài, tui xin kể một câu chuyện. Trên mạng hồi trước, có 1 anh KTS khá nổi tiếng, cũng huỷ kết bạn với tui, vì tui "sửa lưng", nói ảnh là "thánh phán", mới đi miền Nam có năm bữa nửa tháng mà đã dám phán như đúng rồi, rằng "tao còn lạ gì đất Nam kỳ, tao đã từng… ỉ* cả cầu cá vồ nữa cơ!".`,
  `Thưa anh bạn, tui ở xứ này ngót nửa thế kỷ, tập nói ở xứ Nam kỳ, biết ca 6 câu vọng cổ mà không rớt nhịp, biết nghe 1 cái biết dân Mỹ Tho hay Rạch Giá…; mà còn chưa hiểu rõ xứ này — thì anh bạn và những người quen thói mục hạ vô nhân của dân xứ Bắc (tui là dân Bắc nên rành 6 câu) hãy tem tém lại.`,
  `À quên, tui chưa kể về gia đình tui. Hồi tui mới vô Nam, dọn vào căn nhà gỗ, việc đầu tiên là ba tui mua về 1 chiếc… xe cải tiến. Sau giờ làm là vợ chồng con cái hùng hục đẩy ầm ầm chiếc xe cải tiến ấy đi mua cám heo. Nhà tui không có đường đi, vì ở cuối khu vườn cho nên đi nhờ qua cái sân của ông Tư. Cái sân đẹp vậy mà sau 1 thời gian bị chiếc xe cải tiến "cày", thì gạch lát nứt hết.`,
  `14/6/26, Dáo xư Phễu`,
  `— — — P.S. — — —`,
  `Nhiều người cho là Phễu tui xạo, khi nói chỗ tôi đã có tivi màu từ 1980s. Để tui "giải ảo" cho mấy người mục hạ vô nhân:`,
  `1/ Xứ tui ở là Rạch Giá, một thủ phủ nức tiếng phồn hoa của lục tỉnh Nam kỳ. Từ trước 1975 đã là thị xã. Đơn giản là dân RG giàu, trước 75 đã có sân bay (Rạch Sỏi), có rừng, có biển, lại tiếp giáp biên giới nên người dân rất giàu.`,
  `2/ Thị xã Rạch Giá TỪ THỜI VNCH đã có đường điện riêng, bắt thẳng từ nhà máy nhiệt điện Trà Nóc (Cần Thơ), nhằm phục vụ cho đài ra đa quét cả hệ thống biển Tây và Vịnh Thái Lan, cho nên rất hiếm khi bị cúp điện.`,
  `3/ Ti vi màu Nhật bản, loại có 2 cánh đã được Nhật bán rộng rãi ở miền Nam VN từ trước 1975. Năm 1980s tôi ở Rạch Giá, đã thấy TV màu đầy ở các nhà xung quanh chợ Nhà lồng với giàn ăng ten cao có thể bắt trực tiếp đài truyền hình TPHCM.`,
  `4/ Nhà tui, đến năm 1982 đã có ti vi trắng đen (nghĩa địa), nhờ vậy mà xem "Trên từng cây số" không sót tập nào.`,
  `Miền Nam với đầy đủ hạ tầng công nghệ của Mỹ để lại, thì đã đi sớm hơn miền Bắc mấy chục năm. Các vị đừng lấy cặp mắt ếch ngồi đáy giếng mà luận nữa!`,
];

/* --- 2. J1a · Bối cảnh nền (context cards, thẻ 2 tầng) --------------------- */
const CONTEXT = [
  {
    level: "must",
    title: "Drama “phân biệt vùng miền” Bắc–Nam",
    short: "Định kiến vùng miền (Bắc kỳ – Nam kỳ) là chủ đề tranh cãi dai dẳng, định kỳ bùng nổ trên MXH Việt.",
    deep: "Định kiến đi cả hai chiều: người Bắc hay bị gán “khôn lỏi / sĩ diện”, người Nam – miền Tây hay bị gán “lười / vụng / ăn xài, kém học”. Hiểu nền này để thấy bài viết đang đứng ở phe nào và phản ứng lại điều gì.",
  },
  {
    level: "must",
    title: "Sự kiện châm ngòi",
    short: "Bài này là bài PHẢN BIỆN — viết để đáp lại việc “một cháu trai lên mạng mạt sát dân miền Nam” gây bão.",
    deep: "Vì là bài phản ứng, mạch viết mang tính bênh vực một phía (miền Nam/miền Tây). Đây là lý do nên đọc kèm lớp J3 (thiên lệch) — người viết có động cơ chứng minh một chiều.",
  },
  {
    level: "must",
    title: "Cán bộ “tăng cường” vào Nam sau 1975",
    short: "Sau 30/4/1975, nhà nước điều động cán bộ miền Bắc vào Nam xây dựng bộ máy. Gia đình tác giả thuộc diện này (vào 1976).",
    deep: "Vị thế “người Bắc sống giữa người Nam” là nền tảng để tác giả tự nhận có tư cách so sánh hai miền — đồng thời cũng là gốc của lập luận “viện thẩm quyền cá nhân” mà J3 sẽ chỉ ra.",
  },
  {
    level: "should",
    title: "Rạch Giá (Kiên Giang)",
    short: "Đô thị sung túc của miền Tây, là thị xã từ thời VNCH. Toàn bộ lập luận “miền Nam giàu/văn minh sớm” dựa trên RG.",
    deep: "Rạch Giá là một trong những đô thị khá giả nhất Nam Bộ — không nhất thiết đại diện cho cả “miền Tây” hay “miền Nam”. Đây là một mắt xích quan trọng khi đánh giá tính đại diện ở J3.",
  },
  {
    level: "should",
    title: "Kinh tế bao cấp thập niên 1980",
    short: "Giai đoạn khan hiếm, “cả nước ăn đói”. Nền này giải thích vì sao bữa ăn nhà ông Tư được mô tả là khác thường.",
    deep: "Trong bối cảnh chung đều thiếu thốn, một gia đình khá giả nổi bật hơn bình thường — cần thận trọng khi suy ra “cả vùng giàu có” từ một vài hộ.",
  },
  {
    level: "should",
    title: "Người Hoa & người Khmer ở Nam Bộ",
    short: "Người Hoa (khai khẩn, buôn bán) và người Khmer (đi biển, ghe lưới) là thành phần dân cư đặc trưng của miền Tây.",
    deep: "Hai cộng đồng tác giả lấy làm dẫn chứng (“địa chủ” người Hoa + xóm ghe lưới Khmer) là các nhóm có nghề nghiệp/đặc thù riêng, không tự động đại diện cho “người miền Nam” nói chung.",
  },
  {
    level: "should",
    title: "Vượt biên & đi Mỹ định cư (1980s–90s)",
    short: "Làn sóng rời Việt Nam thời hậu chiến. Nhà ông Tư có cháu vượt biên mất tích, cả nhà đi Mỹ năm 1992.",
    deep: "Chi tiết này giải thích nhiều mốc thời gian trong bài và lý do tác giả “được thương như cháu” (giống đứa cháu đích tôn mất tích) — một yếu tố khiến trải nghiệm của tác giả khá đặc biệt, khó tổng quát.",
  },
];

/* --- 3. J1b · Thuật ngữ (tap-để-hiểu) ------------------------------------- */
/* Khớp TẤT CẢ lần xuất hiện trong bài. */
const TERMS = [
  { term: "tăng cường", def: "Việc điều động cán bộ, công chức từ miền Bắc vào miền Nam sau 1975 để xây dựng và vận hành bộ máy nhà nước ở vùng mới tiếp quản." },
  { term: "địa chủ", def: "Người sở hữu nhiều ruộng đất, cho thuê/thuê người làm. Trong cải cách ruộng đất, “địa chủ” là một thành phần giai cấp bị quy định — ở đây tác giả dùng trong ngoặc kép, mang nghĩa “người giàu có, nhiều đất”." },
  { term: "phục viên", def: "Xuất ngũ, rời quân đội trở về đời sống dân sự sau một thời gian phục vụ." },
  { term: "VNCH", def: "Việt Nam Cộng Hòa — chính thể tồn tại ở miền Nam Việt Nam giai đoạn 1955–1975." },
  { term: "vọng cổ", def: "Thể loại bài ca đặc trưng của đờn ca tài tử và cải lương Nam Bộ; “ca 6 câu vọng cổ” là biểu tượng của sự am hiểu văn hóa miền Nam." },
  { term: "xe cải tiến", def: "Loại xe kéo/đẩy tay khung sắt, hai hoặc ba bánh, dùng chở hàng hóa, phổ biến ở nông thôn và thời bao cấp." },
  { term: "nghĩa địa", def: "“Hàng nghĩa địa”: đồ điện tử cũ (thường từ Nhật) đã qua sử dụng/thải loại, được nhập về tân trang rồi bán lại với giá rẻ." },
  { term: "cần xé", def: "Sọt đan bằng tre cỡ lớn, dùng đựng và vận chuyển nông – thủy sản; một cần xé đầy có thể nặng vài chục kg." },
];

/* --- 4. J2 huy hiệu nguồn (enum) ------------------------------------------ */
const BADGE = {
  none:    { icon: "❌", label: "Không dẫn nguồn",        cls: "b-none"   },
  untrace: { icon: "🔍", label: "Nguồn không truy được", cls: "b-untrace" },
  match:   { icon: "✅", label: "Có cơ sở · đối chiếu được", cls: "b-match"  },
  skew:    { icon: "⚠️", label: "Có nguồn · lệch",     cls: "b-skew"   },
  self:    { icon: "🗣️", label: "Tự thuật (không phải claim cần nguồn)", cls: "b-self" },
};

/* --- 5. J1c cây lập luận + J2/J3 theo từng luận cứ ------------------------- */
/* thesis = luận đề; points = luận điểm; mỗi luận cứ (claim) có:
   phrase  : chuỗi KHỚP CHÍNH XÁC trong bài (để highlight inline)
   label   : nhãn ngắn hiển thị ở cây lập luận
   j2      : { status, note }
   j3      : { techniques:[], thuan, nghich }                                   */
const THESIS = {
  phrase: "Cháu đó sai hoàn toàn",
  text: "Miệt thị, phán xét người miền Nam / miền Tây (lười, vụng, lạc hậu) là SAI — tôi đã chứng kiến điều ngược lại suốt gần nửa thế kỷ sống giữa họ.",
};

const POINTS = [
  {
    id: "P1",
    label: "Phụ nữ miền Tây giỏi giang, đảm đang (không lười/vụng)",
    desc: "Phản bác định kiến “con gái miền Tây lười, vụng”. Tác giả dẫn các phụ nữ Khmer/Hoa quanh mình làm phản chứng.",
    phrase: "DẸP cái tư tưởng con gái miền Tây lười và vụng đi",
    claims: [
      {
        id: "c1",
        phrase: "Họ giỏi kinh khủng khi nấu cho 1 \"đội quân\"",
        label: "Phụ nữ Khmer nấu vô số món ngon, nuôi cả “đội quân”",
        j2: { status: "none", note: "Giai thoại cá nhân về nhà bà Sáu / chị Ngọc. Không có số liệu, khảo sát hay nguồn ngoài nào." },
        j3: {
          techniques: ["Giai thoại đơn lẻ", "Quy nạp vội"],
          thuan: "Tác giả trực tiếp chứng kiến một gia đình Khmer phụ nữ nấu ăn cực giỏi trong 15 năm.",
          nghich: "Một (vài) gia đình giỏi không chứng minh “phụ nữ miền Tây” nói chung giỏi. Vùng nào cũng có người khéo và người vụng — bài không nêu trường hợp ngược lại.",
        },
      },
      {
        id: "c2",
        phrase: "phụ nữ họ cào cá, khiêng, cân, vác mấy cái cần xé 50-70kg",
        label: "Phụ nữ cảng cá cào cá, vác cần xé 50–70kg",
        j2: { status: "none", note: "Quan sát cá nhân tại bến cảng. Không có nguồn/số liệu về sức lao động." },
        j3: {
          techniques: ["So sánh khập khiễng", "Ngôn từ tải cảm xúc"],
          thuan: "Lao động cảng cá ở miền Tây thực sự nặng nhọc — quan sát có cơ sở.",
          nghich: "So “nữ lao động cảng miền Tây” với “đàn ông miền Bắc” là so hai nhóm chọn lọc, lệch tiêu chí; không nói lên đặc tính chung của cả miền.",
        },
      },
      {
        id: "c3",
        phrase: "coi các bà chủ nhà bè buôn tấn lắc đeo đỏ tay",
        label: "Các bà chủ nhà bè Tân Châu/Hồng Ngự buôn bán, tính toán giỏi",
        j2: { status: "untrace", note: "Mô tả truyền miệng về vùng Tân Châu / Hồng Ngự, không dẫn nguồn cụ thể, không truy được." },
        j3: {
          techniques: ["Giai thoại đơn lẻ", "Cherry-pick"],
          thuan: "Vùng biên buôn bán sầm uất có thật, có những người kinh doanh giỏi.",
          nghich: "Chọn đúng nhóm thương nhân thành đạt để minh họa, bỏ qua phần còn lại — mẫu thuận chiều.",
        },
      },
    ],
  },
  {
    id: "P2",
    label: "Đàn ông/người miền Tây làm lụng giỏi, khéo tay",
    desc: "Phản bác “người miền Tây không biết làm lụng” bằng các nghề thủ công nặng và khéo (đóng ghe gỗ, đào hầm).",
    phrase: "Về sau không thấy chê người miền Tây không biết làm lụng chi nữa",
    claims: [
      {
        id: "c4",
        phrase: "Nhìn mấy cái ghe (tàu) gỗ 150 tấn",
        label: "Ông Sáu Khmer đóng ghe gỗ 150 tấn → ông bác hết chê",
        j2: { status: "none", note: "Giai thoại về ông Sáu. Không có nguồn xác nhận quy mô/sự việc." },
        j3: {
          techniques: ["Giai thoại đơn lẻ"],
          thuan: "Nghề đóng ghe gỗ lớn ở miền Tây là có thật và đòi hỏi tay nghề cao.",
          nghich: "Một người thợ giỏi không suy ra “người miền Tây” giỏi; phản ứng “hết chê” của ông bác là phản ứng một cá nhân.",
        },
      },
      {
        id: "c5",
        phrase: "cục đất vuông vắn nặng cả 5-7 ký rơi xuống xếp đều tăm táp",
        label: "Đào hầm sâu chục mét, hất đất xếp đều tăm tắp",
        j2: { status: "none", note: "Mô tả quan sát cá nhân, không nguồn." },
        j3: {
          techniques: ["Giai thoại đơn lẻ", "Quy nạp vội"],
          thuan: "Kỹ năng lao động thủ công điêu luyện, đáng nể — quan sát sống động.",
          nghich: "Vẫn là quan sát một nhóm tại một thời điểm; không đủ để khái quát cho cả vùng.",
        },
      },
    ],
  },
  {
    id: "P3",
    label: "Nhà ông Tư: nền nếp, gia giáo (miền Nam có chiều sâu văn hóa)",
    desc: "Cho thấy miền Nam có chiều sâu văn hóa, nền nếp, qua gia đình “địa chủ” người Hoa mà tác giả sống cùng.",
    claims: [
      {
        id: "c6",
        phrase: "nó gần giống như là bữa trong hoàng cung",
        label: "Bữa ăn nhà ông Tư “như trong hoàng cung”, dạy đủ lễ nghi",
        j2: { status: "none", note: "Hồi ức cá nhân thời thơ ấu (từ ~4 tuổi). Không nguồn; độ chính xác phụ thuộc trí nhớ." },
        j3: {
          techniques: ["Cherry-pick", "Ngôn từ tải cảm xúc", "Quy nạp vội"],
          thuan: "Có những gia đình Nam Bộ rất nền nếp, gia phong — điều này có thật.",
          nghich: "Chọn đúng GIA ĐÌNH GIÀU CÓ BẬC NHẤT vùng (“địa chủ”) làm đại diện cho “miền Nam” là mẫu cực đoan; “hoàng cung” là ngôn từ phóng đại.",
        },
      },
    ],
  },
  {
    id: "P4",
    label: "Miền Nam có hạ tầng/văn minh sớm hơn",
    desc: "Lập luận miền Nam có hạ tầng/văn minh sớm hơn (điện, sân bay, TV màu). Phần này có vài luận cứ kiểm chứng được.",
    phrase: "Miền Nam với đầy đủ hạ tầng công nghệ của Mỹ để lại, thì đã đi sớm hơn miền Bắc mấy chục năm",
    claims: [
      {
        id: "c7",
        phrase: "Ti vi màu Nhật bản, loại có 2 cánh đã được Nhật bán rộng rãi ở miền Nam VN từ trước 1975",
        label: "TV màu Nhật bán ở miền Nam từ trước 1975",
        j2: { status: "match", note: "Có cơ sở lịch sử: hàng điện tử Nhật (gồm TV màu) có mặt ở miền Nam trước 1975. TUY NHIÊN mức độ “bán rộng rãi” / “đầy” là quan sát cá nhân, chưa có số liệu phổ cập." },
        j3: {
          techniques: ["Khái quát hóa quá mức"],
          thuan: "Sự hiện diện của TV màu trước 75 ở đô thị miền Nam là kiểm chứng được.",
          nghich: "Từ “một số nhà ở Rạch Giá có TV màu” suy ra “miền Nam đi trước miền Bắc mấy chục năm” là bước nhảy logic rất xa.",
        },
      },
      {
        id: "c8",
        phrase: "trước 75 đã có sân bay (Rạch Sỏi), có rừng, có biển",
        label: "Rạch Giá có sân bay Rạch Sỏi trước 1975",
        j2: { status: "match", note: "Sân bay Rạch Sỏi là có thật và hoạt động trước 1975 — đối chiếu được." },
        j3: {
          techniques: ["Mẫu không đại diện"],
          thuan: "Rạch Giá đúng là đô thị có hạ tầng tốt thời đó.",
          nghich: "Rạch Giá là đô thị khá giả bậc nhất — không đại diện cho “miền Tây” hay “miền Nam” nói chung.",
        },
      },
      {
        id: "c8b",
        phrase: "bắt thẳng từ nhà máy nhiệt điện Trà Nóc",
        label: "Điện riêng từ nhiệt điện Trà Nóc “từ thời VNCH”",
        j2: { status: "skew", note: "Có dấu hiệu lệch mốc thời gian: nhà máy nhiệt điện Trà Nóc (Cần Thơ) vận hành quanh/sau 1975. Chi tiết “cấp điện riêng cho radar Rạch Giá từ thời VNCH” cần kiểm chứng độc lập." },
        j3: {
          techniques: ["Sai mốc thời gian", "Chi tiết khó kiểm"],
          thuan: "Rạch Giá có vị trí quân sự (radar biển Tây) nên ưu tiên hạ tầng điện là hợp lý.",
          nghich: "Mốc “từ thời VNCH” gắn với Trà Nóc có thể sai — đây là loại chi tiết dễ “nhớ nhầm” được dùng làm bằng chứng mạnh.",
        },
      },
    ],
  },
  {
    id: "P5",
    label: "Người phán xét vùng miền là phiến diện",
    desc: "Chuyển hướng sang người phán xét: cho rằng họ phiến diện vì trải nghiệm nông, từ đó củng cố luận đề.",
    phrase: "mới đi miền Nam có năm bữa nửa tháng mà đã dám phán như đúng rồi",
    claims: [
      {
        id: "c9",
        phrase: "tao còn lạ gì đất Nam kỳ",
        label: "Anh KTS “thánh phán” đi vài bữa đã phán",
        j2: { status: "none", note: "Giai thoại về một cá nhân, không kiểm chứng được." },
        j3: {
          techniques: ["Người rơm (straw man)", "Công kích cá nhân"],
          thuan: "Hiện tượng “đi qua loa đã phán” là có thật trên MXH.",
          nghich: "Lấy một anh KTS làm đại diện cho “dân Bắc hay phán xét” là dựng người rơm; kèm theo lời hạ nhục thay vì phản biện luận điểm.",
        },
      },
      {
        id: "c10",
        phrase: "tui ở xứ này ngót nửa thế kỷ",
        label: "“Tôi sống 47 năm” → đủ tư cách kết luận",
        j2: { status: "self", note: "Đây là tự thuật/lập trường cá nhân, không phải claim cần dẫn nguồn ngoài." },
        j3: {
          techniques: ["Viện thẩm quyền cá nhân"],
          thuan: "Trải nghiệm sống lâu dài cho hiểu biết sâu, có giá trị tham khảo.",
          nghich: "Thời gian sống ≠ tính đại diện thống kê. “Tôi ở đây 47 năm” không tự động làm cho kết luận về cả một vùng trở nên đúng.",
        },
      },
    ],
  },
];

/* --- 6. J3 tổng quan: các thủ thuật phát hiện trên toàn bài --------------- */
const J3_OVERVIEW = [
  { name: "Quy nạp vội từ mẫu nhỏ", desc: "Toàn bộ kết luận về “người miền Tây / miền Nam” rút ra từ 1 nhà “địa chủ” + 1 xóm Khmer mà tác giả sống cùng." },
  { name: "Cherry-pick (chọn lọc dẫn chứng)", desc: "Chọn gia đình giàu có bậc nhất vùng và những người lao động giỏi nhất; không nhắc hộ nghèo/kém — vốn tồn tại ở mọi vùng." },
  { name: "Công kích cá nhân (ad hominem)", desc: "Hạ nhục người phản bác: “mục hạ vô nhân”, “ếch ngồi đáy giếng”, “tem tém lại” — thay vì phản biện luận điểm." },
  { name: "Viện thẩm quyền cá nhân", desc: "“Tôi sống 47 năm” dùng làm bảo chứng đúng–sai, trong khi thời gian sống không bảo đảm tính đại diện." },
  { name: "Ngôn từ tải cảm xúc", desc: "“DẸP cái tư tưởng…”, “bố lếu bố láo”, “như trong hoàng cung” — dùng cảm xúc thay cho dữ liệu." },
  { name: "Người rơm (straw man)", desc: "Lấy một anh KTS “thánh phán” làm đại diện cho “dân Bắc hay phán xét” rồi đánh đổ." },
  { name: "Bỏ sót đối chứng (omission)", desc: "Không nêu BẤT KỲ trường hợp ngược nào (người miền Tây lười / người Bắc giỏi) — mất cân bằng bằng chứng." },
];

/* --- 7. Gói gọn để app.js dùng ------------------------------------------- */
const SAMPLE_FB = {
  key: "fb",
  title: "Kể chuyện cho mấy cháu ít hiểu biết",
  meta: "Bài đăng Facebook · ~1.500 chữ · tác giả “Dáo xư Phễu” · 14/6",
  paragraphs: PARAGRAPHS,
  context: CONTEXT,
  terms: TERMS,
  thesis: THESIS,
  points: POINTS,
  j3overview: J3_OVERVIEW,
};

/* Registry nhiều bài mẫu — SAMPLE_MILL nạp từ data-mill.js (nếu có) */
const SAMPLES = { fb: SAMPLE_FB };
if (typeof SAMPLE_MILL !== "undefined") SAMPLES.mill = SAMPLE_MILL;

/* SAMPLE = bài đang hoạt động (đổi được khi chọn sample khác) */
let SAMPLE = SAMPLE_FB;
