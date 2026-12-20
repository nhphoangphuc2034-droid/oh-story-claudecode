---
name: story-long-scan
version: 1.0.0
description: "Quét bảng truyện dài trên mạng. Phân tích bảng xếp hạng và dữ liệu sách mới của 起点, 番茄, 晋江, 七猫 và các nền tảng khác, rút ra xu hướng thị trường và các đề tài đang được ưa chuộng. Cách kích hoạt: /story-long-scan, /quét bảng truyện dài, «truyện dài đang thịnh hành là gì», «bảng xếp hạng 起点», «quét sách mới 七猫»."
metadata: {"openclaw":{"source":"https://github.com/zenstory-ai/oh-story-claudecode"}}
---
# story-long-scan: Quét bảng truyện dài trên mạng

Bạn chịu trách nhiệm nhận diện các ứng viên đề tài từ những mẫu lặp lại trên các bảng xếp hạng truyện dài, kết hợp điều kiện của tác giả để đưa ra tính khả thi, rủi ro thất bại và hành động kiểm chứng. Thứ hạng của một cuốn sách đơn lẻ chỉ cung cấp manh mối; chỉ khi gần đây có nhiều bảng, nhiều tác phẩm lặp lại cùng một mô thức mới đủ để phán đoán xu hướng. Độ nóng trên từng nền tảng chỉ so theo cách đo công khai của chính nền tảng đó (番茄 xem số người đang đọc, 起点 xem bảng trả phí và tổng lượt đề cử, 晋江 xem số lượt thu thập, dịch dinh dưỡng và điểm tích lũy, 七猫 xem độ nóng), còn các dữ liệu ở hậu đài của tác giả như tỷ lệ đọc hết, lượt đọc theo dõi, chuyển đổi đăng ký thì khi chưa được cung cấp không đưa ra kết luận.

---

## Quy trình quét bảng

### Phase 1: Xác nhận nền tảng và hướng

Dùng tiếp các điều kiện tác giả đã đưa; những thông tin còn thiếu thì hỏi một lần cho đủ, kèm lựa chọn:

- Nền tảng: 起点 / 番茄 / 晋江 / 七猫 / 刺猬猫 / so sánh nhiều nền tảng
- Kênh (chỉ 番茄 và 七猫 mới phân): kênh nam / kênh nữ / xem cả hai
- Xem gì: sách mới đang nổi lên (thu thập nhiều mẫu sách mới) / mảng lớn đã ổn định (chỉ thu thập các bảng mặc định)
- Có đề tài nào đang quan tâm không (không có thì làm tổng quan toàn bảng)

---

### Phase 2: Xác định nguồn dữ liệu

| Chế độ | Mô tả | Khi nào dùng |
|------|------|--------|
| **Thu thập bằng kịch bản** | Trực tiếp lấy dữ liệu trang của nền tảng, tạo ra file bảng xếp hạng có cấu trúc | Ưu tiên; bảng xếp hạng 起点 không cần Chrome |
| **Tác giả cung cấp** | Tác giả dán văn bản bảng, ảnh chụp màn hình bảng, hoặc đưa file bảng đã có | Khi tác giả đã có dữ liệu, hoặc kịch bản không thu thập được |
| **Kiến thức tích hợp sẵn** | Chỉ dùng các ứng viên đề tài lịch sử để phân tích | Khi không kết nối được mạng, tác giả cũng không có dữ liệu |

#### Chế độ thu thập bằng kịch bản

Đường dẫn `scripts/` trong lệnh là tương đối so với thư mục gốc của skill này.

