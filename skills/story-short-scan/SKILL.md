---
name: story-short-scan
version: 1.1.0
description: "Quét bảng truyện ngắn trên mạng. Phân tích dữ liệu truyện ngắn nóng trên các nền tảng 番茄短故事, 知乎盐言, 七猫, 黑岩, 点众, nắm bắt đề tài đang ở đầu gió. Cách kích hoạt: /story-short-scan, /quét bảng truyện ngắn, «truyện ngắn đang hot là gì», «xếp hạng truyện 知乎», «xếp hạng truyện ngắn 番茄短故事»."
metadata: {"openclaw":{"source":"https://github.com/zenstory-ai/oh-story-claudecode"}}
---
# story-short-scan: Quét bảng tiểu thuyết mạng ngắn

Dựa vào mẫu bảng xếp hạng thực tế phân tích thị trường truyện ngắn, từ đề tài và phần giới thiệu chắt lọc trải nghiệm cảm xúc người đọc, hướng lưu phái và biện pháp kiểm chứng. Độ nóng chỉ so sánh trong cùng khẩu kính một nền tảng (thứ hạng và lượng tương tác phản ánh mức quan tâm chứ không phải chất lượng truyện); đầu gió truyện ngắn thay đổi rất nhanh, báo cáo bắt buộc ghi rõ ngày mẫu, phạm vi bao phủ, độ tin cậy và ngày quét lại.

---

## Quy trình quét bảng

### Phase 1: Xác nhận nền tảng và hướng

Khi người dùng đã cho nền tảng hoặc hướng thì trực tiếp áp dụng (có hướng cụ thể làm quét sâu định hướng, không có hướng làm tổng quan toàn bảng, nhiều nền tảng làm đối chiếu), chỉ hỏi hạng thiếu: **«muốn xem nền tảng nào, kênh nam hay kênh nữ, loại truyện ngắn nào? 点众 có thể trực tiếp thu thập; 黑岩 phải có tài khoản hậu đài 黑岩, trước hết đăng nhập; 番茄短故事, 知乎盐言 và truyện ngắn 七猫 xin gửi ảnh chụp bảng, văn bản hoặc liên kết. Trong tay có yêu cầu mời viết bài của biên tập cũng có thể cùng gửi đến.»**

---

### Phase 2: Xác định nguồn dữ liệu

| Chế độ | Thuyết minh | Khi nào dùng |
|---|---|---|
| **Thu thập bằng kịch bản** | 点众, 黑岩: bắt trang nền tảng, cho ra file có cấu trúc | Khi có môi trường Chrome (ưu tiên) |
| **Tác giả cung cấp** | Nền tảng không có kịch bản, hoặc tác giả đã có bảng | 番茄短故事 / 知乎盐言 / truyện ngắn 七猫 v.v. |
| **Kiến thức tích hợp sẵn** | Dùng tư liệu thực chứng lịch sử đề ra chủ đề cần kiểm chứng | Khi không nối mạng được, tác giả cũng không có dữ liệu |

`scripts/` trong lệnh tương đối so với thư mục gốc của skill này.

1. Chỉ đọc một phần của nền tảng đã chọn: [点众](references/platform-dianzhong.md) / [黑岩](references/platform-heiyan.md) / [nền tảng không có kịch bản](references/manual-rank-input.md). Trong đó có địa chỉ trang, lệnh, trường dữ liệu, rà soát sự cố, chiều phân tích nền tảng và định dạng sắp xếp bảng của tác giả.
2. Mỗi lần quét bảng tạo mới thư mục đầu ra `扫榜/{YYYYMMDD}/` (cùng ngày quét lại thêm `-2`) lưu bảng lần này, không thêm vào thư mục cũ (tổng hợp sẽ lẫn bảng cũ). Kịch bản tự động đặt tên file, bảng của tác giả theo tham khảo nền tảng đặt tên; nền tảng nào thất bại thì bỏ qua. Khi đối chiếu đọc thư mục ngày trước của `扫榜聚合.md`.
3. Tổng hợp: `node scripts/aggregate-rank.js {输出目录} --out {输出目录}/扫榜聚合.md --sparse 10 --scale short`. **Phiên chính chỉ đọc bản tổng hợp này**, cần phần giới thiệu gốc và thông tin thiết lập nhân vật khi đó mới lấy mẫu: `node scripts/aggregate-rank.js {输出目录} --sample {题材/标签/书名词} --n 5`.
4. Xem mục «采集情况» của bản tổng hợp: bảng xếp hạng đánh dấu vấn đề (tên sách không giải ra được, không thu thập được, chi tiết không lấy được) theo tham khảo nền tảng rà soát thu thập lại; thu thập lại không được thì trong báo cáo nói rõ kết luận không chứa nó.
5. Tác giả gửi yêu cầu mời viết bài đến: nguyên văn lưu vào `征稿要求.md` trong thư mục đầu ra, đề tài, số chữ, ngày hết hạn làm điều kiện cứng.

