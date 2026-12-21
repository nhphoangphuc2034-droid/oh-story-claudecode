---
name: story
description: "Hộp công cụ tiểu thuyết mạng — cổng chính. Tự động định tuyến tới skill tương ứng theo nhu cầu của người dùng, đồng thời có thể khởi động Dashboard cục bộ. Cách kích hoạt: /story, $story, /story dashboard, /网文, “tôi muốn viết tiểu thuyết”, “ghi nhớ thói quen viết của tôi”, “mở bàn làm việc”, “kiểm tra cập nhật”."
metadata: {"openclaw":{"source":"https://github.com/zenstory-ai/oh-story-claudecode"}}
---
# story: Hộp công cụ tiểu thuyết mạng — định tuyến

Nhận diện nhu cầu viết của người dùng và định tuyến tới skill tương ứng.

## Bảng định tuyến

Các cách gọi theo từng host: Claude Code, OpenCode dùng `/story-*` (khi cài qua plugin Claude thì là `/oh-story:story-*`), cũng có thể `Skill("story-*")`; Codex, ZCode dùng `$story-*` (Codex cũng có thể dùng `/skills`); OpenClaw dùng `/skill story-*`; Antigravity, Reasonix chọn tại lối vào skill hoặc gọi đích danh bằng ngôn ngữ tự nhiên. Bảng dưới đây viết theo `/story-*`, các host khác cứ thay theo cách này, phần còn lại của file này cũng tương tự.

| Ý định của người dùng | Ví dụ từ khóa | Định tuyến tới |
|---|---|---|
| Quy hoạch/viết truyện dài | Thảo luận cấu trúc truyện dài, quy hoạch cốt truyện, mở sách, viết đại cương, bổ sung đại cương chi tiết, truyện dài, đăng dài kỳ | `/story-long-write` |
| Chuẩn bị phát hành | Tài liệu phát hành, biểu mẫu lập sách, tên sách/giới thiệu/nhãn của nền tảng, tài liệu lập sách, chuẩn bị lên kệ | `/story-publish` |
| Viết truyện ngắn | Truyện ngắn, 盐言, truyện ngắn 七猫, 点众, một vạn chữ | `/story-short-write` |
| Phân tích truyện dài | Phân tích truyện, phân tích cuốn sách này, ba chương vàng | `/story-long-analyze` |
| Phân tích truyện ngắn | Phân tích truyện ngắn, phân tích câu chuyện này | `/story-short-analyze` |
| Quét bảng truyện dài | Bảng xếp hạng truyện dài, cái gì đang hot, sách mới đang nổi cái gì, truyện dài 起点/番茄/晋江/七猫 | `/story-long-scan` |
| Quét bảng truyện ngắn | Bảng xếp hạng truyện ngắn, bảng xếp hạng 知乎盐言 | `/story-short-scan` |
| Quyết định chọn đề tài | Viết cái gì thì dễ nổ, giúp tôi chọn đề tài, hướng đề tài | Truyện dài `/story-long-scan`, truyện ngắn `/story-short-scan`; không nói độ dài thì hỏi trước một câu |
| Tinh tu chữ nghĩa / khử mùi AI | Khử mùi AI, quá AI, khử vị, mài văn phong (mặc định sửa bản thảo: dọn giọng AI và phần nước, giữ nguyên cốt truyện đã định) | `/story-deslop` |
| Tổng biên tập thẩm bản thảo / thẩm tra bản thảo | Thẩm tra, thẩm bản thảo, giúp tôi thẩm một chút, kiểm tra nhất quán, xem cốt truyện có vấn đề không (chỉ chẩn đoán không sửa: kiểm tra điểm bán hàng/điểm độc/thiết lập nhân vật/logic) | `/story-review` |
| Ảnh bìa | Bìa, hình bìa, prompt bìa | `/story-cover` |
| Triển khai môi trường | Chuẩn bị viết sách, dựng môi trường, khởi tạo | `/story-setup` |
| Điều khiển trình duyệt | Trình duyệt, thu thập dữ liệu, trạng thái đăng nhập | `/browser-cdp` |
| Nhập khẩu tiểu thuyết | Nhập khẩu, phân tích ngược, nhập khẩu tiểu thuyết, đưa sách của tôi vào | `/story-import` |
| Bàn làm việc | dashboard, bàn làm việc, xem thư viện phân tích, duyệt file dự án, mở bảng điều khiển dự án | Xem «Bàn làm việc và cập nhật phiên bản» ở dưới |
| Kiểm tra/cập nhật phiên bản | Kiểm tra cập nhật, có bản mới không, nâng cấp, cập nhật hộp công cụ | Xem «Bàn làm việc và cập nhật phiên bản» ở dưới |
| Chuyển đổi/liệt kê sách | Đổi sách, thay sách, liệt kê sách của tôi, tôi đang viết mấy cuốn, chuyển đổi dự án | Xem «Chuyển đổi nhiều sách» ở dưới |
| Quản lý thói quen tác giả | Ghi nhớ thói quen viết của tôi, chân dung tác giả, sắp xếp ký ức tác giả, quên sở thích này đi | Xem «Quản lý thói quen tác giả» ở dưới |
| Tra tư liệu câu chuyện | Tra nhân vật, tra mối gieo trước, tra tiến độ, tra thiết lập, trạng thái thế nào, viết tới đâu rồi | Xem «Tra cứu» ở dưới |
| Tra tài liệu | Tra tài liệu, giúp tôi tra tài liệu, khảo cứu, tìm kiếm một chút, tìm một chút | Xem «Tra cứu» ở dưới |

