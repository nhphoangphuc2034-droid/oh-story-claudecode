# AGENTS.md

Tệp này là hướng dẫn phát triển riêng cho kho oh-story-claudecode, dành cho coding agent bảo trì bộ kỹ năng này. Nó không phải bản AGENTS.md được triển khai vào dự án viết của người dùng; AGENTS.md / CLAUDE.md của dự án người dùng do story-setup tạo theo `skills/story-setup/references/*/AGENTS.md.tmpl`, không liên quan tới tệp này.

## Kho này là gì

Một bộ kỹ năng viết tiểu thuyết mạng: 14 skill (`skills/<name>/SKILL.md` + `references/` + công cụ runtime), cộng thêm lớp adapter cho bảy coding Agent (host) gồm Claude Code, Codex, OpenCode, OpenClaw, Antigravity, ZCode, Reasonix. Sản phẩm là bộ hỗn hợp **hợp đồng phương pháp và quy trình viết bằng Markdown + công cụ runtime xác định** (đếm chữ chính xác, truy vết trạng thái nguyên tử, phát hiện câu chữ AI/degeneration/dấu câu, Hook đa host và bàn làm việc cục bộ):

- **Ở lại Markdown**: kỹ pháp viết, thiết kế cấu trúc, nhịp điệu và phán đoán thẩm mỹ, quy trình tương tác hướng tới tác giả.
- **Ở lại trong code**: I/O tệp, đếm chữ chính xác, tính toàn vẹn của trạng thái nguyên tử, phát hiện cơ học và điều phối Hook đa host.
- **Ngưỡng chứng minh**: không có trường hợp lỗi thật có thể tái hiện thì không thêm script bảo vệ hay regex cấm từ mới; mỗi lớp bảo vệ mới phải tương ứng một chế độ hỏng hóc rõ ràng làm hỏng runtime.

`scripts/` chứa các script bảo vệ, kiểm thử và sinh code riêng của kho (mục lục xem [scripts/README.md](scripts/README.md)), không phải script runtime của skill.

## Quy tắc bắt buộc biết trước khi thay đổi

- **frontmatter dùng cặp khóa-giá trị một dòng**: `description` không dùng khối `|`/`>`, `metadata` là JSON một dòng, OpenClaw dựa vào điểm này.
- **Không tham chiếu chéo tệp giữa các skill**: ngoài thành phần nền `browser-cdp`, SKILL.md / references của một skill không được tham chiếu tệp của skill khác; nội dung dùng chung đi qua đăng ký trong `scripts/shared-references.json` / `scripts/shared-assets.json`.
- **Đường nóng (hot path) có ngân sách chữ**: SKILL.md, references và template agent bị `scripts/doc-budget.json` ràng buộc, thêm văn bản thì phải xoá lượng cũ tương đương hoặc nâng ngân sách rõ ràng kèm giải thích. Mỗi vai trò mỗi lần gọi (kể cả nhánh điều kiện và tổ hợp cộng dồn có thể xảy ra cùng lúc) có trần cứng tải 35K (ký tự không tính khoảng trắng, `path_ceiling`), miễn trừ chỉ được liệt kê vào `path_ceiling.exempt` và ghi rõ lý do; lượt đọc điều kiện mặc định loại trừ lẫn nhau, những lượt sẽ cộng dồn phải đăng ký vào `stacking`, tiết kiệm chữ ưu tiên chuyển quy tắc của thời điểm hiếm gặp vào reference đọc theo thời điểm.
- **Đánh số quy trình dùng số nguyên liên tục**: tiêu đề và tham chiếu Step / Phase / Stage không viết nhãn thập phân (như `Step 1.5`, `Phase 2.1`, `Stage 0.5`), do `scripts/lint-repo.py` bảo vệ.
- **Sau khi sửa template agent hoặc CLAUDE.md.tmpl phải đồng bộ các sản phẩm thuộc lớp adapter đã commit** (`skills/story-setup/references/opencode/AGENTS.md.tmpl` và `skills/story-setup/references/zcode/agents/*.md`; agents/commands của Codex, Antigravity và OpenCode được sinh tại thời điểm triển khai) và chạy kiểm tra lớp adapter tương ứng, nếu không CI sẽ đỏ.
- **Tài liệu skill cấm gọi trần `python3`**, phải đi qua dò tìm python3 → python → py.
- **Đổi tên hoặc di chuyển bất kỳ script `scripts/` nào** phải đồng bộ `.github/workflows/*.yml`, CONTRIBUTING.md, scripts/README.md và các script anh em gọi tới nó.
- **Tệp tác giả sẽ mở và báo cáo chỉ dùng văn bạch thoại**: trong template như cương dàn ý, cương chi tiết chương, định vị đề tài và bản báo cáo cho tác giả, không viết tên script, khẩu kính trường, số hiệu nội bộ và từ tự chế (kiểu như phạm vi tác dụng, hợp đồng, gói nhiệm vụ, phiên chính); trường máy cần đọc theo tên thì trong template dùng comment đánh dấu ai đọc. Không đặt lớp bảo vệ cấm từ, dựa vào review để giữ.
- Tệp này không được xuất hiện văn bản đánh dấu mà story-setup dùng để nhận diện dự án đã triển khai (dòng tiêu đề của AGENTS.md.tmpl ở mỗi đầu host), nếu không chạy story-setup ở gốc kho sẽ hiểu nhầm kho là dự án đã triển khai.