**Kiến thức tích hợp sẵn:** bỏ qua tổng hợp, tải [references/real-market-data.md](references/real-market-data.md), ghi rõ ràng «phân tích dưới đây dựa vào dữ liệu thực chứng thị trường lịch sử; trước khi hoàn thành kiểm chứng bảng thực thời chỉ có thể làm giả thiết ứng viên.» và liệt kê trang nền tảng cần quét lại.

---

### Phase 3: Phân tích dữ liệu

Khi có mẫu thực tế, lấy «chiều phân tích» của bản tổng hợp và tham khảo nền tảng làm chuẩn. Xu hướng cần đối chiếu mẫu nhiều kỳ cùng khẩu kính; chỉ dùng kiến thức tích hợp sẵn thì chỉ cho ứng viên cần kiểm chứng, không điền số lượng hiện tại, tỷ trọng hoặc tăng giảm.

1. **Xếp hạng cảm xúc**: do phiên chính đọc phần giới thiệu hoặc nguyên văn khả dụng, xem xung đột chính giải quyết như thế nào, kết thúc đã thực hiện điều gì. Mỗi bài theo bảng dưới tính một loại cảm xúc chính. Tên sách và nhãn chỉ dùng tìm mẫu, nội dung không đủ tính «chưa định». Ví dụ, cùng ghi trinh thám, vén màn chân tướng có thể thiên về chấn động đảo ngược, để lại uy hiếp không giải thích được có thể thiên về sợ hãi khi nghĩ kỹ.
2. **Điểm nóng đề tài**: căn cứ bản tổng hợp tìm tín hiệu lặp lại, rồi đọc mẫu xác nhận tuyến chính, thiết lập hoặc cảnh lặp lại xuất hiện. Cần đề xuất lưu phái thì theo nội dung thực tế nêu ứng viên và viết căn cứ, xem [ghép chủ đề](references/topic-match.md).
3. **Phân bố độ dài**: phân bố chữ của bản tổng hợp và trung vị số chữ từng đề tài.
4. **Cách viết phần giới thiệu và tên sách**: lấy mẫu xem phần giới thiệu đưa xung đột lên trước thế nào, giữ hồi hộp ra sao, quy cách tên sách (phân biệt tên ý tượng/khái niệm cực ngắn kiểu 知乎 vs tiêu đề dài ngôi một dạng hai đoạn kiểu nền tảng đại chúng); có thể đối chiếu [real-market-data](references/real-market-data.md) quy luật thực chứng trong đó.
5. **Loại kết thúc**: theo kết cục nhận diện được thực tế phân loại (thanh toán minh bạch / cháy rụi truy hối / HE (kết thúc có hậu) ngọt ngào / sợ hãi để lại khoảng trắng khi nghĩ kỹ / ngọt ngào tiết chế, dư vị còn đọng / mở, hoặc ghi tắt HE / BE / mở), chỉ khi mẫu nhìn ra kết cục mới thống kê.
6. **Mô hình thiết lập nhân vật**: lấy mẫu xem loại nhân vật chính lặp lại xuất hiện trong phần giới thiệu.

| Cảm xúc | Xem sau khi xung đột giải quyết lưu lại cho người đọc cảm giác gì |
|---|---|
| Khó nguôi ngoai | Quan hệ then chốt hoặc cơ hội bỏ lỡ và không thể vãn hồi |
| Chấn động đảo ngược | Chân tướng mới khiến hiểu lại các tình tiết trước |
| Giải tỏa sảng khoái | Ức khuất cuối cùng phản công, lật mình hoặc thanh toán |
| Chữa lành ấm áp | Được tiếp nhận, được bảo vệ, hoặc quan hệ dần sửa chữa |
| Sợ hãi khi nghĩ kỹ | Sau khi bề mặt kết thúc vẫn còn nhìn thấy uy hiếp |
| Đồng cảm cảm động | Hoàn cảnh hằng ngày hoặc lựa chọn gian khó khiến nhập vai |

