<p align="center">
  <img src="https://raw.githubusercontent.com/zenstory-ai/zenstory/main/apps/web/public/brand/zenstory-ai-mark.svg" alt="" width="76" height="76">
</p>

<h1 align="center">Oh Story</h1>

<p align="center">
  <b>Bộ kỹ năng viết tiểu thuyết mạng: quét bảng xếp hạng, phân tích tác phẩm, viết truyện, khử mùi AI, ảnh bìa — trọn một quy trình, lắp vào coding Agent bạn đang dùng.</b>
</p>

<p align="center">
  <a href="https://zenstory.ai/zh/oh-story"><b>Trang chủ dự án</b></a>
  &nbsp;·&nbsp;
  <a href="https://app.zenstory.ai/?utm_source=gh-oh-story&utm_medium=readme"><b>Bàn làm việc viết trực tuyến</b></a>
  &nbsp;·&nbsp;
  <a href="#cài-đặt"><b>Cài đặt</b></a>
  &nbsp;·&nbsp;
  <a href="#câu-hỏi-thường-gặp"><b>Câu hỏi thường gặp</b></a>
  &nbsp;·&nbsp;
  <a href="README_EN.md"><b>English</b></a>
</p>

<p align="center">
  <a href="https://github.com/zenstory-ai/oh-story-claudecode/stargazers"><img alt="Stars" src="https://img.shields.io/github/stars/zenstory-ai/oh-story-claudecode?style=flat-square&color=22D3EE&logo=github&logoColor=white&label=Stars"></a>
  <a href="https://github.com/zenstory-ai/oh-story-claudecode/releases/latest"><img alt="Release" src="https://img.shields.io/github/v/release/zenstory-ai/oh-story-claudecode?style=flat-square&color=081431&label=Release"></a>
  <img alt="Skills 14" src="https://img.shields.io/badge/Skills-14-081431?style=flat-square">
  <a href="./LICENSE"><img alt="License MIT" src="https://img.shields.io/badge/License-MIT-1F6FEB?style=flat-square"></a>
</p>

<p align="center">
  <a href="https://t.me/ohstoryclaudecode"><img alt="Nhóm giao lưu Telegram" src="https://img.shields.io/badge/Telegram%20%E4%BA%A4%E6%B5%81%E7%BE%A4-26A5E4?style=for-the-badge&logo=telegram&logoColor=white"></a>
  <a href="https://github.com/zenstory-ai/oh-story-claudecode/discussions"><img alt="GitHub Discussions" src="https://img.shields.io/badge/GitHub%20Discussions-181717?style=for-the-badge&logo=github&logoColor=white"></a>
</p>

## Đây là gì

Oh Story bao phủ toàn bộ quy trình tiểu thuyết mạng dài kỳ và ngắn kỳ: **quét bảng chọn đề tài → phân tích tác phẩm nổi bật → dựng cương viết chính văn → khử mùi AI → tạo ảnh bìa**. Nó được lắp vào coding Agent bạn đang dùng dưới dạng 14 skill, dùng trực tiếp mô hình của công cụ đó. Đây là bản dịch tiếng Việt từ kho zenstory-ai/oh-story-claudecode (MIT).

- **Dùng hệ thống tệp làm bộ nhớ** — bối cảnh, cương, chính văn, truy vết được lưu theo thư mục riêng, dữ liệu truy vết thống nhất ghi trong `追踪/_tracking-state.json`, tự động sinh thẻ trạng thái, danh sách manh mối, trạng thái nhân vật và hai đường thời gian “sự thật của tác giả / điều độc giả đã biết”; sau khi nén ngữ cảnh hoặc đổi phiên mới vẫn tiếp tục viết từ tệp được.
- **7 vai trò chuyên trách và lớp bảo vệ đọc-ghi** — cương, chính văn, kiểm tra nhất quán, dựng nhân vật, tra cứu tư liệu, truy xuất bản thảo, trích xuất phân tích sách mỗi người một việc; tích hợp sẵn **62 gói đề tài năm đoạn** (38 dài kỳ + 24 ngắn kỳ) đọc theo phân đoạn dựng cương/viết chính văn, thành quả phân tích dài ngắn kỳ tự động mang vào dựng cương và viết chính văn; dài kỳ thiếu cương chi tiết (hỗ trợ cương một chương và cương theo khoảng chương) hoặc trạng thái truy vết bất thường thì trước tiên chặn lại, chương trước chưa vào sổ và các điều kiện mềm khác nhắc trước khi viết, viết xong tự động quét chương cụt nửa chừng, từ cương lọt vào chính văn và giọng AI thường gặp (chi tiết xem [Giải thích kiến trúc và cấu trúc thư mục](docs/architecture.md), [Danh mục kho kiến thức](docs/knowledge-base.md)).
- **Runtime Node.js 18+ không phụ thuộc, thích ứng 7 coding Agent** — Claude Code · Codex CLI · Google Antigravity · OpenCode · ZCode · OpenClaw · Reasonix; kiểm tra cốt lõi và hooks năm đầu dùng thống nhất Node.js 18+ không phụ thuộc (Python 3 chỉ tùy chọn cho đồ thị quan hệ nhân vật khi phân tích dài kỳ), các công cụ hỗ trợ subagent và hooks do `/story-setup` tự động triển khai, môi trường Agent thông dụng đọc được tệp dự án cũng có thể dùng trực tiếp theo quy trình skill.
- **Hướng tới các nền tảng dài ngắn kỳ chủ đạo** — dài kỳ bao phủ Qidian, Fanqie, Jinjiang, Qimao, Ciweimao; ngắn kỳ bao phủ Zhihu YanYan Stories, Fanqie ngắn kỳ, Qimao ngắn kỳ, Heiyan, Dianzhong.

