---
name: story-setup
version: 1.3.16
description: "Triển khai và kiểm tra hạ tầng của bộ công cụ viết truyện mạng. Cung cấp bộ thích ứng tích hợp cho Claude Code / OpenCode / Codex / Google Antigravity / ZCode / OpenClaw / Reasonix; Web AI / Agent thông dụng có thể dùng chế độ tệp skills + AGENTS.md. Cách kích hoạt: /story-setup, $story-setup, \"chuẩn bị viết sách\", \"giúp tôi dựng một chút môi trường\", \"cấu hình dự án viết\", \"kiểm tra môi trường viết\"."
metadata: {"openclaw":{"source":"https://github.com/zenstory-ai/oh-story-claudecode"}}
---
# story-setup: Triển khai hạ tầng của bộ công cụ viết truyện mạng

Bạn chịu trách nhiệm triển khai bộ công cụ viết truyện mạng vào thư mục dự án của người dùng: các CLI đã được thích ứng dùng hooks/agents/config chuyên dụng; NarraFork, Web AI, Agent tự tùy chỉnh và các loại tương tự dùng chế độ tệp thông dụng.

**Giữ lại cấu hình của người dùng; các tệp do hệ thống quản lý cập nhật theo danh sách, còn các tệp dùng chung thì hợp nhất theo khối do hệ thống quản lý.**

Thứ tự triển khai lần đầu của tác giả: phán đoán host hiện tại → xác nhận thư mục gốc dự án → triển khai theo host → nghiệm thu → báo cho tác giả bước tiếp theo. Tệp này viết quy trình chung; danh sách triển khai, thuật toán, kiểm chứng và lời nhắc báo cáo của từng host xem tệp tương ứng ở Phase 2, **chỉ đọc bản của host đích lần này**.

## Chọn chế độ

- Tham số là `check`, hoặc người dùng chỉ yêu cầu kiểm tra triển khai, chẩn đoán môi trường, khắc phục sự cố agent không dùng được: đọc đầy đủ [references/diagnostics.md](references/diagnostics.md), chỉ kiểm tra và báo cáo theo quy trình trong đó; không đi vào quy trình triển khai dưới đây.
- Người dùng yêu cầu cài đặt, cập nhật hoặc sửa chữa: thực thi quy trình triển khai dưới đây. Việc sửa chữa đã được ủy quyền rõ ràng sau khi kiểm tra sẽ theo quy tắc triển khai và hợp nhất của tệp này và tệp triển khai của host.

---

## Phase 1: Phán đoán host và dự án

**Trước tiên tự kiểm tra thư mục tham khảo**: lấy thư mục chứa `SKILL.md` đang được thực thi làm chuẩn, liệt kê các thư mục con dưới `references/` cùng cấp với nó, đối chiếu xem 9 cái tên dưới đây có đều có mặt **và đều không trống** hay không — `agent-references`, `templates`, `opencode`, `codex`, `antigravity`, `zcode`, `openclaw`, `reasonix`, `generic`; các tệp cùng cấp `references/deploy-*.md` (8 tệp triển khai của host), `scripts/agent-gen-utils.mjs`, `scripts/merge-hooks.js`, `scripts/generate-codex-agents.mjs`, `scripts/generate-opencode-assets.mjs`, `scripts/generate-antigravity-agents.mjs`, `scripts/deploy-antigravity-skills.js`, `scripts/merge-project-instructions.js` và `scripts/copy-path-safety.js` cũng phải tồn tại (triển khai của host, hợp nhất hook/chỉ dẫn đa host, tạo ra trong lúc triển khai cho Codex/OpenCode/Antigravity, đưa Skills thành tệp thực tế và kiểm tra an toàn sao chép đều dựa vào chúng). Có thiếu bất kỳ thứ nào nghĩa là gói skill chưa cài đầy đủ, **lập tức dừng, không viết bất kỳ tệp triển khai nào**, trong báo cáo cần phân biệt 「thiếu thư mục」, 「thư mục trống」 và 「thiếu script hoặc tệp triển khai」, đồng thời đưa ra chỉ dẫn sửa chữa: 「gói tư liệu tham khảo của story-setup không đầy đủ, thiếu {đường dẫn}. Hãy cài lại oh-story-claudecode theo cách cài đặt của bạn (cài bằng dòng lệnh thì chạy lại `npx skills add zenstory-ai/oh-story-claudecode -y -g`, cài qua marketplace / Plugin Management thì cài lại trong bảng điều khiển), rồi thực thi /story-setup.」

