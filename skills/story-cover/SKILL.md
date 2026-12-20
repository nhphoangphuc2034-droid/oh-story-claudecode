---
name: story-cover
version: 1.0.0
description: "Thiết kế prompt và tạo bìa tiểu thuyết mạng. Xây dựng prompt bìa dựa trên tên sách, tên tác giả và đề tài; khi người dùng chỉ cần prompt thì không tạo ảnh, khi cần ảnh bìa thì gọi GPT-Image-2.6, còn Codex CLI ưu tiên dùng ImageGen tích hợp sẵn. Cách kích hoạt: /story-cover, giúp tôi làm một bìa, tạo ảnh bìa, prompt bìa, thiết kế bìa."
metadata: {"openclaw":{"requires":{"env":["GPT_IMAGE_API_KEY"],"bins":["curl","jq","base64"]},"primaryEnv":"GPT_IMAGE_API_KEY","source":"https://github.com/zenstory-ai/oh-story-claudecode"}}
---
# story-cover: Tạo bìa tiểu thuyết mạng

Dựa trên tên sách và đề tài, tạo một bìa hoàn chỉnh có tên sách và bút danh, để người đọc nhìn một cái là nhận ra đề tài và không khí của tác phẩm.

**Chỉ dùng prompt**: khi người dùng chỉ cần prompt, hoặc `story-publish` đã chọn chế độ chỉ dùng prompt, chỉ làm Step 1-3, giao prompt hoàn chỉnh, không cần công cụ tạo ảnh, API Key hay thư mục đầu ra; muốn có ảnh bìa mới tiếp tục Step 4-6. Khi do `story-publish` gọi, tên sách, phần giới thiệu, bút danh, nền tảng và đề tài đã được xác nhận mà nó truyền sang sẽ không hỏi lại; khi kết thúc thì trả về nguyên văn prompt hoàn chỉnh, tạo ảnh thành công mới đính kèm đường dẫn ảnh và kết quả kiểm tra chất lượng, thất bại thì giải thích nguyên nhân.

---

## Các đường tạo ảnh

- **Tạo ảnh bằng công cụ tích hợp sẵn (ưu tiên)**: khi phiên hiện tại gọi được Codex `$imagegen` / `image_gen` hoặc Antigravity `generate_image` / `image-generator`, gọi trực tiếp để tạo và lưu, không cần `OPENAI_API_KEY` hoặc `GPT_IMAGE_API_KEY`, không chạy `curl`.
- **Dự phòng bằng API**: chỉ dùng khi không có công cụ tích hợp sẵn hoặc người dùng chỉ định dùng API, cần `GPT_IMAGE_API_KEY`; biến và lệnh xem tại [references/api-fallback.md](references/api-fallback.md), khi đi theo đường này mới đọc. Thiếu công cụ không có nghĩa là gói thuê bao không hỗ trợ tạo ảnh; công cụ tích hợp sẵn thất bại thì báo lỗi trước, sẽ không tự ý chuyển sang API thu phí mà không báo cho người dùng.

## Quy trình tạo ảnh

### Step 1: Thu thập thông tin

Trước hết tìm cuốn sách hiện tại: `.active-book` ở thư mục gốc dự án trỏ tới một thư mục đã tồn tại trong dự án thì đó là sách hiện tại; nếu không, từ thư mục gốc dự án tìm xuống tối đa 4 tầng (bỏ qua các thư mục bắt đầu bằng `.`, `node_modules`, `拆文库/`, `对标/`), có thư mục con `追踪/` và `正文/`, có file `正文.md`, có `设定/题材定位.md`, hoặc đồng thời có `设定.md` và `小节大纲.md` thì là thư mục sách, có nhiều cuốn thì mời tác giả chọn. Có thư mục con `正文/` hoặc `设定/` là tiểu thuyết dài kỳ, có `正文.md` hoặc `设定.md` là truyện ngắn. Tìm thấy rồi thì đọc:

- Tiểu thuyết dài kỳ: tên sách, loại đề tài, nền tảng mục tiêu, điểm nhấn cốt lõi trong phần "Thông tin cơ bản" của file thiết lập `设定/题材定位.md`;
- Truyện ngắn: tiêu đề, nền tảng mục tiêu, cảm xúc mục tiêu trong phần "Thông tin cơ bản" của `设定.md`, cùng "Tóm tắt một câu" và "Mô típ dùng trong bài này" (sách cũ gọi là "Chiêu thức đề tài").

