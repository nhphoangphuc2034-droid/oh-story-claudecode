---
name: browser-cdp
description: "Dùng skill này khi cần điều khiển trình duyệt Chrome qua CDP (Chrome DevTools Protocol) để tái sử dụng trạng thái đăng nhập sẵn có. Bao gồm: khởi động Chrome ở chế độ debug, mở URL, chờ trang tải, thực thi JavaScript, chụp snapshot và trích xuất auth token. Trigger phrases: browser automation, CDP, agent-browser, Chrome CDP, extract token from browser."
metadata: {"openclaw":{"requires":{"bins":["agent-browser"]},"source":"https://github.com/zenstory-ai/oh-story-claudecode"}}
---
# Công cụ thao tác trình duyệt bằng Browser CDP

Thông qua CDP (Chrome DevTools Protocol), kết nối tới Chrome, tái sử dụng trạng thái đăng nhập và thực hiện các thao tác trên trình duyệt.

## Điều kiện tiên quyết

- macOS / Linux / Windows (thử nghiệm), đã cài đặt và từng sử dụng Google Chrome, profile nguồn đã tồn tại
- Node.js 20+
- `agent-browser` đã được cài đặt: `npm install -g agent-browser`

> Khi khởi động hoặc dựng lại, nếu cần kết thúc tiến trình Chrome, trước tiên hãy xin ý kiến đồng ý theo quy trình ở phía dưới; các tab hoặc bản nháp chưa lưu có thể bị mất.

---

## Quy trình khởi động (luôn thực hiện theo thứ tự này)

Dưới đây, `{SKILL_DIR}` chỉ thư mục của skill này (browser-cdp).

**Bước thứ nhất: dò trạng thái hiện tại (không có tác dụng phụ)**

```bash
node {SKILL_DIR}/scripts/setup-cdp-chrome.js 9222 --detect-only
```

Đầu ra chứa `CDP_STATUS=ready` (kèm `CDP_URL`, `BROWSER`) hoặc `CDP_STATUS=needs-setup` (kèm `CHROME_INSTALLED=no` hoặc `CHROME_RUNNING=yes/no` cùng `CHROME_PID_COUNT`).

**Bước thứ hai: rẽ nhánh theo kết quả dò**

- `CDP_STATUS=needs-setup` và `CHROME_INSTALLED=no` → máy hiện tại chưa tìm thấy Chrome, hãy báo cho người dùng cài Chrome trước và dùng Chrome để đăng nhập một lần vào các trang cần thiết, đừng chạy setup.
- `CDP_STATUS=ready` và lần này chỉ cần kết nối → dùng trực tiếp `agent-browser --cdp 9222 ...`, **đừng chạy setup**.
- Yêu cầu rõ ràng `--reset` / `--profile` → dù đã ready cũng đi theo quy trình dựng lại, xử lý theo mục “Khi cần kết thúc Chrome” ở phía dưới.
- `CDP_STATUS=needs-setup` và `CHROME_RUNNING=no` → khởi động an toàn:
  ```bash
  node {SKILL_DIR}/scripts/setup-cdp-chrome.js 9222 --yes
  ```
- `CDP_STATUS=needs-setup` và `CHROME_RUNNING=yes` → xử lý theo mục “Khi cần kết thúc Chrome” ở phía dưới.

**Khi cần kết thúc Chrome (quy trình xin đồng ý)**: Mọi lệnh sẽ kết thúc Chrome đang chạy (khởi động khi Chrome đang chạy, `--reset`, truyền tường minh `--profile`), đều thực hiện theo ba bước sau:

1. Mang theo các tùy chọn dự định cộng thêm `--dry-run` chạy một lần, xem sẽ kết thúc bao nhiêu tiến trình Chrome;
2. Báo cho người dùng sẽ kết thúc N tiến trình Chrome, các tab hoặc bản nháp chưa lưu có thể bị mất, hỏi có tiếp tục không;
3. Người dùng đồng ý xong, bỏ `--dry-run`, thêm `--yes` chạy lại; người dùng từ chối thì bỏ qua lần tự động hóa này.

Trong lời gọi không phải TTY, khi Chrome đang chạy và chưa truyền `--yes`, script sẽ báo `NEEDS_CONSENT: ...` bằng mã thoát 3 rồi dừng. Sau khi được đồng ý mới chạy lại, không tự động bổ sung `--yes`.

**Đổi cổng**: Khi 9222 bị chương trình khác chiếm, có thể đổi sang một cổng khác (ví dụ 9333), sau đó mọi lệnh `agent-browser --cdp` dùng cùng một cổng, script quét bảng thêm `--port 9333`, trợ lý tra cứu tài liệu truyền `cdp_port: 9333`.