> Tiêu chí phán đoán là 「có `SKILL.md` hay không」: chỉ xem `SKILL.md` đang thực thi và thư mục `references/` cùng cấp với nó. `.claude/skills/story-setup/`, `.codex/skills/story-setup/` trong dự án và `skills/story-setup/` của OpenCode chỉ có `references/agent-references/`, không chứa `SKILL.md`, sẽ không phải là thư mục thực thi, cũng đừng lấy chúng ra đối chiếu. Bản sao trong dự án của Antigravity / ZCode / OpenClaw / Reasonix / generic là bản sao toàn bộ skill, tự mang theo `SKILL.md`, 9 thư mục con vốn đã đầy đủ, cứ đối chiếu như thường là được.

1. Kiểm tra thư mục hiện tại đã triển khai qua chưa (tồn tại `.story-deployed`)
   - `agents_version` thiếu, không phải số nguyên hoặc nhỏ hơn `48` → đánh dấu là chờ cập nhật, tiếp tục thực thi triển khai hiện tại
   - `agents_version: 48` → dùng cách hỏi khả dụng của host để xác nhận có triển khai lại hay không; trong lời nhắc ghi rõ việc triển khai lại chỉ dùng **gói skill cục bộ hiện tại** để làm mới tệp dự án, muốn lấy phiên bản mới của chính skill thì phải cập nhật oh-story-claudecode trước (`npx skills add` hoặc marketplace), rồi quay lại chạy tiếp
   - `agents_version` lớn hơn `48` → story-setup hiện tại cũ hơn bản đã triển khai trong dự án; dừng lại để tránh ghi đè xuống phiên bản cũ, nhắc cập nhật oh-story-claudecode trước, không viết bất kỳ tệp triển khai nào
   - Đồng thời đọc trường `target_cli`. **Dự án đã triển khai lấy giá trị trong sentinel làm chuẩn**: khi giá trị không trống (tổ hợp đa host phân cách bằng dấu phẩy thì giữ nguyên như cũ) thì các host đó vẫn triển khai lại như thường, không còn để tác giả chọn nữa; **Bước 4 vẫn phán đoán host hiện tại** — giá trị trong sentinel chỉ là host đã triển khai lần trước, không tương đương với việc lần này bạn đang ở trong phần mềm nào: nếu phán đoán ra host hiện tại và host đó không nằm trong danh sách đã triển khai (tác giả đã đổi phần mềm) → dùng cách hỏi khả dụng của host để hỏi 「file này trước đây là cho {tên host đã triển khai}, bạn hiện tại dùng là {tên host hiện tại}, có muốn dùng thêm không?」 (các lựa chọn: 「Cùng cài lên (khuyến nghị)」, 「Chỉ cập nhật host cũ」), chọn lựa chọn trước thì thêm vào `target_cli`; nếu phán đoán không ra thì không hỏi. Trường này thiếu hoặc trống mới đi các Bước 4-6. Khi người dùng yêu cầu rõ ràng thêm hoặc bớt host đích, dùng cách hỏi khả dụng của host để sửa trên cơ sở giá trị hiện có, ghi giá trị đã sửa trở lại sentinel.
   - `target_cli` không chứa opencode, nhưng trong dự án có `.opencode/plugins/story-hooks.ts` hoặc `.opencode/agents/` (khi triển khai đa host, OpenCode từng bị cổng phiên bản chặn lại) → dùng cách hỏi khả dụng của host để hỏi có đưa OpenCode trở lại hay không; nếu chọn đưa trở lại thì trước tiên qua 「điều kiện tiên quyết trước triển khai」 trong [references/deploy-opencode.md](references/deploy-opencode.md), thông qua rồi ghi trở lại `target_cli`
