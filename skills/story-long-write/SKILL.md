---
name: story-long-write
version: 2.0.0
description: "Quy hoạch và viết tiểu thuyết mạng dài. Hỗ trợ chỉ thảo luận cấu trúc, chỉ viết đại cương hoặc đại cương chi tiết chỉ định, sau khi yêu cầu rõ ràng viết chính văn mới viết chương. Cách kích hoạt: /story-long-write, /viết truyện dài, «giúp tôi mở sách», «định thiết lập», «ra đại cương quyển», «quy hoạch cốt truyện», «viết đại cương», «bổ sung đại cương chi tiết», «đăng hằng ngày», «viết tiếp», «tiếp tục viết», «sửa chương X», «nấu lại», «viết lại chương X»."
metadata: {"openclaw":{"source":"https://github.com/zenstory-ai/oh-story-claudecode"}}
---
# story-long-write：Viết tiểu thuyết mạng dài

Giúp tác giả hoàn thành bộ truyện mạng dài có sức níu kéo độc giả theo dõi, từ khâu lập dự án, đại cương quyển, đại cương chi tiết đến đăng hằng ngày nối tiếp.

## Đọc bắt buộc trước khi viết (bắt buộc, đọc trước viết sau)

Trước khi đặt bút, đọc xong theo bảng dưới đây cẩm nang của thời điểm hiện tại và gói thể loại đã chọn (danh sách đọc duy nhất); chỉ đọc file này, `rg` hoặc đọc trích đoạn đều không tính. Thiếu file hoặc chưa đọc xong thì dừng ngay và báo đường dẫn, **không được viết trước rồi mới đọc bù**; mỗi nhiệm vụ đều phải đọc lại.

| Thời điểm | Phải đọc | Đọc khi thỏa điều kiện |
|---|---|---|
| Lập dự án, định thiết lập, ra đại cương quyển | `references/flow-opening-plan.md` + gói chính đã chọn | Có sách đối chiếu: `references/benchmark-recall.md`; subagent: `references/agent-calls.md` |
| Ra đại cương chi tiết, bổ sung đại cương | `references/flow-outline.md` + gói thể loại đã chọn | Có sách đối chiếu: `references/benchmark-recall.md`; subagent: `references/agent-calls.md` |
| Viết một chương, đăng hằng ngày | `references/flow-drafting.md` + gói thể loại đã chọn | Giảm bậc không thành lập hoặc lấy lát cắt sách đối chiếu: `references/benchmark-recall.md`; subagent: `references/agent-calls.md`; khởi tạo chương đầu/lỗi theo dõi: `references/tracking-protocol.md` |
| Đại tu, nấu lại | `references/flow-revision.md` + `references/flow-drafting.md`「正文笔法与竖屏网感」+ gói thể loại | Subagent: `references/agent-calls.md`; lỗi theo dõi: `references/tracking-protocol.md` |
| Quản lý thói quen của tác giả | `references/author-memory.md` (hoàn thành thì dừng, không dựng sách không viết chính văn) | — |

