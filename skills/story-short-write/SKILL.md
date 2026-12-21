---
name: story-short-write
version: 2.0.0
description: "Viết truyện ngắn trên mạng. Hướng tới sáng tác truyện ngắn thương mại trên các nền tảng 知乎盐言, 七猫, 番茄短故事, 黑岩, 点众, tập trung nhịp nhanh màn dọc, kéo cảm xúc mạnh và điểm sảng đánh mặt mật độ cao, từ chọn đề tài, đoạn dẫn đến thanh toán thành phẩm hoàn thành một trạm. Cách kích hoạt: /story-short-write, /viết truyện ngắn, «giúp tôi viết một truyện ngắn», «viết một truyện 知乎盐言»."
metadata: {"openclaw":{"source":"https://github.com/zenstory-ai/oh-story-claudecode"}}
---
# story-short-write：Viết tiểu thuyết ngắn trên mạng

## 1. Quy tắc đọc (đọc khi cần theo giai đoạn, đọc trước viết sau)

Cùng phiên chạy hết Phase 1–4, mặc định đọc file này＋lát cắt gói đề tài (dùng `node {skill 根}/scripts/slice-genre-pack.js --stage plan|write`, `plan` lấy **1–3 tiết**, `write` lấy **4–5 tiết**).

24 thể loại (`references/genre-styles/`): 追妻火葬场、总裁豪门、世情打脸、职场行业反杀、宅斗宫斗、古言情缘、年代重生打脸、脑洞设定流、复仇打脸、甜宠、亲情温情救赎、娱乐圈明星、双男主、男频都市反杀、男频历史架空、男频重生校园、男频玄幻高武、校园青春暗恋、仙侠奇幻、末世重生求生、都市玄学奇幻、悬疑、规则民俗怪谈、通用短篇.

**Đọc theo giai đoạn và điều kiện** (chưa tới giai đoạn hoặc chưa trúng điều kiện thì không nạp trước):
- **Phase 1–2 (chọn đề, chọn gói, viết `设定.md` và `小节大纲.md`)** → [references/short-plan.md](references/short-plan.md)
- **Phase 4 (tự kiểm sau viết, khử mùi truyện ngắn, nghiệm thu script và giao phó)** → [references/short-delivery.md](references/short-delivery.md)
- Có `对标/`/`拆文库/`/sách tham chiếu → [references/benchmark-recall.md](references/benchmark-recall.md); quản thói quen → [references/author-memory.md](references/author-memory.md) (xong thì dừng); phái trợ thủ → [references/agent-calls.md](references/agent-calls.md).

> Phái theo host: Claude `.claude/agents` (`subagent_type`), OpenCode `.opencode/agents` (`subagent`), Codex `.codex/agents` TOML (`agent_type`), Antigravity `.agents/agents` (`invoke_subagent`), ZCode vai trò đăng ký plugin (`Agent`); OpenClaw/Reasonix hoặc thiếu vai trò thì trực tiếp tự viết chỉ nói «lần này tôi tự viết». Khi `.story-deployed` có `agents_version` ≠ `agents_version: 50` thì phái như thường, chỉ nhắc nâng `/story-setup` (>50 cập nhật kho trước). Có bộ nhớ tác giả thì trước khi viết chạy `node {skill 根}/scripts/author_memory_commit.js query --workspace {工作区} --book-root {项目目录} --kind prose_style --kind story_design [--genre {题材}] [--workflow 短篇]` (khử mùi chỉ `prose_style`), `lines` làm khuynh hướng, phần không chứa hết thì báo bằng nguyên lời giao bản thảo.

Ưu tiên: yêu cầu lần này ＞ mục `文风约定`、`作者已定` trong `设定.md` ＞ bộ nhớ tác giả ＞ lát cắt nguyên văn sách đối chiếu ＞ gói đề tài ＞ mặc định của file này.

---

## 2. Bút pháp truyện ngắn mạng và bảng nền tảng

