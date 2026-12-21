---
name: story-publish
description: "Chuẩn bị tài liệu phát hành tiểu thuyết: gọi là tạo và lưu tài liệu phát hành, trường thiếu để trống; sắp xếp theo nền tảng tên sách, bút danh, phân loại, nhãn và giới thiệu cần thiết. Cách kích hoạt: /story-publish, “điền tài liệu dựng sách trên nền tảng”, “biểu mẫu dựng sách”, “đặt tên sách/viết giới thiệu/chọn nhãn để phát hành”; chính văn tích lũy khoảng 2 vạn chữ, chuẩn bị lên kệ cũng áp dụng. Hiện thích ứng truyện dài của 番茄小说 và truyện ngắn 番茄短故事 (truyện ngắn không cần giới thiệu), không thay điền biểu ở trang quản trị hoặc phát hành thực tế."
metadata: {"openclaw":{"source":"https://github.com/zenstory-ai/oh-story-claudecode"}}
---

# story-publish: Chuẩn bị tài liệu phát hành

Sắp xếp các thiết lập, đại cương đã có của tác phẩm và quyết định của tác giả thành tài liệu cần điền vào biểu mẫu dựng sách của nền tảng phát hành, đối chiếu theo quy tắc nền tảng rồi lưu thành `发布资料-<平台>.md`. Quy hoạch cốt truyện và viết chính văn thuộc về `story-long-write` và các skill viết khác; khi tác giả chỉ nói “mở sách” cũng đi sang bên đó; skill này cũng không thay tác giả đăng nhập trang quản trị, điền biểu mẫu hoặc phát hành.

## Nguyên tắc

- **Mỗi lần gọi đều phải giao tài liệu.** Không được chỉ đặt câu hỏi, liệt kê kế hoạch hoặc vì thiếu hạng mục mà kết thúc lượt này; trước tiên lưu bản thảo có thể tiếp tục hoàn thiện rồi bổ sung câu hỏi, giá trị chưa xác nhận để trống. Nền tảng chưa thích ứng, thư mục sách không rõ hoặc bìa chưa sẵn sàng đều không được miễn trừ việc tạo tài liệu; trước khi trả lời phải xác nhận file có thể đọc được và đưa đường dẫn, nếu không ghi vào được thì xuất đầy đủ trong câu trả lời và giải thích nguyên nhân.
- **Chỉ khi tác giả xác nhận mới là bản chốt.** Trạng thái trường chia thành: `已确认`, `建议`, `待确认`, `待平台核实`. Im lặng không tính là xác nhận; tác giả chấp nhận toàn bộ các ứng viên thì tính là xác nhận từng hạng mục trong đó; giới thiệu câu chuyện / đại cương chỉ là tài liệu tham khảo, không tự động thành `作品简介` của nền tảng.
- **Không tự ý sửa giá trị tác giả đã chốt.** Khi tên sách, giới thiệu, bút danh có vấn đề thì chỉ ra và đưa đề xuất, giữ nguyên giá trị ban đầu.
- **Ứng viên của nền tảng chỉ lấy từ file tham khảo của skill này.** Không dựa vào trí nhớ, không chuyển dùng lẫn nhau giữa các nền tảng, không chép tài liệu quét bảng / phân tích văn bản / chọn đề; thiếu sự thật câu chuyện thì trước để trống để bổ sung câu hỏi, không bịa nhân vật hoặc điểm bán.
- **Chuẩn bị xong không có nghĩa là đã phát hành.** Tài liệu đã đầy đủ chỉ nói “tài liệu phát hành đã chuẩn bị xong”, không nói “đã nộp”, “đang xét duyệt”, “đã phát hành”.

## Đọc tài liệu tác phẩm

Thư mục sách: ưu tiên thư mục tác giả chỉ định, tiếp theo là `.active-book`; khi chỉ định mục tiêu không rõ hoặc nhiều cuốn sách không phân biệt được thì trước tiên lưu bản thảo ở thư mục làm việc hiện tại, đồng thời liệt kê thư mục sách cần xác nhận, không đoán tác phẩm, không đọc tác phẩm không rõ. Chỉ đọc, không sửa thiết lập, không khởi động giai đoạn viết.

- Truyện dài: thông tin cơ bản và `作者已定` trong `设定/题材定位.md`; cần đối chiếu nhân vật chính thì đọc thẻ nhân vật trong `设定/角色/`; khi giới thiệu cần cốt truyện hỗ trợ thì đọc `大纲/大纲.md` cùng đại cương theo quyển và đại cương chi tiết liên quan.
- Truyện ngắn: `设定.md` và `小节大纲.md`. Đoạn dẫn nộp bài là phần mở đầu của chính văn, không coi là giới thiệu trên nền tảng.
- `选题决策.md`, tài liệu phân tích văn bản và quét bảng chỉ có thể hỗ trợ đề xuất; tên sách tạm định, tên trong thẻ nhân vật và tên thư mục không tự động trở thành bản chốt. Chưa lấy được tên sách đã xác nhận thì để trống.

