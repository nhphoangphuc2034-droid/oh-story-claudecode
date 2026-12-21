---
name: story-deslop
version: 1.0.0
description: "Khử mùi AI trong tiểu thuyết mạng và tinh tu chữ nghĩa (mặc định sửa bản thảo). Chuyên quản biểu đạt, cách dùng bút trong cảnh và chỗ đứt gãy nhân quả cục bộ kiểu AI, dọn giọng AI và phần nước, giữ văn phong của tác giả và cốt truyện đã định. Cách kích hoạt: /story-deslop, /khử mùi AI, “khử mùi AI”, “bài này quá AI rồi”, “khử mùi AI cho tiểu thuyết mạng”."
metadata: {"openclaw":{"source":"https://github.com/zenstory-ai/oh-story-claudecode"}}
---
# story-deslop: Khử mùi AI trong tiểu thuyết mạng (tinh tu chữ nghĩa · mặc định sửa bản thảo)

**Định vị**: sửa cảm giác “đọc lên có giống người thật viết không, có trôi miệng không, có giọng AI và phần nước không” — dọn câu thức AI / giọng biện chứng kiểu công văn / cách lặp lại đồng nghĩa ba lớp, nén đoạn nước, phá phần khái quát trở lại cảnh hiện trường đối thoại trực diện, chỉnh dấu câu và bố cục, **bảo vệ cốt truyện và kết cục đã định**. **Thứ tự vàng**: trước `/story-review` để định cốt truyện và logic, rồi `/story-deslop` để mài chữ nghĩa.

**Phán quyết văn phong**: trước tiên đọc [references/style-resolution.md](references/style-resolution.md), nạp văn phong của sách này, tái sử dụng `style_resolution` của bên gọi và sở thích của tác giả; khi gọi riêng lẻ thì dựa trên yêu cầu hiện tại và văn phong của sách này để phán quyết rồi truyền cho người thực thi tiếp theo.

## Ranh giới thực thi

- Khi không giới hạn phạm vi thì kiểm tra biểu đạt, cách dùng bút và nhân quả cục bộ kiểu AI ba lớp; khi chỉ định từ câu, đoạn văn hoặc loại vấn đề thì chỉ kiểm tra phạm vi được chỉ định.
- **Không vượt ranh giới thẩm truyện lớn**: điểm bán cốt lõi, nút thắt trả phí, khả năng giữ chân trên nền tảng, tính nhất quán của thiết lập xuyên chương, mối gieo trước dài tuyến và đại cương thuộc về `/story-review`. Lớp thứ ba chỉ sửa **điểm đứt gãy cục bộ / giải thích máy móc trong một cảnh do AI lười biếng gây ra** (câu trước đã lấy đi mà câu sau vẫn còn đó, trong một câu thái độ không có quá độ đã lật 180 độ, lời kể cứng ép đóng dấu thay hành động ở giữa, giải thích máy móc nhân quả hiển nhiên); gặp lỗi cứng thật về cốt truyện cần sửa sự kiện cốt lõi, quyết định, thắng thua, chiều hướng quan hệ hoặc bổ sung thiết lập lớn, **không mở rộng viết phương án tái cấu trúc**, chỉ đánh dấu một câu “chỗ này nghi thiếu căn cứ cốt truyện, đề nghị trước đi `/story-review` hoặc skill viết”.
- Có thể trực tiếp sửa biểu đạt, xóa lặp lại đồng nghĩa ba lớp và phần thừa, phá đoạn khái quát trở lại hiện trường, bổ sung sự tiếp nối trong một cảnh, đồng thời bảo vệ mối gieo trước, lựa chọn của nhân vật và thứ tự tiết lộ; **nghiêm cấm tự ý sửa tên nhân vật đã có** (tên rập khuôn bị chặn ngay từ lúc lập hạng mục tạo thẻ nhân vật). Không dựa vào thêm động tác nhỏ, bày cảnh trống hoặc cứng tạo xung đột để chế tạo “cảm giác người thật”; viết thẳng chính xác cảm xúc, tính toán của nhân vật và khoảng dừng mang chức năng đều có thể giữ lại, không áp độ dài câu cố định hoặc tỉ lệ cắt giảm.
- Chỉ yêu cầu kiểm tra thì chỉ đưa chẩn đoán, không sửa bản thảo; nói “khử mùi AI”, “bài này quá AI rồi” thì xử lý theo sửa bản thảo. Báo cáo cho tác giả dùng lời thường, vị trí nguyên văn và hậu quả cho cảm giác đọc, không viết tên loại kiểm tra hoặc trường của script.
- Truyện dài (có `正文/` và `追踪/`) liên quan đến sửa cốt truyện / kết cục thì chuyển sang `/story-long-write` “sửa chương X” và đồng bộ theo dõi; chỉ sửa biểu đạt, cách dùng bút và sự tiếp nối trong một cảnh thì có thể sửa trực tiếp, có thay đổi trường theo dõi thì bổ sung cập nhật sau. Tiếp nhận kết luận của `/story-review` chỉ lấy những điểm thuần chữ nghĩa / cách dùng bút có thể định vị; gọi riêng lẻ thì không tra, không ghi nhớ thói quen của tác giả.