> **Mô típ = sự thỏa mãn cảm xúc mang tính xác định**

Trước tiên **quét bảng** nắm bắt xu hướng đề tài, nhân vật và điểm vào mở đầu, rồi **phân tích văn** bóc ra ba chương vàng của tác phẩm nổi bật, nhịp điểm khoái cảm và cách viết móc câu, cuối cùng dùng móc câu, điểm khoái cảm và cảm giác chờ đợi dựng cuốn sách của riêng bạn. Hướng đi cốt truyện do tác giả quyết định, Agent tiến hành theo phương án đã định.

## Cài đặt

```bash
npx skills add zenstory-ai/oh-story-claudecode -y -g
```

`-g` cài toàn cục, mọi thư mục đều dùng được; bỏ `-g` chỉ cài vào thư mục hiện tại. **Khi cập nhật thì chạy lại đúng lệnh này là được.**

Cũng có thể trực tiếp nói một câu với coding Agent (các công cụ hỗ trợ nhập kho GitHub hoặc skill đều áp dụng, như WorkBuddy chẳng hạn, xem [thực hành mở sách mới](https://zhuanlan.zhihu.com/p/2087452622655592204) do cộng đồng viết):

```
Cài đặt skill này https://github.com/zenstory-ai/oh-story-claudecode
```

Cài xong, ở gốc dự án viết chạy `/story-setup` (Codex dùng `$story-setup`) để triển khai hooks, subagent và tài liệu tham khảo mà công cụ hiện tại hỗ trợ, **rồi mở phiên mới**. Cũng có thể tìm trên [ClawHub](https://clawhub.ai/), phạm vi phát hành xem [Danh sách phát hành ClawHub](.clawhub/publish.json).

> Khác biệt triển khai của từng coding Agent, hạn chế đã biết và tra lỗi cài đặt (Windows `ENOENT`, Antigravity `agy -p`, thư mục cũ sót lại, v.v.) xem **[Triển khai và tra lỗi cài đặt](docs/hosts.md)**. Nhật ký phiên bản xem [CHANGELOG.md](CHANGELOG.md) và [Releases](https://github.com/zenstory-ai/oh-story-claudecode/releases), dự án cũ cập nhật xem [Hướng dẫn nâng cấp](skills/story-setup/UPGRADING.md).

## Xem hiệu quả thực tế

Các ví dụ dưới đây đều đến từ sản phẩm chạy thật của skill (cộng thêm một ví dụ ngược giọng AI được dựng chuyên biệt), tệp đầy đủ xem **[demo/](demo/README.md)**.

### Thẻ trạng thái tiếp nối: liên tải mấy trăm chương không vỡ vỡ

Lấy tác phẩm dài kỳ của chính tác giả làm ví dụ: trước dùng `/story-import` nhập 20 chương đầu và tiếp nối tới chương 21, `追踪/上下文.md` trước khi viết chương 22 như sau. Trước khi động bút chỉ chọn trạng thái dùng đến ở chương này, cùng cương chi tiết chương này, bối cảnh liên quan và thẻ nhân vật xuất hiện giao cho người viết, không nhồi cả tấm thẻ trạng thái vào gợi ý:

```markdown
## Vị trí hiện tại
- Chương hiện tại: Chương 21   Quyển: Quyển một · chỉnh đốn tuyên truyền quân sự   Thời gian câu chuyện: Đêm thứ hai sau khi “Ruyuan” vượt một trăm triệu lượt nhấp

## Ràng buộc dài hạn
- Điểm khoái cảm tuyên truyền quân sự phải được thực hiện qua hiệu quả tác phẩm, dữ liệu truyền thông và chuỗi phản ứng người xem, không thể chỉ dựa vào hệ thống phát thanh.
- Việc sắp xếp bí mật bồi dưỡng quân sự của Zhong Jiajia thuộc sự thật của tác giả, trước khi chính văn tiết lộ thì không thể coi là điều độc giả đã biết.

## Manh mối đang hoạt động
- F054｜Tan Shouyi đã cho địa chỉ thành phố lân cận, Jiang Chen định ngày mai tìm tới cửa nghe chuyện｜Chôn chương 20｜Chương 22｜Cao
- F057｜Tan Shouyi có một câu chuyện kể năm mươi năm không ai nghe trọn, nội dung chưa tiết lộ｜Chôn chương 21｜Chương 22｜Cao
- F055｜Bản đệm nhạc 《Li Bie Kai Chu Hua》 đã định là tác phẩm nhiệm vụ ba, chỉ đàn giai điệu, lời chưa viết｜Chôn chương 20｜Chương 25｜Cao

## Hứa hẹn chương tiếp theo
- Jiang Chen xin phép Zhou Bosen ra khỏi doanh, tới thành phố lân cận nghe Tan Shouyi kể trọn câu chuyện và thu âm, tiết lộ F057.
```

**“Sự thật của tác giả” và “điều độc giả đã biết” được ghi riêng**, đề phòng nhân vật tiên tri hoặc tiết lộ manh mối sớm. Tệp đầy đủ：[`demo/长篇/让你管账号，你高燃混剪炸全网/追踪/上下文.md`](demo/长篇/让你管账号，你高燃混剪炸全网/追踪/上下文.md)

### Tiếp nối chương 22: từ bổ sung cương chi tiết, viết chính văn tới ghi lại truy vết

Dưới đây là sản phẩm đầy đủ và kiểm tra khi dùng Antigravity CLI (`agy` · Gemini 4 Neon) chạy thật `/story-long-write` để viết chương 22 trong v0.13.1:

```text
Cương chi tiết  outline_ch22.md              Cương ba cột bạch thoại: chương này đi thế nào, phân cảnh, bảng ba cột 8 nút tình tiết và đối chiếu sổ sách, check-outline-contract.js 0 chặn
Kiểm tra cấp chương   storyctl.js chapter check   ready · số chữ thấy được 2308 / mục tiêu 2300（đoạn ngắn 28%，trung vị câu kể 17.5 chữ）
             ├ check-ai-patterns.js     0 trúng
             ├ check-degeneration.js    0 trúng
             └ normalize-punctuation    0 trúng
Gửi truy vết   storyctl.js chapter commit  tracking_committed=true · state_revision 2 → 3
Tệp truy vết   tracking_commit.js check    tệp ngữ cảnh / tệp manh mối / trạng thái nhân vật / dòng thời gian / ghi chép từng chương — toàn bộ từ state tái sinh, 0 cảnh báo, 0 trôi
```

Cương chi tiết qua kiểm chứng xong, `narrative-writer` một lần viết trọn chương chính văn, tự kiểm đối chiếu bối cảnh, niên đại và manh mối (và tiện tay sửa một chỗ lệch trong tính tuổi em gái của Han Shusheng ở bản sơ thảo), rồi chạy hết kiểm tra thu đuôi. Sau khi nộp, toàn bộ tệp truy vết đều từ `_tracking-state.json` tự động tái sinh, không cần bảo trì thủ công; đối chiếu thẻ trạng thái trước viết, chương này thực tế ghi lại những thay đổi sau (trích đoạn):

```diff
 ## Vị trí hiện tại
-- Chương hiện tại: Chương 21   Cảnh: văn phòng văn công đoàn quân tên lửa, sau khi Jiang Chen nhận thư hồi địa chỉ của Tan Shouyi
+- Chương hiện tại: Chương 22   Cảnh: trước cây đàn piano cũ ở phòng tập đoàn văn công quân tên lửa, Jiang Chen nghe xong thu âm viết xuống nét lời đầu tiên
 ## Manh mối đang hoạt động
-- F054｜Tan Shouyi đã cho địa chỉ thành phố lân cận, Jiang Chen định ngày mai tìm tới cửa nghe chuyện｜Chôn chương 20｜Chương 22｜Cao
-- F057｜Tan Shouyi có một câu chuyện kể năm mươi năm không ai nghe trọn, nội dung chưa tiết lộ｜Chôn chương 21｜Chương 22｜Cao
-- F055｜《Li Bie Kai Chu Hua》bản đệm đã định là tác phẩm nhiệm vụ ba, chỉ đàn giai điệu, lời chưa viết｜Chôn chương 20｜Chương 25｜Cao
+- F055｜《Li Bie Kai Chu Hua》bản đệm đã kết hợp ghi âm của Tan Shouyi viết ra nét lời sơ thảo, chờ thành lời thành phim và biểu diễn mở ngày hội｜Chôn chương 20｜Chương 25｜Cao
+- F057｜việc nhà thư năm mươi năm của Tan Shouyi đã tiết lộ (Han Shusheng năm 1974 đóng van không về, thư nhà chưa gửi, em gái Han Xiulan còn sống), thư gốc tạm giữ ở chỗ cụ già, chờ ngày mở hội lấy tác phẩm thu hồi điểm đi｜Chôn chương 21｜Chương 25｜Cao
 ## Hứa hẹn chương tiếp theo
-- Jiang Chen xin phép Zhou Bosen ra khỏi doanh, tới thành phố lân cận nghe Tan Shouyi kể trọn câu chuyện và thu âm, tiết lộ F057.
+- Sáng hôm sau tám giờ cả đoàn họp qua danh sách thẩm tra của tổ chuẩn bị ngày mở hội, triển khai tuyến bị cản bởi ranh giới sáng tác và tư liệu.
+- Đưa vào đại V tự truyền thông quân sự Lu Zhenguo chất vấn chủ đề “Ly biệt” và người mới một tay bao biện, đẩy cao áp lực dư luận trước ngày mở hội.
 ## Rủi ro nhất quán
-- Sự thật của tác giả về câu chuyện của Tan Shouyi là ứng viên (E015), tác giả có thể sửa trước cương chương 22; trước khi tiết lộ không coi là điều độc giả đã biết.
+- Điểm đi cụ thể của Han Xiulan, em gái còn sống của Han Shusheng, và cách giao tiếp thư gốc tại hiện trường ngày mở hội, phải định xuống trước cương chương 24.
```

Người chiến hữu vừa mới nhắc tới, chiến hữu đã qua đời Han Shusheng, tự động được dựng thẻ nhân vật, hồ sơ Tan Shouyi và bảng quan hệ đồng bộ bổ sung; lời mời tới cửa đã thực hiện (`F054`) tự động rời khỏi manh mối đang hoạt động, việc cũ nhà thư năm mươi năm của lão binh (`E015`) từ sự thật ứng viên thăng cấp và được ghi vào dòng thời gian “điều độc giả đã biết”, rủi ro cũ đã giải quyết được lưu vào ghi chép từng chương 22——**trạng thái sẽ không bị sót một cách lặng lẽ**。

Thành phẩm：[`正文/第022章_他没回来.md`](demo/长篇/让你管账号，你高燃混剪炸全网/正文/第022章_他没回来.md) · [`大纲/细纲_第022章.md`](demo/长篇/让你管账号，你高燃混剪炸全网/大纲/细纲_第022章.md) · [`设定/角色/韩树生.md`](demo/长篇/让你管账号，你高燃混剪炸全网/设定/角色/韩树生.md) · [`追踪/逐章记录/第022章.md`](demo/长篇/让你管账号，你高燃混剪炸全网/追踪/逐章记录/第022章.md)

### Phân tích tiểu thuyết dài kỳ: bóc ra chuỗi manh mối liên chương, kỹ pháp có thể tái dùng và ranh giới dễ vấp lỗi trên nền tảng

`/story-long-analyze` phân tích 23 chương đầu của 《Panlong》（khoảng 6.2 vạn chữ, chỉ làm tư liệu phân tích），rút ra 4 tuyến cốt truyện chính, hồ sơ nhân vật, tập thiết lập và bản đồ manh mối liên chương, trực tiếp bóc xem học được gì, không thể sao chép gì:

| Mô-đun bóc ra | Kết luận đo thực tế（trích đoạn） |
|------|------|
| Chuỗi manh mối liên chương（ba khuôn mặt của chiếc nhẫn Panlong） | Chương 6–7 bị nhân vật chính chê chạm trổ tệ, xâu dây gai làm đồ chơi hằng ngày; chương 17 hộ em nhuốm máu lại bị quần áo che lại, độc giả biết trước mà người trong sách hoàn toàn không hay; chương 18 linh hồn ra khỏi nhẫn lật thành ngón tay vàng cốt lõi. Cùng một vật vượt 12 chương đảm nhiệm ba tầng chức năng, dựa vào lừa dối góc nhìn kéo lớn chênh lệch đảo ngược. |
| Cho ăn thiết lập và một nét hai dùng | Cấp bậc đấu khí, huyết mạch chiến sĩ tối thượng toàn mượn lời huấn đạo sư và hỏi đáp tông đường phụ tử tự nhiên mang ra, không dựa vào lời thuật cứng nhồi; “Bốn chiến sĩ tối thượng” chương 1 khi kể như truyền thuyết xa xôi, chương 2 trực tiếp hồi khấu thành huyết mạch gia thế của nhân vật chính, một nét tin tức hai chương khép kín. |
| Ranh giới chuyển nền tảng（học gì vs đừng học gì） | Kỹ pháp cục bộ bóc ra（thiết lập do đạo sư thay lời, gọi tên trì hoãn, thiện hành kích phát cơ duyên）mức độ có thể tái dùng rất cao; nhưng ba chương đầu 9000+ chữ không có điểm khoái cảm truyền thống, kết cấu chậm nhiệt chương 8–19 nhân vật chính dài kỳ làm người ngoài cuộc, trực tiếp sao chép sang các nền tảng nhịp nhanh đương đại như Fanqie sẽ khuyên lui độc giả. |

Khi viết sách mới dựng cương hoặc viết chính văn, `/story-long-write` sẽ tự động triệu hồi kết cấu và kỹ pháp trong báo cáo phân tích này. Báo cáo đầy đủ：[`demo/拆文库/盘龙/拆文报告.md`](demo/拆文库/盘龙/拆文报告.md)

### Phân tích truyện ngắn: biến tác phẩm cũ thành kết cấu có thể tái dùng

`/story-short-analyze` phân tích truyện ngắn của chính tác giả 《Từng cất giấu ái ý riêng》（khoảng 8,500 chữ, truy thê hỏa táng tràng · chết giả ra đi），rút ra 54 nút tình tiết và 11 hạng kỹ pháp viết, từng đoạn neo định nguyên văn và đánh dấu xu hướng cảm xúc（−9~+9）：

| Nguyên văn | Kết cấu rút ra |
|---|---|
| “Tổng giám đốc Huo còn không định để mẹ con Shen Muyue vào cửa sao?”<br>“Không cần thiết, chỉ là con riêng thôi.”<br>Tôi đang chuẩn bị đẩy cửa vào, nghe thấy câu này, tay dừng ở giữa không trung. | **N1 Ở cửa trộm nghe thấy “chỉ là con riêng thôi”**<br>Loại{thông tin} · Cảm xúc{sốc}{−7}<br>Kỹ pháp{mở đầu tức xung đột+chênh lệch thông tin} |
| Huo Tingyu đối với tôi không có ái tình.<br>Tôi lặng lẽ rút tay về.<br>Nên từ bỏ chấp niệm của mình rồi. | **N2 Nhận rõ đối phương không ái tình, quyết định từ bỏ chấp niệm**<br>Loại{cảm xúc} · Cảm xúc{xót xa}{−5} |

Cùng một sản phẩm, tệp kỹ pháp viết trực tiếp chỉ ra điểm yếu của nguyên tác:

> **Hạn chế của góc nhìn ngôi thứ nhất**: sự chuyển biến của nam chủ thiếu thốn trải đệm tình tiết, tới N47 mới dựa vào đoạn độc thoại nội tâm dài vạch trần “sớm đã tha thứ, đêm không thể ngủ, thâm ái” một lần đổ ra,
> chỉ dựa vào thuyết minh tâm lý, không dùng chi tiết và hành động diễn ra——đây là bệnh chung của văn truy thê ngôi thứ nhất.

Khi viết truyện mới, `/story-short-write` trực tiếp gọi báo cáo này, nút tình tiết và thẻ kỹ pháp để cấu tứ. Sản phẩm đầy đủ：[`demo/拆文库/曾将爱意私藏/`](demo/拆文库/曾将爱意私藏/)

### Khử mùi AI: trước chạy quét câu thức, rồi sửa bản thảo theo ngữ cảnh

`/story-deslop` trước dùng script cục bộ quét các câu thức AI tần suất cao, đánh dấu số dòng, đoạn trích và hướng viết lại. Quét một đoạn ví dụ ngược giọng AI do người tạo, tổng trúng 7 chỗ（2 chỗ cần soát lại / 5 chỗ đề nghị）：

```text
before_edit.md:23:6     [review_required] trailer-ending      (mới vừa bắt đầu)
before_edit.md:25:1     [review_required] trailer-ending      (không ai biết)
before_edit.md:7:22     [advisory]        not-is-comparison   (không phải trùng hợp, mà là một định mệnh mơ hồ nào đó)
before_edit.md:11:1     [advisory]        negation-parade     (không do dự, không sinh sáp,)
before_edit.md:19:3     [advisory]        voice-contrast      (giọng không lớn, lại)
before_edit.md:21:2     [advisory]        not-is-comparison   (không phải một lần đàn tấu đơn giản, mà là một màn ra mắt kinh diễm đã mưu tính từ lâu)
before_edit.md:3:1      [advisory]        cliche-density-tic  (phảng phất một tia hít sâu một hơi chậm rãi hơi hơi)
```

Chính văn chương 21 cùng một cảnh chạy cùng bộ kiểm tra: **không trúng lần nào, exit 0**. Hai đoạn số chữ tương cận, trước sửa dùng phán từ trừu tượng thay độc giả hạ kết luận, sau sửa đưa nhân vật phán đoán, đối thoại và phản ứng tại hiện trường trực tiếp viết ra. Đối chiếu đầy đủ: **[demo/去AI味对照/](demo/去AI味对照/README.md)**

### Bàn làm việc cục bộ và tạo ảnh bìa

Chạy `/story dashboard`（Codex dùng `$story dashboard`）mở bàn làm việc web cục bộ, duyệt thư mục thư viện phân tích và bản thảo, hỗ trợ tìm kiếm, xem trước Markdown, bảo vệ xung đột khi sửa và lưu, làm mới khôi phục vị trí đọc, nhảy theo chương một phím tới chính văn hoặc cương chi tiết（tương thích cương khoảng chương）, kéo điều chỉnh đường phân cách hai cột và chủ đề sáng/tối. Dịch vụ chỉ lắng nghe `127.0.0.1`, bản thảo không tải lên.

| Bàn làm việc | Ảnh bìa do `/story-cover` tạo |
|---|---|
| <img src="demo/story-dashboard.png" width="420"> | <img src="demo/封面-剑道独尊.png" width="200"> |

## Yêu cầu đầu tiên sau khi cài đặt

Sao chép một câu tương ứng, thay nội dung trong 〈dấu ngoặc〉 bằng sách của bạn là bắt đầu được:

1. **Mở một cuốn sách mới（trước tiên rà soát ba chương vàng và nhân vật）**
   > Tôi muốn mở một cuốn sách mới 〈Fanqie nam tần đô thị não động / Jinjiang cổ ngôn xuyên thư〉, điểm bán cốt lõi là 〈một câu não động hoặc ngón tay vàng〉. Trước giúp tôi làm rõ bối cảnh đã có và chỗ chưa định xuống, dựng một khung mở đầu ba chương vàng（xung đột cốt lõi, hạn chế góc nhìn, ba chương đầu làm móc câu và thực hiện điểm khoái cảm thế nào）. Trước đừng viết chính văn, lựa chọn đề tài, động cơ nhân vật và hướng đi tiếp theo chờ tôi quyết định rồi mới động bút.
2. **Nhập bản thảo đã có tiếp tục viết**
   > Dùng `/story-import` sắp xếp bản thảo cũ này thành dự án liên tải. Chương 1–〈N〉là bản đã hoàn định, 〈tên tệp〉là bản thảo dở chương 〈N+1〉chưa viết xong; giữ nguyên bản thảo đừng ghi đè, bản thảo dở trước đừng tính là chương chính thức, nhân vật và manh mối suy ngược ra liệt riêng chờ tôi xác nhận. Trước liệt phạm vi chương, trạng thái nhân vật, mâu thuẫn trước sau và hạng mục chờ xác nhận cho tôi xem, trước không tiếp tục viết.
3. **Sửa một đoạn chính văn không vừa ý hoặc mùi AI nặng**
   > Dùng `/story-deslop` giúp tôi sửa đoạn kịch này, giờ đọc rất 〈loãng nước / giống lời kết luận tổng kết / mùi giải thích quá nặng〉. Đừng đổi sự thật cốt truyện và thông tin nhân vật đương trường biết, cũng đừng tiết lộ trước manh mối phía sau; trước chọn ra mấy câu làm lệch điệu ra, cho một bản đối chiếu trước sửa sau sửa và thuyết minh cách sửa, không thông sửa toàn sách, sửa mấy chỗ do tôi định.

## Tổng quan quy trình

Quét bảng và phân tích văn theo nhu cầu chọn dùng, đã có não động có thể trực tiếp bàn nhân vật và cương; trước khi chính thức viết chính văn, trước ở gốc dự án chạy một lần `/story-setup`.

```mermaid
flowchart LR
    classDef entry fill:#f0f0f0,color:#333,stroke:#999,stroke-width:1px
    classDef phase fill:#e8f4fd,color:#1a1a2e,stroke:#4a9be8,stroke-width:1px
    classDef final fill:#fce4ec,color:#333,stroke:#e57373,stroke-width:1px

    entry_l{{"Tác giả tiểu thuyết dài"}}:::entry
    entry_s{{"Tác giả truyện ngắn"}}:::entry
    entry_r{{"Đã có hướng đi"}}:::entry
    entry_i{{"Đã có tiểu thuyết"}}:::entry

    subgraph S0 ["  Triển khai môi trường"]
        setup["/story-setup"]:::phase
    end

    subgraph S1 ["  Quét bảng chọn đề tài"]
        direction TB
        scan_l["Quét bảng dài kỳ"]:::phase
        scan_s["Quét bảng ngắn kỳ"]:::phase
    end

    subgraph S2 ["  Học tập qua phân tích văn"]
        direction TB
        analyze_l["Phân tích dài kỳ"]:::phase
        analyze_s["Phân tích ngắn kỳ"]:::phase
        import_l["Nhập tiểu thuyết đã có"]:::phase
    end

    subgraph S3 ["  Sáng tác hạ bút"]
        direction TB
        write_l["Viết dài kỳ"]:::phase
        write_s["Viết ngắn kỳ"]:::phase
    end

    subgraph S4 ["  Tinh tu định bản"]
        deslop["Khử mùi AI"]:::final
    end

    entry_l --> setup
    entry_s --> setup
    setup --> scan_l
    setup --> scan_s
    scan_l --> analyze_l
    scan_s --> analyze_s
    analyze_l --> write_l
    analyze_s --> write_s
    entry_r -.->|Quy hoạch trực tiếp| write_l
    entry_r -.->|Quy hoạch trực tiếp| write_s
    entry_i -.->|Đề nghị trước tiên triển khai| setup
    setup -.->|Nhập ngược| import_l
    import_l -.->|Tiếp nối| write_l
    write_l --> deslop
    write_s --> deslop
```

## Skills

**Viết sách hằng ngày dùng 5 kỹ năng này là đủ**: cài một lần `story-setup`, dài kỳ dùng `story-long-write`, ngắn kỳ dùng `story-short-write`, viết xong dùng `story-deslop` khử mùi AI; không chắc gọi cái nào thì trực tiếp nói `/story` thêm một câu.

| Skill | Kích hoạt | Mô tả |
|:------|:-----|:-----|
| `story-setup` | `/story-setup` `$story-setup` | Triển khai môi trường · thích ứng Claude/Antigravity/OpenCode/Codex/ZCode/OpenClaw/Reasonix và môi trường thông dụng（giữ cấu hình đã có） |
| `story` | `/story` `$story` `/story dashboard` | Cổng hộp công cụ · theo nhu cầu một câu chuyển giao cho skill tương ứng, ghi thói quen viết, mở bàn làm việc cục bộ |
| `story-long-write` | `/story-long-write` | Viết dài kỳ · 38 gói đề tài đọc phân giai đoạn, cương dàn ý cương chi tiết, đối chiếu tự động triệu hồi, viết chính văn và quản lý thói quen tác giả |
| `story-short-write` | `/story-short-write` | Viết ngắn kỳ · 24 gói đề tài đọc phân giai đoạn, cấu tứ đảo ngược cảm xúc, đối chiếu tự động triệu hồi, tinh tu ra bản thảo và quản lý thói quen tác giả |
| `story-deslop` | `/story-deslop` | Khử mùi AI · quét câu thức AI tần suất cao và kết hợp ngữ cảnh sửa bản thảo |

**Công cụ nâng cao dùng theo nhu cầu**: phân tích sách đối chiếu, quét bảng, nhập bản thảo cũ, thẩm đọc đa góc nhìn, chuẩn bị phát hành, tạo ảnh bìa.

| Skill | Kích hoạt | Mô tả |
|:------|:-----|:-----|
| `story-long-analyze` | `/story-long-analyze` | Phân tích dài kỳ · ba chương vàng, tuyến cốt truyện và bản đồ manh mối, nhịp điệu và kỹ pháp có thể tái dùng |
| `story-long-scan` | `/story-long-scan` | Quét bảng dài kỳ · xu hướng bảng Qidian/Fanqie/Jinjiang/Qimao/Ciweimao |
| `story-short-analyze` | `/story-short-analyze` | Phân tích ngắn kỳ · hạt nhân câu chuyện, kết cấu, tuyến cảm xúc, đảo ngược, chỉ số văn phong thực đo và kỹ pháp viết |
| `story-short-scan` | `/story-short-scan` | Quét bảng ngắn kỳ · các đề tài nóng ngắn kỳ như Zhihu YanYan, Fanqie, Qimao, Heiyan, Dianzhong |
| `story-import` | `/story-import` | Nhập ngược · sắp xếp bản thảo đã có thành thư mục chuẩn có thể tiếp nối viết |
| `story-review` | `/story-review` | Thẩm đọc đa góc nhìn · ba cấp chế độ full / lean / solo + tiêu chuẩn chấm điểm Fanqie/Qimao/Qidian/chuyên đề nữ tần/Zhihu YanYan/ngắn kỳ thương mại |
| `story-publish` | `/story-publish` | Chuẩn bị phát hành · theo bối cảnh và cương sắp xếp tên sách, tóm tắt và nhãn（hiện thích ứng Fanqie） |
| `story-cover` | `/story-cover` | Tạo ảnh bìa · xuất gợi ý ảnh bìa hoặc gọi GPT-Image-2.6 tạo hình（Codex có hạn mức tích hợp / API） |
| `browser-cdp` | `/browser-cdp` | Thao tác trình duyệt · tái dùng trạng thái đăng nhập trình duyệt cục bộ lấy dữ liệu bảng |

> Kiểm tra cục bộ phân biệt đường đáy cứng và gợi ý văn phong: cắt cụt thoái hóa, comment chưa đóng và lỗi cứng dấu câu cơ học chặn trực tiếp, quy tắc câu thức của `story-deslop` đánh dấu cần soát lại（`review_required`, dài kỳ có thể viết lại hoặc kèm lý do `--ack` cho qua）với mục đề nghị（`advisory`）, tùy cảm nhận thực tế mà lựa chọn; công cụ kiểm tra ngoài như Zhuque chỉ làm tham khảo tự trắc.

Ngày thường trực tiếp nói văn bạch thoại cũng có thể kích hoạt:
- “Giúp tôi mở sách mới” → `story-long-write`
- “Sắp xếp tư liệu phát hành Fanqie” → `story-publish`
- “Đoạn này quá giống AI viết rồi” → `story-deslop`
- “Đưa bản thảo cũ của tôi vào” → `story-import`
- “Mở bàn làm việc” → `story dashboard`
- “Ghi nhớ thói quen viết của tôi” → `story` chuyển giao cho kỹ năng viết ghi vào thẻ thói quen tác giả（giữ nguyên lời, xác nhận xong mới có hiệu lực, tùy lúc có thể sửa）
- “Shen Zhi hiện tại trạng thái thế nào” → truy xuất bối cảnh và truy vết bản thảo, môi trường hỗ trợ subagent thì giao cho `story-explorer`

## Câu hỏi thường gặp

### Tiểu thuyết đã viết một phần, có thể nhập vào rồi tiếp tục viết không?

Có thể. Trước ở gốc dự án chạy `/story-setup` và mở phiên mới, rồi dùng `/story-import` biến bản thảo cũ ngược thành tệp bối cảnh, cương và truy vết; kiểm tra xong kết quả suy ngược, dài kỳ dùng `/story-long-write` viết chương N（trước bổ sung cương chi tiết chương đó rồi mới động bút）, ngắn kỳ bổ xong cấu tứ là có thể tiếp tục viết. Phản suy nhất luật lấy nội dung nguyên bản viết rõ làm chuẩn, chi tiết xem [Hướng dẫn nhập bản thảo cũ và tiếp tục viết](https://zenstory.ai/zh/oh-story/import-and-continue).

### Liên tải dài kỳ làm sao tránh trước sau mâu thuẫn, sót manh mối hoặc nhân vật biết trước điều chưa biết?

Dự án lưu riêng “sự thật của tác giả”, “điều độc giả đã biết” và trạng thái hiện tại của nhân vật thành tệp, mỗi chương trước khi động bút chỉ chọn trạng thái dùng đến ở chương này và manh mối chờ thu hồi giao cho người viết, viết xong lại do script thống nhất ghi lại vào `_tracking-state.json`. Cơ chế cụ thể xem [Giải thích nhân vật dài kỳ và nhất quán](docs/ai-long-novel-character-consistency.md), thực thao viết liền ba chương xem [Hướng dẫn nhất quán liên tải dài kỳ](https://zenstory.ai/zh/oh-story/long-novel-continuity).

### Chạy xong `/story-deslop` khử mùi AI, vì sao bộ kiểm tra ngoài còn có thể đánh dấu đỏ?

`/story-deslop` trước dùng script cục bộ dọn các câu thức AI tần suất cao, gạch nối tràn lan và cắt cụt lặp lại, rồi do Agent thuận theo ngữ cảnh đưa giọng tổng kết và lời rỗng đổi hồi đối thoại cụ thể, phán đoán và phản ứng hiện trường. Mục tiêu là để độc giả đọc tự nhiên không ra điệu, các công cụ kiểm tra ngoài như Zhuque chỉ làm tham khảo tự trắc; cách sửa cụ thể xem [Tài liệu khử mùi AI](docs/how-to-remove-ai-flavor-from-web-fiction.md) và [Hướng dẫn sửa bản thảo](https://zenstory.ai/zh/oh-story/revise-ai-prose).

### Windows trên cài đặt báo `ENOENT ... mkdir`, nhưng cuối cùng hiển thị Done, có tính là cài xong không?

Giải thích một phần skill chưa cài đủ toàn. Trực tiếp chạy lại cùng lệnh cài là tự động bổ đầy đủ; nếu thư mục tài liệu tham khảo vẫn thiếu sót, chạy `/story-setup` sẽ báo lỗi rõ ràng để nhắc nhở. Người dùng Codex trên Windows còn cần ở Git mở `core.symlinks=true`.

### Nâng cấp phiên bản hoặc đổi coding Agent rồi phải làm gì?

Trước hết chạy lại lệnh cài và mở phiên mới. Nếu bản mới đã đổi subagent, hooks hoặc gói tài liệu tham khảo trong dự án, hoặc bạn đổi một coding Agent khác, ở gốc dự án viết bổ chạy một lần `/story-setup` lại rồi mở phiên mới là được; yêu cầu các phiên bản xem [Hướng dẫn nâng cấp](skills/story-setup/UPGRADING.md).

## Lời cảm ơn

- <https://linux.do>
- <https://github.com/wen1701/FanqieRankTracker>
- <https://github.com/Sophomoresty/zhuque>

## Dự án ZenStory AI

Oh Story là một phần của bộ công cụ sáng tác và chuyển thể câu chuyện mã nguồn mở [ZenStory AI](https://zenstory.ai/zh) (tổ chức GitHub: [zenstory-ai](https://github.com/zenstory-ai)):

| Dự án | Công dụng |
| --- | --- |
| [oh-story-claudecode](https://github.com/zenstory-ai/oh-story-claudecode) | Bộ kỹ năng viết tiểu thuyết mạng: quét bảng, phân tích văn, cương dài ngắn kỳ, viết dài ngắn kỳ, truy vết manh mối, khử mùi AI và tạo ảnh bìa (kho này) |
| [drama-skills](https://github.com/zenstory-ai/drama-skills) | Bộ kỹ năng chế tác phim ngắn AI và hoạt kịch: phân tích nguyên tác và đối chiếu, kịch bản, thiết lập hình ảnh, phân cảnh, sinh hình/sinh video gợi ý, xác nhận rồi sản xuất và cắt nối thành phim |
| [novel-to-game](https://github.com/zenstory-ai/novel-to-game) | Bộ kỹ năng tiểu thuyết cải game: thông đọc sách mẫu, thiết kế lối chơi và mỹ thuật, xây dựng code và nghiệm thu mù chơi, hỗ trợ web, ảnh động tương tác và trò chơi nhỏ WeChat/Douyin/TapTap |
| [video-recap-skills](https://github.com/zenstory-ai/video-recap-skills) | Bộ kỹ năng giải thích video AI: tự động cắt cảnh, xem hình viết lời giải, phối âm hòa âm tổng hợp phụ đề cứng thành phim, và có thể xuất bản nháp Jianying / CapCut |
| [oh-story-dsh](https://github.com/zenstory-ai/oh-story-dsh) | Plugin cộng đồng DeepSeek Harness: tích hợp bốn bàn làm việc trực quan gồm viết tiểu thuyết mạng, phim ngắn hoạt kịch, cải game tiểu thuyết và giải thích video |
| [zenstory](https://github.com/zenstory-ai/zenstory) | Bàn làm việc tiểu thuyết web AI đối thoại là sáng tác ([app.zenstory.ai](https://app.zenstory.ai)) |

