---
name: story-review
version: 1.1.1
description: "Tổng biên tập thẩm bản thảo đa góc nhìn (chỉ chẩn đoán, không sửa). Kiểm tra điểm bán của câu chuyện, điểm độc thương mại và khả năng giữ chân độc giả, OOC nhân vật và sức căng đối thoại, tính nhất quán về sự thật xuyên chương và mối gieo trước; full ba góc nhìn, lean hai góc nhìn, thiếu trợ lý thì tự động hạ cấp xuống solo, không xếp hạng S1–S4 cho giọng AI ở tầng chữ bề mặt. Cách kích hoạt: /story-review, thẩm bản thảo một chút, giúp tôi thẩm một chút."
metadata: {"openclaw":{"source":"https://github.com/zenstory-ai/oh-story-claudecode"}}
---
# story-review: Tổng biên tập thẩm bản thảo đa góc nhìn (chỉ chẩn đoán, không sửa)

> **Phiên bản:** Trước hết đọc file `.story-deployed` ở gốc dự án và lấy trường `agents_version` trong đó. Khi giá trị này không khớp với `agents_version: 48` của bản hiện tại (thiếu, không phải số nguyên, hoặc nhỏ hơn/lớn hơn 48) thì **vẫn kiểm tra vai trò theo nguồn của host hiện tại và spawn như thường**; chỉ dùng một câu bằng lời thường trong mục «lần này thẩm bản thảo thế nào» để nhắc cập nhật (nhỏ hơn 48 thì nhắc chạy `/story-setup` rồi mở phiên mới, riêng ZCode thì cập nhật plugin trước; lớn hơn 48 thì nhắc thêm là trước hết hãy cập nhật oh-story-claudecode, đừng dùng bản cũ hạ cấp đè lên). Lời nhắc về phiên bản không kích hoạt hạ cấp.

**Định vị:** kiểm tra «truyện có hay để xem không, có hợp logic không, có giữ chân người đọc không, thiết lập có sụp đổ không» — chuyên thẩm các điểm độc thương mại, tình trạng người đọc lướt bỏ ngay màn hình đầu, nhịp điểm bán và móc câu, OOC nhân vật/sức căng CP, tính nhất quán về sự thật xuyên chương và mối gieo trước; chỉ đưa ra chẩn đoán và hướng sửa tối thiểu, không động vào chính văn (có thể sửa phần theo dõi của truyện dài). **Chữ ở tầng bề mặt, giọng AI, dấu câu và cách trình bày dọc trên màn hình thuộc về `/story-deslop`; skill này không xếp hạng S1–S4 cho tầng chữ bề mặt.** **Thứ tự vàng:** trước hết dùng `/story-review` để định cốt truyện và logic, sau đó dùng `/story-deslop` để mài văn phong và khử giọng AI.

**Luật sắt khi thực thi: thẩm bản thảo chỉ lo tìm lỗi, không đứng ra bảo chứng cho bản thảo gốc; việc script kiểm tra đạt không thay thế được thẩm tra về cốt truyện và logic.**

**Phán quyết văn phong:** Trước hết đọc [references/style-resolution.md](references/style-resolution.md), nạp văn phong của cuốn này, dùng lại `style_resolution` và sở thích của tác giả do bên gọi đưa sang; khi gọi riêng lẻ thì phán quyết theo yêu cầu hiện tại và văn phong của cuốn này rồi giao cho người thực thi ở bước sau. Chỉ tiếp nhận sở thích đã có từ bên gọi; khi gọi độc lập thì không tra cứu và không ghi vào trí nhớ của tác giả; sở thích không được làm giảm mức độ nghiêm trọng hay bỏ qua xung đột về sự thật.

## Phase 0: Kiểm tra trước và hạ cấp (phải thực thi trước)

1. **Xác định chế độ yêu cầu:**
   - `full` (**khuyên dùng mặc định**, 3 Agent trực giao: `story-architect` phụ trách cấu trúc và giữ chân độc giả về mặt thương mại, `character-designer` phụ trách dựng nhân vật và đối thoại, `consistency-checker` phụ trách sự thật và logic)
   - `lean` (`story-architect` cộng thêm một trợ lý): Khi yêu cầu rõ ràng có nhắc đối chiếu dòng thời gian, mối gieo trước hoặc thiết lập thì chọn `consistency-checker`; khi yêu cầu rõ ràng có nhắc đối chiếu nhân vật, đối thoại hoặc quan hệ thì chọn `character-designer`. Nếu chỉ định cả hai loại đó thì chạy `full`; nếu nói rõ chỉ cần hai góc nhìn thì trong phiên hiện tại tự mình kiểm tra thêm các trọng điểm chưa được phái. Nếu chưa chỉ định thì đọc bản tóm tắt và các cảnh then chốt, dựa trên rủi ro chính của bản thảo này để chọn trợ lý, đừng phân phái theo kênh.
   - `solo` (thẩm trực tiếp ngay trong phiên hiện tại). Khi đang thực thi trong subagent thì cấm spawn đệ quy, cứ hạ cấp thẳng xuống `solo`.