## Quy trình khử mùi

### Phase 1: Đọc nguyên văn và quét ba lớp

Phiên chính xác định độ dài theo thỏa thuận với tác giả và của dự án, không chỉ định thì đọc bản tóm tắt, chính văn và cấu trúc chương để phán đoán. Đường dẫn dùng để định vị thư mục sách, tên file không quyết định độ dài. Truyện ngắn bắt buộc đọc [references/short-deslop.md](references/short-deslop.md), bảng bao phủ quy tắc của nó ưu tiên hơn giá trị mặc định chung.

Đọc [references/deslop-guide.md](references/deslop-guide.md) (gồm phương pháp ba lớp biểu đạt / cách dùng bút / nhân quả cục bộ và mục `按检测类别或问题限定范围` trong deslop-guide.md); khi script trúng loại không tự minh thì tra thêm [references/signal-index.md](references/signal-index.md) khi cần, cần đối chiếu từ điều cụ thể thì tra thêm [references/banned-words.md](references/banned-words.md). Đọc thông chính văn lần này và khi cần thì tra phần trước liên quan / thiết kế đã định, không đọc toàn bộ sách không liên quan; tài liệu thiếu thì đánh dấu chưa rõ. Nhiều chương thì chạy xong Phase 1–4 từng chương rồi mới vào chương tiếp theo.

Chính văn cục bộ trước tiên tiền kiểm tra (thực thi ở thư mục gốc của skill này, chính văn dùng đường dẫn tuyệt đối). Đổi `MODE` dưới đây thành `short` (gồm chính văn độc lập và tên file bất kỳ) hoặc `long` đã phán đoán, truyện ngắn và truyện dài chạy riêng theo từng đợt:

```bash
node scripts/check-ai-patterns.js --check --fail-on=review_required --mode=MODE <正文文件...>
```

Script trúng chỉ là đầu mối, không trúng không thay thế việc quét ba lớp. Trọng điểm phúc tra `review_required` (ưu tiên viết lại, thật sự thuộc nhu cầu cốt truyện thì có thể giải thích lý do giữ lại hoặc đăng ký danh sách trắng), trở lại ngữ cảnh phán đoán `advisory`. Trong 6 dòng đầu của file có `<!-- 去味:跳过 -->` thì vẫn khử mùi như thường: xóa sạch `review_required` rồi xóa dòng này, chưa xóa sạch thì giữ lại và báo cho tác giả.

### Phase 2: Định vị vấn đề và xác định cách sửa

