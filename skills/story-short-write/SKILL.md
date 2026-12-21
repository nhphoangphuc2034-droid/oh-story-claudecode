---
name: story-short-write
version: 2.0.0
description: "Viết truyện ngắn trên mạng. Hướng tới sáng tác truyện ngắn thương mại trên các nền tảng 知乎盐言, 七猫, 番茄短故事, 黑岩, 点众, tập trung nhịp nhanh màn dọc, kéo cảm xúc mạnh và điểm sảng đánh mặt mật độ cao, từ chọn đề tài, đoạn dẫn đến thanh toán thành phẩm hoàn thành một trạm. Cách kích hoạt: /story-short-write, /viết truyện ngắn, «giúp tôi viết một truyện ngắn», «viết một truyện 知乎盐言»."
metadata: {"openclaw":{"source":"https://github.com/zenstory-ai/oh-story-claudecode"}}
---
# story-short-write：Viết tiểu thuyết ngắn trên mạng

## 1. Quy tắc đọc (đọc trước viết sau)

Cùng phiên chạy hết Phase 1–4, mặc định đọc file này＋gói đề tài: dùng `node {skill 根}/scripts/slice-genre-pack.js --stage plan|write` lấy đoạn (`plan` lấy **1–3 tiết**, `write` lấy **4–5 tiết**).

24 thể loại (`references/genre-styles/`): 追妻火葬场、总裁豪门、世情打脸、职场行业反杀、宅斗宫斗、古言情缘、年代重生打脸、脑洞设定流、复仇打脸、甜宠、亲情温情救赎、娱乐圈明星、双男主、男频都市反杀、男频历史架空、男频重生校园、男频玄幻高武、校园青春暗恋、仙侠奇幻、末世重生求生、都市玄学奇幻、悬疑、规则民俗怪谈、通用短篇.

3 tài liệu phụ trợ **đọc khi cần**: có `对标/`/`拆文库/`/sách tham chiếu → `references/benchmark-recall.md`; quản thói quen → `references/author-memory.md` (xong thì dừng); phái trợ thủ → `references/agent-calls.md`.

> Phái theo host: Claude `.claude/agents` (`subagent_type`), OpenCode `.opencode/agents` (`subagent`), Codex `.codex/agents` TOML (`agent_type`), Antigravity `.agents/agents` (`invoke_subagent`), ZCode vai trò đăng ký plugin (`Agent`); OpenClaw/Reasonix hoặc thiếu vai trò thì trực tiếp tự viết chỉ nói «lần này tôi tự viết». Khi `.story-deployed` có `agents_version` ≠ `agents_version: 48` thì phái như thường, chỉ nhắc nâng `/story-setup` (>48 cập nhật kho trước). Có bộ nhớ tác giả thì trước khi viết chạy `node {skill 根}/scripts/author_memory_commit.js query --workspace {工作区} --book-root {项目目录} --kind prose_style --kind story_design [--genre {题材}] [--workflow 短篇]` (khử mùi chỉ `prose_style`), `lines` làm khuynh hướng, phần không chứa hết thì báo bằng nguyên lời giao bản thảo.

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

## 3. Phase 1–2: Định điểm bán và quy hoạch nhẹ

### Phase 1: Định móc câu cốt lõi, nền tảng và thể loại

Ở 3 cấp thư mục trên dưới (gồm `扫榜/` và `扫榜/{YYYYMMDD}/` thư mục ngày mới nhất) có `短篇扫榜结论.md` mới nhất thì trước đọc mục «khớp chọn đề» đầu tiên được khuyến nghị; quá ngày quét lại thì nhắc quá hạn.

Hãy làm rõ trong một câu cốt lõi mâu thuẫn / não động (ý tưởng kỳ lạ, khác thường), nền tảng (知乎盐言/七猫/番茄/黑岩/mini-app/chưa định) và cảm xúc; rõ ràng thì chọn thể loại vào Phase 2, mơ hồ thì theo bảng dưới đây mà định:

| Loại cảm xúc | Cảnh hợp | Thể loại thường gặp |
|---|---|---|
| Khó nguôi ngoai | Ngược tình, tiếc nuối, bỏ lỡ | 追妻火葬场 / 古言情缘 / 甜宠 (trước ngược sau ngọt) / 校园青春暗恋 / 亲情温情救赎 |
| Chấn động đảo ngược | Huyền nghi, lệch vị thân phận, phản sáo lộ công thức | 悬疑 / 脑洞设定流 / 都市玄学奇幻 / 仙侠奇幻 |
| Giải tỏa sảng khoái | Đánh mặt, nghịch tập, phản sát | 世情打脸 / 职场行业反杀 / 复仇打脸 / 总裁豪门 / 娱乐圈明星 / 男频都市反杀 / 男频历史架空 / 男频重生校园 / 男频玄幻高武 / 年代重生打脸 / 宅斗宫斗 / 仙侠奇幻 / 末世重生求生 |
| Chữa lành ấm áp | Trưởng thành, ngọt yêu, cứu chuộc | 甜宠 / 双男主 / 校园青春暗恋 / 亲情温情救赎 |
| Sợ hãi khi nghĩ kỹ | Huyền nghi, quy tắc, dân tục | 悬疑 / 规则民俗怪谈 |
| Đồng cảm cảm động | Hiện thực, gia đình, hôn nhân | 世情打脸 / 亲情温情救赎 / 追妻火葬场 / 校园青春暗恋 |

### Phase 2: Viết `设定.md` và `小节大纲.md`

Trước chạy `slice-genre-pack.js --list` xem tên gói chính thức, lại xem phần mở đầu và điểm bán cốt lõi của gói ứng cử. Dùng xung đột chính, thực hiện mà độc giả muốn chờ nhất và kết cục chọn một gói. Ví dụ cùng viết hào môn, tranh quyền cổ phần chọn「总裁豪门」, sau quyết liệt truy hối chọn「追妻火葬场」. Thật không có gói chuyên thì chọn「通用短篇」, yếu tố thêm ghi vào tóm tắt. Định tốt rồi ghi vào `题材：`, dùng `--stage plan --genre {正式包名}` lấy **1–3 tiết**; có sách đối chiếu theo `benchmark-recall.md` hạch đối cốt truyện, nhân vật và trường hợp.

**Sách đã nhập vào**: khi có `已写部分的写法` thì chỉ bổ sung `[待补充]`, giữ lại các tiết đã viết. Khi đề tài là `[待补充]`, biệt danh cũ hoặc mô tả tự do, trước khi viết tiếp căn cứ chính văn đã có chọn lại tên gói chính thức. Đường dẫn tương đối đầy đủ của gói đã có cũng có thể giữ lại. Đặt tên tránh các tên sáo AI thường gặp, trừ khi tác giả chỉ định.

<!-- Máy đọc theo tên: `目标平台`, `目标字数`, `平台基调`, `一句话梗概`, `这篇靠什么撑住`, `这篇用的套路`, `文风约定`, `作者已定`, `构思要点` (`题材`, `反派五字段`, `反转类型`, `反转在`, `付费点`); tên năm cột của đại cương tiểu tiết và `原样出现的原话`. Đổi tên phải đồng bộ kiểm tra script và template nhập vào. -->

```markdown template=短篇设定
## 短篇核心框架

### 基本信息
- 标题（暂定）：{}
- 目标字数：{chưa định thì viết 9500-12000} 字
- 目标平台：{知乎盐言 / 番茄 / 七猫 / 黑岩 / 点众 / 小程序 / chưa định}
- 平台基调：{视角、节奏、标点与标记引号、首章与付费卡点}
- 目标情绪：{Giải tỏa sảng khoái / Khó nguôi ngoai / Chấn động đảo ngược / Chữa lành ấm áp / Sợ hãi khi nghĩ kỹ / Đồng cảm cảm động}

### 一句话梗概
{开局爆点 + 核心拉扯 + 付费钩子 + 最终清算}

### 导语草稿
{开门见山导语初稿 150-300 字：前3句直接进事件/对白/赌注，零纯景物}

### 这篇靠什么撑住
- 整体走向：{先压后扬 / 一路上扬 / 几起几落 / 先甜后崩 / 最后急转}
- 最后兑现什么：{明账清算、打脸结果或核心真相}
- 前面怎么铺：{赌注、暗牌或信息差}

### 人设速写
- {主角}：{辨识度标签}；腔调：{}；底牌：{}
- {反派}：{辨识度标签、说话特点与出场立场}
- 关系：{核心冲突与围观/帮凶位置}

### 这篇用的套路
- {限 2–3 条；套路1}：{落在第几节、怎么打响}
- {套路2}：{落在第几节、怎么升级翻盘}

### 文风约定
- {口语、人称或标点要求；无写「无」}

### 作者已定
- {红线、偏好或否掉方案；无写「无」}

### 参考的书（有对标时）
| 书名 | 主要参考 / 顺带参考 | 同题材 / 不同题材 | 能学的写法 |
|---|---|---|---|
> 参考片段（仅该书登记为同题材时贴，只学断段和口语节奏）

## 构思要点
- 题材：{一个正式流派包名}
- 反派：
  - 身份：{}
  - 动机：{}
  - 作恶方式：{}
  - 致命弱点：{}
  - 报应：{}
- 反转类型：{身份反转 / 视角反转 / 动机反转 / 时间线反转 / 信息反转 / 认知反转 / 无反转}
- 反转在：第 {X} 节（共 {Y} 节）
- 付费点：第 {N} 节末
```

