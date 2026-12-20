# Triển khai OpenCode

Khi `target_cli` chứa `opencode`, đọc đầy đủ file này ở Phase 2 của SKILL.md và thực thi lần lượt. Kiểm tra đường dẫn, chạy lại idempotent, dọn tàn dư, dấu mốc triển khai, placeholder template, hợp nhất chỉ dẫn dự án và báo cáo tuân theo các quy tắc chung trong SKILL.md.

## Điều kiện tiên quyết trước triển khai (thực thi trước mọi dòng OpenCode trong bảng dưới)

Chỉ thích ứng OpenCode 2.x: loader plugin của 1.x đọc không được `story-hooks.ts`, chỉ ghi một dòng log rồi chạy như thường, chốt chặn viết chính văn vắng mặt toàn trường; 1.x cũng không nhận quy tắc `permissions:` của agents, các agent chỉ-read (`consistency-checker`, `story-explorer`) sẽ nhận quyền ghi file và shell. Cổng phiên bản fail-closed.

1. Chạy `opencode --version`, lấy số phiên bản `major.minor.patch` đầu tiên:
   - Phiên bản chính ≥ 2 → tiếp tục
   - Phiên bản chính < 2 → dừng triển khai OpenCode (các target khác như thường), báo người dùng nâng cấp lên 2.x trước (trước `npm rm -g opencode-ai`, rồi `npm i -g @opencode/cli` hoặc `curl -fsSL https://opencode.ai/v2/install | bash`), cài xong chạy lại story-setup
   - Lệnh không dùng được hoặc không phân tích được phiên bản → cũng dừng triển khai OpenCode, mời người dùng tự chạy `opencode --version` trong terminal của mình: người dùng xác nhận trong đối thoại hiển thị 2.x rồi mới tiếp tục; nếu là 1.x xử lý theo mục trên
   - Khi dừng triển khai OpenCode: target chỉ có opencode thì không viết, không cập nhật `.story-deployed` (đã có giữ nguyên như cũ, không nâng `agents_version`), cũng không viết bất kỳ file OpenCode nào; nhiều target thì các đầu còn lại triển khai như thường, `target_cli` đã ghi không chứa opencode; báo cáo cài đặt mục “hiện tại có thể làm gì” chỉ viết các đầu đã cài, mục “bạn còn cần làm gì” dùng lời thường nói OpenCode lần này không cài được và nguyên nhân (như phiên bản quá cũ), khi triển khai lại sau nâng cấp thì chọn thêm nó trở lại
2. Plugin do OpenCode tự phát hiện `.opencode/plugins/*.ts` rồi nạp, không viết `opencode.json`. Gốc dự án đã có `opencode.json` / `opencode.jsonc` thì từ mảng `plugin`, `plugins` của nó xóa các mục chỉ tới `.opencode/plugins/story-hooks.ts` (bản cũ để lại; 2.x vứt bỏ đường dẫn file đơn lẻ và cảnh báo), mảng xóa trống thì xóa khóa đó, nội dung còn lại giữ nguyên.

## Danh sách triển khai (kiểm tra được bằng máy)

| Source path | Target path | Owner class | Merge mode | Validation check |
|-------------|-------------|-------------|------------|------------------|
| `skills/story-setup/references/opencode/AGENTS.md.tmpl` | `AGENTS.md` | user+managed | managed block merge | contains story skill routing sections |
| `skills/story-setup/scripts/generate-opencode-assets.mjs` + `references/templates/agents/` | `.opencode/agents/` & `.opencode/commands/` | story-setup managed | generate then replace | 7 agent files + 14 command files exist (trước replace theo mục “giữ cấu hình mô hình đã có” bên dưới, lưu đệm `model:` hiện có, tránh ghi đè mô hình người dùng đã cấu hình) |
| `skills/story-setup/references/opencode/plugin.ts` | `.opencode/plugins/story-hooks.ts` | story-setup managed | replace | TypeScript plugin file exists |
| `skills/story-setup/references/templates/hooks/story_hook_core.js` | `.opencode/plugins/lib/story_hook_core.js` | story-setup managed | replace | Node syntax valid; nguồn chân lý chung duy nhất; được story-hooks.ts import |
| repository `skills/story-setup/references/agent-references/` | `skills/story-setup/references/agent-references/` | story-setup managed | replace | every reference resolves |
| `skills/story-setup/references/opencode/pre-commit.sh` | `.git/hooks/pre-commit` | user+managed | append or create | file exists and is executable; chứa khối marker thì thay nội dung khối, không chứa thì phát hiện vị trí exit 0 mà chèn thông minh |

## Các bước triển khai