2. **Kiểm tra vai trò và công cụ của host hiện tại** (chỉ kiểm tra nguồn của host hiện tại, không quét chéo sang host khác, không vì file của host khác hoặc dấu triển khai khác mà hạ cấp):

| Host | Nguồn vai trò và cách xác định hợp lệ | Công cụ phái phát |
|---|---|---|
| Claude Code | `.claude/agents/{agent}.md`, frontmatter có `name:` khớp với mục tiêu | `subagent_type` |
| OpenCode | `.opencode/agents/{agent}.md`, frontmatter chứa `mode: subagent` và danh sách quy tắc `permissions:` (dạng số ít `permission:` coi như chờ triển khai lại) | `subagent` (`agent`) |
| Codex | `.codex/agents/{agent}.toml`, phân tích được TOML và chứa `name`, `description`, `developer_instructions` | `agent_type` |
| Antigravity | `.agents/agents/agent-name/agent.md`, frontmatter chứa `name` khớp, `mainAgent: false`, `subagent: true`, và `tools` không rỗng | `invoke_subagent` (`TypeName`) |
| ZCode | Vai trò cùng tên do plugin đã bật đăng ký (không yêu cầu `.zcode/agents/`); khi định nghĩa không đọc trực tiếp được thì lấy đăng ký lúc chạy làm chuẩn | `Agent` (theo schema hiện tại) |

3. **Quy tắc hạ cấp:** Khi bất kỳ vai trò bắt buộc nào bị thiếu/hư hỏng, công cụ phái phát của host hiện tại không dùng được, hoặc lúc chạy có bất kỳ lần spawn nào thất bại, lập tức ngừng phái phát tiếp và chuyển sang `solo` để thẩm lại (không lấy kết quả một phần làm kết luận full/lean). Cách làm thực tế và lý do hạ cấp chỉ được nói rõ bằng lời thường ở đầu báo cáo trong mục «lần này thẩm bản thảo thế nào», không thêm dòng ghi chú kỹ thuật.

## Tiêu chuẩn thẩm bản thảo và quy tắc về tài liệu tham khảo

### Báo cáo hướng tới tác giả (bắt buộc tuân thủ)

Viết cho tác giả đọc: đã thẩm cái gì, chỗ nào cần sửa, vì sao phải sửa (dùng cảm nhận của độc giả và hậu quả đối với câu chuyện, kèm trích dẫn nguyên văn), những việc cần tác giả quyết định, và bước tiếp theo. Tên reviewer, S1–S4, Gate, tên loại của detector, tên script, PASS/FAIL, tên trường nội bộ không đưa vào chính văn; vị trí thì viết «chương N/tiết N, trích dẫn» hoặc «chương N/tiết N đoạn M». Đổi mức ưu tiên sang lời thường: S1/S2 → **phải sửa**, S3 → **nên sửa**, S4 → **có thể không sửa** (báo cáo một chương tập trung vào **Top 3–5 vấn đề chí mạng**, các điều chỉnh chi tiết nhỏ thì gập lại hoặc bỏ qua).

### Thứ tự phân giải tài liệu tham khảo

Lần lượt lấy tầng khớp đầu tiên (không sao chép thủ công từ `references/`): `{项目根}/{.claude,.opencode,.codex,.zcode}/skills/{规范路径}` → `{项目根}/skills/{规范路径}` (OpenClaw/Reasonix/generic) → `{项目根}/.agents/skills/{规范路径}` (Antigravity) → thư mục hiện đang nạp skill này hoặc thư mục toàn cục cùng tên.

Đường dẫn chuẩn (cấm dùng tên file trần, cấm đọc references ở nơi khác xuyên qua skill khác):