Từng điều ghi lại vị trí nguyên văn, tổn thất cho cảm giác đọc, căn cứ còn thiếu và cách sửa tối thiểu, phân biệt “sửa trực tiếp / cần thiết kế chờ ủy quyền / tài liệu không đủ”. Trước định điều kiện để câu chuyện đứng vững, rồi điều chỉnh cách dùng bút trong cảnh, cuối cùng sửa từ câu; chỗ trống cốt truyện chưa được ủy quyền thì trước sửa các hạng có thể sửa độc lập, không dùng câu tổng kết hay động tác nhỏ che đậy chỗ thiếu nhân quả. Chỉ kiểm tra thì đến đây giao theo mẫu phía dưới, khi sửa bản thảo thì làm căn cứ cho Phase 3.

<!-- author-report -->
```md
## 检查结果
- 表达：{实际问题 / 未发现明显问题 / 本次未检查}
- 用笔：{实际问题 / 未发现明显问题 / 本次未检查}
- 局部因果：{单场局部断层 / 未发现明显问题 / 疑似剧情硬伤（转 `/story-review`）/ 本次未检查}

| 位置与原文 | 读起来有什么问题 | 建议怎样处理 |
|---|---|---|
| {可定位原文} | {具体损失或断点} | {直接改法，或需设计的最小选项与影响} |

{资料不足写清无法核实什么；无则省略。}
```

### Phase 3: Sửa bản thảo theo ủy quyền

> Host và phiên bản: chỉ kiểm tra `narrative-writer` của host hiện tại: Claude `.claude/agents/{agent}.md` (`subagent_type`), OpenCode `.opencode/agents/{agent}.md` (`subagent` với trường `agent` tương ứng), Codex `.codex/agents/{agent}.toml` (`agent_type`), Antigravity `.agents/agents/agent-name/agent.md` (`invoke_subagent` + `TypeName`), vai trò do plugin ZCode đăng ký (`Agent` theo schema hiện tại). Trước đọc file `.story-deployed` ở gốc dự án, lấy trường `agents_version`: không khớp với `agents_version: 50` thì vẫn kiểm tra và spawn như thường, dùng một câu lời thường nhắc cập nhật (nhỏ hơn 50 thì nhắc chạy `/story-setup` rồi mở phiên mới, lớn hơn 50 thì nhắc trước tiên cập nhật plugin / kho mã, không dùng bản cũ hạ cấp ghi đè). Chỉ khi vai trò của host hiện tại thiếu hoặc không gọi được mới hạ cấp sửa trực tiếp, dùng lời thường nói với tác giả “lần này do tôi trực tiếp sửa”, không thêm dòng ghi chú kỹ thuật.

Trước khi sửa file, trước tiên sao lưu nguyên văn vào `.story/work/去味原稿/{YYYYMMDD}_{原文件名}` trong sách, để Phase 4 đối chiếu và tác giả rút lại. Đã ở trong `narrative-writer` hoặc host không có vai trò khả dụng thì sửa trực tiếp; nếu không thì phái `narrative-writer` của host hiện tại thực thi (phương pháp do người viết nạp theo bảng đọc của chính mình, không chép nguyên văn quy tắc):

```text
项目目录：{绝对路径}
任务描述：审查+去AI味
正文文件：{本章/本篇绝对路径}
已读依据：{相关前文、设定与设计路径；缺失写明}
检查范围：{完整三层 / 指定段落、问题或类别}
本次诊断：{表达、用笔、故事实际问题与原文位置}
执行授权：{可直修范围；已授权重写及须保留的事实、结果、揭露时机}
文风路径：{本书文风全文路径；无则写无}
style_resolution：{生效要求及来源、覆盖的默认条款、事实与信息边界}
作者偏好：{调用方已有偏好；无则写无}
篇幅与格式：{长篇/短篇、字数与格式要求；短篇须读 short-deslop.md}
检测模式：{与预检一致的 short 或 long}
检查分工：只做本次语义改稿，不按细纲补情节；父流程负责最终脚本复扫。
返回：按授权直接落改；只回路径、实际修改、未解决项与必要设计方案，不回全文。
```