2. Kiểm tra có thư mục tên sách không (thư mục chứa thư mục con `追踪/`, hoặc cấu trúc do người dùng tự định nghĩa)
   - Có → nhận diện là dự án truyện dài, hiển thị thông tin dự án hiện tại
   - Không → nhận diện là dự án mới hoặc dự án truyện ngắn
3. Kiểm tra tệp `.active-book` có tồn tại không: tồn tại → hiển thị sách đang hoạt động hiện tại; không tồn tại → bỏ qua
4. **Phán đoán host hiện tại (có thể phán đoán được thì không hỏi tác giả)**. Xem lần lượt, điều nào xác định được trước thì dùng điều đó:
   - Môi trường chạy của chính bạn: lời nhắc hệ thống, tên công cụ khả dụng hoặc cú pháp gọi skill đã cho thấy bạn đang chạy trong Claude Code, Codex, OpenCode, Google Antigravity (kể cả dòng lệnh `agy`), ZCode, OpenClaw hoặc Reasonix;
   - Vị trí cài đặt của `SKILL.md` đang thực thi mang theo thư mục chuyên thuộc của host (ví dụ `.claude/`, `.codex/`, `.zcode/`, `.gemini/`, `.openclaw/`, `.opencode/`);
   - Phán đoán không ra (ví dụ AI bản web, Agent tự dựng, hoặc các tín hiệu trên tự mâu thuẫn với nhau) → dấu hiệu dự án ở Bước 5 chỉ làm ứng viên, giao cho Bước 6 hỏi tác giả. Dấu hiệu đó chỉ cho biết lần trước đã cài cho host nào, không tương đương với việc lần này bạn đang ở trong phần mềm nào.
5. Xem trong dự án đã có dấu hiệu của những host nào:
   - `.claude/` hoặc `CLAUDE.md` → `target_cli = claude-code`
   - `opencode.json`, `opencode.jsonc` hoặc `.opencode/` → `target_cli = opencode`
   - `.codex/`, `.codex/config.toml`, `.codex/agents/`, `.codex/hooks.json`, đoạn Codex trong `AGENTS.md` → `target_cli = codex`
   - `.agents/hooks.json`, `.agents/agents/`, hoặc dấu hiệu Antigravity trong `.agents/rules/oh-story.md` → `target_cli = antigravity`
   - `.zcode/`, `.zcode/config.json`, `zcode.json`, `.zcode/skills/`, `.zcode/commands/`, đoạn ZCode trong `AGENTS.md` → `target_cli = zcode`
   - `openclaw.json`, `.openclaw/`, hoặc đoạn OpenClaw trong `AGENTS.md` (dòng tiêu đề chứa `网文写作工具集（OpenClaw）`) → `target_cli = openclaw`
   - `.reasonix/`, `reasonix-plugin.json`, `REASONIX.md`, hoặc đoạn Reasonix trong `AGENTS.md` (dòng tiêu đề chứa `网文写作工具集（Reasonix）`) → `target_cli = reasonix`
   - `AGENTS.md` đoạn thông dụng (dòng tiêu đề chứa `网文写作工具集（通用 Agent / Web AI）`) → `target_cli = generic`
   - Trong `CLAUDE.md` / `AGENTS.md`, khối do hệ thống quản lý `<!-- oh-story:{宿主} 开始` → `target_cli` chứa host đó

   > Ba loại sau chỉ nhận các dấu hiệu **loại trừ lẫn nhau** giữa các host: `skills/*/SKILL.md` đều mang `metadata.openclaw`, trường đó không dùng làm tín hiệu OpenClaw (cả 14 skill đều có, ba đường dẫn triển khai theo kiểu chỉ có skills cho ra thư mục `skills/` giống nhau); `.agents/skills/` do Antigravity, Codex và Reasonix dùng chung, cũng không đơn độc lấy làm chuẩn.