| Mục đích | Đường dẫn chuẩn |
|---|---|
| rubric nội dung thông dụng | `story-review/references/quality-rubric.md` |
| Bảo vệ điểm bán và mức bao phủ cho truyện ngắn | `story-review/references/short-deslop.md` |
| rubric theo nền tảng | `story-review/references/rubrics/{fanqie,qidian,female,zhihu,short-shuang}.md` |
| Script kiểm tra nhẹ | `story-review/scripts/check-degeneration.js` · `story-review/scripts/check-ai-patterns.js` |

### Gói tiêu chuẩn thẩm bản thảo tích hợp sẵn (bắt buộc dùng khi đường dẫn không đọc được)

Khi file tham khảo không đọc được thì bắt buộc dùng mục này, đồng thời ghi chú trong «lần này thẩm bản thảo thế nào» là đã thẩm theo tiêu chuẩn tích hợp sẵn.

Dưới đây là rubric nội dung tiểu thuyết mạng thông dụng:
- Phủ quyết một phiếu điểm độc thương mại: nhân vật chính đột nhiên ngu đi một cách vô lý rồi chịu thiệt thòi mà không phản kháng, nhân vật thánh mẫu tha cho kẻ thù không đội trời chung, đoạn mở đầu nhồi thuật ngữ thiết lập thành cả đoạn dài, tên người/tên địa danh không gắn với tình cảnh khiến độc giả quá tải nhận thức, phần giới thiệu/phần mở đầu lừa dối kỳ vọng, nhân vật phụ cướp mất điểm nhấn cốt lõi hoặc quyền quyết định; trúng một điểm là S1/S2.
- Kiểm tra trượt đọc 150 chữ đầu (chỉ áp dụng cho đoạn mở đầu/3 chương đầu hoặc phần mở đầu): Trong 150 chữ đầu phải dựng được nhân vật cụ thể, tình cảnh cùng điểm bất thường/khủng hoảng/mức đặt cược (cách vào truyện kiểu bom tấn kinh điển, chỉ cần có xung đột là đạt); nếu chỉ lan man trống rỗng, hồ sơ tĩnh/bức tường thiết lập, hoặc phần mở đầu truyện ngắn lặp lại cảnh cũ thì xếp S2/S3.
- Điểm bán cốt lõi: câu chuyện phải tiến triển quanh một điểm bán rõ ràng; thiếu điểm bán thì ít nhất là S2.
- Đẩy xung đột tiến: phải có trở ngại thật, tư lợi quay lại cắn ngược, cái giá phải trả hoặc thông tin được đẩy tới (chương thường ngày/tích lũy/chuyển tiếp thì xét theo định vị của chương đó); thuần túy chuyện phiếm, đi qua cho xong mà không gặp trở lực, hoặc phản diện ngu đi rồi tự dâng mạng thì ít nhất là S2.
- Điểm kẹt nhiệm vụ: bị kẹt bởi trở ngại cho tới khi phát sinh biến số bất ngờ, cái giá phải trả hoặc mối gieo trước mới; nếu là cảnh thừa có thể xóa đi được hoặc chỉ đi qua cho xong rồi tự dâng mạng thì ít nhất là S3.
- Sổ sách kìm nén và giải phóng cảm xúc: số nhịp kìm nén/giải phóng phải khớp nhau; truyện dài tránh dồn nén liên tiếp hơn 3 chương mà không có điểm sảng khoái nhỏ, hoặc sau cao trào thì máy móc nhồi thêm khủng hoảng liên tục; truyện ngắn tránh phơi hết lá bài trước điểm trả phí 32%–44% hoặc cho phản diện chịu kết cục quá nhẹ; nhịp phẳng lì/đột ngột là S2/S3.
- Móc câu và kỳ vọng: đầu chương/cuối chương phải để lại câu hỏi cho phần sau; không có kỳ vọng thì ít nhất là S2.
- Vòng lặp cốt truyện: chương căng thì theo chuỗi mục tiêu của chương → trở ngại thật → phản kích và đấu trí → cái giá phải trả → kỳ vọng mới; chương lỏng thì phải nói rõ sự thay đổi trạng thái, đi qua cho xong không gặp trở lực hoặc thiếu một mắt xích thì ít nhất là S2.
- Xây dựng cao trào: chương cao trào phải có tích lũy, tạo khoảng chênh lệch rồi thu hồi xứng đáng theo từng lớp có thứ tự; thiếu chuẩn bị trước/thiếu thu hồi là S2/S3.
- Động cơ nhân vật: hành vi phải hợp với tư lợi và áp lực tình cảnh (kênh nữ tần phải giữ chủ thể tính của nữ chính và ranh giới bình đẳng khi đối diện với nam chính); nếu thất thật, phản diện như giấy ngu đi rồi tự dâng mạng, hoặc mù quáng vì tình yêu/ganh đua với phụ nữ khác/kiểm soát kiểu gia trưởng thì là S1/S2.
- Chất lượng đối thoại: phải có khoảng chênh lệch thông tin, phân biệt được tiếng nói của từng người và có qua lại đối đáp (truyện ngắn được phép đối đầu trực diện); nếu nhân vật chỉ biết nói như tài liệu hướng dẫn hoặc một người diễn thuyết dài đoạn thì là S2/S3.
- Tiến triển quan hệ: mức độ thân mật phải khớp với giai đoạn, không có yếu tố kích hoạt mà nhảy vọt thì là S1/S2 (truyện ngắn nếu có yếu tố kích hoạt thì có thể nhanh chóng trở mặt; kênh nữ tần cấm ngoại tình thật/bạo lực được tẩy trắng thành kết thúc có hậu và bỏ thuốc ép buộc quan hệ).
- Nhất quán thiết lập: phải hợp quy tắc, dòng thời gian, manh mối được đặt trước, ranh giới ai được biết chuyện gì, các con số chi tiết và kiến thức thường thức về thời đại/ngành nghề; có xung đột là S1/S2.
- Trạng thái mối gieo trước: trạng thái phải theo dõi được; mật độ chỉ mang tính nhắc nhở, chỉ khi gây rối loạn mới nâng lên S2+.