Các trường đã có sẵn hoặc bên gọi đã truyền vào và đã xác nhận thì không hỏi lại; bút danh không được cung cấp rõ ràng mới hỏi. Không có thư mục sách hoặc thiếu mục nào, dùng phương thức đặt câu hỏi mà môi trường đang chạy hỗ trợ để hỏi một lần cho đủ tên sách, bút danh, nền tảng mục tiêu còn thiếu.

> **Tên sách và bút danh là bắt buộc**: thiếu một trong hai thì hỏi tác giả trước, không bịa ra hoặc bỏ trống (`story-publish` ở bản thảo chỉ dùng prompt có thể để `{笔名}` làm chỗ chờ điền và liệt vào danh mục chờ xác nhận, trước khi vào Step 4 để tạo ảnh phải bổ sung cho đủ).

Tuỳ chọn: ảnh tham khảo `REF_IMAGE` (đường dẫn cục bộ hoặc URL), sở thích phong cách; cách dùng ảnh tham khảo xem Step 4.

**Nơi lưu**: có thư mục sách thì lưu vào `{书目录}/封面/`, không cần hỏi; không có thư mục sách thì dùng `./covers/{书名}/封面/`. Bên dưới `BOOK_DIR` chỉ thư mục cấp trên của `封面/`.

**Định tỉ lệ và kích thước tải lên theo nền tảng mục tiêu**: 番茄 , 起点 , 七猫 thường dùng 600×800 (**3:4**), 晋江 thường dùng 200×280 (khoảng **5:7**), nền tảng không nêu rõ quy cách thì giao theo bản dọc **3:4** hoặc **2:3**; tác giả đưa số pixel tải lên thì xuất theo kích thước đó, tránh lần cắt thứ hai làm cắt mất tên sách hoặc bút danh. Phong cách vẽ theo nền tảng xem "Phong cách nền tảng" trong [references/cover-styles.md](references/cover-styles.md).

### Step 2: Xác định đề tài

Ưu tiên giữ phong cách bìa mà tác giả đã xác nhận. Chưa định thì phiên làm việc chính xem điểm nhấn cốt lõi, quan hệ nhân vật chính, thời đại và xung đột chính. Tư liệu không đủ thì đọc đại cương hoặc chính văn, tìm cảnh hoặc hình tượng mà người đọc đáng kỳ vọng nhất, rồi từ [references/cover-styles.md](references/cover-styles.md) chọn cách vẽ phù hợp. Tên sách, phân loại phát hành và kênh chỉ làm thông tin nền.

Tác phẩm thuộc nhiều thể loại thì quanh hình ảnh thể hiện rõ nhất xung đột chính mà chọn màu sắc, bố cục và kiểu chữ, trong kho không có cách vẽ phù hợp có thể tự định theo nguyên văn. Nếu vẫn thiếu căn cứ về truyện hoặc hình ảnh, gộp vào các mục chờ xác nhận của lượt này. Khi giao prompt hoặc phương án Step 4, dùng một câu nói rõ căn cứ truyện của việc chọn hình ảnh đó.

### Step 3: Xây dựng prompt

Prompt = **Lớp chữ** + **Lớp phong cách** + **Lớp hình ảnh**. Chỉ dẫn thiết kế dùng tiếng Anh, tên sách và bút danh giữ nguyên văn tác giả cung cấp. Kiểu chữ, nhãn, màu sắc, nhân vật, nền, hiệu ứng ánh sáng của đề tài đã chọn đều tra trong cùng một mục "Thư viện phong cách".

**Lớp chữ**: GPT-Image-2.6 có thể trực tiếp kết xuất chữ tiếng Trung. Tên sách ở phía trên chính giữa, bút danh ở phía dưới chính giữa; bút danh dùng `small` và `at bottom center`, giữ khoảng trắng phía dưới, khớp với tên sách mà không chiếm trọng tâm, màu sắc tương phản với nền, có thể thêm đường kẻ mảnh tiết chế hoặc ánh sáng nhẹ (phong cách tối giản có thể không thêm).