**Tổng quy tắc sắt: trước hết giữ xung lực đau đớn/sảng khoái lúc mở đầu và khẩu ngữ sống có gai, đừng vì muốn tỏ ra vững vàng kiềm chế mà viết xung đột cho phẳng cho mềm. Đoạn đầu một hai đoạn đi thẳng vào xung đột/móc câu, theo điểm bán và kết cục đã định chọn nhịp**: ①**văn sảng đánh mặt** (tích áp đến khi có thể phản kích mới khởi động thanh toán); ②**não động (ý tưởng kỳ lạ, khác thường)/ngọt yêu** (cà khịa/điểm đường mật độ cao, không cứng tạo phản diện); ③**khó nguôi ngoai/chết người/truy phu** (trước lập hy sinh và tỉnh ngộ muộn màng, rồi dựa vào sụp đổ hoặc đảo ngược bằng chứng mới thực hiện); ④**huyền nghi để ngỏ** (cho đủ manh mối công bằng, sau khi vén đáp án có thể lưu dư vị). Cấm phần đầu toàn hồi ức, lặp vòng vo và tẩy trắng mạnh; **kênh nữ chống kiểu nữ tranh giành dầu mỡ**: cấm cách xưng mùi cha chú, giật tóc, van xin tình yêu; thật sự ngoại tình/bạo lực không ép HE, song khiết/nam hai thượng vị/vô CP tiết đầu giao đãi rõ.