Phần dự phòng theo nền tảng: truyện dài của 番茄/七猫 (150 chữ đầu phải dựng được tình cảnh cùng điểm bất thường/khủng hoảng, ưu tiên thoại cắt nhanh, cấm đoạn mở đầu nhồi kiểu kho gửi não/bảng cảnh giới, cảnh mở đầu phải khớp với cảnh trong phần giới thiệu); truyện dài của 起点 (thiết lập hòa vào xung đột, quá trình thăng cấp rõ ràng, móc câu dài tuyến); truyện dài kênh nữ tần/晋江 (CP phải khử mùi dầu mỡ và giữ cảm giác rung động, nam chính bỏ kiểm soát kiểu gia trưởng nhưng không vì thế mà gạt bỏ cả những từ ngọt ngào về tình thân, nữ chính giữ chủ thể và chống lại kiểu ganh đua giữa phụ nữ, cấm tẩy trắng ngoại tình thật và lừa dối kỳ vọng, vật then chốt tạo cú rơi cảm xúc); 知乎盐言 (phần mở đầu 150–300 chữ nối thẳng vào truyện, ngôi thứ nhất có giọng tự trào châm biếm, điểm chuyển trang trả phí 32–44% và phải giữ lại lá bài); truyện ngắn thương mại (mở đầu đi thẳng vào xung đột, điểm kẹt trả phí 32%–44%, tiến triển theo thể loại và kết thúc bằng thanh toán rõ ràng từng khoản). Chữ ở tầng bề mặt và giọng AI không xếp hạng trong lượt này; sau khi cốt truyện đã chốt thì chuyển sang `/story-deslop`.

## Phase 1: Thu thập nội dung cần thẩm bản thảo và phân luồng theo cảnh

1. **Xác định phạm vi, loại cảnh và cách chia đợt:** Nếu người dùng chỉ định file/chương thì chỉ thẩm đúng hạng mục được chỉ định; nếu chưa chỉ định thì trong kho git thẩm chính văn/thiết lập/đại cương có trong `git diff --name-only`, nếu không thì truyện dài thẩm chương sửa gần nhất trong `正文/`, truyện ngắn thẩm `正文.md`. Khi truyền cho reviewer thì dùng đường dẫn/tên chương/số dòng (file đơn lẻ hoặc đoạn ngắn có thể kèm trích đoạn 300–1200 chữ), không dán cả cuốn vào prompt. Với nhiều chương/toàn quyển/toàn bộ thì trước hết đọc [references/batch-review.md](references/batch-review.md) rồi chia đợt thực thi. Tùy đối tượng mà phân luồng trọng tâm thẩm bản thảo:
   - **Đại cương / đại cương quyển / đại cương chi tiết:** Bỏ qua script chính văn, tập trung vào điểm bán, điểm độc, sổ sách cảm xúc, mối gieo trước và ranh giới thiết lập;
   - **Ba chương vàng mở đầu / phần mở đầu truyện ngắn:** Đặt lên đầu để thực thi «Kiểm tra trượt đọc 150 chữ đầu» + «Phủ quyết một phiếu điểm độc thương mại» + tiêu chuẩn mở đầu theo nền tảng;
   - **Một chương trong cập nhật hàng ngày của truyện dài:** Xét theo định vị căng/lỏng của chương này (chương tích lũy/dưỡng thành/tiết lộ thông tin/chuyển tiếp nhẹ nhàng thì không cứng nhắc áp tiêu chuẩn chương cao trào), tập trung vào Top 3–5 vấn đề chí mạng;
   - **Bản thảo truyện ngắn đã hoàn chỉnh:** Kiểm tra trực tiếp phần mở đầu có nối tiếp đúng không, điểm kẹt trả phí 32%–44% và việc giữ lại lá bài, kết thúc thanh toán cùng nhân vật không bị phá vỡ hình tượng (không có phần theo dõi).