Không có phản diện thì viết `- 反派：没有（{原因}）`; không có đảo ngược truyền thống thì viết `- 反转类型：无反转` và `- 反转在：不适用（{原因}）`.

```markdown template=小节大纲
| 在全篇哪一段 | 这节发生的事 | 情绪 | 节尾停在哪 | 目标字数 |
|---|---|---|---|---|
```

- `在全篇哪一段`：`开局入局` / `免费升级` / `付费卡点` / `连环反击`（hoặc `反转`）/ `清算收尾`.
- `这节发生的事`: đoạn miễn phí (tiết 1–3) mỗi tiết tập trung 1 cảnh, viết rõ xung đột và thay đổi cục diện và phản diện thật sự chặn trở/phản cắn (cấm gom góp đủ số mục và đổi vỏ đưa đầu); trường lớn theo «manh mối→phản ứng sơ bộ→tăng áp→vén bài và phản ứng lần hai» viết ý đồ động tác, cấm viết câu thành phẩm phòng sao chép lại, tiết thường/nhẹ nhàng quá độ được miễn.
- `节尾停在哪`: viết **ý đồ động tác điểm kẹt hoặc cục diện, ít viết nguyên câu lời thoại**, lưu cho chính văn tại hiện trường phát huy (nguyên lời thật sự phải từng chữ vào chính văn thì liệt kê riêng dưới `原样出现的原话：` ở cuối đại cương, từng dòng thụt lề); tiết 3–4 đánh dấu `付费点`; tiết cuối viết hình ảnh thanh toán.
- Chạy `node {skill 根}/scripts/check-phase2-contract.js --json {短篇目录}`: lỗi cứng (exit 1) định hướng sửa ≤2 vòng, vẫn không qua thì dừng báo tác giả; exit 2 hoặc chưa chạy thành cấm xưng thông qua; nhắc mềm theo nhu cầu hạch. Báo bằng lời thường tóm tắt, đoạn dẫn và điểm kẹt trả phí (không nhắc tên script, trường hoặc số cột), xác nhận xong **cùng phiên vào Phase 3**.

---

## 4. Phase 3: Theo lát cắt hiệu chỉnh ngữ cảm, liên tục hạ bản thảo

**Sách đã nhập vào**: đọc `已写部分的写法`, chính văn từ tiết N+1 viết tiếp, không sửa tiết đã viết.

1. **Khóa tham số**: phạm vi số chữ của tác giả ưu tiên (số lẻ lấy 95%–105%, chưa cho lấy `设定.md` và số tiết đại cương). Trước khi viết chạy `check-delivery-contract.js --json --check-contract --min-chars {MIN} --max-chars {MAX} --sections {N} {短篇目录}` (exit 2 điều tham số).
2. **Hiệu chỉnh ngữ cảm**: mỗi lô trước chạy `slice-genre-pack.js --stage write --project {短篇目录}` đọc **tiết 4–5** hiệu chỉnh nhịp. Đăng ký đồng đề tài và triệu hồi nguyên văn thành công thì cắt gói thêm `--no-examples` miễn trùng lặp. Thiếu mất hoặc đề tài không hợp lệ phải chọn lại rồi mới viết.
3. **2–3 tiết/lô viết `正文.md`** (viết tiếp đọc lại đoạn dẫn và 400 chữ đuôi; **trước 2 tiết, điểm kẹt trả phí và mỗi lô sau chạy `check-delivery-contract.js --counts --json` với `recall_short_benchmark.js --stage state-check`**, theo dõi `avg_chars ≤26`, trả phí tích lũy ≤`目标×0.44` và tên người/số tiền/thời gian tự nhất quán): đoạn dẫn nối thẳng tiết 1 (cấm lặp lại) → tiết 2 đến điểm kẹt trả phí bậc thang tăng áp → sau trả phí lập tức thực hiện → đoạn cuối thanh toán hoặc hô ứng đầu cuối.
4. **Đường đỏ**: kể chuyện/đối thoại/tâm lý cấm `第X章`/`上一章`/`本章`/`前文`/`后文`/`伏笔`/`细纲`/`读者` (chỉ tiêu đề và dấu hiệu tiết được dùng); thiếu chữ thì mở rộng đối thoại tại hiện trường, vượt chữ thì ép giải thích lặp lại.

