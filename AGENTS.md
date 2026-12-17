# AGENTS.md — Hướng dẫn sử dụng kết hợp `impeccable` & `ui-ux-pro-max`

File này hướng dẫn agent và lập trình viên phối hợp hai skill đã cài trong dự án **ky-niem-am-ap-invitation** (React 18 + Vite + `lucide-react` + `src/styles.css`) để thiết kế, xây dựng và kiểm thử giao diện hiệu quả, không chồng chéo.

---

## 1. Vị trí & Vai trò của từng Skill

| Skill | Vị trí | Thế mạnh chính | Khi nào nên dùng |
|---|---|---|---|
| **UI/UX Pro Max** | `.agents/skills/ui-ux-pro-max/SKILL.md` | Tra cứu dữ liệu thiết kế cục bộ (styles, bảng màu, cặp font, UX rules, icons, GSAP, React best practices) và sinh Design System ban đầu | Khởi tạo giao diện mới, chọn palette/typography, tra cứu guideline cho component cụ thể hoặc React performance |
| **Impeccable** | `.agent/skills/impeccable/SKILL.md` (kèm `.agents/hooks.json`) | Định hướng thẩm mỹ, đọc ngữ cảnh dự án (`PRODUCT.md`, `DESIGN.md`), tinh chỉnh có mục tiêu, review (`critique`/`audit`), và quét lỗi tự động (`detect`) | Tinh chỉnh/nâng cấp UI hiện có, chuẩn hóa design system, review UX/a11y, sửa copy/layout/motion, kiểm tra trước khi ship |

> **Skill phụ trợ trong `.agents/skills/`:** `design`, `design-system`, `ui-styling`, `brand`, `banner-design`, `slides` (được cài kèm từ bộ `ui-ux-pro-max` — chỉ kích hoạt khi tác vụ khớp đúng nhu cầu).

---

## 2. Quy trình phối hợp 4 bước (Khuyến nghị)

### Bước 1: Thiết lập ngữ cảnh dự án (làm 1 lần)
1. Chạy `/impeccable init` trong chat để tạo `PRODUCT.md` (mô tả đối tượng người dùng, mục tiêu sản phẩm, ràng buộc).
2. Nếu đã có giao diện trong `src/App.jsx` và `src/styles.css`, chạy `/impeccable document` để ghi lại hệ thống token/visual hiện tại vào `DESIGN.md`.

### Bước 2: Nghiên cứu & Chốt hướng thiết kế (`ui-ux-pro-max`)
Dùng script Python cục bộ (không cần mạng) để lấy gợi ý có cấu trúc thay vì đoán:
- **Sinh Design System tổng thể** (cho trang/flow mới hoặc redesign):
  ```bash
  python3 .agents/skills/ui-ux-pro-max/scripts/search.py "<mô tả sản phẩm và phong cách>" --design-system -p "Ky Niem Am Ap"
  ```
  Có thể tinh chỉnh bằng các tham số: `--variance <1-10> --motion <1-10> --density <1-10>`.
- **Tra cứu theo domain cụ thể** (mỗi query chỉ tập trung **1 mục tiêu**, 2–5 từ khóa):
  ```bash
  python3 .agents/skills/ui-ux-pro-max/scripts/search.py "<từ khóa>" --domain <domain>
  ```
  Các domain hay dùng: `style`, `color`, `typography`, `google-fonts`, `landing`, `ux`, `icons`, `gsap`.
- **Tra cứu theo stack của dự án này (`react`)**:
  ```bash
  python3 .agents/skills/ui-ux-pro-max/scripts/search.py "<vấn đề React>" --stack react
  ```
  *(Lưu ý: Dự án hiện dùng CSS thuần tại `src/styles.css`, không dùng Tailwind — ưu tiên `--stack react` thay vì `html-tailwind`.)*

### Bước 3: Code & Tinh chỉnh có mục tiêu (`impeccable`)
- Khi tạo/sửa UI, tuân thủ `PRODUCT.md`, `DESIGN.md` và đọc `.agent/skills/impeccable/reference/craft-floor.md` trước khi chỉnh sửa giao diện.
- Khi gọi `/impeccable`, **chỉ định rõ lệnh + phạm vi hẹp** (1 component hoặc 1 section) để đạt chất lượng cao nhất:
  - **Định hướng thẩm mỹ:** `/impeccable bolder <target>`, `/impeccable quieter <target>`, `/impeccable distill <target>`
  - **Tinh chỉnh chi tiết:** `/impeccable typeset <target>`, `/impeccable colorize <target>`, `/impeccable layout <target>`, `/impeccable animate <target>`, `/impeccable delight <target>`
  - **Hoàn thiện copy & edge cases:** `/impeccable clarify <target>`, `/impeccable harden <target>`, `/impeccable adapt <target>`
  - **Lặp trực tiếp trên trình duyệt:** chạy `npm run dev`, sau đó dùng `/impeccable live` hoặc `/impeccable generate <element>`

### Bước 4: Review, Quét lỗi & Kiểm chứng trước khi xong
1. **Review UX & kỹ thuật:**
   - `/impeccable critique <target>` — chấm điểm UX theo heuristics và xếp hạng việc cần sửa trước.
   - `/impeccable audit <target>` — kiểm tra accessibility, contrast, responsive, performance.
2. **Quét lỗi mẫu (deterministic detector):**
   ```bash
   .agent/skills/impeccable/scripts/impeccable detect src/
   ```
3. **Pass hoàn thiện cuối & build check:**
   - Chạy `/impeccable polish <target>` cho lần rà soát cuối.
   - Chạy `npm run build` để đảm bảo không lỗi cú pháp/bundle, và kiểm tra giao diện thực tế ở cả mobile (`375px`) lẫn desktop (`1440px`).

---

## 3. Nguyên tắc tránh xung đột giữa 2 Skill

1. **Một nguồn sự thật (Single Source of Truth):**
   - Dùng `PRODUCT.md` và `DESIGN.md` (của `impeccable`) làm chuẩn chính thức của dự án.
   - Nếu dùng `--persist` của `ui-ux-pro-max` (tạo `design-system/.../MASTER.md`), hãy đồng bộ quyết định màu/font/spacing vào `DESIGN.md` (hoặc ngược lại), tránh để 2 file chứa rule trái ngược nhau.
2. **Không trộn hai quy trình vào cùng một bước mơ hồ:**
   - Cần **ý tưởng / dữ liệu tham khảo** (palette, font pairing, layout pattern, UX checklist) → hỏi `ui-ux-pro-max`.
   - Cần **thực thi, chỉnh sửa, review, audit, hoặc tinh chỉnh sắc thái** trên code hiện có → dùng `impeccable`.
3. **Yêu cầu của người dùng luôn là ưu tiên cao nhất:**
   - Các cảnh báo "anti-pattern" hay "overused font" chỉ là mặc định tham khảo; luôn giữ đúng tinh thần brief, ngôn ngữ (tiếng Việt có dấu chuẩn xác, không bị lỗi glyph font) và thẩm mỹ mà người dùng đã chọn.
4. **Truy vấn gọn, đích rõ:**
   - Với `ui-ux-pro-max`: mỗi lần `search.py` chỉ hỏi 1 ý định rõ ràng; kiểm tra kết quả có khớp ngữ cảnh web/React trước khi áp dụng.
   - Với `impeccable`: gọi kèm tên file hoặc vùng cụ thể (ví dụ `src/App.jsx`, `src/styles.css`) thay vì yêu cầu sửa chung chung toàn app.