---

## Các tùy chọn của script khởi động

| Tùy chọn | Mô tả |
|------|------|
| `--detect-only` | Chỉ dò trạng thái, không sửa đổi bất kỳ trạng thái nào |
| `--yes` | Đã được đồng ý, bỏ qua lời nhắc tương tác |
| `--reset` | Xóa `~/chrome-debug-profile` trước khi khởi động (dùng khi trạng thái đăng nhập hết hiệu lực) |
| `--profile <name>` | Chỉ định profile nguồn (mặc định `Default`, ví dụ `"Profile 1"`); truyền tường minh tức là dựng lại |
| `--dry-run` | In các bước sẽ thực thi, không thực thi |

Mã thoát: `0` thành công / `1` lỗi chung / `2` tham số sai hoặc người dùng từ chối (TTY) / `3` cần đồng ý nhưng thiếu `--yes`.

---

## Các thao tác thường dùng

```bash
# 打开页面并等待加载
agent-browser --cdp 9222 open "<URL>"
agent-browser --cdp 9222 wait 3000

# 提取页面文本或 Auth Token（实际存储位置按站点确认）
agent-browser --cdp 9222 eval 'document.body.innerText.substring(0, 8000)'
agent-browser --cdp 9222 eval 'localStorage.getItem("token") || document.cookie'

# 页面交互（snapshot 拿交互元素引用）
agent-browser --cdp 9222 snapshot -i
agent-browser --cdp 9222 click "<CSS or @e1>"
agent-browser --cdp 9222 type "<sel>" "<text>"

# 复杂 JS（含引号 / $ / 反引号，用 base64 或 --stdin 防转义错误）
agent-browser --cdp 9222 eval -b "$(echo -n "document.querySelectorAll('a').length" | base64)"
cat <<'EOF' | agent-browser --cdp 9222 eval --stdin
const links = document.querySelectorAll('a');
links.length;
EOF
```

---

## Dừng / dọn dẹp

- Đóng cửa sổ Chrome debug là được; khi không phản hồi phải trước tiên xác minh PID của instance debug theo `--user-data-dir` rồi mới kết thúc riêng lẻ, **tuyệt đối cấm kết thúc hàng loạt tiến trình theo tên file thực thi Chrome**:
  - macOS / Linux: `pgrep -af chrome-debug-profile` → `kill -9 {PID}`
  - Windows (PowerShell): `Get-CimInstance Win32_Process | Where-Object CommandLine -like '*chrome-debug-profile*' | Select-Object ProcessId,CommandLine` → `taskkill /F /PID {PID}`
- Trạng thái đăng nhập hết hiệu lực: chạy `setup-cdp-chrome.js 9222 --reset` theo quy trình xin đồng ý; khi Chrome 127+ mã hóa không mang Cookie ra được, trực tiếp đăng nhập một lần trong cửa sổ debug (không truyền `--reset` sẽ được giữ bền vững).

## Thời gian chờ và các vấn đề thường gặp

Trang tải tốn thời gian hoặc thu thập hàng loạt nên mỗi trang thêm thời gian chờ 30s độc lập (macOS mặc định không có GNU `timeout`, dùng wrapper Node đa nền tảng sẵn có; Linux cũng có thể dùng `timeout 30`):

```bash
node -e 'const {spawnSync}=require("child_process");const r=spawnSync("agent-browser",["--cdp","9222","eval",process.argv[1]],{timeout:30000,stdio:"inherit"});if(r.error?.code==="ETIMEDOUT"){console.error("⏱ CDP 操作超时（30s）");process.exit(124);}process.exit(r.status??1);' "window.location.replace('https://www.qidian.com/rank/')"
```

Tiếp tục treo thì người dùng tại host nhấn `ESC` để ngắt; sau khi thất bại tiếp tục từ điểm gián đoạn.

| Vấn đề | Cách xử lý |
|------|------|
| `NEEDS_CONSENT` (mã thoát 3) / `--reset` / `--profile` | Đi theo quy trình xin đồng ý: trước `--dry-run`, đồng ý xong thêm `--yes` |
| `CHROME_INSTALLED=no` hoặc không có profile nguồn | Cài đặt và đăng nhập Chrome một lần; nhiều profile thì truyền `--profile "Profile 1"` |
| Cổng chưa lắng nghe / khởi động quá 30s | `--detect-only` để xác nhận; xung đột cổng thì đổi cổng và đồng bộ xuống hạ lưu; profile hỏng thì `--reset` |
| Nhảy tới trang đăng nhập / `eval` trả về `null` | `snapshot -i` để thao tác đăng nhập; kiểm tra storage key, JS phức tạp đổi sang dùng `eval -b` hoặc `--stdin` |