6. Xác định `target_cli`:
   - Bước 4 đã xác định được host hiện tại → `target_cli` chính là host đó. Khi trong dự án còn có dấu hiệu của host khác, dùng cách hỏi khả dụng của host để hỏi bằng một câu nói thường ngày: 「thư mục này trước đây cũng đã cài công cụ viết cho {tên host khác}, lần này có cùng cập nhật không?」 Các lựa chọn: 「Chỉ cài {tên host hiện tại} (khuyến nghị)」, 「Cùng cập nhật」. Nếu tác giả ngay từ đầu đã nói muốn cài nhiều host thì làm theo.
   - Nếu phán đoán không ra, mà dấu hiệu trong dự án vừa đúng chỉ có một host → dùng cách hỏi khả dụng của host để hỏi 「lần trước là cho {tên host}, lần này vẫn là nó chứ?」, nếu đúng thì dùng host đó, nếu không thì hỏi theo điều tiếp theo.
   - Nếu phán đoán không ra, các trường hợp còn lại → dùng cách hỏi khả dụng của host để hỏi: 「bạn hiện tại đang trò chuyện với tôi trong phần mềm nào?」 Các lựa chọn dùng tên sản phẩm kèm thêm một câu giải thích: Claude Code (bản dòng lệnh / bản máy tính để bàn của Anthropic), Codex (bản dòng lệnh của OpenAI), OpenCode, Google Antigravity (kể cả dòng lệnh agy), ZCode, OpenClaw, Reasonix (bản dòng lệnh của DeepSeek), AI bản web hoặc công cụ khác (NarraFork, Agent tự dựng, v.v.), dùng đồng thời mấy cái. Khi công cụ hỏi một lần không chứa nổi nhiều lựa chọn như vậy, hãy để các dấu hiệu từng xuất hiện trong dự án lên trước, còn lại để tác giả tự viết tên trực tiếp trong 「Khác」.
   - Câu trả lời của tác giả theo quy tắc 「Claude Code → `claude-code`, AI bản web hoặc công cụ khác → `generic`, còn lại lấy tên sản phẩm viết thường」 sẽ đổi thành `target_cli`; trường hợp nhiều host thì lấy các host đã chọn trong `claude-code,opencode,codex,antigravity,zcode,openclaw,reasonix,generic`.
7. **Xác nhận thư mục gốc dự án (thường không hỏi)**: thư mục gốc dự án chính là thư mục làm việc hiện tại. Chỉ khi thư mục hiện tại là thư mục chính của người dùng, thư mục gốc của ổ đĩa, thư mục hệ thống, hoặc chính là thư mục cài đặt/mã nguồn của gói skill này, mới dùng một câu hỏi nói thường ngày để hỏi tác giả: 「công cụ viết cần cài vào thư mục nào? Thường thì là thư mục chứa bản thảo sách.」 Các trường hợp khác triển khai trực tiếp, và ghi rõ cài ở đâu trong 「chi tiết triển khai」 của báo cáo cài đặt.

## Phase 2: Triển khai hạ tầng

Phase 2 thực thi lặp lại vẫn cho kết quả nhất quán: sao chép, ghi vào và hợp nhất của từng host khi chạy lại nhiều lần đều cho kết quả như vậy. Trong thư mục do hệ thống quản lý chỉ ghi đè 14 skill, 7 trợ lý của riêng oh-story cùng các tệp hook và quy tắc, giữ lại các tệp do chính tác giả đặt trong cùng thư mục; không ghi đè bản thảo, hồ sơ thiết lập, đại cương, hồ sơ theo dõi và `.active-book`. Sau khi bị gián đoạn vì vấn đề công cụ, quyền hạn hoặc mạng, chạy lại từ đầu là được, không cần dọn dẹp bán thành phẩm riêng; các tệp trạng thái của người dùng theo kiểu `create only if absent` (xem Owner class trong danh sách) sẽ không bị ghi đè.