- **38 gói thể loại (`references/genre-styles/`, đọc gói chính theo từng cuốn)**: kênh nam 都市脑洞系统、都市日常神豪、都市高手修真、都市高武异能、御兽全民转职、男频重生青春、男频文娱华娱、爱国科研黑科技、传统玄幻仙侠、玄幻脑洞反套路、家族宗门修仙、历史架空权谋、历史脑洞天幕、抗战谍战军事、末世规则科幻、西方奇幻领主、游戏电竞体育、动漫男频衍生、官场商战职场、男频年代乡村； cả hai kênh 悬疑灵异、刑侦探案悬疑、美食日常经营、诸天万界穿梭、快穿无限流； kênh nữ và đôi nam chủ 现言脑洞吃瓜、豪门虐恋追妻、职场婚恋现实、古言宅斗重生、古言脑洞穿书、幻想言情仙侠、女频年代军婚、古代种田经商、女频末世天灾囤货、青春校园甜宠、女频马甲星光、双男主； gói dự phòng 通用长篇.
- Phiên chính đọc ý đồ của tác giả, tóm tắt, chính văn đã có, theo xung đột cốt lõi và mong đợi của độc giả mà chọn gói chính, không chọn gói theo nhãn; trước tiên viết tên chính thức của «gói tham chiếu đề tài» vào `设定/题材定位.md` (đọc trực tiếp có thể dùng `scripts/slice_long_genre_pack.js --stage plan|write` để lấy theo tiết). Khi bản thảo cũ thiếu mục hoặc đổi hướng thì đọc lại để bổ sung lựa chọn.
- Khi phái `story-architect`, phiên chính đọc cẩm nang quy trình tương ứng và `agent-calls.md`; khi phái `narrative-writer`, giao cho chính nó tự đọc theo bảng đọc của mình, không được dùng prompt tạm thời thay thế. Trước khi viết chính văn/sửa bản thảo, đọc `设定/文风.md` của cuốn sách này.
- **Ghi lại ràng buộc của vòng này**: đọc lại yêu cầu, đại cương chi tiết và đại cương quyển, ghi nguyên văn phạm vi số chữ, việc bắt buộc phải xảy ra, việc cấm xảy ra, mốc thời gian và điểm dừng bút; file tham khảo không được ghi đè sự thật đã định, phạm vi số chữ của tác giả ghi vào mục «phạm vi số chữ» trong đại cương chi tiết.

> Agent chuyên nghiệp chỉ kiểm tra host hiện tại: Claude `.claude/agents`, OpenCode `.opencode/agents`, Codex `.codex/agents` TOML, Antigravity `.agents/agents` (`invoke_subagent` + `TypeName` cùng tên); ZCode kiểm tra các vai trò đã đăng ký trong plugin đã bật, dùng công cụ `Agent` phái theo schema thực tế, không yêu cầu `.zcode/agents`. Khi trả về unknown agent thì xử lý theo hạ cấp, không vì thư mục của host khác tồn tại mà hạ cấp.
>
> Phiên bản: khi `.story-deployed` ở thư mục gốc dự án có `agents_version` không khớp với `agents_version: 50` thì vẫn kiểm tra và spawn như thường, chỉ nhắc một câu «trợ lý viết là phiên bản cũ, chạy /story-setup (ZCode cập nhật plugin trước) rồi mở phiên mới»; khi lớn hơn 50 thì bổ sung nhắc cập nhật oh-story-claudecode trước. Chỉ khi vai trò của host hiện tại thiếu hoặc không có khả năng gọi mới hạ cấp solo/direct, với tác giả chỉ nói «lần này tôi tự viết».

## Bảng tra nhanh nền tảng và kênh nam/nữ

| Nền tảng | Trọng điểm kênh nam | Trọng điểm kênh nữ | Số chữ thường cho một chương |
|---|---|---|---|
| **番茄** | Mồi câu mạnh đi thẳng; mở đầu chương 1 càng sớm càng tốt vào xung đột, đa số chương đầu lộ bàn tay vàng; đoạn ngắn màn dọc, cuối chương điểm kẹt mạnh | Hướng xuống thị trường đại chúng móc mạnh, sớm cho cảm giác an toàn; đoạn ngắn kéo thả nhanh, đảo ngược mạnh hoặc hệ thống não động | 2000–2500 (mặc định 2200) |
| **七猫** | Sảng khoái miễn phí đẩy thẳng, chương đầu lập khốn cục và quân bài phản kích, nhịp không kéo dài | Ngọt ngược luân phiên, đẩy kéo cực hạn, cảm xúc mạnh nhà đấu/hào môn/niên đại, điểm kẹt dày | 2000–2400 (mặc định 2150) |
| **起点** | Đắm chìm và hệ thống vững chắc, có thể chương đầu lập áp bức, chương 2–3 lộ quân bài đáy, vẫn phải lưu móc câu | Nhân vật dài tuyến tỉ mỉ, văn phong ổn, dung nạp đắp nền vừa phải, tuyến chính rõ ràng | 2800–3500 (mặc định 3000) |
| **晋江** | Không phải lực lượng chủ yếu | Nhân vật và sức căng tình cảm ưu tiên, nữ chủ tính chủ thể mạnh, cảm giác an toàn cao, tương tác không loãng | 2800–3500 (mặc định 3000) |