### Phase 4: Đọc lại và thu dọn file

Đối chiếu bản sao lưu nguyên văn, thiết kế đã định và ủy quyền, đọc thông toàn bộ cảnh, phúc tra sự thật, lựa chọn, nhân quả, sự tiếp nối cảm xúc và mức độ chi tiết / lược có giữ được hay không, có đưa vào cách thức rập khuôn mới hay không. Sau khi ghi xuống đĩa, dùng `MODE` đã tiền kiểm tra quét lại:

```bash
node scripts/check-ai-patterns.js --check --fail-on=review_required --mode=MODE <正文文件...>
node scripts/check-degeneration.js --check --fail-on=review_required <正文文件...>
```

- Thoát 1 là có `review_required` hoặc `blocking`, thoát 2 là lỗi lệnh / file.
- `review_required` về câu thức và thoái hóa (gồm dòng pinyin dùng để che chắn / dòng metadata của tác giả) ưu tiên viết lại tự nhiên, thật sự cần giữ lại có thể giải thích lý do (truyện dài khi nộp truyền `--ack <rule-id>:<理由>`) hoặc đăng ký danh sách trắng; thoái hóa `blocking` (lặp lại / vòng vo / cắt cụt / ký tự giữ chỗ / đậm còn sót / từ kỹ thuật dự án) phải viết lại đoạn bị tổn hại rồi đối chiếu lại sự thật.
- Sau khi sửa ngữ nghĩa xong và không còn chặn cứng thì chỉnh dấu câu (khử mùi đầy đủ chạy script; sửa cục bộ chỉ sửa thủ công trong phạm vi):

```bash
node scripts/normalize-punctuation.js --mode=MODE <正文文件...>
```

Script dấu câu giữ lại dấu trích dẫn, bảng hệ thống `【…】`, dấu ba chấm chuẩn `……` và dấu gạch ngang chuẩn `——` (truyện ngắn và truyện dài đều giữ `——` chuẩn, chỉ sửa gạch ngang dị dạng / dấu gạch nối đôi và xóa đường phân cách độc lập; lời kể `——` quá dày giao `check-ai-patterns.js` phúc tra), mặc định không sửa dấu trích dẫn (tác giả yêu cầu rõ ràng mới thêm `--quote-mode`). Chỉ nhằm vào vấn đề mới phát hiện, tối đa quét lại ba vòng, không có vấn đề mới thì dừng; script không dùng được thì nói thật, không tuyên bố đã qua.

### Phase 5: Giao kết quả thực tế

Theo ba lớp giải thích xử lý thực tế (nhiều chương liệt kê từng chương), khi có chỗ trống thiết kế chưa được ủy quyền thì không được xưng vấn đề đã sạch; chỉ báo số chữ đã thực kiểm và thay đổi, người dùng yêu cầu mới lưu riêng file báo cáo.

<!-- author-report -->
```md
## 改稿结果
- 表达：{改了什么；保留了哪些有效写法；未查则写本次未检查}
- 用笔：{压缩/展开处及原因；未查则写本次未检查}
- 局部因果：{已修单场承接与笔误；遇剧情硬伤已标明转 `/story-review` 或写作 skill；未查则写本次未检查}

### 代表性改动
{少量改前/改后对照与读感变化；无修改不列。}

### 尚需处理
{原文位置、缺口、最小选项及后文影响；无则省略。}

{文件模式：给修改路径与 ≤200 字片段，不回全文；零散贴入片段：给改后全文。}
{有备份时：改前原文留在 {备份路径}，想撤回告诉我。}
```

## Liên kết quy trình

Thay đổi cốt truyện cấp truyện dài chuyển sang `/story-long-write`; cần tiếp tục thiết kế cốt truyện mang theo chỗ trống thì vào `/story-long-write` hoặc `/story-short-write`; thẩm bản thảo đa góc nhìn đầy đủ chuyển sang `/story-review`.