**Hai cột có thư mục gốc cơ sở khác nhau**: `Source path` tương đối với thư mục gói chứa `SKILL.md` hiện tại; `Target path` tương đối với thư mục gốc dự án của người dùng. Trước mỗi bước sao chép đệ quy, trước hết cụ thể hóa ký tự đại diện thành một nguồn/mục tiêu đơn lẻ, rồi dùng `scripts/copy-path-safety.js` cùng cấp để kiểm tra (dùng `Path.resolve` / `realpath` để đi theo symlink, khi cả hai phía đều tồn tại thì dùng `samefile` để đối chiếu đối tượng tệp của hệ thống tệp). Mục tiêu nằm trong thư mục nguồn thì phán đoán là `target-descendant` và chặn lại; **chỉ so sánh chuỗi ký tự thì không tính là kiểm tra**: khi `status: same` thì cấm sao chép (no-op); chỉ khi `copy_allowed: true` mới được sao chép; các trạng thái bất thường còn lại thì dừng và báo cáo. Khi không chạy được script thì phải dùng API của hệ thống tệp để làm các kiểm tra realpath, samefile và target-descendant hoàn toàn giống như vậy, không xác nhận được thì dừng.

**Dọn dẹp tàn dư tự lồng trước triển khai và các tệp đã thoái hưu trong thư mục quản lý độc quyền**:
- Tàn dư tự lồng: `{.claude,.codex,.zcode}/skills/story-setup/references/agent-references/` và `skills/story-setup/references/agent-references/` ở thư mục gốc dự án nếu thừa ra một tầng `agent-references/`, cùng với `skills/story-setup/skills/`, thì xóa toàn bộ đoạn đó và ghi vào báo cáo.
- Các tệp đã thoái hưu trong thư mục quản lý độc quyền: trước khi ghi đè `agent-references/` của từng host, `.claude/hooks/` cùng 14 thư mục đã biết `{.zcode/skills,skills}/{skill-name}/` của ZCode / OpenClaw / Reasonix / generic, hãy chạy `node "{story-setup skill目录}/scripts/copy-path-safety.js" --prune-orphans <源目录> <目标目录>` (chỉ khi `status: safe` và đích không phải symlink mới xóa các tệp phía nguồn đã xóa và các thư mục con trống, ghi `pruned` vào báo cáo; khi `same` thì không thay đổi gì; khi không có Node.js thì dọn thủ công theo cùng điều kiện an toàn đó). Khi nâng cấp Codex, nếu trên đĩa còn sót lại tệp đã thoái hưu `.codex/hooks/story_codex_hook.py` thì xóa luôn và ghi vào báo cáo. `agents/`, `rules/`, `commands/` và `skills/` ở tầng trên cùng chỉ ghi đè các mục của oh-story theo tên đã biết, không xóa tệp hoặc thư mục của người dùng ở cùng cấp.

### Step 1: Triển khai theo host

Với mỗi host trong `target_cli`, **đọc đầy đủ** tệp triển khai tương ứng, lần lượt thực thi theo danh sách triển khai (có thể kiểm tra bằng máy) và thuật toán trong đó; không đọc tệp của host khác.

| `target_cli` | Tệp triển khai |
|---|---|
| `claude-code` | [references/deploy-claude-code.md](references/deploy-claude-code.md) |
| `opencode` | [references/deploy-opencode.md](references/deploy-opencode.md) (trước tiên qua cổng phiên bản 「điều kiện tiên quyết trước triển khai」 trong đó) |
| `codex` | [references/deploy-codex.md](references/deploy-codex.md) |
| `antigravity` | [references/deploy-antigravity.md](references/deploy-antigravity.md) |
| `zcode` | [references/deploy-zcode.md](references/deploy-zcode.md) |
| `openclaw` | [references/deploy-openclaw.md](references/deploy-openclaw.md) |
| `reasonix` | [references/deploy-reasonix.md](references/deploy-reasonix.md) |
| `generic` | [references/deploy-generic.md](references/deploy-generic.md) |