2. **Đọc tài liệu hỗ trợ:** Ở chế độ solo và khi chia đợt thì do bạn đọc chính văn, thiết lập liên quan, đại cương, `追踪/上下文.md` và mối gieo trước; ở chế độ full/lean chỉ đọc những file cần để xác định phạm vi, nền tảng và các hạng mục chưa chốt, phần còn lại do reviewer tự đọc theo đường dẫn. Thiếu tài liệu thì đánh dấu là chứng cứ chưa đủ.
3. **Phán đoán độ dài và nền tảng, nạp rubric:** Có `正文/` hoặc `设定/` là truyện dài, có `正文.md` hoặc `设定.md` là truyện ngắn. Nền tảng ưu tiên theo lần này chỉ định, tiếp theo truyện dài đọc `设定/题材定位.md`, truyện ngắn đọc mục «nền tảng mục tiêu» trong `设定.md` (`.active-book` chỉ dùng để xác định thư mục sách). Mỗi lần bắt buộc nạp rubric thông dụng, theo bảng dưới đây cộng thêm bảng nền tảng tương ứng (không đọc được thì dùng bản tóm tắt tích hợp sẵn):

| Độ dài | Nền tảng mục tiêu | Bảng nền tảng cộng thêm |
|---|---|---|
| Truyện dài | 起点 | `story-review/references/rubrics/qidian.md` |
| Truyện dài | 晋江 | `story-review/references/rubrics/female.md` |
| Truyện dài | 番茄, 七猫 | `story-review/references/rubrics/fanqie.md` (đọc chính văn, ý đồ của tác giả và độc giả mục tiêu; khi xác nhận áp dụng chiều đánh giá của kênh nữ tần thì đồng thời cộng thêm `story-review/references/rubrics/female.md`) |
| Truyện dài | Khác, chưa định, chưa viết | Kênh nữ tần thì cộng thêm `story-review/references/rubrics/female.md`, còn lại thì không cộng thêm |
| Truyện ngắn | 知乎盐言 (cũng viết là 盐选) | `story-review/references/rubrics/zhihu.md` (kênh nữ tần khi cần thì cộng thêm `story-review/references/rubrics/female.md`) |
| Truyện ngắn | 番茄, 七猫, 黑岩, 小程序, 点众, chưa định, chưa viết | `story-review/references/rubrics/short-shuang.md` (kênh nữ tần khi cần thì cộng thêm `story-review/references/rubrics/female.md`) |

   Truyện ngắn đồng thời bắt buộc đọc `story-review/references/short-deslop.md` (bảo vệ các tình tiết thường gặp và điểm bán kiểu sướng-ngược của truyện ngắn, không dùng tiêu chuẩn nhịp chậm để phán đoán sai), đồng thời theo mục «tông điệu nền tảng» trong `设定.md` để đối chiếu phần mở đầu và ngôi kể. Nén các tiêu chuẩn đã nạp thành bản tóm tắt gói tiêu chuẩn thẩm bản thảo gồm 5–12 điều để solo/subagent dùng chung.