## Nền tảng

Hiện hỗ trợ 番茄小说 , đọc `references/fanqie.md`, các file ứng viên đọc theo nhu cầu theo hướng dẫn của nó.

Các nền tảng khác (như 知乎盐言 , 七猫 , 黑岩 ): nói rõ “hiện chưa thích ứng”, trước tiên lưu bản thảo không phụ thuộc nền tảng và để trống các trường chưa biết (không dùng tên nền tảng chưa thích ứng chạy script định dạng; phát hành chéo 番茄短故事 có thể lưu riêng `发布资料-番茄小说.md` và ghi chú nền tảng phát hành đầu tiên), mời tác giả cung cấp ảnh chụp biểu mẫu có ghi ngày, không áp quy tắc của 番茄小说 . Thêm nền tảng mới thì viết file tham khảo theo cấu trúc `fanqie.md` và đánh dấu ngày xác minh cùng phạm vi xác minh.

## Quy trình làm việc

1. Gọi là lập tức tạo và lưu khung tài liệu trước, rồi từng bước bổ sung đầy đủ (trước tiên đọc file cùng tên đã có, theo phần dưới bảo vệ phần tác giả tự sửa).
2. Đọc tài liệu tác phẩm, ghi lại các giá trị tác giả đã chốt, chỉ tạo ứng viên cho trường tác giả yêu cầu. Đọc bản tóm tắt, xung đột chính và cách câu chuyện thực hiện lời hứa để quyết định phân loại và nhãn, bằng chứng chưa đủ thì xem tiếp đại cương hoặc chính văn. Tên sách tự kiểm tra theo quy tắc nền tảng và ghi số chữ.
3. Theo tài liệu tham khảo nền tảng, đối chiếu từng trường về giá trị cho phép, giới hạn số lượng và độ dài; hạn chế mà tài liệu tham khảo không viết thì đánh dấu `资料未说明`.
4. Khi đã có tên sách, bút danh và căn cứ đề tài thì xử lý theo `封面`, không lấy việc xác nhận giới thiệu làm điều kiện tiên quyết. 番茄短故事 không cần giới thiệu trên nền tảng, dùng bản tóm tắt trong thiết lập, `这篇用的套路` (sách cũ gọi là `题材招式`) và cảm xúc mục tiêu để hỗ trợ bìa.
5. Thông tin đã biết trong lượt này viết vào tài liệu, trường chưa lấy được hoặc chưa xác nhận để trống và liệt kê trong `待作者确认`; trả lời nêu rõ đường dẫn file, các hạng đã điền và hạng thiếu, chỉ khi mọi yêu cầu đều có kết luận mới nói “tài liệu phát hành đã chuẩn bị xong”.
6. Tài liệu phát hành là căn cứ cho các giá trị điền vào nền tảng. Khi tên sách đã xác nhận không khớp với tên trong `设定/题材定位.md` (truyện ngắn là `设定.md`) thì lưu xong báo cho tác giả; việc sửa thiết lập và thư mục sách giao cho skill viết, skill này không sửa.

## Bìa

Trước tiên xem công cụ tạo ảnh khả dụng trong phiên hiện tại (không phán đoán dựa vào tên mô hình), mời tác giả chọn “tạo trực tiếp”, “chỉ prompt” hoặc “tạm hoãn”; đã chọn và thực hiện được thì không hỏi lại. Không vì thiếu công cụ mà chuyển sang dùng API trả phí.

Giao tên sách đã xác nhận, bút danh, nền tảng, **độc giả mục tiêu (hướng nam / hướng nữ) và phân loại chính của nền tảng** cùng căn cứ đề tài cho `story-cover`: truyện dài dùng đề tài và mô típ cốt lõi; truyện ngắn dùng bản tóm tắt, `这篇用的套路`, cảm xúc mục tiêu. Giới thiệu chỉ làm bổ sung, không vì bìa mà bắt buộc phải có giới thiệu. Thiếu tên sách / bút danh thì để trống và liệt vào việc cần làm; thiếu căn cứ đề tài cũng liệt vào `待确认`. Tạo trực tiếp đi theo toàn bộ quy trình, chỉ prompt đi Step 1–3; prompt đầy đủ ghi vào `封面`, thành công thì ghi thêm đường dẫn ảnh. Công cụ thất bại hoặc tạm hoãn thì viết rõ nguyên nhân, không chặn việc lưu; thất bại chuyển sang chỉ prompt phải được tác giả đồng ý; chỉ có prompt thì không gọi là “bìa đã sẵn sàng”, đề xuất phong cách không thay thế quy cách của nền tảng.

## File tài liệu phát hành