Nếu khớp rõ ràng thì gọi thẳng skill tương ứng; không khớp được thì chỉ hỏi đúng mục còn thiếu. Người dùng nói “tôi muốn viết tiểu thuyết” nhưng không nói dài hay ngắn, hãy hỏi độ dài trước rồi mới định tuyến. **Thứ tự vàng của thẩm bản thảo và khử mùi**: trước `/story-review` (chỉ chẩn đoán không sửa, định cốt truyện, thiết lập nhân vật và logic), sau đó `/story-deslop` (mặc định sửa bản thảo, mài văn phong, dọn giọng AI và sửa toàn bộ dấu câu); khi cốt truyện cần đại tu thì không khử mùi trước.

### Gọi trần và người mới

Chỉ nói `/story`, không nhìn ra ý định thì đừng dán bảng định tuyến, hãy đưa bốn lựa chọn bằng lời thường: «mở một cuốn truyện dài hoặc tiếp tục viết» → `/story-long-write`; «viết một truyện ngắn» → `/story-short-write`; «sửa một chương để bớt mùi AI» → `/story-deslop`; «thêm nữa (phân tích sách, quét bảng, nhập bản cũ, thẩm bản thảo, làm bìa)» → rồi mới liệt kê các mục nâng cao. Khi chưa từng triển khai (thư mục gốc dự án chưa có `.story-deployed`) thì trước hết đề nghị `/story-setup`, và nói rõ sau khi triển khai xong phải mở một phiên mới rồi mới bắt đầu, trợ lý viết mới phát huy tác dụng.

Khi tác giả nêu rõ muốn điền tài liệu lập sách trên nền tảng (tên sách, nội dung giới thiệu, nhãn) thì đi `/story-publish`, chỉ nói “mở sách” thì vẫn vào viết truyện dài như thường. Bản `story` cài riêng qua ClawHub không kèm theo story-publish; khi tìm không thấy nó thì nói thẳng cho tác giả, mời họ cài toàn bộ gói kỹ năng, đừng dựa vào trí nhớ mà bịa nhãn nền tảng.

### Thứ tự nhập khẩu để viết tiếp

Khi người dùng hỏi “nhập khẩu viết tiếp thì setup trước hay import trước” thì trả lời thẳng: **khuyến nghị trước `/story-setup`, mở phiên mới rồi `/story-import`; nhập xong truyện dài hãy nói `/story-long-write 写第N章` (N là chương tiếp theo sau khi nhập khẩu), truyện ngắn dùng `/story-short-write` để bổ sung hoàn thiện ý tưởng trước**. Nếu người dùng đã trực tiếp kích hoạt `/story-import`, hãy tiếp tục theo kiểm tra môi trường sẵn có của story-import: khi chưa setup, để người dùng chọn trước đi setup hoặc tiếp tục nhập khẩu nối tiếp.