1. **Ngôi xưng góc nhìn**: mặc định ngôi thứ nhất «tôi» (ảo tưởng/tiên hiệp hoặc được chỉ định có thể đổi ngôi thứ ba). Cảm xúc viết thẳng, cà khịa tự nhiên, câu kịch thấu cực ít dùng. **Nghiêm cấm chính văn ngôi thứ nhất giữa chừng gắn nhãn cứng cắt sang góc nhìn phản diện** (phản diện sụp đổ phải do nhân vật chính có mặt tận mắt thấy hoặc mượn kênh tự nhiên trong truyện truyền đến, không vắng mặt trong cao trào); ngoại truyện tính riêng.
2. **Đoạn ngắn lấy hơi và ít sổ sách**: động tác lời thoại tách dòng, lời tàn độc hành, **điểm bùng dùng câu ngắn cắt, trải cảnh, tính chi tiết hoặc đối chất giữ đoạn trọn 40–65 chữ, đừng cứng bẻ vụn** (đơn `\n` cấm Markdown); phi thương chiến chỉ lưu chứng vật then chốt và 1–2 quân bài; 30% đầu viết đủ ủy khuất thật và `？`/`……` tự nhiên, kỵ mở đầu như máy lấy chứng lạnh băng.
3. **Đối thoại và dấu câu**: văn đánh mặt xung đột mạnh dựa vào đối chất trực diện đẩy cốt truyện, giao phong cốt lõi đi thẳng vào ngoặc kép cấm chuyển thuật; 知乎盐言 não động/huyền nghi có thể viết nhiều cà khịa nội tâm hoặc suy lý. Đối thoại ngắn giòn xuống dòng, kỵ diễn thuyết vén đáy dài đoạn (bẻ ngắn hỏi đáp cãi cọ); kể chuyện thường ngày dùng dấu chấm, ít dùng dấu cảm thán và dấu gạch ngang lời bàng bạch.
4. **Đoạn dẫn đi thẳng vào vấn đề (150–300 chữ) và 4 cách nối trực tiếp**: không viết riêng một mục mang nhãn «đoạn dẫn», mở đầu đi thẳng vào sự kiện, đối thoại hoặc tiền cược, không viết cảnh đệm; 知乎盐言 đặt trước `1.`, nền tảng phân chương nhúng đầu tiết đầu nối `……`/`1.`/`······`. **Nghiêm cấm sau dấu phân cách lặp lại đoạn dẫn hoặc quay ngược diễn lại động tác đoạn dẫn đã diễn xong**, 4 cách nối trực tiếp: ①theo nguyên lời câu cuối diễn thẳng②cà khịa lạnh phá cục③gấp đôi tiền cược④tại chỗ thử chi tiết ngoại quải (chi tiết hỗ trợ đặc biệt giúp nhân vật chiếm ưu thế); tiết 1 dùng chi tiết sinh hoạt cụ thể và điểm đau viết thấu ủy khuất bất công.
5. **Điểm kẹt trả phí (32%–44%) và lưu quân bài mới**: đoạn miễn phí (tiết 1–3) mỗi tiết tập trung **1 cảnh**, khống chế thể lượng phòng nổ đường trả phí; cuối tiết 3–4 (**32%–44%**, 知乎盐言 khoảng bốn thành) kẹt năm kiểu: **đếm ngược chặn cửa / mỉm cười thuận theo lộ chiêu sát / đẩy cửa thấy máu+chứng vật cắt góc nhìn / quân bài đáy nổ sân / ngả bài rồi dừng**, sau trả phí lập tức thực hiện. **Quy tắc sắt: đoạn miễn phí lưu bạch không phô hết quân bài đáy, chứng cứ cốt lõi không lặp lại, phản sát trọng lượng lưu trung hậu đoạn; kiểm tra chéo mùa và thường thức thời đại**, phi tiết cuối lưu móc câu.
6. **Trọng điểm từng bước vén bài**: lập cục, điểm kẹt, cao trào trường lớn theo «**manh mối/điều bất thường → ngộ phán hoặc phản ứng sơ bộ → tăng áp/chặn trở → vén bài và phản ứng lần hai**» triển khai, đừng hai câu đi thẳng kết quả; tiết quá độ nhẹ nhàng thuận tay lướt qua.
7. **Thu bằng động tác cụ thể, đầu cuối hô ứng và ba cấm kết đuôi**: phản diện trả giá thực chất và lưu hình ảnh hiện trường thảm trạng cụ thể (đừng toàn dựa vào chuyển thuật đọc kết cục), khéo dùng nguyên vật/nguyên lời đã chôn ở mở đầu **hô ứng đầu cuối**, thế tục có thể kiềm chế hồi ngọt, huyền nghi có thể lưu bạch; **dùng động tác cụ thể hoặc hình ảnh trầm mặc trực tiếp thu đuôi**, **ba cấm**: ①「đúng ngày hôm đó…」trùng hợp đoàn diệt ②dùng tin tức hoặc phán quyết thư qua loa giao đãi kết cục ③đuôi toàn lời nâng hoa trống rỗng kiểu canh gà.
   - ❌「Sau này nghe nói hắn vào tù, mà tôi sẽ sáng chói muôn trượng.」→ ✅「Đêm mưa hắn ôm chiếc đèn đêm cũ đã dán lại quỳ ở cửa, tôi buông tay ném nhẫn kim cương vào song thoát nước dưới cống, vòng qua hắn lên xe: 『Đèn vỡ rồi, không chiếu được đường của tôi.』」

| Nền tảng | Tông điệu | Kiểu chữ, dấu hiệu và ngoặc kép | Số chữ | Chương đầu và điểm kẹt trả phí |
|---|---|---|---|---|
| 知乎盐言 | Cà khịa não động/ABO bệnh kiều/nữ chính lớn phản sát | Đoạn cực ngắn, tiêu đề ngắn; `1.`; `「」` | 10000–13000 | Trước đoạn dẫn của `1.`, khoảng bốn thành chỗ đảo ngược lớn |
| 七猫 | Hào môn/thế tục/kênh nam truy phu phản sát, thanh toán thống khoái | Đoạn ngắn chặt chẽ; `###第N章`/`###1.`; `“…”` | 9500–12000 | Nhúng đoạn dẫn trong chương đầu, cuối tiết 3–4 |
| 黑岩 | Cảm xúc mạnh ngược sảng/phục thù/thế tục/dân tục | Một câu một đoạn; `###第N章`/`###1.`; `“…”` | 9500–12000 | Nhúng đoạn dẫn trong chương đầu, cuối tiết 3–4 |
| 点众·mini-app | Sỉ nhục→lật bài→vây xem đánh mặt chu trình nhanh | Đoạn cực ngắn nhiều đối thoại; `###1.`; `“…”` | 10000–13000 | Nhúng đoạn dẫn trong chương đầu, điểm kẹt mạnh cắt chương |
| 番茄 | Trôi mượt không điểm độc, phản diện tốc thành làm đá lót chân | Đoạn ngắn xen đối thoại; `###第N章`; `“…”` | 8000–12000 | Ba thành thử đọc tiết cuối móc câu đảo ngược mạnh |