## Số chữ thống kê

Số chữ toàn truyện, từng tiết và đoạn dẫn lấy `check-delivery-contract.js --counts [--json] {短篇目录}` làm chuẩn.

---

## 5. Phase 4: Kiểm nhanh, truyện ngắn khử mùi và giao phó

1. **Tự kiểm sau viết (bắt buộc hạch 3 mục)**: có sách đối chiếu thì chạy `recall_short_benchmark.js --stage revise --project {短篇目录}` hạch dữ liệu và né hố; tự kiểm tra đoạn dẫn có thực hiện không và hạch 3 mục (có thể phái `consistency-checker`): ①mối gieo trước vượt tiết, số ngày tuyến thời gian và sổ sách đạo cụ khép kín (**ngoại viện, thực chứng hoặc quân bài đáy phản sát cần dùng lúc cao trào vén bài phải đến giữa đoạn trước bằng hành động chuẩn bị cụ thể, tuyệt đối không đột nhiên rơi từ trên trời xuống, trước khi phơi chứng cứ đừng để phản diện vô cớ hoảng trước**); ②nhân vật có mặt, góc nhìn và lời khai nhất quán (cấm giữa chừng cứng cắt góc nhìn phản diện, không có mặt không được vô cớ biết tình); ③địa vực, thời đại và thường thức ngành nghề không lòi sơ hở (không quen chuyên môn thì viết đấu trí hằng ngày, cấm cứng bịa đặt).
2. **Khử mùi truyện ngắn**: chỉ chém ①giọng công văn/diễn thuyết dài đoạn ②đuôi trữ tình kiểu canh gà và lời bình điện ảnh ③bày biện chất liệu ăn mặc môi trường vô dụng và từ khí quyển dầu mỡ ④câu vụn toàn động tác và thuật lại ⑤từ công trình. **Phóng hành** viết thẳng phản ứng cảm xúc (`脸色一变/心口一沉`), kịch thấu, vây xem, cà khịa và `！`/`？` tự nhiên. `.deslop-whitelist` (một dòng một câu, dòng trên `# 来源：…`) **chỉ ghi cách viết tác giả nêu rõ, cấm tự ý phóng hành**.
3. **Nghiệm thu chế độ truyện ngắn** (script nằm tại `{skill 根}/scripts/`): lần lượt chạy `node …/normalize-punctuation.js --mode=short {短篇目录}/正文.md` (khi dùng lẫn dấu ngoặc của 知乎盐言 thì thêm `--quote-mode=yan`, còn lại thêm `--quote-mode=curly`), `node …/check-ai-patterns.js --mode=short --check --fail-on=review_required {短篇目录}/正文.md`, `node …/check-degeneration.js --check --fail-on=blocking {短篇目录}/正文.md`, `node …/check-outline-copy.js --outline {短篇目录}/小节大纲.md {短篇目录}/正文.md` (câu phải hô ứng nguyên dạng ghi cuối đại cương `原样出现的原话：`, từng dòng thụt lề) cùng `node …/check-delivery-contract.js --json --min-chars {MIN} --max-chars {MAX} --sections {N} {短篇目录}`. Lỗi cứng (exit 1) tối đa sửa 2 vòng, vẫn không qua thì dừng báo tác giả; exit 2 hoặc chưa chạy thành không được xưng thông qua; chính văn cấm lưu `<!-- 自检 -->`.
4. **Giao phó bằng lời thường**: chỉ báo số chữ, số tiết, điểm sáng và bước tiếp, cấm nhắc tên script và số hiệu.

## Nối tiếp quy trình

Phân tích sách → `/story-short-analyze`; khử mùi sâu → `/story-deslop`; thẩm định bản thảo → `/story-review`; quét bảng → `/story-short-scan`; lên kệ → `/story-publish`; vượt 2 vạn chữ đổi truyện dài → `/story-long-write`.