1. **Trước tiên lưu đệm cấu hình mô hình đã có**: thực thi mục “giữ cấu hình mô hình đã có” trong “Cấu hình mô hình Agent” bên dưới, rồi mới làm replace bước 2. Ghi đè trước sẽ mất mô hình người dùng đã cấu hình.
2. Thực thi `node "{story-setup skill目录}/scripts/generate-opencode-assets.mjs" --opencode-dir "{项目}/.opencode"`, từ `references/templates/agents/` sinh xác định 7 file `.opencode/agents/*.md` với 14 file `.opencode/commands/*.md`.
3. Sao chép `references/opencode/plugin.ts` tới `.opencode/plugins/story-hooks.ts`, `references/templates/hooks/story_hook_core.js` tới `.opencode/plugins/lib/story_hook_core.js`, `references/opencode/pre-commit.sh` theo dòng danh sách hợp nhất vào `.git/hooks/pre-commit`.
4. Theo SKILL.md trước dọn các file cũ đầu nguồn đã ngừng dùng trong `skills/story-setup/references/agent-references/` (khi `status: safe`), rồi sao chép agent references hiện tại. OpenCode chỉ dùng tiền tố chuẩn hiện tại `skills/`, không duyệt các đường dẫn dự phòng lịch sử lúc chạy.
5. Ghi `references/opencode/AGENTS.md.tmpl` theo mục “hợp nhất chỉ dẫn dự án” trong SKILL.md vào `AGENTS.md` ở gốc (`--host opencode`).
6. Thực thi các bước còn lại trong “Cấu hình mô hình Agent”.
7. `references_dir` của `.story-deployed` ghi `skills/story-setup/references/agent-references` (nhiều đầu thì nối với các đầu khác bằng dấu phẩy).

## Cấu hình mô hình Agent

> Subagent không chỉ định `model:` thì kế thừa mô hình chính, trợ lý giá rẻ cũng hao hạn mức của mô hình chính; theo 4 bước dưới đây giữ/cấu hình mô hình các cấp.

1. **Trước tiên lưu đệm cấu hình mô hình đã có (phải trước replace `.opencode/agents/`)**: quét `.opencode/agents/*.md` hiện có, ghi lại `model:` top-level hiện tại của từng agent. Khi lấy dữ liệu sau thất bại, timeout, hoặc người dùng chọn “giữ mô hình hiện có” thì dùng đệm này điền trở lại; nếu replace đã xảy ra trước khiến đệm trống, xử lý như triển khai mới và ghi chú trong báo cáo “không giữ được cấu hình mô hình lần trước”.
2. **Lấy và phân cấp mô hình khả dụng (timeout 60 giây, timeout thử lại một lần)**: ưu tiên ở gốc dự án thực thi `opencode api model.list -H "x-opencode-directory:<项目根绝对路径>"` (lấy `data[]` gồm `providerID/id`, `cost[]`, `limit.context`), không dùng được thì lùi về `opencode models` (mỗi dòng `provider/model`). Vẫn thất bại thì dùng đệm bước 1 điền lại `model:`, bỏ qua tương tác và trong báo cáo cho hướng dẫn thao tác tay.
   - **Ưu tiên phân cấp theo chi phí**: có `cost[]` thì theo đơn giá thấp đến cao chia ba cấp thấp/trung/cao (`cost=0` mô hình miễn phí quy về cấp thấp, không nhìn từ marketing của tên như `ultra-free`), mục không có chi phí vẫn nạp vào ứng viên như thường.
   - **Lùi về phân cấp theo từ khóa** (báo cáo ghi `Căn cứ phân cấp：từ khóa (heuristic)`): lấy đoạn sau dấu `/` cuối của ID rồi theo `-`, `.`, `_` cắt đoạn khớp chính xác (không phân biệt hoa thường, trúng nhiều mục lấy cấp cao nhất, cùng cấp ưu tiên anthropic/openai/google/deepseek, mục không khớp liệt kê làm đề xuất kèm thêm):
     - Cấp thấp (`haiku`/`flash`/`mini`/`nano`/`lite`) → `chapter-extractor`, `story-explorer`
     - Cấp trung (`sonnet`/`plus`) → `consistency-checker`, `story-researcher`, `character-designer`
     - Cấp cao (`opus`/`pro`/`ultra`/`max`) → `story-architect`, `narrative-writer`
3. **Tương tác từng cấp (thấp → trung → cao)**: mỗi cấp bất luận ứng viên có phải 0 hay không đều dùng cách hỏi của host mà tương tác xác nhận (ứng viên tối đa liệt kê 5 cái, vượt hạn nhắc nhập tùy chỉnh; trong câu hỏi chỉ dùng tên vai trò tác giả hiểu, cấm xuất hiện tên agent nội bộ):
   - Cấp thấp: “Trợ lý phân tích sách và nhân viên tra cứu tư liệu làm việc tìm kiếm và tóm tắt, cho chúng chọn mô hình nào? Rẻ là đủ.” (0 ứng viên nhắc sẽ dùng mô hình chính, tốn kém hơn một chút)
   - Cấp trung: “Hiệu đính viên, nhà thiết kế nhân vật và nhân viên nghiên cứu tư liệu phụ trách đối chiếu logic xuyên chương, thiết lập nhân vật và sắp xếp tư liệu, cho chúng chọn mô hình nào?” (0 ứng viên nhắc có thể dùng mô hình chính hoặc từ mục tùy chỉnh/chưa phân cấp mà chọn)
   - Cấp cao: “Người viết chính văn và tổng chỉ huy xếp đại cương, thống lĩnh toàn sách trực tiếp quyết định chất lượng chính văn, cho chúng chọn mô hình nào?” (khi đệm của người viết rơi vào cấp thấp/trung thì nhắc đổi sang cấp cao; 0 ứng viên nhắc sẽ dùng mô hình chính)
   - Lựa chọn mỗi cấp: ứng viên `provider/model-id`, `Nhập tùy chỉnh` (một dòng không ký tự điều khiển, phải khớp `^[A-Za-z0-9._-]+/[A-Za-z0-9._:+-]+$`; cấp cao nhắc đừng dùng mô hình cấp thấp), `Giữ mô hình hiện có` (chỉ hiển thị khi đệm không trống, viết lại giá trị gốc), `Bỏ qua, dùng mô hình chính` (xóa rõ ràng, không viết `model:`).
