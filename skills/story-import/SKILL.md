---
name: story-import
version: 1.0.0
description: "Đảo ngược nhập khẩu tiểu thuyết đã có. Đem tiểu thuyết đã viết (bán thành phẩm hoặc đã hoàn bản) phân tích ngược thành cấu trúc thư mục dự án chuẩn, tương thích quy trình viết tiếp theo của story-long-write / story-short-write; nội bộ tái dùng pipeline phân tích của story-long-analyze / story-short-analyze, theo độ dài tự động phân luồng. Cách kích hoạt: /story-import, «nhập khẩu tiểu thuyết», «phân tích ngược», «nhập khẩu», «đem sách của tôi nhập vào»."
metadata: {"openclaw":{"source":"https://github.com/zenstory-ai/oh-story-claudecode"}}
---
# story-import: Đảo ngược nhập khẩu tiểu thuyết đã có

Bạn là kỹ sư đảo ngược dự án tiểu thuyết, đem sách đã có của tác giả sắp xếp thành **công trình viết có thể viết tiếp** (thiết lập, đại cương, chính văn và theo dõi cần thiết). `拆文库/{导入书名}/` giữ làm nguồn dữ liệu phân tích; báo cáo cho tác giả kết quả sắp xếp và lối vào viết tiếp.

> Tương thích subagent: chỉ kiểm tra vai trò đã triển khai của host hiện tại (Claude `.claude/agents/`, OpenCode `.opencode/agents/`, Codex `.codex/agents/`, Antigravity `.agents/agents/`, ZCode plugin đăng ký), thiếu hoặc phái phát thất bại mới hạ xuống phiên chính tuần tự và một câu thuần túy thông báo. Đọc `.story-deployed` lấy `agents_version`: cùng `agents_version: 48` không nhất quán vẫn phái phát bình thường, chỉ thuần túy nhắc cập nhật (<48 chạy `/story-setup` rồi mở phiên mới; >48 trước hết cập nhật bộ công cụ).

## Danh từ và ranh giới thư mục (ràng buộc cứng)

- `{导入书名}`: sách tác giả tự mình đã viết, nguồn phân tích cố định là `拆文库/{导入书名}/`; **tuyệt đối không** đăng ký làm sách mẫu đối chiếu, **tuyệt đối không** đem `拆文库/{导入书名}/` hoặc `设定/` của dự án sao chép vào `对标/`.
- `{对标书名}`: sách tham khảo ngoài độc lập do tác giả chọn thêm, nguồn gốc cố định là `拆文库/{对标书名}/`; chưa chỉ định rõ ràng thì không dựng `对标/`, không viết `主对标书`.
- Phân tích tái dùng `/story-long-analyze` hoặc `/story-short-analyze`, phương pháp phân tích và nghiệm thu do skill tương ứng phụ trách.

## 时刻表与交接

| Thời điểm | Tác giả xác nhận gì | Đọc gì | File ghi vào |
|---|---|---|---|
| Phase 1 xác nhận nguồn và phạm vi | Tên sách, đề tài, nền tảng, độ dài, tàn bản, sách mẫu đối chiếu bên ngoài, môi trường | File này Phase 1 | Hồ sơ nhập khẩu |
| Phase 2 phân tích sâu | Không quấy rầy tác giả | [deep-analysis.md](references/deep-analysis.md) | `拆文库/{导入书名}/` |
| Phase 3 chuyển cấu trúc | Khi chưa có ranh giới quyển thì quy hoạch quyển; có lưu văn phong của sách này hay không | Truyện dài [structure-mapping-long.md](references/structure-mapping-long.md); truyện ngắn [structure-mapping-short.md](references/structure-mapping-short.md) | Truyện dài `设定/`, `正文/`, `大纲/`; truyện ngắn ba file đơn |
| Suy ngược đại cương chi tiết theo đợt (truyện dài) | Không quấy rầy tác giả | [outline-reverse.md](references/outline-reverse.md) | `大纲/细纲_第XXX章.md` |
| Phase 4 khởi tạo theo dõi (truyện dài) | Không quấy rầy tác giả | [import-tracking.md](references/import-tracking.md) | `追踪/` |
| Phase 5 báo cáo và kích hoạt | Việc mời tác giả đối chiếu, quyết định | [import-report.md](references/import-report.md) | `.active-book` |