---

### Phase 4: Xuất báo cáo quét bảng

Báo cáo kể kết luận thị trường và hướng có thể viết. Tên kịch bản, lệnh và trạng thái thu thập không vào báo cáo; nền tảng chưa thu thập được dùng một câu nêu rõ nguyên nhân. Hạng thiếu dữ liệu trong mẫu trực tiếp lược bỏ; mẫu đơn kỳ không viết mục «变化»; tư liệu lịch sử không điền số lượng hiện tại và độ nóng. 点众, 黑岩 thu về là danh mục sách đang bày bán, không phải bảng độ nóng: chỉ có dữ liệu của chúng thì 「榜上数量」 viết 「在架数量」, cột trung vị độ nóng 点众 viết 「评分中位」、黑岩 lược bỏ, không nói bài nào đang nóng.

Hiển thị báo cáo cho tác giả, đồng thời viết vào `短篇扫榜结论.md` trong thư mục đầu ra: file không tồn tại thì trước hết theo mẫu của [references/topic-match.md](references/topic-match.md) viết đầu file, rồi đem báo cáo làm một mục 「扫榜结论」ghi vào (đã tồn tại thì thay toàn bộ mục đó).

<!-- author-report -->
```md
## 扫榜结论：{平台名称}

### 市场概况
- 扫榜时间：{日期}
- 核心发现：{一句话总结}
- 可信度：{样本多少篇、来自哪几个榜}；建议 {日期} 前后再扫一次

### 情绪排行
| 排名 | 情绪 | 榜上数量 | 代表作 |
|---|---|---|---|
| 1 | {情绪} | {N篇} | {标题} |

### 题材热点
| 题材 | 榜上数量 | 热度中位（{热度单位}） | 代表作 |
|---|---|---|---|
| {题材} | {N篇} | {数值} | {标题} |

### 关键数据洞察
- 篇幅区间：样本集中在 {X}-{Y} 字
- 简介写法：{高频写法}
- 结尾偏好：{明账清算 / 火葬场追悔 / HE发糖 / 细思极恐留白 / 克制回甘 / 开放式（或 HE/BE/开放式）占比}
- 标题特征：{命名规律}
- 人设热词：{高频主角类型}

### 变化（和 {上期日期} 比）
- 升温：{题材或情绪} — {本数或热度怎么变}
- 降温：{题材或情绪} — {本数或热度怎么变}

### 值得写的方向
1. {方向 + 情绪拉扯方式 + 同方向几篇}
2. {方向 + 情绪拉扯方式 + 同方向几篇}
3. {方向 + 情绪拉扯方式 + 同方向几篇}

### 一句话
{犀利总结}
```

---

### Phase 5: Ghép chủ đề

Trước hết đọc mục 「扫榜结论」 của `短篇扫榜结论.md` và `扫榜聚合.md`, `征稿要求.md` cùng thư mục (nếu có); chế độ kiến thức tích hợp sẵn không có bảng tổng hợp, chỉ đọc ứng viên lịch sử.

Thông tin tác giả chưa cung cấp tập trung hỏi một câu: **«định đầu tư lên nền tảng nào (hay tự mình phát hành)? trong tay có tài liệu gì, giỏi viết thể loại gì? dự định viết bao nhiêu chữ?»** Tác giả không muốn trả lời thì theo mẫu cho hướng, tính khả thi cao nhất viết «中».

Theo [references/topic-match.md](references/topic-match.md) viết vào mục 「选题匹配」 của cùng file. Ưu tiên chọn hướng tín hiệu mẫu rõ ràng, tài liệu và điều kiện của tác giả chống đỡ được.

---

## Nối tiếp quy trình

Tìm được hướng phân tích mẫu chuẩn → `/story-short-analyze`; trực tiếp mở viết → `/story-short-write`; phù hợp truyện dài hơn → `/story-long-scan`.