- **Khác biệt kênh nam/nữ**: kênh nam lấy sảng khoái cốt truyện và nâng cấp thực lực/địa vị/tài nguyên làm trục chính, tuyến tình cảm hỗ trợ; kênh nữ lấy giá trị cảm xúc và quan hệ/trưởng thành song trục khớp nhau, trọng được trân quý, được công nhận và quyền chủ động. Hướng Ciweimao/anime tham chiếu 起点, đơn chương 2500–3000 chữ, trọng cà khịa nhân vật và tương phản thiết lập.

## Quy trình viết và ranh giới ủy quyền

Trước tiên định đối tượng thao tác, phạm vi giao phó và điểm dừng, rồi mới xem trạng thái dự án; dự án trống không bằng ủy quyền mở sách trọn vẹn.

| Tình huống | Điều kiện kích hoạt | Quy trình thực thi |
|---|---|---|
| **Thảo luận cấu trúc** | "chỉ thảo luận / cân nhắc cấu trúc truyện" | Chỉ giao phương án, không dựng dự án, không viết file |
| **Quy hoạch đại cương** | "viết đại cương / quy hoạch cốt truyện / quy hoạch quyển X / mở quyển mới" | Đi `flow-opening-plan.md` đến đại cương quyển thì dừng, không ra đại cương chi tiết, không dựng theo dõi |
| **Quy hoạch đại cương chi tiết** | "ra đại cương chi tiết / bổ sung đại cương / mở rộng đại cương / viết hoặc sửa đại cương chi tiết chương N" | Đi `flow-outline.md`; chỉ bổ sung/sửa phạm vi được chỉ tên, không viết chính văn |
| **Mở sách** | "giúp tôi mở sách" (chưa giới hạn cấp độ) | Định hướng → định thiết lập → ra đại cương quyển → đại cương chi tiết 10 chương đầu, **dừng xa nhất ở khâu giao đại cương chi tiết, không tự động viết chính văn** |
| **Định thiết lập** | "định thiết lập", hoặc định vị đề tài còn thiếu quan hệ nhân vật | Đi `flow-opening-plan.md` định thiết lập xong thì dừng |
| **Viết chương chỉ định** | "viết chương N" / "viết chương 1" / "mở sách và viết chương đầu" | Đi `flow-drafting.md` chỉ viết chương được chỉ tên rồi dừng; thiếu tiền đề thì chỉ bổ sung thiết lập cần thiết, đại cương quyển và đại cương chi tiết của chương được chỉ tên |
| **Viết tiếp đăng hằng ngày** | "đăng hằng ngày"/"viết tiếp"/"tiếp tục viết" **và** đã có chính văn với theo dõi | Đi `flow-drafting.md` lô đăng hằng ngày (mặc định 2–3 chương, một vòng ≤3 chương) |
| **Đại tu** | "sửa chương X" / "nấu lại" / "viết lại chương X" | Đi `flow-revision.md`; chỉ sửa đại cương chi tiết không vào quy trình này |

- **Ưu tiên đối tượng và nối tiếp**: "viết/sửa đại cương chi tiết chương N" thuộc quy hoạch không viết chính văn; "tiếp tục / làm theo cái này" không mở rộng phạm vi, hoàn thành thì dừng; "tiếp tục viết / viết tiếp" chỉ chính văn——chương sau có đại cương chi tiết thì viết, vòng trước ở quy hoạch thì hỏi «có tiếp tục viết chính văn chương N không?» (mặc định là có). Chế độ quy hoạch không viết theo dõi, không điều động người viết.
- **Điểm dừng khi gọi trống**: gọi `/story-long-write` mà không có ý đồ rõ ràng thì chỉ chẩn đoán dự án, đưa lựa chọn bằng lời thường, **không được tự động vào viết chính văn, cũng không được mặc định dự án đã có là đăng hằng ngày 3 chương**: dự án trống → «thảo luận cấu trúc / viết đại cương / giúp tôi mở sách»; có đại cương chưa có chính văn → «bổ sung đại cương chi tiết / viết chương 1»; có chính văn+theo dõi → báo tiến độ rồi liệt kê «quy hoạch quyển tiếp theo / đăng hằng ngày 2 chương / sửa chương X».
- **Độ ưu tiên khớp nối**: quy hoạch theo Thảo luận cấu trúc → Quy hoạch đại cương chi tiết → Quy hoạch đại cương → Mở sách; chính văn theo Đại tu → Viết chương chỉ định → Viết tiếp đăng hằng ngày.

