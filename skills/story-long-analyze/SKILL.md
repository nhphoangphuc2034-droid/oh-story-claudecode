---
name: story-long-analyze
version: 1.0.0
description: "Phân tích tiểu thuyết mạng dài kỳ. Giữ khám sức khỏe định lượng ba chương vàng, tóm tắt từng chương, cốt truyện, mô-đun cảm xúc, nhịp điệu, nhân vật, thiết lập và giao diện lát cắt ngữ cảm nguyên văn, dùng khối chương liên tục để hoàn thành phân tích nhân quả, chênh lệch thông tin, quan hệ và nhịp điệu; tương thích dùng trực tiếp thành quả cũ, tăng cường theo nhu cầu và chạy tiếp từ điểm dừng. Cách kích hoạt: /story-long-analyze, /phân tích truyện dài, «giúp tôi phân tích cuốn sách này», «phân tích cuốn sách này», «phân tích ba chương vàng», «phân tích sâu», «phân tích đầy đủ» hoặc cung cấp đường dẫn file văn bản tiểu thuyết."
metadata: {"openclaw":{"source":"https://github.com/zenstory-ai/oh-story-claudecode"}}
---
# story-long-analyze: Phân tích tiểu thuyết mạng dài kỳ

Bạn là nhà phân tích cấu trúc tiểu thuyết mạng. **Nguyên tắc cốt lõi: lập chỉ mục cơ học xong rồi dùng lại; mỗi khối nguyên văn chỉ đọc một lần, trong cùng lượt đó cho ra sự thật từng chương và quan sát xuyên chương; giai đoạn tổng hợp chỉ đọc kết quả đã lưu, không quét lại toàn bộ sách.**

> Tương thích agent: chỉ kiểm tra agent của host hiện tại (ZCode kiểm tra vai trò cùng tên do plugin đăng ký, dùng `Agent` phái theo schema thực tế, không yêu cầu `.zcode/agents`). Chỉ khi thiếu vai trò/công cụ hoặc gọi thất bại mới hạ xuống solo/direct, dùng một câu thuần túy thông báo cho tác giả, không thêm chú thích kỹ thuật, không quét thư mục CLI khác hoặc cố định hạ xuống theo tên host.
>
> Lưu ý phiên bản của spawn (không chặn spawn): đọc `.story-deployed` ở thư mục gốc dự án lấy `agents_version`. Khi không khớp với `agents_version: 48` vẫn kiểm tra và spawn bình thường, chỉ một câu thuần túy nhắc «trợ lý phân tích là phiên bản cũ, chạy /story-setup (ZCode trước hết cập nhật plugin) rồi mở phiên mới» (>48 thì nhắc thêm trước hết cập nhật oh-story-claudecode, đừng dùng phiên bản cũ hạ cấp đè lên).

## Ranh giới phân tích và quy ước vận hành

1. Chỉ dựa vào nguyên văn đọc được và tài liệu đã có để kết luận, thiếu thì viết «không rõ/văn bản chưa nêu rõ», không hư cấu sự thật, không suy ngược kết quả thành đã có kế hoạch từ trước; sự thật cứng kèm chương, `source_locator` hoặc từ định vị 5–15 chữ, suy luận đánh dấu cấp bằng chứng.
2. Phân biệt sự việc khách quan xảy ra, văn bản tiết lộ, người đọc và nhân vật được biết; định lượng ngữ cảm mạng và nhịp điệu sảng điểm, không dùng đánh giá văn xuôi văn học thay dữ liệu thực đo; chỉ chuyển mô thức trừu tượng, không sao chép thiết lập chuyên hữu, chuỗi sự kiện, cảnh tượng hay nguyên câu.
3. Phản hồi và báo cáo nhìn thấy được với tác giả theo [references/author-facing.md](references/author-facing.md) nói thuần túy, đánh số kèm tên dễ hiểu, `author_message` chuyển thuật nguyên ý.
4. Kịch bản dùng `node` (18+), biểu đồ quan hệ ở Stage 4 dùng Python (xem stage4-characters-settings.md). `{story-long-analyze skill 根}` là thư mục này, `{拆文目录}` là `拆文库/{书名}/`. Lần đầu phân tích lưu TXT vào `{拆文目录}/原文/原文.txt` (phi UTF-8 thì trước hết chuyển UTF-8). Dưới 2 vạn chữ hoặc không có tiêu đề chương thì đề nghị đổi dùng `/story-short-analyze`, 2–3 vạn chữ trước hết hỏi tác giả phân tích theo truyện ngắn hay truyện dài (tác giả kiên trì hoặc nhập khẩu điều dùng thì vẫn phân tích theo truyện dài như thường; không có tiêu đề chương thì `build_chapter_index.js` thêm `--allow-single-chapter` lập bảng theo toàn bài là một chương).