Khi triển khai đa host, mấy host dùng chung `AGENTS.md` ở thư mục gốc, mỗi host chiếm một khối do hệ thống quản lý (xem 「hợp nhất chỉ dẫn dự án」 ở dưới); khi một host nào đó bị điều kiện tiên quyết của chính nó chặn lại (ví dụ cổng phiên bản của OpenCode, thiếu Node của Antigravity) thì xử lý theo quy định trong tệp triển khai của host đó, các host khác vẫn triển khai như thường.

### Step 2: Tạo dấu mốc triển khai

- Chỉ tạo hoặc cập nhật `.story-deployed` (tệp sentinel) cho các đích triển khai thành công lần này; khi toàn bộ đích đều dừng lại thì giữ nguyên dấu mốc cũ, không tạo dấu mốc mới.
- Viết các trường sau (định dạng YAML `key: value`, do hook của Claude/Codex/OpenCode/ZCode/Antigravity đọc):
  ```
  deployed_at: <date -u +"%Y-%m-%dT%H:%M:%SZ">
  agents_version: 48
  setup_skill_version: 1.3.16
  target_cli: claude-code（或 opencode、codex、antigravity、zcode、openclaw、reasonix、generic，或其任意组合）
  resolver_strategy: project-local-skill-reference
  references_dir: .claude/skills/story-setup/references/agent-references（Codex 写 .codex/skills/...；Antigravity 写 .agents/skills/...；ZCode 写 .zcode/skills/...；OpenCode / OpenClaw / Reasonix / generic 写 skills/...；多端用逗号分隔）
  ```
- Tệp này cung cấp cho hook `session-start` và các skill viết để kiểm tra trạng thái triển khai, tránh nhắc lặp lại
- Các dấu mốc bổ sung mà mục 「bổ sung dấu mốc triển khai」 trong tệp triển khai của host yêu cầu cũng tạo cùng lúc (ví dụ dấu mốc xác nhận khởi động lại của Claude Code)

## Phase 3: Kiểm chứng cài đặt

Chế độ chỉ kiểm tra dùng lại các mục 1–2, bỏ qua mục 3, và các mục con trong đó yêu cầu thực thi hook thực tế hoặc ghi vào fixture sẽ đổi thành chỉ làm kiểm chứng tĩnh (tệp tồn tại, cú pháp hợp lệ, mục đăng ký đầy đủ), không chạy hook sẽ ghi vào dự án, cũng không tạo dấu mốc triển khai.

1. Với mỗi host trong `target_cli`, thực thi mục 「kiểm chứng」 trong tệp triển khai của host đó.
2. Kiểm chứng dấu mốc triển khai:
   - Kiểm tra `.story-deployed` có tồn tại không, các trường có đầy đủ không, số phiên bản có nhất quán với khối trường của Step 2 không