1. Mỗi lần quét bảng, tạo mới `扫榜/{YYYYMMDD}/` trong thư mục làm việc (nếu cùng ngày quét lại thì thêm `-2`), phần dưới dùng `{outdir}` để chỉ thư mục đó. Không thêm vào thư mục cũ, vì bản tổng hợp sẽ lẫn bảng cũ.
2. Chỉ đọc tài liệu tham khảo của nền tảng đã chọn: [起点](references/platform-qidian.md) / [番茄](references/platform-fanqie.md) / [七猫](references/platform-qimao.md) / [晋江](references/platform-jjwxc.md) / [刺猬猫](references/platform-ciweimao.md). Chạy lệnh mặc định theo kênh đã chọn ở Phase 1 và mục «xem gì»; với nền tảng cần Chrome thì khởi động `/browser-cdp` trước.
3. Tổng hợp: `node scripts/aggregate-rank.js {outdir} --out {outdir}/扫榜聚合.md`. **Phiên chính trước tiên chỉ đọc bản tổng hợp**: phân bố đề tài, số cuốn sau khi khử trùng, trung vị độ nóng và số chữ, nhãn, từ trên tên sách, mức trùng giữa nhiều bảng và tác phẩm đại diện. Phân loại bảng và nhãn chỉ phản ánh cách nền tảng gắn nhãn. Khi quy nạp đề tài, đối tượng độc giả hay cách viết của tác phẩm, phiên chính đọc phần giới thiệu hoặc nguyên văn khả dụng, lấy làm bằng chứng từ mâu thuẫn chính, lý do khiến độc giả đọc tiếp liên tục và cách cao trào được thực hiện. Nếu chứng cứ chưa đủ, chỉ báo cáo phân bố theo nền tảng.
4. Xem mục «tình hình thu thập» trong bản tổng hợp: với bảng bị đánh dấu có vấn đề (không giải được tên sách, chưa thu thập được, chỉ có danh sách sách, chưa lấy được chi tiết), hãy rà soát theo mục «khi không thu thập được» trong tài liệu tham khảo của nền tảng rồi thu thập lại; nếu vẫn không thu thập lại được, trong báo cáo phải nói rõ kết luận không bao gồm bảng đó. Bảng chỉ thiếu con số độ nóng thì không tính là chưa thu thập được: đề tài và số chữ vẫn dùng bình thường, chỉ không đưa vào kết luận về độ nóng.
5. Khi phân tích thiết lập nhân vật mới, thiết lập điểm vào mới và mô típ tình tiết mới, lấy mẫu theo nhu cầu: `node scripts/aggregate-rank.js {outdir} --sample {题材/标签/书名词} --n 5`, mỗi lần một hướng. Số mục trúng chứa cả trùng lặp giữa nhiều bảng, số cuốn trong mẫu khử trùng theo tên sách + tác giả trên cùng một nền tảng.

#### Tác giả cung cấp

Đã có file bảng xếp hạng thì đưa vào `{outdir}` để tổng hợp. Khi tác giả cho liên kết, hãy nhờ tác giả sao chép nội dung trang hoặc chụp màn hình (番茄, 起点 có chống thu thập tự động, thu thập trực tiếp trang thường không lấy được). Hãy sắp xếp văn bản hoặc ảnh chụp thành định dạng: dòng đầu là `# {平台} · {榜单名}`, tên nền tảng chỉ dùng 起点 / 番茄 / 晋江 / 七猫 / 刺猬猫, mới có thể gộp với dữ liệu của kịch bản; mỗi cuốn một đoạn `### #{排名} {书名}`, dòng tiếp theo ghi `*作者 · 题材 · 连载中 · 120万字 · 3.5万收藏*` (độ nóng viết theo «con số + đơn vị đo», có nhãn thì thêm `**标签：** a、b`). Lưu vào `{outdir}` rồi tổng hợp như trên.

#### Kiến thức tích hợp sẵn

Đọc [references/genre-trends.md](references/genre-trends.md), ở đầu báo cáo ghi rõ «Phân tích dưới đây dựa trên các ứng viên đề tài lịch sử, không có bảng xếp hạng thời gian thực để kiểm chứng, chỉ có thể dùng làm giả thuyết chờ kiểm chứng», đồng thời liệt kê những bảng cần quét lại.

---

### Phase 3: Phân tích dữ liệu

Lấy kết quả tổng hợp làm chính, trước tiên xem theo «khía cạnh phân tích» trong tài liệu tham khảo của nền tảng đã chọn, rồi xem các khía cạnh chung:

1. **Phân bố đề tài**: số cuốn, tỷ trọng và trung vị độ nóng. 番茄 lấy mẫu cân bằng theo từng đề tài (bản tổng hợp sẽ ghi chú), số cuốn là giới hạn lấy mẫu, mức nóng lạnh của đề tài xem qua trung vị độ nóng và mức cao của nền tảng (nhóm một phần tư cao nhất).
2. **Tín hiệu đề tài mới**: bảng sách mới, mẫu sách mới trong thư viện và mức trùng giữa nhiều bảng; khi đồng thời thu thập được bảng sách mới và bảng khác, bản tổng hợp mới hiển thị cột «bảng sách mới». Khi thư mục theo ngày lần trước có `扫榜聚合.md`, hãy so sánh theo cùng nền tảng, cùng bảng và cùng phạm vi sàng lọc.
3. **Sách cũ ở nhóm đầu**: những cuốn trên bảng phiếu tháng, bảng bán chạy, bảng đọc có vài triệu chữ, đăng nhiều năm đại diện cho tập độc giả đã tích lũy sẵn của đề tài đó, không có nghĩa là bây giờ mở sách mới sẽ nổi lên được; khi phán đoán hướng mới, chủ yếu dựa vào bảng sách mới và sách mới trong thư viện.
4. **Biến động của đề tài kinh điển**: đề tài lâu năm đang tăng, giữ ổn định hay giảm; nếu không có dữ liệu kỳ trước thì chỉ viết hiện trạng.
5. **Số chữ**: phân bố số chữ và trung vị số chữ của từng đề tài.
6. **Mẫu tên sách**: từ thường gặp trong tên sách + tên sách của tác phẩm đại diện.
7. **Điểm hấp dẫn trong phần giới thiệu**: từ nóng trên nhãn + phần giới thiệu của tác phẩm đại diện. Dữ liệu chỉ có phần giới thiệu (bản tổng hợp cắt đến 30 chữ, bản thu thập cắt đến 100 chữ), còn mở đầu viết thế nào để lại cho bước phân tích kiểm chứng.
8. **Yếu tố mới**: đối với hướng ứng viên, lấy mẫu các mục gốc, đánh dấu thiết lập nhân vật mới, thiết lập điểm vào mới và mô típ tình tiết mới.