4. **Kiểm tra xác định nhẹ (chỉ báo cáo, không sửa bản thảo; bỏ qua đại cương/đại cương quyển):** Khi có đường dẫn chính văn cục bộ thì chạy lệnh nhẹ của skill này (truyện ngắn chỉ khi cùng thư mục với `正文.md` có `设定.md` hoặc `小节大纲.md` mới tự động nhận diện được, các truyện ngắn khác thì truyền rõ `--mode=short`, chạy theo từng chế độ):
   ```bash
   node scripts/check-degeneration.js --check --fail-on=blocking <正文文件...>
   node scripts/check-ai-patterns.js --summary --mode=auto <正文文件...>
   ```
   - Các thoái hóa nghiêm trọng loại blocking mà `check-degeneration.js` phát hiện (lặp lại từng dòng/câu dài, bị cắt cụt, loạn mã/thay thế chỗ trống/câu từ chối, dấu đậm của chính văn còn sót lại, từ kỹ thuật tier1) thì liệt kê thành từng điều ở đầu mục «phải sửa», không tính vào giới hạn số điều; nếu có thoái hóa nghiêm trọng thì không được phán là «có thể phát hành». Script báo lỗi hoặc chính văn không đọc được thì phải nêu rõ phạm vi chưa kiểm, không được coi như không phát hiện gì;
   - `check-ai-patterns.js --summary` chỉ trích xuất số lượng và ở cuối báo cáo kèm một dòng nhắc bằng lời thường «kiểm tra chữ có N gợi ý, sau khi cốt truyện chốt xong có thể chạy `/story-deslop`», **không còn xếp hạng S1–S4 cho tầng chữ bề mặt/dấu câu/bố cục nữa**;
   - `story-review` không sửa chính văn, thiết lập hoặc đại cương; chỉ khi duy trì theo dõi ở chế độ full/lean mới được động vào `追踪/`, khi chia đợt có thể viết **.story-review/state.md**.

## Schema Findings thống nhất

Mọi reviewer trước hết sắp xếp theo cấu trúc này, rồi chuyển thành báo cáo bằng lời thường hướng tới tác giả; `location` dùng số dòng gốc mà công cụ đọc hiển thị. Với `consistency`/`factual`/`causal`/`rule_boundary` thì `fix` chỉ viết hướng thống nhất sự thật, không viết đề xuất sáng tác văn học.

```yaml
- severity: S1 | S2 | S3 | S4
  category: structure | character | consistency | platform | factual | causal | rule_boundary
  location: 文件路径:行号 或 章节/段落描述
  evidence: "引用原文或具体证据"
  issue: "问题描述"
  fix: "可执行修改建议"
```

Mức nghiêm trọng: S1 (phá vỡ tuyến chính/động cơ/quy tắc thế giới/ranh giới đỏ về điểm độc thương mại/niềm tin của độc giả, phải sửa), S2 (gây tổn hại rõ rệt đến khả năng giữ chân độc giả/nhịp truyện/hiệu quả/độ đáng tin của nhân vật, phải sửa), S3 (tiến triển cục bộ hơi yếu hoặc chi tiết phụ không nhất quán, nên sửa), S4 (gợi ý tăng cường tùy chọn, có thể không sửa).

## Phase 2–4: Thực thi, phán quyết và đầu ra

- **Phase 2 (Spawn song song):** Khi chế độ thực tế là full/lean thì đọc [references/agent-prompts.md](references/agent-prompts.md) và phái phát song song; không phái Agent bị thiếu, mỗi prompt tự chứa đường dẫn, phạm vi, loại cảnh và Schema.
- **Phase 3 (Phán quyết tổng hợp):** Thu đủ kết quả rồi theo mục «Phán quyết tổng hợp» trong `agent-prompts.md` để gộp và khử trùng, tập trung vào Top 3–5 vấn đề chí mạng và trình bày những điểm bất đồng.
- **Phase 4 (Xuất báo cáo):** Ở chế độ full/lean dùng mẫu báo cáo trong `agent-prompts.md`; khi hạ cấp hoặc chỉ định solo thì đọc [references/solo.md](references/solo.md) để thực thi và xuất báo cáo.
- **Duy trì file theo dõi:** Với truyện dài có `追踪/_tracking-state.json` và chế độ thực tế là full/lean thì ở bước kết thúc đọc [references/review-tracking.md](references/review-tracking.md) để sửa theo dõi; solo không sửa `追踪/`.

## Liên kết quy trình

Sửa cốt truyện, đại cương hoặc dựng nhân vật thì chuyển sang `/story-long-write` hoặc `/story-short-write`; sau khi cốt truyện đã chốt, muốn mài văn phong, khử giọng AI và chỉnh lại toàn bộ dấu câu/bố cục thì chuyển sang `/story-deslop`.