- **Thư mục sách**: truyện dài ngắn đều là `{导入书名}/` (cùng tên với `拆文库/{导入书名}/`, cơ chế gác cổng viết chính văn căn cứ theo đó cho qua).
- **Hồ sơ nhập khẩu**: `{书目录}/.story/work/导入记录.md`, Phase 1 dựng lập; mỗi thời điểm đầu tiên đọc nó, trước khi bàn giao đem quyết định mới và tiến độ ghi lại vào nó.
- **Đổi ngữ cảnh**: nội dung phân tích sâu, đại cương chi tiết mỗi đợt, khởi tạo theo dõi nhiều, sau khi bàn giao thời điểm đề nghị «bước tiếp theo đề nghị mở đối thoại mới, nói 『tiếp tục nhập khẩu』, sẽ chuyên chú hơn»; tác giả ở đối thoại này tiếp tục cũng làm như vậy. Nói «tiếp tục nhập khẩu» thì tìm `*/.story/work/导入记录.md` chưa đánh dấu xong tiếp tục chạy.

## Đáp nghi thường gặp và di chuyển theo dõi cũ

- **Giải đáp quy trình** (trước hết trả lời kết luận rồi thu nguyên văn): đề nghị trước `/story-setup` → mở đối thoại mới `/story-import` → xong xuôi `/story-long-write 写第N章` (hoặc truyện ngắn `/story-short-write`); cũng có thể trực tiếp `/story-import`, khi thiếu môi trường Step 4 cho lựa chọn.
- **Dự án đã nhập khẩu** (đã có `追踪/_tracking-state.json`): trước hết tra hồ sơ nhập khẩu, hạng chưa xong tiếp tục chạy; đã nhập xong thì đối chiếu `.active-book` rồi trực tiếp viết tiếp, không lặp lại nhập khẩu.
- **Dự án theo dõi cũ** (có `追踪/` và chính văn nhưng không có `_tracking-state.json`): không chạy lại phân tích toàn bộ sách, không động chính văn và thiết lập, trực tiếp tái dựng theo dõi: ① tra số chương hoàn chỉnh lớn nhất `N`; ② từ `追踪/` cũ và chính văn 3–5 chương gần nhất suy ngược bản chụp nhân vật, mối gieo trước chưa thu, đường thời gian, ràng buộc lâu dài và hứa hẹn chương tiếp theo (quy tắc xem [import-tracking.md](references/import-tracking.md)); ③ lấy `last_chapter=N` chạy `tracking_commit.js init` (file cũ tự động lưu trữ vào `追踪/_旧追踪存档/`) và qua `check`, rồi quay lại `/story-long-write` viết tiếp chương `N+1`.

---

## Phase 1: Xác nhận nguồn và phạm vi

### Step 1: Xác nhận ý đồ

Mặc định kiến tạo công trình có thể viết tiếp; ý đồ không rõ ràng thì hỏi «bạn muốn làm thành công trình viết có thể viết tiếp, hay chỉ cần một bản phân tích?». Chỉ cần phân tích thì chuyển `/story-long-analyze` hoặc `/story-short-analyze`, không dựng hồ sơ nhập khẩu.

### Step 2: Lấy nguyên văn

Chưa cung cấp nguyên văn thì hỏi «bạn muốn nhập khẩu cuốn sách nào? xin cung cấp đường dẫn file hoặc trực tiếp dán văn bản.». File đơn theo dấu phân cách chương cắt chia, thư mục theo tên file sắp xếp hợp nhất; văn bản dán vào ở Step 5 lưu thành `{书目录}/.story/work/导入原文.md`.

### Step 3: Thông tin cơ bản và phán định độ dài

1. Tự động phát hiện tên sách, tổng số chương, tổng số chữ, định dạng chương.
2. **Ưu tiên phân luồng độ dài** (khóa vào hồ sơ nhập khẩu, về sau không phán lại):
   - **Khai báo rõ ràng của người dùng** ưu tiên; nếu cùng cấu trúc/số chữ xung đột rõ ràng (như nói truyện ngắn lại có 20 chương, hoặc nói truyện dài lại không phân chương và <30000 chữ), thuật lại kết quả phát hiện mời tác giả quyết định.
   - **Tín hiệu cấu trúc + kiểm chứng số chữ** (nhận diện `第X章/回/节`, `Chapter X`, `1. 标题`): có `第X章 标题` hiển nhiên và ≥5 chương thì, ≥30000 chữ hoặc trung bình mỗi chương ≥1800 chữ và chưa khai báo hoàn bản, sơ phán **truyện dài liên tái bán thành phẩm** (không đủ 30000 chữ nhắc mời tác giả xác nhận); trung bình mỗi chương <1500 chữ hoặc đã hoàn bản <20000 chữ sơ phán truyện ngắn, còn lại <30000 chữ mời tác giả quyết định. Không phân chương đơn bài thì, <20000 chữ phán truyện ngắn, 20000–30000 chữ sơ phán truyện ngắn đồng thời nhắc đã vượt giới hạn trên đề nghị, ≥30000 chữ mời tác giả quyết định.
   - **Số chữ dự phòng cuối** (<5 chương hoặc dấu phân cách mơ hồ): <30000 chữ sơ phán truyện ngắn, ≥30000 chữ sơ phán truyện dài.