### Báo cáo hướng tới tác giả

Báo cáo, hỏi và giải thích dừng lại gửi cho tác giả chỉ nói về truyện: đã viết/đã sửa gì (tên chương, cốt lõi tình tiết); việc cần tác giả quyết định (câu hỏi bằng lời thường + lựa chọn + khuyến nghị); bước tiếp theo. **Nghiêm cấm xuất hiện** tên script, tên trường, tên tham số, mã trạng thái, số phiên bản và tên danh sách nội bộ; số hiệu bắt buộc kèm nhãn truyện (như «mối gieo trước F012 (lá thư mật đó)»). Kết quả kiểm tra một câu lời thường lướt qua, không thêm ghi chú kỹ thuật, không kèm khối mã.

### Đường dẫn và ràng buộc cứng

- `{skill 根}` là thư mục của skill này.
- **Đại cương quyển nghiêm cấm đọc nguyên cả quyển**: nhất luật đi `node {skill 根}/scripts/outline_view.js --chapter {章号} {卷纲路径}` (hoặc `--unit`/`--contract`/`--toc`).
- **Theo dõi thống nhất đi qua script giao dịch**: đọc ghi đi `node {skill 根}/scripts/tracking_commit.js` với `storyctl.js`, dữ liệu chính tại `追踪/_tracking-state.json`, khung nhìn phái sinh tự động sinh không sửa tay (xem `references/tracking-protocol.md`).
- **Ba cấp độ vật mới thêm** (xếp đại cương, chính văn, xử lý dùng chung; chỉ xem chương sau có cần biết nó từng tồn tại không):
  - **Viết trực tiếp**: liên kết nhỏ, người qua đường, khí cụ, chi tiết địa danh, đối thoại dùng một lần, chi tiết hiện trường; không khai báo.
  - **Bổ sung rồi ghi lại**: nhân vật phụ có tên, thế lực, thuộc tính địa điểm có thể tái sử dụng, hình thái năng lực, quy củ, thước đo, mối gieo trước mới, quan hệ hoặc hứa hẹn mới, vật lưu lại cho nhân vật chính; khi xếp đại cương lưu hồ sơ trước rồi mới trích dẫn, khi viết chính văn viết như thường và từng mục vào bảng khai báo (không viết thì `0`; dòng cuối «chương này chưa viết thành»), phiên chính đối chiếu đưa vào theo dõi; mối gieo trước mới theo bảng mối gieo trước của quyển này thêm theo số thứ tự (không tính là sửa đại cương quyển).
  - **Hỏi tác giả trước**: sự kiện tuyến chính mới hoặc đảo ngược, quy tắc bàn tay vàng và bậc sức mạnh, chân tướng hoặc thanh toán mối gieo trước, thước đo giá cả tài phú, mong đợi của độc giả, viết trước chương phía sau, sửa kết quả đại cương chi tiết hoặc quyết định nhân vật, thêm tuyến chính vào đại cương quyển, chạm tuyến chủ đánh của quyển này hoặc vén màn giai đoạn sau, xung đột quy củ đã có; chính văn không viết, xếp đại cương treo lại liệt kê ứng cử viên hỏi tác giả. Không chắc thì: lúc viết xử lý theo bổ sung rồi ghi lại, lúc xử lý theo hỏi tác giả trước.

## Nối tiếp quy trình

**Ống dẫn quy trình:** truyện dài ｜ **Vị trí:** viết (bước 3/3)

- Viết xong khử mùi AI: `/story-deslop` ｜ Xem xét đa góc nhìn: `/story-review` ｜ Phân tích sách tham khảo: `/story-long-analyze` ｜ Quét bảng chọn đề tài: `/story-long-scan` ｜ Viết truyện ngắn: `/story-short-write`