**Lớp phong cách**: nền tảng mục tiêu có mục tương ứng trong bảng "Phong cách nền tảng" thì lấy chuỗi từ khóa của nó; không có tương ứng (như 黑岩 , 点众 ) thì bỏ qua.

**Lớp hình ảnh**: nhãn phong cách, nhân vật, nền, màu sắc, hiệu ứng ánh sáng của đề tài, cộng thêm một kiểu bố cục (xem "Biến thể bố cục").

Mẫu prompt hoàn chỉnh (chỉ một bản duy nhất, ví dụ và bản sửa đều lắp theo nó):

```
Chinese web novel cover design, [平台风格].
Title text '{书名}' at top center in [书名字体].
Author name '{笔名}' at bottom center in [笔名字体].
[题材风格标签]. [构图关键词]. [人物描述]. [背景描述].
[色彩指令]. [光效指令].
Professional book cover, high detail digital painting, portrait [平台比例：如 3:4 / 5:7 / 2:3] ratio, keep title and author name inside the central safe area away from edges (inner ~85%), no watermark, no plastic AI sheen, no cheap neon flare
```

Chỉ dùng prompt thì ở đây giao 1-3 phương án prompt hoàn chỉnh rồi kết thúc; chi tiết hình ảnh chưa xác nhận viết thành hướng tuỳ chọn, không coi thành sự thật trong tiểu thuyết mạng.

Điểm cần chú ý khi viết: nhân vật viết rõ trang phục, tư thế, kiểu tóc, biểu cảm, đạo cụ (đừng chỉ viết `a man`); nền chia ba lớp tiền cảnh / trung cảnh / hậu cảnh; hiệu ứng ánh sáng viết rõ hướng và màu; dùng `digital painting style` thay vì `photo`.

### Step 4: Chọn phương án và tạo ảnh

Trước hết từ "Biến thể bố cục" chọn ra 2-3 kiểu bố cục phù hợp với đề tài của cuốn này, mỗi kiểu dùng một câu mô tả hình ảnh (bố cục, màu chủ đạo, kiểu chữ tên sách), cùng với đề tài đã định ở Step 2 đưa cho tác giả chọn. Tác giả chọn xong chỉ tạo tấm đó; tác giả nói "làm hết" thì mỗi phương án tạo riêng một lần.

#### Tạo ảnh bằng công cụ tích hợp sẵn (Codex / Antigravity, ưu tiên)

1. Dùng prompt hoàn chỉnh của Step 3 để gọi `image_gen` (Codex) hoặc `generate_image` / `image-generator` (Antigravity). Tỉ lệ và vùng an toàn viết vào prompt, không truyền các tham số API như `GPT_IMAGE_MODEL`, `GPT_IMAGE_SIZE`, `response_format`.
2. Khi có `REF_IMAGE`, file cục bộ nạp vào phiên trước (hoặc truyền cho `image-generator`); URL tải xuống trước rồi mới nạp. Nêu rõ là đối tượng cần sửa hay tham khảo phong cách, và liệt kê những nội dung phải giữ nguyên.
3. Trước hết tạo `BOOK_DIR/封面/`, sao chép ảnh đã tạo thành `封面_vN.png` (`N` tự tăng không ghi đè bản cũ); giữ lại các file gốc như `$CODEX_HOME/generated_images/`, đồng thời lưu file `.prompt.txt` cùng tên (có ảnh tham khảo lại lưu thêm `.ref.txt`). Xác nhận đọc được rồi giao đường dẫn tuyệt đối của ảnh gốc cho Step 5.

#### Dự phòng bằng API

Đọc [references/api-fallback.md](references/api-fallback.md), làm theo biến môi trường và lệnh trong đó để tạo ảnh; không có ảnh tham khảo thì tạo ảnh từ chữ, có ảnh tham khảo thì tạo ảnh từ ảnh tham khảo. Tạo xong giao đường dẫn tuyệt đối của ảnh gốc cho Step 5.

### Step 5: Xuất kích thước tải lên nền tảng (khi nền tảng có pixel cố định)

Khi nền tảng có số pixel tải lên cố định ( 番茄 600×800), **cắt giữa + thu phóng** ảnh gốc tới kích thước chính xác, giữ tỉ lệ hình ảnh, ảnh gốc giữ lại và lưu thêm bản `_上传`. `SRC` điền đường dẫn tuyệt đối của ảnh gốc ở Step 4, `TARGET` điền kích thước tải lên đã định ở Step 1, không phụ thuộc biến tạm của đoạn shell phía trên:

```bash
SRC='<Step 4 生成的原图绝对路径>'
TARGET='<Step 1 确定的平台上传尺寸；无则留空>'
[ -f "$SRC" ] || { echo "封面原图不存在: $SRC" >&2; exit 1; }
if [ -n "$TARGET" ] && [ -f "$SRC" ]; then
  TARGET_NORM=$(printf '%s' "$TARGET" | sed 's/[×X]/x/g')
  case "$TARGET_NORM" in [0-9]*x[0-9]*) ;; *) echo "无效上传尺寸: $TARGET（需如 600x800）" >&2; exit 1 ;; esac
  UP="${SRC%.png}_上传.png"; W="${TARGET_NORM%x*}"; H="${TARGET_NORM#*x}"
  case "$W$H" in *[!0-9]*) echo "无效上传尺寸: $TARGET（需如 600x800）" >&2; exit 1 ;; esac
  if command -v magick >/dev/null 2>&1; then M=magick
  elif command -v convert >/dev/null 2>&1; then M=convert; else M=""; fi
  if [ -n "$M" ]; then
    "$M" "$SRC" -resize "${W}x${H}^" -gravity center -extent "${W}x${H}" "$UP"  # 缩放填满后居中裁
  elif command -v sips >/dev/null 2>&1; then
    cp "$SRC" "$UP"
    sw=$(sips -g pixelWidth "$UP" | awk '/pixelWidth/{print $NF}')
    sh=$(sips -g pixelHeight "$UP" | awk '/pixelHeight/{print $NF}')
    if [ $((sw*H)) -ge $((sh*W)) ]; then sips --resampleHeight "$H" "$UP" >/dev/null
    else sips --resampleWidth "$W" "$UP" >/dev/null; fi
    sips -c "$H" "$W" "$UP" >/dev/null   # sips -c 是 高 宽，居中裁
  else
    echo "无 magick/convert/sips，跳过；手动把 $SRC 居中裁剪+缩放到 $TARGET 再上传" >&2
  fi
  [ -f "$UP" ] && file "$UP"
fi
```

> Vùng an toàn trung tâm trong prompt dùng để giảm rủi ro bị cắt; xuất xong vẫn kiểm tra theo Step 6 xem tên sách và bút danh có đầy đủ không.

### Step 6: Kiểm tra chất lượng + lặp lại cải tiến

| Hạng mục kiểm tra | Tiêu chuẩn |
|:-------|:-----|
| Kết xuất chữ | Tên sách, bút danh rõ ràng dễ nhận, kiểu chữ khớp đề tài |
| Khớp đề tài | Phong cách hình ảnh nhất quán với đề tài của cuốn này |
| Bố cục hợp lý | Chủ thể nổi bật, chữ không che khuất hình ảnh cốt lõi |
| Hợp với nền tảng | Phù hợp phong cách bìa của nền tảng mục tiêu |
| Kích thước nền tảng | Tỉ lệ nhất quán với nền tảng; thu phóng tới kích thước tải lên rồi tên sách, bút danh vẫn thấy đầy đủ, không bị cắt |

Chưa đạt chuẩn hoặc tác giả muốn điều chỉnh, có thể đổi bố cục, tông màu, kiểu chữ hoặc phong cách nền tảng để tạo lại; chữ hiếm nhiều lần kết xuất vẫn sai nét, có thể hỏi tác giả đổi sang xuất ảnh nền không chữ rồi tự thêm chữ.

Khi giao, nói với tác giả như vậy; lệnh, biến môi trường và lỗi giao diện không dán cho tác giả, thất bại thì dùng một câu nói nguyên nhân và cách xử lý (như "Giao diện tạo ảnh chưa cấu hình xong, cần đặt API Key trước"):

<!-- author-report -->
```md
封面做好了：`{封面图路径}`{；{平台}上传版（{上传尺寸}）：`{上传版路径}`}
这版的思路：{构图 + 色调 + 书名字体，一句话}
想调的话可以说：{2-3 个具体方向，如「换成人物特写」「书名改成毛笔字」}
```