Tên file là `发布资料-<目标平台>.md`, nền tảng mục tiêu dùng nguyên văn `platform` trong metadata tham khảo nền tảng (ví dụ `发布资料-番茄小说.md`; nền tảng chưa biết thì trước dùng `发布资料-待确认平台.md`, không áp các trường của nền tảng, không tuyên bố đã qua kiểm tra của nền tảng, xác nhận xong mới di chuyển và bổ sung đầy đủ). Đặt trong thư mục sách (truyện dài đặt ở cấp trên của `正文/`, truyện ngắn đặt ở thư mục chứa `正文.md`, chưa có chính văn thì đặt trực tiếp dưới thư mục sách; thư mục sách chưa biết thì trước lưu ở thư mục làm việc hiện tại, vị trí liệt vào `待确认`). Đã có file cùng tên thì đọc trước: có xung đột do tác giả tự sửa thì giữ nguyên file gốc, bản thảo lượt này lưu thành file khác không trùng tên và mời tác giả xác nhận; không xung đột thì trực tiếp bổ sung đầy đủ hoặc giữ tài liệu đã có, không mỗi lần gọi lại tạo file trùng lặp.

File này sau này sẽ được chương trình đọc để điền biểu mẫu ở trang quản trị, phải điền theo định dạng cố định dưới đây:

- Phần đầu mỗi dòng một hạng mục metadata, lần lượt là `> 格式版本：1`, `> 目标平台：<platform>`, `> 作品类型：长篇` hoặc `短故事`, `> 核验：<核验日期与范围>`.
- Ngay sau metadata là `# 书本名称：<书名>`, tiếp theo là các trường cơ bản, `## 封面`, nhãn hoặc phân loại của nền tảng, giới thiệu cần thiết, `## 待作者确认`, `## 待平台核实`, `## 来源说明`. Khi quy tắc nền tảng `synopsis: false` thì không xuất `作品简介` ( 番茄短故事 ); các phần còn lại giữ nguyên. Trường cơ bản và nhãn lấy `basics`, `tag_sections` làm chuẩn, mỗi trường một dòng riêng `- 字段：值`, nhiều giá trị phân tách bằng dấu 、.
- Giá trị trường chỉ có ba loại: giá trị đã xác nhận; `（不填）`, nghĩa là tác giả quyết định không điền (ngoại lệ là `## 封面` ở trường `模式`, khi chưa chọn thì trực tiếp để trống); để trống, nghĩa là chưa chốt, và liệt kê trong `待作者确认`. Tên sách chưa chốt thì tiêu đề viết thành `# 书本名称：`, giới thiệu chưa chốt thì mục nhỏ để trống. Đề xuất, giải thích và từ giữ chỗ đều không viết vào giá trị trường.
- Bản thảo đề xuất như tên sách ứng viên, giới thiệu, nhãn, cùng các việc cần tác giả đến giao diện trang quản trị xem, đều đặt vào `## 待作者确认`; quy tắc thiếu hoặc phạm vi áp dụng không rõ đặt vào `## 待平台核实`; hai mục này không có việc gì thì viết `无`. Nguồn và căn cứ xác minh đặt vào `## 来源说明` ở cuối.

Ví dụ truyện dài ( 番茄小说 ):

```markdown
> 格式版本：1
> 目标平台：番茄小说
> 作品类型：长篇
> 核验：2026-10-29；标签对照 Web 创建作品弹窗，App 与提交结果未核验

# 书本名称：<书名>

- 作者/笔名：
- 签约模式：<连载模式/完本模式；未决时留空>
- 目标读者：
- 主角1：
- 主角2：

## 封面

- 模式：<直接生成/仅提示词/暂缓；未选时留空>
- 状态：<分开写，如「提示词已生成，图片未生成」，勿写「暂无」>
- 提示词：<完整提示词原文>
- 图片：<已保存的图片路径>

## 阅读标签

- 主分类：
- 主题：
- 角色：
- 情节：

## 内容标签

- 情节：
- 情感：
- 人设：
- 世界观：

## 作品简介

## 待作者确认

## 待平台核实

## 来源说明
```

Prompt dài có thể đặt trong khối mã (ngay dòng dưới `- 提示词：`). Không liệt kê danh sách ứng viên đầy đủ, trừ khi tác giả yêu cầu.

## Kiểm tra định dạng

Sau khi lưu, dùng Node.js chạy `node scripts/check-publish-format.js <发布资料文件>` trong thư mục gốc của skill này. Script chỉ đọc: FAIL là file không hợp yêu cầu định dạng, hoặc đã điền tùy chọn và nhãn nền tảng không có, cần sửa xong chạy lại; WARN là giá trị đã xác nhận có thể bị nền tảng từ chối (như tên sách, độ dài), chuyển cho tác giả biết, không thay tác giả sửa. Môi trường không chạy được script thì đọc lại file đối chiếu từng hạng, đồng thời báo cho tác giả biết chưa chạy kiểm tra tự động.