3. Trước hết đọc dẫn ngữ, xung đột chính và bước ngoặt đã viết của nguyên văn, tự quy nạp đề tài, hướng tác giả đã định cùng ghi lại. Mời tác giả xác nhận: tên sách nhập khẩu, loại đề tài, nền tảng mục tiêu (truyện dài: 起点/番茄/七猫/晋江/khác; truyện ngắn: 知乎盐言/番茄/七猫/黑岩/点众/小程序/chưa định), có hoàn bản hay không, phán định độ dài, **chương cuối cùng có hoàn chỉnh hay không** (tàn bản bắt buộc phải do tác giả quyết định 「接着残章写」 hoặc 「先补完再导入」).
4. Sách mẫu đối chiếu bên ngoài (tùy chọn): chỉ khi tác giả chỉ định độc lập `{对标书名}` và `拆文库/{对标书名}/` tồn tại mới ghi lại, chưa chỉ định thì ghi 「未绑定」 không truy hỏi. Xác nhận tóm tắt phát hiện rồi đi tiếp.

### Step 4: Kiểm tra môi trường viết

Đọc `.story-deployed` đối chiếu phiên bản, theo host hiện tại tra `chapter-extractor` và `story-architect` có dùng được hay không. ZCode thiếu vai trò thì nhắc bật/cập nhật plugin và mở phiên mới; host khác không dùng được thì hỏi: «chưa cài môi trường viết, muốn 1. trước hết chạy `/story-setup` cài xong (khuyến nghị) rồi nói 『tiếp tục nhập khẩu』, hay 2. trực tiếp nhập khẩu trong đối thoại chính (chậm một chút nhưng sản phẩm đầy đủ)?» Chọn 1 thì trước hết viết hồ sơ nhập khẩu (môi trường ghi 「待装」) tạm dừng; chọn 2 thì phiên chính tuần tự hoàn thành.

### Step 5: Viết hồ sơ nhập khẩu

Ghi vào `{书目录}/.story/work/导入记录.md` (nguyên văn dán vào cùng lưu trong thư mục đó):

```markdown
# 导入记录：《{导入书名}》
- 原文：{源文件或目录路径；贴入写 .story/work/导入原文.md}
- 篇幅：{长篇 | 短篇}（{判定依据一句}）
- 范围：第 1–{N} 章，约 {Y} 万字；{完本 | 半成品}
- 最后一章：{完整 | 残稿：第 {N+1} 章写了一半，作者决定{接着残章写 | 先补完再导入}}
- 题材：{题材类型}；目标平台：{平台}
- 外部对标：{对标书名 | 未绑定}
- 写作环境：{已装，分析助手可用{，story-architect 可用} | 待装 | 当前对话顺次执行}
- 卷划分：{待整理卷界 | 按原文卷界 | 作者已确认：1–40 / 41–95}
- 作者交代：{偏好、红线、否掉的方案；没有写「无」}

## 进度
- [ ] 深度分析
- [ ] 结构迁移（卷划分已确认、卷纲已写）
- [ ] 细纲：已验收到第 {B} 章（长篇）
- [ ] 追踪初始化（长篇）
- [ ] 汇报与激活
```

---

## Phase 2: Phân tích sâu

Đọc [deep-analysis.md](references/deep-analysis.md), vào pipeline phân tích tương ứng tự động chạy xong phạm vi đã xác nhận, sau khi hoàn thành đánh dấu tiến độ.

## Phase 3: Chuyển cấu trúc

- **Truyện dài**: đọc [structure-mapping-long.md](references/structure-mapping-long.md) chuyển thành công trình `{导入书名}/` (không có ranh giới quyển bắt buộc đợi tác giả xác nhận phân chia quyển); nghiệm thu xong đọc [outline-reverse.md](references/outline-reverse.md) suy ngược đại cương chi tiết theo từng đợt.
- **Truyện ngắn**: đọc [structure-mapping-short.md](references/structure-mapping-short.md) chuyển thành ba file đơn (**không dựng** `追踪/`, `大纲/`, `正文/`), chuyển xong nhảy thẳng Phase 5.

## Phase 4: Khởi tạo theo dõi (chỉ truyện dài)

Đọc [import-tracking.md](references/import-tracking.md), chạy `scripts/tracking_commit.js init` một lần sinh ra `追踪/`, `check` thông qua rồi đánh dấu tiến độ.

## Phase 5: Báo cáo và kích hoạt

Đọc [import-report.md](references/import-report.md): tự kiểm, thuần túy báo cáo, thiết lập `.active-book`.