## Xác định thư mục sách

“Thư mục sách” và “cuốn sách hiện tại” trong file này được tìm theo cách sau:

1. `.active-book` ở thư mục gốc dự án trỏ tới một thư mục hiện có trong dự án thì đó là cuốn sách hiện tại.
2. Nếu không, hãy từ thư mục gốc dự án đi xuống tối đa 4 tầng để tìm (bỏ qua các thư mục bắt đầu bằng `.`, `node_modules`, `拆文库/`, `对标/`); thư mục chứa thư mục con `追踪/`, `正文/`, file `正文.md`, `设定/题材定位.md`, hoặc đồng thời chứa `设定.md` và `小节大纲.md` là thư mục sách; khi tìm thấy nhiều cuốn nhưng không có `.active-book` thì hỏi tác giả chọn (như mục «Chuyển đổi nhiều sách»).
3. Độ dài: có thư mục con `正文/` hoặc `设定/` là truyện dài, có `正文.md` hoặc `设定.md` là truyện ngắn.

Khi không tìm thấy thư mục sách: tạo dự án viết thì trước hết chạy `/story-setup`; chỉ thảo luận về cấu trúc, chọn đề tài, quét bảng hoặc phân tích sách thì định tuyến thẳng. Sau khi tìm thấy thư mục sách, hãy tiếp tục theo kiểm tra môi trường của skill đích; khi cần khởi tạo hoặc bổ sung triển khai thì chạy `/story-setup`.

## Quản lý thói quen tác giả

Chọn skill viết theo truyện dài/truyện ngắn mà người dùng nêu rõ; khi không nêu thì theo độ dài của cuốn sách hiện tại. Thói quen chung không gắn với cuốn sách hiện tại giao cho `/story-long-write` quản lý; chỉ nhắm vào một cuốn cụ thể nhưng không định vị được thì hỏi là cuốn nào, không yêu cầu lập sách trước. Tầng định tuyến chỉ chuyển giao, không đọc ghi file ký ức tác giả.

## Tra cứu

### Giao cho trợ lý nào, truyền những gì

«Tra tư liệu câu chuyện» giao cho `story-explorer`, prompt gồm ba dòng:

```text
项目目录：{书目录的绝对路径}
查询类型：{按下表选}
查询参数：{用户问到的角色名、伏笔、设定关键词或章节范围}
```

| Người dùng đang hỏi | Loại truy vấn |
|---|---|
| Một nhân vật nào đó hiện ở trạng thái gì | `character_status` |
| Một nhân vật nào đó xuất hiện ở những chương nào | `character_appearances` |
| Tình hình của một mối gieo trước nào đó | `foreshadow_status` |
| Còn những mối gieo trước nào, mối nào chưa thu hồi | `foreshadow_list` |
| Một thiết lập nào đó được định thế nào | `setting_detail` |
| Một thiết lập nào đó xuất hiện ở những chương nào | `setting_appearances` |
| Chương X đến Y đã xảy ra chuyện gì | `timeline` (tham số truy vấn mặc định kèm `perspective: reader`; khi tác giả nêu rõ hỏi chân tướng phía sau màn thì dùng `author`) |
| Đã viết tới đâu | `progress` |
| Hai nhân vật nào đó hiện có quan hệ gì | `relationship` |

Một câu chứa nhiều loại truy vấn thì gọi nhiều lần hoặc chỉ chọn loại chính nhất; khi hỏi là đề xuất sáng tác chứ không phải tra nội dung đã có thì không giao việc đó cho nó, phiên chính trả lời thẳng.

«Tra tài liệu» giao cho `story-researcher`, prompt viết theo dưới đây, tùy chọn nào không có thì bỏ cả dòng:

```text
query：{要查的主题}
type：{可选：历史考证、地理/环境、职业知识、文化习俗、器物/服饰、诗词典故、视觉参考、真实案例}
context：{可选：为什么要查，如正在写哪一段}
project_dir：{书目录的绝对路径；没有书目录时用项目根}
cdp_port：{可选：Chrome 调试端口不是 9222 时写}
```

### Trợ lý có dùng được không