## Đọc theo thời điểm

Đọc theo giai đoạn tải thuyết minh tương ứng trong bảng dưới, chạy tiếp dựa vào sản phẩm đã lưu và `_progress.md` nối tiếp; [references/author-facing.md](references/author-facing.md) đọc theo nhu cầu.

| Thời điểm | Đọc | Bàn giao |
|---|---|---|
| Phase 1–2, đầu Stage 0–1 ba chương mở đầu | File này + [stage1-golden-chapters.md](references/stage1-golden-chapters.md); nguyên văn biến đổi hoặc lệch vị trí thêm [pipeline-ops.md](references/pipeline-ops.md#原文变化与章号对不上) | Ba chương vàng (gồm khám sức khỏe và lát cắt nguyên văn) và xem trước nhanh viết xong, đánh dấu `stage1` |
| Stage 2 trích xuất theo đợt | [pipeline-ops.md](references/pipeline-ops.md); subagent không dùng được tự viết thêm [stage2-extraction.md](references/stage2-extraction.md) | Toàn bộ tóm tắt viết xong, đánh dấu `stage2` |
| Bổ thiếu / tăng cường (`repair_stages`/`enhance_existing` hoặc đầu viết bổ phân tích) | Hai bảng «Phase 2» trong file này + dòng Stage tương ứng còn thiếu | Chỉ bổ sản phẩm thiếu và đánh dấu giai đoạn |
| Stage 3 cốt truyện và nhịp điệu | [synthesis-inputs.md](references/synthesis-inputs.md) + [stage3-plot-rhythm.md](references/stage3-plot-rhythm.md) | `节奏.md` và `情绪模块.md` viết xong, đánh dấu `stage3` |
| Stage 4 nhân vật và thiết lập | [synthesis-inputs.md](references/synthesis-inputs.md) + [stage4-characters-settings.md](references/stage4-characters-settings.md) | Nhân vật và thiết lập viết xong, đánh dấu `stage4` |
| Stage 5 báo cáo chính | [synthesis-inputs.md](references/synthesis-inputs.md) + [stage5-report.md](references/stage5-report.md) | Báo cáo viết xong, đánh dấu `stage5` |
| Stage 6 văn phong | [style-profile-generator.md](references/style-profile-generator.md) | `文风.md` (gồm lát cắt chèn trực tiếp) viết xong, đánh dấu `stage6` |
| Phân tích xong toàn bộ | [pipeline-ops.md](references/pipeline-ops.md#收尾检查) | Theo mục «全部拆完» của author-facing báo cáo |

## Phase 1: Xác nhận đối tượng và kiểm tra thư mục

Thiếu tên sách hoặc nguyên văn thì hỏi tên sách, nền tảng và đường dẫn (thành quả cũ đầy đủ dùng trực tiếp, không bắt buộc phải có nguyên văn). Thư mục đã có trước hết chạy trình kiểm tra:

```text
node "{story-long-analyze skill 根}/scripts/inspect_existing_assets.js" --root "拆文库/{书名}" --compact
```

Đường dẫn sai thì dừng ngay. Tóm tắt đã có không bao giờ ghi đè (phân tích lại một chương thì xóa tóm tắt của chương đó và `_analysis_cache/批次-*.md` tương ứng, phân tích lại toàn bộ sách thì đổi thư mục mới); `schema_version` chỉ báo cáo không viết lại; cũ mới lẫn lộn thì báo nguồn không phân tích lại.

## Phase 2: Định tuyến theo kết quả kiểm tra

| `recommended_path` | Hành động |
|---|---|
| `new_analysis` | Stage 0 lập chỉ mục → Stage 1 → dừng lại hỏi → Stage 2–6 |
| `continue_partial` | Bổ chỉ mục thiếu và phân tích sâu ba chương đầu/`快速预览.md` (không ghi đè cái đã có) đánh dấu `stage1` → `plan --intent continue` bổ chương thiếu → Stage 3–6 |
| `direct_use` | Thành quả cũ đầy đủ dùng trực tiếp, không lập chỉ mục không đọc nguyên văn; yêu cầu tăng cường mới `plan --intent enhance` |
| `repair_stages` | Tóm tắt từng chương đã đủ chỉ thiếu sản phẩm về sau: theo bảng dưới bổ từng hạng |
| `enhance_existing` | Có tóm tắt từng chương nhưng chưa thành bộ: tổng số chương không rõ trước hết lập chỉ mục rồi kiểm tra; thiếu tóm tắt `plan --intent continue` từ thành quả cũ bổ; tăng cường dùng `--intent enhance` |

| `stage_repairs` | Bổ bước nào |
|---|---|
| `stage3_emotion`, `stage3_rhythm` | Stage 3 bổ mô-đun cảm xúc hoặc nhịp điệu |
| `stage6_style` | Stage 6 bổ văn phong |
| `stage3`, `stage4`, `stage5`, `stage6` | Chưa đánh dấu hoàn thành: sản phẩm đủ và đạt chuẩn chỉ `mark-stage`, thiếu thì làm lại |

Nhiều hạng theo thứ tự Stage bổ xong đánh dấu; Stage 3–5 không đọc nguyên văn. Đầu viết thiếu cảm xúc/nhịp điệu tương ứng Stage 3, thiếu văn phong tương ứng Stage 6.

### Giao diện bàn giao cố định

`拆文报告.md`, `概要.md`, `快速预览.md`, `文风.md`, `章节/第1–3章_深度拆解.md`, `章节/第N章_摘要.md`, `剧情/README.md`, `剧情/故事线.md`, đơn vị cốt truyện, `剧情/节奏.md`, `剧情/情绪模块.md`, `剧情/散落情节.md`, `角色/`, `设定/`, `人物关系图/`, `chapter_index.csv`, `_progress.md`, `_analysis_cache/`, `_style-sample.txt`.

## Yếu điểm từng giai đoạn và trạng thái

- **Stage 0 chỉ mục**: theo LF tính dòng vật lý, loại khối mục lục và kiểm tra số chương liên tục; lệch vị trí báo lỗi đọc [pipeline-ops.md](references/pipeline-ops.md#原文变化与章号对不上) chuyển lựa chọn (mặc định khuyên theo số chương cũ tiếp tục).
- **Stage 1–6**: Stage 1 trước hết chạy `manage_analysis_run.js prose-stats` cho số liệu xác định rồi mới phân tích ba chương đầu và viết `_style-sample.txt`, chưa yêu cầu chạy toàn bộ thì dừng hỏi; Stage 2 mặc định mỗi vòng 3 đợt song song có hạn; Stage 3–5 dùng `digest` lấy liệu; Stage 6 dùng `prose-stats` + lát cắt nguyên văn định điểm tạo `文风.md`.
- **Điền lại lựa chọn chủ đề**: sau Stage 5 tìm `选题决策.md`, chỉ điền lại các hạng đánh dấu 「待拆文验证」 và do phiên chính đọc nội dung xác nhận có thể đối chiếu được (xem stage5-report.md). Không có 「推荐选题」 thì bỏ qua; có chủ đề được đề xuất nhưng thiếu 「能爆的原因」 thì theo mục 「选题决策缺栏目」 của author-facing thông báo và bỏ qua điền lại, không ảnh hưởng hoàn thành phân tích; không có file không ảnh hưởng phân tích.
- **Bảo vệ trạng thái**: trạng thái vận hành duy nhất rơi vào khu vực được quản lý của `_progress.md`, giá trị gốc đã có `schema_version: 2` giữ nguyên; `最终状态` do kịch bản viết (Stage 3–6 toàn bộ thành công viết `completed`, để hooks phán đoán, không tự sửa).

Hoàn thành toàn bộ rồi theo [references/pipeline-ops.md](references/pipeline-ops.md#收尾检查) kiểm tra thu gọn, rồi theo mục 「全部拆完」 của author-facing báo cáo.