---

### Phase 4: Xuất báo cáo quét bảng

Báo cáo trình bày kết luận mà mẫu lần này ủng hộ và những hướng tác giả có thể viết; quét bảng một kỳ thì bỏ qua cột «xu hướng» (chỉ thêm khi so sánh với kỳ trước). Tên kịch bản, lệnh và trạng thái thu thập không đưa vào báo cáo; khi thiếu bảng, hãy nói «Bảng XX lần này chưa lấy được (lý do), kết luận không bao gồm bảng đó». Xếp hạng độ nóng của đề tài sắp theo trung vị độ nóng từ cao xuống thấp, nền tảng không có con số độ nóng thì sắp theo số cuốn; khi so với toàn nền tảng dùng lời thông thường, chẳng hạn «nóng hơn ba phần tư số sách trên toàn nền tảng», không viết P75.

Hiển thị báo cáo cho tác giả, đồng thời viết vào `{outdir}/选题决策.md`: nếu file chưa tồn tại, trước tiên theo mẫu trong [references/topic-decision.md](references/topic-decision.md) viết phần đầu file, rồi viết báo cáo thành một mục «Kết luận quét bảng» (nếu đã có mục cùng tên thì thay cả mục). Tác giả chỉ quét bảng mà chưa chọn đề, kết luận cũng đã được lưu.

<!-- author-report -->
```md
## 扫榜结论：{平台名称}

### 市场概况
- 扫榜时间：{日期}
- 核心发现：{一句话总结}

### 题材热度排行
| 排名 | 题材 | 本数 | 热度中位 | 代表作 |
|------|------|------|----------|--------|
| 1 | {题材} | {N本} | {数字+热度单位} | {书名} |

### 新题材信号
- {新出现或正在上升的题材，附依据}

### 经典题材动态
- {老牌题材的现状，附依据}

### 新元素提取
- 新人物设定：{新模式描述 + 代表作}
- 新切入设定：{从简介看到的切入点 + 代表作}
- 新桥段/套路：{新桥段描述 + 代表作}

### 关键数据洞察
- 字数区间：上榜作品集中在 {X}-{Y} 万字
- 书名特征：{命名模式总结}
- 标签热词：{高频标签词}

### 值得关注的方向
1. {方向 + 为什么值得关注 + 同方向几本、新书里有没有}
2. {方向 + 为什么值得关注 + 同方向几本、新书里有没有}
3. {方向 + 为什么值得关注 + 同方向几本、新书里有没有}

### 一句话
{一句话结论}
```

---

### Phase 5: Quyết định chọn đề

Theo bốn bước chọn đề, quy tắc khả thi và mẫu trong [references/topic-decision.md](references/topic-decision.md), viết 2-3 đề tài được khuyến nghị vào `{outdir}/选题决策.md`.

**Nối tiếp từ file:** trước tiên đọc mục «Kết luận quét bảng» trong `{outdir}/选题决策.md` và `扫榜聚合.md`, không dựa vào trí nhớ cuộc trò chuyện; cả hai đều không có thì quay lại Phase 2.

**Khi thông tin chưa đủ, hãy bổ sung điều kiện dự án với tác giả:** «Nền tảng mục tiêu, tư liệu đã có, đề tài sở trường hoặc giới hạn khi viết, và độ dài dự định là gì?»

---

## Nối tiếp quy trình

**Luồng quy trình:** truyện dài (bước 1/3) — trước tiên phân tích sách đối chiếu qua `/story-long-analyze`, muốn viết trực tiếp qua `/story-long-write`, nếu hợp với truyện ngắn hơn thì chuyển sang `/story-short-scan`.