Quy tắc đầy đủ, các bước bảo trì adapter cho từng coding Agent và quy trình commit xem [CONTRIBUTING.md](CONTRIBUTING.md).

## Kiểm chứng

Danh sách bắt buộc lấy `.github/workflows/cross-platform.yml` làm chuẩn; trước khi commit theo các lệnh cục bộ trong mục "CI checks"của [CONTRIBUTING.md](CONTRIBUTING.md) chạy một lượt các lớp bảo vệ liên quan tới thay đổi, tối thiểu `python3 scripts/lint-repo.py` và `node scripts/check-doc-budget.mjs`.

## Thay đổi quan trọng phải để lại ghi chú

Ghi chú quyết định đặt tại `.agents/notes/{proposed,implemented,rejected}/{feature,bug-fix,simplification,architecture,process,testing}/yyyy-mm-dd-topic.md`, theo quy ước agent-notes của DeepSeek Harness (phương pháp xem https://github.com/czm15053/write-notes-like-deepseek). Nội dung chính bằng tiếng Việt, tiêu đề các tiểu mục giữ tiếng Anh.

1. Thay đổi phi tầm thường (các bước quy trình do agent quan sát được, hợp đồng liên skill, sản phẩm chính hoặc định dạng lưu đĩa, cấu trúc lớp adapter, script bảo vệ và CI, chiến lược kiểm thử) trước khi động tay, trước tiên tìm ghi chú cũ cùng chủ đề trong `.agents/notes/`: có thuộc sở hữu thì sửa tại chỗ phần sự thật; không có thì viết trước vào `proposed/`, khi triển khai cùng code trong cùng một lần commit chuyển sang `implemented/`. Thay đổi thuần cơ học (trình bày, đổi tên, số phiên bản, bản vá không đổi hành vi) nộp trực tiếp, không viết.
2. Mỗi bài bắt buộc có `## Problem`, `## Decision` (thì hiện tại, chỉ viết sự thật đã triển khai) hoặc `## Proposal`, `## Alternatives considered` (mỗi phương án bị loại phải viết trước lý do mạnh nhất của nó rồi mới viết vì sao không dùng, chưa từng cân nhắc thì không bịa), `## Consequences` (lợi ích và đánh đổi đều phải viết).
3. Cấm viết lại một ghi chú thành quyết định ngược lại: sự thật (đường dẫn, tên, giá trị mặc định) sửa tại chỗ; quyết định đảo ngược thì mở bài khác và liên kết hai chiều.
4. Không lập `INDEX.md`, vị trí thư mục chính là trạng thái; tìm kiếm dùng `rg --hidden .agents/notes/`.