4. **Ghi trường `model:`**: trong frontmatter của file `.opencode/agents/*.md` tương ứng, trước dấu đóng `---` mà chèn hoặc thay `model: provider/model-id` bằng **trường top-level thụt đầu dòng bằng không** (cấm chèn vào trong khối thụt `permissions:`; chứa ký tự đặc biệt YAML thì thêm dấu ngoặc kép). Cấp thất bại chưa đi tới tương tác dùng đệm điền lại; nếu mô hình người viết điền lại thuộc cấp thấp/trung, trong mục “bạn còn cần làm gì” nhắc đổi sang mô hình cấp cao.

## Kiểm chứng

- Kiểm tra 7 file định nghĩa agent dưới `.opencode/agents/` có tồn tại hay không, và frontmatter chứa `mode: subagent` cùng danh sách quy tắc `permissions:`
- Kiểm tra `.opencode/plugins/story-hooks.ts` có tồn tại hay không
- Kiểm tra `.opencode/plugins/lib/story_hook_core.js` tồn tại và `node --check` thông qua (story-hooks.ts import nó, đến từ nguồn chân lý chung duy nhất `templates/hooks/story_hook_core.js`; đặt vào thư mục con `lib/` để né phát hiện tự động plugin của OpenCode đối với `.opencode/plugins/*.js`, trong `lib/` không được đặt `index.*` / `server.*`)
- Kiểm tra 14 file command dưới `.opencode/commands/` có tồn tại hay không
- Theo đường dẫn tương đối của thư mục nguồn đối chiếu `skills/story-setup/references/agent-references/`, gồm thư mục con
- Kiểm tra mảng `plugin`, `plugins` của `opencode.json` / `opencode.jsonc` (nếu có) không còn chứa mục chỉ tới story-hooks.ts
- Khi `opencode` khả dụng thì ở gốc dự án thực thi `opencode api plugin.list -H "x-opencode-directory:<项目根绝对路径>"`, xác nhận mục `id` là `oh-story.story-hooks` có `state.status` là `active` (yêu cầu đầu tiên có thể trả danh sách trống, thử lại sau vài giây)
- Kiểm tra `.git/hooks/pre-commit` có tồn tại và có quyền thực thi hay không (Windows bỏ qua kiểm tra quyền thực thi)
- Kiểm tra frontmatter file agent dưới `.opencode/agents/` phân tích được bằng YAML, `model:` (nếu có cấu hình) là scalar top-level hợp lệ, chứ không chỉ grep thấy chuỗi con `model:`

## Báo cáo cài đặt phải nhắc

- Sau triển khai mở phiên OpenCode mới, để agents, commands và plugin có hiệu lực.
- Khi đã thực thi “Cấu hình mô hình Agent”, trong “chi tiết triển khai” xuất tóm tắt cấu hình mô hình (tên vai trò trước, tên nội bộ đặt trong ngoặc):
  ```
  Agent 模型配置：
    总指挥（story-architect）         → <高端模型>（provider/model-id）
    写手（narrative-writer）          → <高端模型>（provider/model-id）
    人物设计师（character-designer）  → <中端模型>（provider/model-id）
    校对员（consistency-checker）     → <中端模型>（provider/model-id）
    资料研究员（story-researcher）    → <中端模型>（provider/model-id）
    拆书助手（chapter-extractor）     → <低端模型>（provider/model-id）
    资料检索员（story-explorer）      → <低端模型>（provider/model-id）
  ```
- Khi tự động phát hiện thất bại (đọc không được danh sách mô hình), trong mục “bạn còn cần làm gì” dùng lời thường viết:
  <!-- author-report -->
  ```md
  Lần này không đọc được danh sách mô hình khả dụng. Trợ lý đã cấu hình rồi thì tiếp tục dùng mô hình gốc, chưa cấu hình thì tạm dùng mô hình chính, tốn kém có thể cao hơn một chút. Muốn tiết kiệm thì nói cho tôi một tên mô hình rẻ, tôi giúp chúng đổi; người viết và tổng chỉ huy nên dùng mô hình tốt nhất của bạn.
  ```
  “chi tiết triển khai” chỉ giữ một dòng: mô hình ghi ở `model:` trong frontmatter của `.opencode/agents/{tên-agent}.md`, mô hình khả dụng xem `opencode models`, định giá xem https://models.dev/。