Dấu hiệu tiểu tiết độc chiếm một dòng, sau không nối tiểu tiêu đề; chưa định nền tảng viết `chưa định`, mặc định `###1.`、`“…”`、9500–12000 chữ.

---

## 3. Thực thi theo giai đoạn

- **Phase 1–2 (định điểm bán và quy hoạch nhẹ)**: đọc [references/short-plan.md](references/short-plan.md), hoàn thành chọn thể loại, viết `设定.md`, `小节大纲.md` và nghiệm thu hợp đồng Phase 2; xác nhận xong **cùng phiên vào Phase 3**.
- **Phase 3 (theo lát cắt hiệu chỉnh ngữ cảm, liên tục hạ bản thảo)**:
  - **Sách đã nhập vào**: đọc `已写部分的写法`, chính văn từ tiết N+1 viết tiếp, không sửa tiết đã viết.

  1. **Khóa tham số**: phạm vi số chữ của tác giả ưu tiên (số lẻ lấy 95%–105%, chưa cho lấy `设定.md` và số tiết đại cương). Trước khi viết chạy `check-delivery-contract.js --json --check-contract --min-chars {MIN} --max-chars {MAX} --sections {N} {短篇目录}` (exit 2 điều tham số).
  2. **Hiệu chỉnh ngữ cảm**: mỗi lô trước chạy `slice-genre-pack.js --stage write --project {短篇目录}` đọc **tiết 4–5** hiệu chỉnh nhịp. Đăng ký đồng đề tài và triệu hồi nguyên văn thành công thì cắt gói thêm `--no-examples` miễn trùng lặp. Thiếu mất hoặc đề tài không hợp lệ phải chọn lại rồi mới viết.
  3. **2–3 tiết/lô viết `正文.md`** (viết tiếp đọc lại đoạn dẫn và 400 chữ đuôi; **trước 2 tiết, điểm kẹt trả phí và mỗi lô sau chạy `check-delivery-contract.js --counts --json` với `recall_short_benchmark.js --stage state-check`**, theo dõi `avg_chars ≤26`, trả phí tích lũy ≤`目标×0.44` và tên người/số tiền/thời gian tự nhất quán): đoạn dẫn nối thẳng tiết 1 (cấm lặp lại) → tiết 2 đến điểm kẹt trả phí bậc thang tăng áp → sau trả phí lập tức thực hiện → đoạn cuối thanh toán hoặc hô ứng đầu cuối.
  4. **Đường đỏ**: kể chuyện/đối thoại/tâm lý cấm `第X章`/`上一章`/`本章`/`前文`/`后文`/`伏笔`/`细纲`/`读者` (chỉ tiêu đề và dấu hiệu tiết được dùng); thiếu chữ thì mở rộng đối thoại tại hiện trường, vượt chữ thì ép giải thích lặp lại.
  5. **Thống kê số chữ**: số chữ toàn truyện, từng tiết và đoạn dẫn lấy `check-delivery-contract.js --counts [--json] {短篇目录}` làm chuẩn.
- **Phase 4 (kiểm nhanh, khử mùi truyện ngắn và giao phó)**: sau khi hạ xong chính văn thì đọc [references/short-delivery.md](references/short-delivery.md) để hoàn thành tự kiểm sau viết, khử mùi và nghiệm thu script.

## Nối tiếp quy trình

Phân tích sách → `/story-short-analyze`; khử mùi sâu → `/story-deslop`; thẩm định bản thảo → `/story-review`; quét bảng → `/story-short-scan`; lên kệ → `/story-publish`; vượt 2 vạn chữ đổi truyện dài → `/story-long-write`.