3. Xuất báo cáo cài đặt. Người đọc là tác giả không hiểu lập trình, hãy viết theo thứ tự này:
   - **Trước hết viết 「bây giờ có thể làm gì」**: dùng lời nói của người viết sách để liệt kê những việc thật sự có thể dùng sau lần triển khai này (ví dụ 「có thể mở sách mới, viết tiếp: nói /story-long-write」, 「có thể phân tích một cuốn sách đối chiếu」), các hạn chế của host thì dịch lại đúng như thật (ví dụ 「trong công cụ này, việc thẩm bản thảo do một mình tôi hoàn thành, không có trợ lý phân công」).
   - **Tiếp theo viết 「bạn còn cần làm những việc gì」**: từng điều đều có thể làm theo, ví dụ 「mở một phiên mới」, 「mở /hooks trong Codex, tin tưởng vài điều của oh-story」, 「cài đặt Node trước」; nếu không có thì viết 「không cần thao tác nào khác」. Hai đoạn này không xuất hiện tên script, tên trường, tên trạng thái hoặc đường dẫn tệp; nội dung trong mục 「báo cáo cài đặt phải nhắc」 của các tệp triển khai của host hãy dịch trước vào hai đoạn này.
   - **Cuối cùng là 「chi tiết triển khai」 ngắn gọn**: cài ở thư mục nào, các tệp đã triển khai, cấu hình đã hợp nhất, đường dẫn tàn dư đã xóa, tóm tắt do tệp triển khai của host yêu cầu (ví dụ cấu hình mô hình OpenCode) và nguyên nhân kỹ thuật, đặt ở cuối báo cáo.

---

## Placeholder của mẫu

Chỉ thay thế `{项目名}`: dùng tên sách hoặc tên dự án do tác giả cho, nếu chưa cho thì dùng tên thư mục hiện tại, bỏ dấu ngoặc nhọn. Các cách viết ngoặc nhọn còn lại trong mẫu (ví dụ `{书名}/正文/`) đều biểu thị 「thư mục của một cuốn sách tùy ý」, giữ nguyên như cũ.

## Hợp nhất chỉ dẫn dự án (CLAUDE.md / AGENTS.md)

Mỗi host chiếm một khối do hệ thống quản lý trong tệp chỉ dẫn dự án: `<!-- oh-story:{宿主} 开始 … -->` đến `<!-- oh-story:{宿主} 结束 -->`, bên trong khối là mẫu đã render; Claude Code viết `CLAUDE.md`, các host còn lại dùng chung `AGENTS.md` ở thư mục gốc. Dùng Node.js để chạy:

```text
node "{story-setup skill目录}/scripts/merge-project-instructions.js" --host {宿主} --template {该宿主模板} --existing {项目指令文件} --output {项目指令文件} --project-name {项目名}
```

Quy tắc (khi không chạy được script thì hợp nhất thủ công theo đây):
1. Tệp không tồn tại hoặc trống → chỉ viết khối này.
2. Đã có khối của host này → thay thế toàn bộ khối; chữ bên ngoài khối và khối của host khác không động vào dù chỉ một chữ.
3. Không có khối của host này, nhưng bên ngoài khối có dòng tiêu đề cũ 「bộ công cụ viết truyện mạng」 (bản triển khai cũ) → xóa dòng tiêu đề cũ, lời mở đầu và các mục có tên giống với mẫu của host này (kể cả 「quy tắc hợp tác」 đã thoái hưu; 「bảng định tuyến Skill」, 「cấu trúc tệp」, 「ràng buộc sáng tác」 chỉ khi nội dung mang dấu vết oh-story mới xóa), viết khối này vào đúng vị trí cũ; các mục do chính tác giả viết giữ lại bên ngoài khối. Khi đã có khối của host khác, bên ngoài khối không có dòng tiêu đề cũ thì chỉ xóa các mục riêng của host này (ví dụ 「thỏa thuận dự án Codex」).
4. Các trường hợp trên đều không phải → thêm khối này vào cuối tệp.

Viết tên các mục cũ mà script xuất ra vào 「chi tiết triển khai」 trong báo cáo cài đặt.

---

## Tài liệu tham khảo

| Tệp | Công dụng |
|------|------|
| references/deploy-*.md | 8 tệp triển khai của host: danh sách triển khai, thuật toán, kiểm chứng và lời nhắc báo cáo cài đặt của từng host, theo Step 1 ở Phase 2 chỉ đọc bản của host đích |
| [references/diagnostics.md](references/diagnostics.md) | Chế độ chỉ kiểm tra |
| UPGRADING.md | Viết cho tác giả: từng phiên bản có cần chạy lại hay không, dữ liệu cũ nào cần di chuyển |
