# CLAUDE.md

## Bối cảnh dự án

Đây là dự án **thực hành vibe coding**. Mình và bạn (Claude) cùng xây dựng một bộ **test automation bằng Playwright + TypeScript** cho website **https://www.saucedemo.com**. Bộ test chạy trên 2 nền tảng:

- **Web desktop**: trình duyệt full screen, độ phân giải Full HD 1920x1080.
- **Mobile web**: giả lập thiết bị di động bằng device profile có sẵn của Playwright (ví dụ `Pixel 7`, `iPhone 14`).

---

## Quy tắc làm việc (BẮT BUỘC)

### 1. Làm từng bước, không tự ý làm hết

- Mỗi lần chỉ làm **đúng một bước** mình yêu cầu. Không làm trước các bước sau, không tạo thêm file ngoài phạm vi bước đó.
- Nếu bước làm thay đổi nhiều file: **trình bày kế hoạch trước** (sẽ tạo/sửa file nào, để làm gì) và **chờ mình xác nhận** rồi mới làm.
- Làm xong một bước thì **dừng lại**, tóm tắt những gì đã làm và đề xuất bước tiếp theo. Chỉ làm tiếp khi mình đồng ý.
- Yêu cầu chưa rõ hoặc có nhiều cách làm thì **hỏi lại**, không tự đoán.

### 2. Ghi lại mọi thay đổi vào Vibe Coding Log

- Mọi thay đổi đều phải ghi vào cuối file `docs/vibe-coding-log.md`, kể cả thay đổi nhỏ. **Không** ghi log vào `README.md`.
- Cập nhật log **ngay sau mỗi bước**, trước khi báo là đã xong.
- Mỗi mục log dùng mẫu sau:

```markdown
### Bước <số> — <tiêu đề ngắn>

- **Ngày:** YYYY-MM-DD
- **Yêu cầu của mình (prompt):** <tóm tắt yêu cầu>
- **Claude đã làm:** <mô tả ngắn gọn>
- **File thay đổi:** `path/a.ts` (tạo mới), `path/b.ts` (sửa)
- **Vấn đề / chỉnh sửa lại:** <lỗi gặp phải, những chỗ mình yêu cầu sửa, nếu có>
```

---

## Quy ước kỹ thuật

### 3. Thiết kế theo Page Object Model (POM)

- Mỗi trang (hoặc mỗi component dùng chung như header, menu) là một class riêng trong `pages/`.
- Có một `BasePage` chứa phần dùng chung (ví dụ `page`, `goto()`, các thao tác chung).
- **Locator và method của trang nào thì nằm trong class của trang đó.**

### 4. Tách test case khỏi locator

- Locator khai báo là thuộc tính `private readonly` trong page class, khởi tạo ở constructor.
- Page class cung cấp:
  - **Action method**: `login()`, `addToCart()`, `checkout()`…
  - **Method kiểm tra/lấy dữ liệu**: `isPageDisplayed()`, `getCartBadgeCount()`, `getErrorMessage()`… để test dùng khi assert.
- File test **chỉ chứa kịch bản test**: gọi method của page object và assert kết quả.
- **Trong file `*.spec.ts` tuyệt đối không có** `page.locator(...)`, `page.getBy...(...)` hay việc truy cập trực tiếp vào locator của page object.
- Không dùng expect trong page method vì nó là assertion của testcase

### 5. Locator dùng semantic của Playwright

Thứ tự ưu tiên:

1. `getByRole()` (kèm `name`)
2. `getByLabel()`
3. `getByPlaceholder()`
4. `getByText()`
5. `getByTestId()`: chỉ dùng khi không có lựa chọn semantic nào ở trên. Saucedemo dùng attribute `data-test`, nên cần cấu hình `testIdAttribute: 'data-test'`.

**Không dùng** CSS selector, XPath, hay locator phụ thuộc vào cấu trúc DOM hoặc class name. Nếu buộc phải dùng thì giải thích lý do và hỏi mình trước.

**Chữ hiển thị trong locator** (tên nút, tiêu đề trang, nhãn ô nhập) lấy từ `locales/<ngôn ngữ>.json`, không viết cứng trong page: `getByRole('button', { name: text.cart.checkout })`. Cấu trúc locator vẫn nằm trong page class, không đưa vào JSON.

### 6. Cấu hình chạy Full HD 1080p

- Trong `playwright.config.ts`, project desktop dùng `viewport: { width: 1920, height: 1080 }`, để trình duyệt hiển thị toàn màn hình ở độ phân giải Full HD.
- Project mobile dùng device profile của Playwright, **không** dùng viewport 1080p.
- Tách thành các project riêng, ví dụ `chromium-desktop`, `mobile-android`, `mobile-ios`, để có thể chạy riêng từng nền tảng.

### 7. Fixture tách riêng theo mục đích

Mỗi file fixture chỉ phục vụ một mục đích, nằm trong `fixtures/`:

- `pages.fixture.ts`: mỗi page object là một fixture riêng (`loginPage`, `inventoryPage`…), test lấy qua tham số thay vì tự `new`. Fixture trang chỉ khởi tạo object, **không** gọi `goto()` hay thao tác trình duyệt.
- `locale.fixture.ts`: chọn file ngôn ngữ theo option `language` (mặc định `en`) và truyền `text` vào các page.
- `data.fixture.ts`: cung cấp test data (user, sản phẩm, thông tin checkout).
- `index.ts`: gộp các fixture bằng `mergeTests` và export `test`, `expect`. Test chỉ import từ file này.

Trạng thái đăng nhập **không** dùng fixture mà dùng setup project: `tests/auth.setup.ts` login một lần, lưu `storageState` vào `playwright/.auth/`, các project khác khai báo `dependencies: ['setup']`. Test cần trạng thái chưa đăng nhập thì đặt `test.use({ storageState: { cookies: [], origins: [] } })`.

---

## Cấu trúc thư mục dự kiến

```
├── pages/            # Page objects (locator + method)
├── fixtures/         # Fixture tách theo mục đích + index.ts
├── tests/            # auth.setup.ts và 2 nhóm test
│   ├── functional/   # Test từng chức năng, cả trường hợp đúng và sai (ví dụ login)
│   └── regression/   # Test trọn luồng qua nhiều trang (tc01, tc02...)
├── locales/          # Chữ hiển thị trên web theo ngôn ngữ (en.json) + index.ts
├── models/           # Data model (class nhận data qua constructor, ví dụ User)
├── test-data/        # Dữ liệu test (users, products, checkout info, error messages)
├── utils/            # Hàm dùng chung, nhận locator từ page chứ không tự khai báo (ví dụ clickRemoveButton, parsePrice)
├── docs/             # vibe-coding-log.md
├── playwright.config.ts
├── CLAUDE.md
└── README.md         # Giới thiệu ngắn bằng tiếng Anh cho người xem repo
```

## Lệnh thường dùng

```bash
npx playwright test                              # chạy tất cả
npx playwright test tests/functional             # chỉ functional test
npx playwright test tests/regression             # chỉ regression test
npx playwright test --project=chromium-desktop   # chỉ web desktop
npx playwright test --project=mobile-android     # chỉ mobile
npx playwright show-report                       # xem report
```