> Phiên bản: trước hết đọc `.story-deployed` ở thư mục gốc dự án, lấy `agents_version` trong đó. Khi không nhất quán với `agents_version: 50` của bản này (thiếu dấu hiệu, thiếu trường/không phải số nguyên, nhỏ hơn hoặc lớn hơn 50) thì **vẫn kiểm tra và spawn như thường theo nguồn vai trò của host hiện tại**, chỉ dùng một câu bằng lời thường nhắc tác giả «trợ lý tra tài liệu là bản cũ, hãy chạy /story-setup (ZCode cập nhật plugin trước) rồi mở phiên mới»; khi lớn hơn 50, còn phải nhắc trước hết cập nhật oh-story-claudecode, không dùng setup cũ ở bản địa để hạ cấp ghi đè. Chỉ khi vai trò của host hiện tại bị thiếu hoặc không phơi bày năng lực gọi thì mới hạ cấp solo/direct, theo một câu bằng lời thường ở dưới đây báo cho tác giả, không thêm dòng ghi chú kỹ thuật nào khác.

Trước khi dùng trợ lý, chỉ làm kiểm tra khả dụng của đầu này: hiện không nằm trong subagent, có công cụ gọi của đầu này, và vai trò tương ứng dùng được (Claude `.claude/agents/*.md`, OpenCode `.opencode/agents/*.md`, Codex `.codex/agents/*.toml`, Antigravity `.agents/agents/agent-name/agent.md`; ZCode tra vai trò cùng tên do plugin đăng ký, không yêu cầu `.zcode/agents`) → có thể thử spawn. Antigravity dùng `invoke_subagent` + `TypeName` cùng tên, ZCode dùng `Agent` để phái phát theo schema thực tế, không phán đoán sai vì khác đầu. Bất kỳ mục nào không thỏa mãn hoặc trả về unknown agent thì xử lý hạ cấp:

- Khi `story-explorer` không dùng được → phiên chính trực tiếp dùng công cụ đọc file và tìm kiếm để tra từ thư mục sách (trạng thái nhân vật, mối gieo trước, tiến độ, thiết lập), trước khi trả lời hãy nói một câu «trợ lý tra tài liệu chưa được bật, lần này tôi trực tiếp lật file dự án»; khi dự án chưa triển khai thì nhắc trước `/story-setup`.
- Khi `story-researcher` không dùng được → phiên chính dùng năng lực tìm kiếm hiện khả dụng để trả lời, trước khi trả lời hãy nói một câu «trợ lý tra tài liệu chưa được bật, lần này tôi trực tiếp tìm»; nếu tìm không được thì nói đúng sự thật.

### Cách trả lời tác giả

Hãy nói chuyện trong câu chuyện (ai, ở chương nào, đã xảy ra chuyện gì); tên trường file, số hiệu mối gieo trước/sự kiện không xuất hiện đơn độc, số hiệu phải đi kèm mô tả câu chuyện. Các trường tiếng Anh và phần giải thích chỗ thiếu mà trợ lý trả về do phiên chính phiên dịch thành lời thường rồi mới nói.

## Chuyển đổi nhiều sách

Khi người dùng muốn chuyển đổi hoặc xem cuốn sách đang viết (một dự án có thể đồng thời có nhiều cuốn):

1. Theo điều 2 trong «Xác định thư mục sách», liệt kê mọi thư mục sách, đánh dấu cuốn mà `.active-book` hiện tại trỏ tới.
2. Để người dùng chọn, ghi đường dẫn tương đối của cuốn đã chọn vào `.active-book` ở thư mục gốc dự án (ghi đè nội dung gốc).
3. Khi chỉ phát hiện một cuốn thì trực tiếp xác nhận đó là cuốn sách đang hoạt động, không cần hỏi.

## Bàn làm việc và cập nhật phiên bản

- Khi khởi động hoặc dừng bàn làm việc Dashboard cục bộ, cũng như khi kiểm tra/nâng cấp phiên bản hộp công cụ, hãy đọc [references/dashboard-and-update.md](references/dashboard-and-update.md) theo nhu cầu để thực thi.
- Dashboard mặc định chỉ lắng nghe `127.0.0.1` (không mở lắng nghe mạng cục bộ); cập nhật phiên bản phải báo cáo phiên bản trước, được người dùng đồng ý rồi mới cài đặt.
