# Vibe Coding Log

### Bước 1 — Cấu hình browser
- **Ngày:** 2026-12-11
- **Yêu cầu của mình (prompt):** Cấu hình browser cho dự án.
- **Claude đã làm:** Đặt `baseURL` là saucedemo và `testIdAttribute: 'data-test'`, thêm chụp screenshot/quay video khi test lỗi. Thay 3 project mặc định bằng `chromium-desktop` (viewport 1920x1080), `mobile-android` (Pixel 7), `mobile-ios` (iPhone 14). Xoá các comment mẫu không dùng. Tạo README.md.
- **File thay đổi:** `playwright.config.ts` (sửa), `README.md` (tạo mới)
- **Vấn đề / chỉnh sửa lại:** Không có.

### Bước 2 — Xoá test mẫu, liệt kê yêu cầu cho BasePage
- **Ngày:** 2026-12-11
- **Yêu cầu của mình (prompt):** Liệt kê những gì BasePage cần và xoá test example.
- **Claude đã làm:** Xoá file test mẫu của Playwright (trỏ tới playwright.dev, không liên quan saucedemo). Đưa ra danh sách đề xuất cho BasePage để chờ xác nhận (chưa tạo code).
- **File thay đổi:** `tests/example.spec.ts` (xoá), `README.md` (sửa)
- **Vấn đề / chỉnh sửa lại:** Thư mục `tests/` hiện đang trống, `npx playwright test` sẽ báo "No tests found" cho tới khi có test đầu tiên.

### Bước 3 — Tạo BasePage và HeaderComponent
- **Ngày:** 2026-12-11
- **Yêu cầu của mình (prompt):** Tạo BasePage; dùng chung primary header cho các trang sau đăng nhập.
- **Claude đã làm:** Tạo `BasePage` (abstract) gồm `page`, `path`, `goto()`, `expectLoaded()` (abstract), `getUrl()`. Tạo `HeaderComponent` cho primary header với `openMenu()`, `goToCart()`, `getCartBadgeCount()`. Đã kiểm tra locator trên site thật bằng script tạm.
- **File thay đổi:** `pages/BasePage.ts` (tạo mới), `pages/components/HeaderComponent.ts` (tạo mới), `README.md` (sửa)
- **Vấn đề / chỉnh sửa lại:**
  - Giữ tên `expectLoaded()` (không đổi sang `isPageLoaded()`).
  - Icon giỏ hàng có `role="button"` và aria-label `"Cart, empty"`, nên dùng `getByRole('button', { name: /^Cart/ })` thay vì `getByTestId` như kế hoạch ban đầu.
  - Badge giỏ hàng vẫn dùng `getByTestId('shopping-cart-badge')` vì không có semantic nào khác.
  - Menu bên hiện có thêm mục "Dynamic Catalog" (ngoài All Items, About, Logout, Reset App State), cần lưu ý khi làm `MenuComponent`.

### Bước 4 — Tạo LoginPage
- **Ngày:** 2026-12-11
- **Yêu cầu của mình (prompt):** Làm tiếp trang Login, không cần comment chi tiết.
- **Claude đã làm:** Tạo `LoginPage` kế thừa `BasePage` với `login()`, `getErrorMessage()`, `dismissError()`, `expectLoaded()`. Toàn bộ locator dùng `getByRole` (đã kiểm tra trên site thật).
- **File thay đổi:** `pages/LoginPage.ts` (tạo mới), `README.md` (sửa)
- **Vấn đề / chỉnh sửa lại:** Mình yêu cầu bỏ comment chi tiết, chỉ giữ comment khi thật cần.

### Bước 5 — Data fixture, bỏ pages fixture, dọn comment
- **Ngày:** 2026-12-11
- **Yêu cầu của mình (prompt):** Fixture chỉ dùng cho bước phức tạp, bước đơn giản gọi thẳng page method. Xoá comment dư thừa. Làm data fixture.
- **Claude đã làm:**
  - Tạo `test-data/users.ts` (các user của saucedemo và một user sai thông tin), `fixtures/data.fixture.ts` (fixture `users`), `fixtures/index.ts` (gộp fixture bằng `mergeTests`, export `test` và `expect`).
  - Bỏ `pages.fixture.ts` khỏi quy ước: test tự `new LoginPage(page)`. Đã cập nhật mục 7 trong CLAUDE.md.
  - Xoá comment dư thừa trong `BasePage.ts`, `HeaderComponent.ts`, `playwright.config.ts`, chỉ giữ comment giải thích lý do chọn locator.
- **File thay đổi:** `test-data/users.ts`, `fixtures/data.fixture.ts`, `fixtures/index.ts` (tạo mới); `pages/BasePage.ts`, `pages/components/HeaderComponent.ts`, `playwright.config.ts`, `CLAUDE.md`, `README.md` (sửa)
- **Vấn đề / chỉnh sửa lại:** Data fixture hiện chỉ có user. Thông tin sản phẩm và checkout sẽ thêm khi làm tới các trang đó.

### Bước 6 — Thêm lại pages fixture
- **Ngày:** 2026-12-11
- **Yêu cầu của mình (prompt):** Tạo page fixture để khởi tạo sẵn các page, không phải viết `new` trong test case. Hỏi thêm về ảnh hưởng performance.
- **Claude đã làm:** Tạo `pages.fixture.ts`, mỗi trang một fixture (hiện có `loginPage`), gộp vào `fixtures/index.ts`. Khôi phục `pages.fixture.ts` trong mục 7 của CLAUDE.md.
- **File thay đổi:** `fixtures/pages.fixture.ts` (tạo mới), `fixtures/index.ts`, `CLAUDE.md`, `README.md` (sửa)
- **Vấn đề / chỉnh sửa lại:**
  - Đảo lại quyết định ở Bước 5 (bỏ pages fixture).
  - Performance gần như không ảnh hưởng: fixture của Playwright là lazy (chỉ tạo khi test khai báo), và constructor page object chỉ tạo Locator (cũng lazy), chưa gọi tới trình duyệt.
  - Quy ước: fixture trang không được gọi `goto()`.

### Bước 7 — InventoryPage và test Login
- **Ngày:** 2026-12-11
- **Yêu cầu của mình (prompt):** Tạo InventoryPage và bộ test login.
- **Claude đã làm:**
  - Tạo `InventoryPage` (path `/inventory.html`, có `header: HeaderComponent`, `expectLoaded()` kiểm tra URL và tiêu đề "Products"), thêm fixture `inventoryPage`.
  - Viết `login.spec.ts` gồm 5 test: đăng nhập thành công, user bị khoá, sai mật khẩu, bỏ trống username, bỏ trống password.
  - Chạy trên cả 3 project: 15/15 test pass.
- **File thay đổi:** `pages/InventoryPage.ts`, `tests/login.spec.ts` (tạo mới); `fixtures/pages.fixture.ts`, `README.md` (sửa)
- **Vấn đề / chỉnh sửa lại:**
  - Tiêu đề "Products" dùng `getByText('Products', { exact: true })` thay vì `getByTestId('title')`, đúng thứ tự ưu tiên locator.
  - Các thông báo lỗi lấy từ site thật, viết trực tiếp trong file spec.

### Bước 8 — Tách data model User, chuyển thông báo lỗi vào test-data
- **Ngày:** 2026-12-11
- **Yêu cầu của mình (prompt):** Chuyển thông báo lỗi vào test-data. Tách `User` thành data model, vì nó là object được truyền data vào chứ không phải bản thân data.
- **Claude đã làm:**
  - Tạo class `User` trong `models/User.ts` (nhận `username`, `password` qua constructor). `test-data/users.ts` giờ chỉ chứa data, tạo bằng `new User(...)`.
  - Tạo `test-data/errorMessages.ts` (nhóm theo trang: `errorMessages.login.*`) và thêm fixture `errorMessages` vào `data.fixture.ts`.
  - `login.spec.ts` dùng `errorMessages` thay cho chuỗi viết trực tiếp.
  - Thêm thư mục `models/` vào cấu trúc trong CLAUDE.md.
  - Chạy lại: 15/15 test pass.
- **File thay đổi:** `models/User.ts`, `test-data/errorMessages.ts` (tạo mới); `test-data/users.ts`, `fixtures/data.fixture.ts`, `tests/login.spec.ts`, `CLAUDE.md`, `README.md` (sửa)
- **Vấn đề / chỉnh sửa lại:** Không có.

### Bước 9 — Đổi tên users thành userTypes
- **Ngày:** 2026-12-11
- **Yêu cầu của mình (prompt):** Đổi data user thành "userType" cho dễ hình dung.
- **Claude đã làm:** Đổi tên file `test-data/users.ts` thành `test-data/userTypes.ts`, đổi `users`/`Users` thành `userTypes`/`UserTypes`, đổi fixture `users` thành `userTypes`. Test giờ gọi `userTypes.standard`, `userTypes.lockedOut`… Chạy lại: 15/15 test pass.
- **File thay đổi:** `test-data/users.ts` (đổi tên thành `test-data/userTypes.ts`); `fixtures/data.fixture.ts`, `tests/login.spec.ts`, `README.md` (sửa)
- **Vấn đề / chỉnh sửa lại:** Thư mục `test-data/` giữ nguyên vì còn chứa `errorMessages.ts`.

### Bước 10 — Bỏ expect khỏi page object, đổi thành isPageDisplayed()
- **Ngày:** 2026-12-11
- **Yêu cầu của mình (prompt):** Không dùng `expect` trong page method (assertion thuộc về test case). Đổi `expectLoaded()` thành `isPageDisplayed()`.
- **Claude đã làm:**
  - `BasePage` có `isPageDisplayed(timeout = 5000): Promise<boolean>`, chờ URL đúng `path` và `pageIdentifier` hiển thị, trả `true`/`false` thay vì assert.
  - Mỗi trang chỉ khai báo `pageIdentifier`: nút Login cho `LoginPage`, tiêu đề "Products" cho `InventoryPage`. Bỏ `expect` khỏi mọi page.
  - Test assert bằng `expect(await xxxPage.isPageDisplayed()).toBe(true)`. Sửa ví dụ trong CLAUDE.md mục 4.
  - Chạy lại: 15/15 test pass.
- **File thay đổi:** `pages/BasePage.ts`, `pages/LoginPage.ts`, `pages/InventoryPage.ts`, `tests/login.spec.ts`, `CLAUDE.md`, `README.md` (sửa)
- **Vấn đề / chỉnh sửa lại:**
  - Tên method dùng `isPageDisplayed` (thêm "ed" cho đúng ngữ pháp).
  - Khi trang không hiển thị, method phải chờ hết timeout (mặc định 5 giây) mới trả `false`.

### Bước 11 — Setup project đăng nhập sẵn bằng storageState
- **Ngày:** 2026-12-12
- **Yêu cầu của mình (prompt):** Hỏi mục đích của `storageState` và cách dự án thực tế hay dùng, sau đó chọn cách 1 (setup project).
- **Claude đã làm:**
  - Tạo `tests/auth.setup.ts`: login bằng `standard_user` một lần, lưu state vào `playwright/.auth/standard.json` (đã có sẵn trong `.gitignore`).
  - Thêm project `setup` vào config. 3 project còn lại phụ thuộc vào `setup` và nạp state này.
  - `login.spec.ts` đặt `storageState` rỗng để luôn bắt đầu khi chưa đăng nhập.
  - Đổi `headless: false` thành `headless: !!process.env.CI`: chạy ở máy thì hiện trình duyệt, chạy CI thì ẩn.
  - CLAUDE.md: thay `auth.fixture.ts` bằng setup project.
  - Chạy ở chế độ headless: 16/16 test pass (1 setup + 15 login). Đã dùng một test tạm (đã xoá) để xác nhận cả 3 project vào thẳng được trang Inventory.
- **File thay đổi:** `tests/auth.setup.ts` (tạo mới); `playwright.config.ts`, `tests/login.spec.ts`, `CLAUDE.md`, `README.md` (sửa)
- **Vấn đề / chỉnh sửa lại:**
  - Đổi từ phương án `auth.fixture.ts` sang setup project.
  - Cookie `session-username` hết hạn sau 10 phút. Nếu sau này cả bộ test chạy lâu hơn 10 phút thì các test cuối có thể bị văng về trang Login.

### Bước 12 — Thêm tsconfig.json để sửa lỗi TypeScript trong config
- **Ngày:** 2026-12-12
- **Yêu cầu của mình (prompt):** Xử lý các error trong `playwright.config.ts`.
- **Claude đã làm:** Tạo `tsconfig.json` có `types: ["node"]` và bật `strict`. Cả 4 lỗi trong config đều là `Cannot find name 'process'`, do VS Code chưa nạp kiểu của Node dù `@types/node` đã cài.
- **File thay đổi:** `tsconfig.json` (tạo mới), `README.md` (sửa)
- **Vấn đề / chỉnh sửa lại:** Đây chỉ là lỗi hiển thị trong editor, trước đó test vẫn chạy được. Không cần sửa `playwright.config.ts`.

### Bước 13 — Hoàn thiện InventoryPage và data sản phẩm
- **Ngày:** 2026-12-12
- **Yêu cầu của mình (prompt):** Triển khai Bước 13 theo kế hoạch, nhưng chưa viết test case cho trang Inventory.
- **Claude đã làm:**
  - Tạo model `Product` (`name`, `price`), data 6 sản phẩm trong `test-data/products.ts` và fixture `products`.
  - Thêm vào `InventoryPage`: `addToCart()`, `removeFromCart()`, `isInCart()`, `sortBy()`, `getProductNames()`, `getProductPrices()`.
  - Kiểm tra mọi method trên cả 3 project bằng một test tạm (đã xoá): pass hết. 16 test có sẵn vẫn pass.
- **File thay đổi:** `models/Product.ts`, `test-data/products.ts` (tạo mới); `fixtures/data.fixture.ts`, `pages/InventoryPage.ts`, `README.md` (sửa)
- **Vấn đề / chỉnh sửa lại:**
  - Chưa tạo `tests/inventory.spec.ts` theo yêu cầu.
  - Thẻ sản phẩm, tên và giá dùng `getByTestId` vì là `div` không có role.
  - `isInCart()`, `getProductNames()`, `getProductPrices()` đọc ngay chứ không chờ, nên khi viết test cần assert bằng `expect.poll`.

### Bước 14 — Đưa toàn bộ locator của InventoryPage lên constructor
- **Ngày:** 2026-12-12
- **Yêu cầu của mình (prompt):** Không khai báo locator trong method. Khai báo hết ở constructor, method chỉ gọi lại.
- **Claude đã làm:** Chuyển `productCard`, `addToCartButton`, `removeButton` thành thuộc tính `private readonly` khởi tạo ở constructor. Vì phụ thuộc tên sản phẩm nên chúng là hàm nhận `productName` và trả về `Locator`. Kiểm tra lại trên cả 3 project bằng test tạm (đã xoá).
- **File thay đổi:** `pages/InventoryPage.ts`, `README.md` (sửa)
- **Vấn đề / chỉnh sửa lại:** Ở Bước 13 Claude đã khai báo locator trong method, sai quy ước mục 4 của CLAUDE.md.

### Bước 15 — Tạo CartPage
- **Ngày:** 2026-12-12
- **Yêu cầu của mình (prompt):** Tạo CartPage theo kế hoạch đã trình bày.
- **Claude đã làm:** Tạo `CartPage` (path `/cart.html`, dùng chung `HeaderComponent`) với `removeProduct()`, `continueShopping()`, `checkout()`, `getProductNames()`, `getProductPrices()`. Thêm fixture `cartPage`. Kiểm tra mọi method trên cả 3 project bằng test tạm (đã xoá): pass hết. 16 test có sẵn vẫn pass.
- **File thay đổi:** `pages/CartPage.ts` (tạo mới); `fixtures/pages.fixture.ts`, `README.md` (sửa)
- **Vấn đề / chỉnh sửa lại:**
  - Chưa viết test case cho trang Cart.
  - Giỏ trống vẫn bấm được Checkout trên site, cần lưu ý khi viết test.

### Bước 16 — 3 trang Checkout và ProductListComponent
- **Ngày:** 2026-12-12
- **Yêu cầu của mình (prompt):** Lên kế hoạch cho cả 3 trang Checkout rồi triển khai theo kế hoạch.
- **Claude đã làm:**
  - Tạo `CheckoutInformationPage` (step one), `CheckoutOverviewPage` (step two), `CheckoutCompletePage` và fixture cho từng trang.
  - Tạo model `CheckoutInfo`, data `test-data/checkoutInfo.ts`, fixture `checkoutInfo` và nhóm `errorMessages.checkout`.
  - Tách `ProductListComponent` dùng chung cho Inventory, Cart, Overview. `getProductNames()`/`getProductPrices()` đổi thành `productList.getNames()`/`productList.getPrices()`.
  - Kiểm tra trên cả 3 project bằng 2 test tạm (đã xoá), gồm cả phần Inventory và Cart sau khi sửa: pass hết. 16 test có sẵn vẫn pass.
- **File thay đổi:** `pages/CheckoutInformationPage.ts`, `pages/CheckoutOverviewPage.ts`, `pages/CheckoutCompletePage.ts`, `pages/components/ProductListComponent.ts`, `models/CheckoutInfo.ts`, `test-data/checkoutInfo.ts` (tạo mới); `pages/InventoryPage.ts`, `pages/CartPage.ts`, `test-data/errorMessages.ts`, `fixtures/pages.fixture.ts`, `fixtures/data.fixture.ts`, `README.md` (sửa)
- **Vấn đề / chỉnh sửa lại:**
  - Chưa viết test case cho Checkout.
  - Nút Cancel ở step one quay về Cart, ở step two lại về Inventory.
  - Chưa làm nút "Generate PDF order" ở trang Complete.

### Bước 17 — Truyền Product và User thay cho string
- **Ngày:** 2026-12-12
- **Yêu cầu của mình (prompt):** Đã có model và data sản phẩm thì method nên nhận `Product` thay vì `string` để tránh sai sót. Sửa luôn phần login.
- **Claude đã làm:**
  - `addToCart()`, `removeFromCart()`, `isInCart()`, `removeProduct()` và `ProductListComponent` nhận `product: Product`.
  - `login(username, password)` đổi thành `login(user: User)`. Thêm `userTypes.missingUsername` và `userTypes.missingPassword` cho 2 test bỏ trống.
  - Chạy lại: 16/16 test pass. Các method sản phẩm được kiểm tra trên cả 3 project bằng test tạm (đã xoá).
- **File thay đổi:** `pages/components/ProductListComponent.ts`, `pages/InventoryPage.ts`, `pages/CartPage.ts`, `pages/LoginPage.ts`, `test-data/userTypes.ts`, `tests/login.spec.ts`, `tests/auth.setup.ts`, `README.md` (sửa)
- **Vấn đề / chỉnh sửa lại:** Ở Bước 13 Claude dùng `productName: string`, dễ gõ sai mà không được báo lỗi.

### Bước 18 — Tách SortOption ra file riêng
- **Ngày:** 2026-12-12
- **Yêu cầu của mình (prompt):** `SortOption` nên nằm ở file riêng, không để chung với page.
- **Claude đã làm:** Chuyển type `SortOption` từ `InventoryPage.ts` sang `models/SortOption.ts`. `InventoryPage` import lại từ đó. Chạy lại: 16/16 test pass.
- **File thay đổi:** `models/SortOption.ts` (tạo mới); `pages/InventoryPage.ts`, `README.md` (sửa)
- **Vấn đề / chỉnh sửa lại:** Không có.

### Bước 19 — Tách data của SortOption khỏi model
- **Ngày:** 2026-12-12
- **Yêu cầu của mình (prompt):** Model chỉ để define, data phải truyền từ test-data.
- **Claude đã làm:** Đổi `SortOption` thành class chỉ có `label`. Chuyển 4 lựa chọn sắp xếp sang `test-data/sortOptions.ts` (`nameAsc`, `nameDesc`, `priceAsc`, `priceDesc`) và thêm fixture `sortOptions`. Kiểm tra cả 4 kiểu sắp xếp trên 3 project bằng test tạm (đã xoá): pass hết. 16 test có sẵn vẫn pass.
- **File thay đổi:** `test-data/sortOptions.ts` (tạo mới); `models/SortOption.ts`, `pages/InventoryPage.ts`, `fixtures/data.fixture.ts`, `README.md` (sửa)
- **Vấn đề / chỉnh sửa lại:** Ở Bước 18 Claude để luôn 4 nhãn sắp xếp trong model, sai cách tách model và data đã thống nhất ở Bước 8.

### Bước 20 — Thay ProductListComponent bằng InventoryItemDetail
- **Ngày:** 2026-12-12
- **Yêu cầu của mình (prompt):** Không dùng `ProductListComponent`. Dùng tên `InventoryItemDetail`, có locator và method riêng, đối xử như một page.
- **Claude đã làm:**
  - Tạo `InventoryItemDetail` với `addToCart()`, `removeFromCart()`, `isInCart()`, `getNames()`, `getPrices()` và fixture `inventoryItemDetail`. Dùng được ở Inventory, Cart, Overview.
  - Xoá `ProductListComponent`. Bỏ các method thêm/xoá sản phẩm khỏi `InventoryPage` và `CartPage`, mỗi trang chỉ giữ phần riêng của nó.
  - Tạo `utils/price.ts` với hàm `parsePrice()`, dùng chung cho `InventoryItemDetail` và `CheckoutOverviewPage`.
  - Kiểm tra cả luồng mua hàng trên 3 project bằng test tạm (đã xoá): pass hết. 16 test có sẵn vẫn pass.
- **File thay đổi:** `pages/InventoryItemDetail.ts`, `utils/price.ts` (tạo mới); `pages/InventoryPage.ts`, `pages/CartPage.ts`, `pages/CheckoutOverviewPage.ts`, `fixtures/pages.fixture.ts`, `CLAUDE.md`, `README.md` (sửa); `pages/components/ProductListComponent.ts` (xoá)
- **Vấn đề / chỉnh sửa lại:**
  - `InventoryItemDetail` là khối thông tin của một sản phẩm, không phải trang chi tiết sản phẩm (`/inventory-item.html`). Trang đó chưa có page object.
  - Class này không kế thừa `BasePage` vì xuất hiện ở nhiều URL, không có `path` riêng.

### Bước 21 — Tách removeFromCart thành utils
- **Ngày:** 2026-12-12
- **Yêu cầu của mình (prompt):** Tách logic xoá sản phẩm khỏi giỏ (dùng chung ở Inventory và Cart) thành utils.
- **Claude đã làm:**
  - Tạo `utils/cart.ts` với `removeFromCart(removeButton)`, nhận locator từ page truyền vào.
  - `InventoryPage` và `CartPage` tự khai báo `removeButton` và có method `removeFromCart(product)` gọi utils. Bỏ `removeFromCart()` khỏi `InventoryItemDetail`.
  - Sửa mô tả `utils/` trong CLAUDE.md.
  - Kiểm tra xoá ở cả 2 trang trên 3 project bằng test tạm (đã xoá): pass hết. 16 test có sẵn vẫn pass.
- **File thay đổi:** `utils/cart.ts` (tạo mới); `pages/InventoryPage.ts`, `pages/CartPage.ts`, `pages/InventoryItemDetail.ts`, `CLAUDE.md`, `README.md` (sửa)
- **Vấn đề / chỉnh sửa lại:** Locator nút "Remove" giờ khai báo ở 3 nơi: `InventoryPage`, `CartPage` và `InventoryItemDetail` (cho `isInCart()`). Site đổi nút này thì phải sửa cả 3.

### Bước 22 — Bỏ utils/cart.ts, mỗi trang tự có removeFromCart()
- **Ngày:** 2026-12-12
- **Yêu cầu của mình (prompt):** Không cần utils. Mỗi trang có chức năng xoá khỏi giỏ thì tự định nghĩa method riêng.
- **Claude đã làm:** Xoá `utils/cart.ts`. `removeFromCart(product)` trong `InventoryPage` và `CartPage` giờ tự bấm `removeButton` của trang đó. Trả lại mô tả `utils/` trong CLAUDE.md như trước Bước 21. Kiểm tra xoá ở cả 2 trang trên 3 project bằng test tạm (đã xoá): pass hết. 16 test có sẵn vẫn pass.
- **File thay đổi:** `pages/InventoryPage.ts`, `pages/CartPage.ts`, `CLAUDE.md`, `README.md` (sửa); `utils/cart.ts` (xoá)
- **Vấn đề / chỉnh sửa lại:** Đảo lại phần utils của Bước 21. Cách gọi trong test không đổi.

### Bước 23 — Tạo elementUtils
- **Ngày:** 2026-12-12
- **Yêu cầu của mình (prompt):** Viết element utils có method `clickRemoveButton` nhận locator của nút Remove, gọi nó trong các method `removeFromCart()`. Gộp luôn hàm xử lý giá vào đó.
- **Claude đã làm:** Tạo `utils/elementUtils.ts` gồm `clickRemoveButton(removeButton)` và `parsePrice(text)` (chuyển từ `utils/price.ts`). `removeFromCart()` ở `InventoryPage` và `CartPage` gọi `clickRemoveButton()`. Cập nhật mô tả `utils/` trong CLAUDE.md. Kiểm tra xoá sản phẩm và đọc giá trên 3 project bằng test tạm (đã xoá): pass hết. 16 test có sẵn vẫn pass.
- **File thay đổi:** `utils/elementUtils.ts` (tạo mới); `pages/InventoryPage.ts`, `pages/CartPage.ts`, `pages/InventoryItemDetail.ts`, `pages/CheckoutOverviewPage.ts`, `CLAUDE.md`, `README.md` (sửa); `utils/price.ts` (xoá)
- **Vấn đề / chỉnh sửa lại:** Mỗi trang vẫn giữ locator `removeButton` và method `removeFromCart()` riêng, chỉ thao tác bấm nút là dùng chung.

### Bước 24 — Chuyển addToCart() và isInCart() sang InventoryPage
- **Ngày:** 2026-12-12
- **Yêu cầu của mình (prompt):** Chuyển `addToCart()` và `isInCart()` từ `InventoryItemDetail` sang `InventoryPage`.
- **Claude đã làm:** Chuyển 2 method và locator liên quan. `InventoryItemDetail` chỉ còn `getNames()` và `getPrices()`, dùng chung cho Inventory, Cart, Overview. Kiểm tra trên 3 project bằng test tạm (đã xoá): pass hết. 16 test có sẵn vẫn pass.
- **File thay đổi:** `pages/InventoryPage.ts`, `pages/InventoryItemDetail.ts`, `README.md` (sửa)
- **Vấn đề / chỉnh sửa lại:** Locator nút "Remove" giờ chỉ còn ở 2 nơi: `InventoryPage` và `CartPage`.

### Bước 25 — Đưa getNames() và getPrices() vào elementUtils
- **Ngày:** 2026-12-12
- **Yêu cầu của mình (prompt):** Hàm lấy tên và giá cũng định nghĩa trong utils, giống `clickRemoveButton`.
- **Claude đã làm:** Thêm `getNames(names)` và `getPrices(prices)` vào `utils/elementUtils.ts`, nhận locator từ page. Hai method cùng tên trong `InventoryItemDetail` gọi qua utils. Kiểm tra ở Inventory và Cart trên 3 project bằng test tạm (đã xoá): pass hết. 16 test có sẵn vẫn pass.
- **File thay đổi:** `utils/elementUtils.ts`, `pages/InventoryItemDetail.ts`, `README.md` (sửa)
- **Vấn đề / chỉnh sửa lại:** Không có. Cách gọi trong test không đổi.

### Bước 26 — Test case cho trang Inventory
- **Ngày:** 2026-12-12
- **Yêu cầu của mình (prompt):** Giữ `InventoryItemDetail`, viết test cho trang Inventory.
- **Claude đã làm:** Viết `inventory.spec.ts` gồm 8 test: hiển thị đủ 6 sản phẩm đúng tên và giá, thêm 1 sản phẩm, thêm 2 sản phẩm, xoá sản phẩm, 4 kiểu sắp xếp. Chạy toàn bộ: 40/40 pass. Chạy lặp riêng file này 5 lần trên cả 3 project: không lần nào fail.
- **File thay đổi:** `tests/inventory.spec.ts` (tạo mới), `README.md` (sửa)
- **Vấn đề / chỉnh sửa lại:**
  - A → Z là thứ tự mặc định, nên test này đổi sang Z → A trước để chắc chắn việc sắp xếp có tác dụng.
  - Test sắp xếp giá chỉ so danh sách giá, vì có 2 sản phẩm cùng giá $15.99.

### Bước 27 — Xoá test Inventory, viết TC01 happy path
- **Ngày:** 2026-12-12
- **Yêu cầu của mình (prompt):** Xoá bộ test case, viết TC01 là luồng happy path: đặt 1 sản phẩm và đi hết luồng.
- **Claude đã làm:**
  - Viết TC01: thêm sản phẩm, kiểm tra giỏ, điền thông tin, xem lại đơn (đúng giá, tổng bằng tiền hàng cộng thuế), hoàn tất và kiểm tra giỏ trống. Chia thành 5 `test.step` để report dễ đọc.
  - Tạo `test-data/successMessages.ts` và fixture `successMessages` cho lời xác nhận đặt hàng.
  - Xoá `tests/inventory.spec.ts` (8 test của Bước 26).
  - Chạy toàn bộ: 19/19 pass. Chạy lặp TC01 3 lần trên cả 3 project: không lần nào fail.
- **File thay đổi:** `tests/tc01-checkout-happy-path.spec.ts`, `test-data/successMessages.ts` (tạo mới); `fixtures/data.fixture.ts`, `README.md` (sửa); `tests/inventory.spec.ts` (xoá)
- **Vấn đề / chỉnh sửa lại:**
  - Giữ lại `login.spec.ts`, chờ xác nhận có xoá luôn không.
  - TC01 dùng trạng thái đăng nhập từ setup project nên bắt đầu ở trang Inventory, không đi qua màn hình Login.

### Bước 28 — Thêm bước login vào TC01, xoá test login
- **Ngày:** 2026-12-12
- **Yêu cầu của mình (prompt):** Thêm bước login vào TC01 và xoá các test case login.
- **Claude đã làm:** TC01 bắt đầu từ trang Login với trạng thái chưa đăng nhập, gồm 6 bước. Xoá `tests/login.spec.ts` (5 test). Chạy toàn bộ: 4/4 pass. Chạy lặp TC01 3 lần trên cả 3 project: không lần nào fail.
- **File thay đổi:** `tests/tc01-checkout-happy-path.spec.ts`, `README.md` (sửa); `tests/login.spec.ts` (xoá)
- **Vấn đề / chỉnh sửa lại:**
  - Các trường hợp đăng nhập lỗi (user bị khoá, sai mật khẩu, bỏ trống) hiện không còn test nào kiểm tra. Data và method của chúng vẫn giữ.
  - Setup project vẫn chạy nhưng chưa có test nào dùng trạng thái đăng nhập sẵn. Giữ lại cho các test sau.

### Bước 29 — Thêm assert trước và sau khi add to cart trong TC01
- **Ngày:** 2026-12-12
- **Yêu cầu của mình (prompt):** Thêm bước assert trước khi add to cart và sau khi add to cart.
- **Claude đã làm:** Trước khi thêm: sản phẩm chưa có trong giỏ, badge là 0. Sau khi thêm: sản phẩm đã ở trong giỏ, badge là 1. Chạy toàn bộ: 4/4 pass.
- **File thay đổi:** `tests/tc01-checkout-happy-path.spec.ts`, `README.md` (sửa)
- **Vấn đề / chỉnh sửa lại:** Không có.

### Bước 30 — Assert tên và giá sản phẩm trước và sau khi add to cart
- **Ngày:** 2026-12-12
- **Yêu cầu của mình (prompt):** Kiểm tra thông tin sản phẩm trước và sau khi thêm vào giỏ giống nhau, không bị sai tên hoặc giá tiền.
- **Claude đã làm:**
  - Trước khi thêm: tên và giá trên trang Inventory khớp với test-data.
  - Sau khi thêm: tên và giá của mọi sản phẩm trên trang Inventory không đổi. Tên và giá trong giỏ khớp với sản phẩm đã chọn.
  - Trang Overview kiểm tra thêm giá (trước đó chỉ có tên).
  - Chạy lặp 3 lần trên cả 3 project: 10/10 pass. Chạy thử với `visual_user` (site cố tình hiện sai giá) bằng test tạm (đã xoá): test fail đúng ở chỗ so giá.
- **File thay đổi:** `tests/tc01-checkout-happy-path.spec.ts`, `README.md` (sửa)
- **Vấn đề / chỉnh sửa lại:** Không có.

### Bước 31 — Gom tên và giá thành object Product khi assert
- **Ngày:** 2026-12-12
- **Yêu cầu của mình (prompt):** `namesBefore` và `pricesBefore` nên truyền vào object rồi assert.
- **Claude đã làm:** Thêm `getProducts()` vào `InventoryItemDetail`, trả về danh sách `Product` đang hiển thị. TC01 so sánh cả object `Product` ở Inventory (trước và sau khi thêm), Cart và Overview, thay cho so tên và giá riêng. Chạy lặp 3 lần trên cả 3 project: 10/10 pass. Chạy thử với `visual_user` bằng test tạm (đã xoá): test vẫn bắt được giá sai.
- **File thay đổi:** `pages/InventoryItemDetail.ts`, `tests/tc01-checkout-happy-path.spec.ts`, `README.md` (sửa)
- **Vấn đề / chỉnh sửa lại:** Không có.

### Bước 32 — So sánh thông tin sản phẩm giữa Inventory và Cart
- **Ngày:** 2026-12-12
- **Yêu cầu của mình (prompt):** Lấy thông tin sản phẩm ngay trước khi bấm Add to cart, truyền vào object 1. Vào Cart lấy lại thông tin, truyền vào object 2 rồi assert. Không đi qua trang chi tiết.
- **Claude đã làm:**
  - `InventoryPage.addToCart()` đọc tên và giá trên thẻ sản phẩm, bấm nút, rồi trả về `Product`. Thêm `getProductInfo(product)`.
  - TC01 lưu kết quả vào `productInInventory`, so với danh sách đọc ở Cart (`productsInCart`) và ở Overview. Vẫn so object 1 với test-data.
  - Bỏ phần so cả 6 sản phẩm trước và sau khi thêm của Bước 31.
  - Chạy lặp 5 lần trên cả 3 project: 16/16 pass. Chạy thử với `visual_user` bằng test tạm (đã xoá), bỏ assert so với test-data: việc so 2 object tự bắt được giá khác nhau giữa Inventory và Cart.
- **File thay đổi:** `pages/InventoryPage.ts`, `tests/tc01-checkout-happy-path.spec.ts`, `README.md` (sửa)
- **Vấn đề / chỉnh sửa lại:** Claude đề xuất đi qua trang chi tiết sản phẩm, đã bỏ theo yêu cầu.

### Bước 33 — Không dùng test.step để trả về giá trị
- **Ngày:** 2026-12-12
- **Yêu cầu của mình (prompt):** Không dùng test case/step như một method trả về giá trị. Dùng một method trả về object rồi gán vào `productInInventory`.
- **Claude đã làm:** `productInInventory` lấy từ `inventoryPage.getProductInfo(product)`, gọi sau khi đăng nhập và trước khi bấm Add to cart. `addToCart()` trở lại chỉ bấm nút, không trả về gì. Chạy lặp 3 lần trên cả 3 project: 10/10 pass.
- **File thay đổi:** `pages/InventoryPage.ts`, `tests/tc01-checkout-happy-path.spec.ts`, `README.md` (sửa)
- **Vấn đề / chỉnh sửa lại:** Ở Bước 32 Claude cho `test.step` trả về dữ liệu, sai cách viết test.

### Bước 34 — expect chỉ dùng cho verify point
- **Ngày:** 2026-12-12
- **Yêu cầu của mình (prompt):** `expect` chỉ dùng cho verify point, không dùng làm điều kiện để chạy tiếp test case.
- **Claude đã làm:**
  - Thêm `waitForPageDisplayed()` vào `BasePage`: chờ đúng URL và phần tử đặc trưng của trang, quá 5 giây thì báo lỗi. `isPageDisplayed()` dùng lại method này.
  - TC01 và `auth.setup.ts` chờ trang bằng `waitForPageDisplayed()` thay cho `expect(await isPageDisplayed())`. Bỏ hẳn bước chờ ở trang điền thông tin vì `fill()` tự chờ.
  - Giữ `expect` ở các verify point: thông tin sản phẩm, trạng thái giỏ trước và sau khi thêm, tiền hàng, tổng tiền, trang đặt hàng thành công.
  - Chạy lặp 5 lần trên cả 3 project: 16/16 pass. Chạy thử với user bị khoá bằng test tạm (đã xoá): test dừng đúng ở bước Đăng nhập.
- **File thay đổi:** `pages/BasePage.ts`, `tests/tc01-checkout-happy-path.spec.ts`, `tests/auth.setup.ts`, `README.md` (sửa)
- **Vấn đề / chỉnh sửa lại:** Không có.

### Bước 35 — Bỏ kiểm tra trạng thái trước khi add to cart
- **Ngày:** 2026-12-12
- **Yêu cầu của mình (prompt):** Kiểm tra trạng thái không phải verify point.
- **Claude đã làm:** Bỏ 2 `expect` kiểm tra giỏ trống trước khi bấm Add to cart trong TC01. Giữ các `expect` kiểm tra kết quả sau khi bấm. Chạy lặp 3 lần trên cả 3 project: 10/10 pass.
- **File thay đổi:** `tests/tc01-checkout-happy-path.spec.ts`, `README.md` (sửa)
- **Vấn đề / chỉnh sửa lại:** Đảo lại phần "trước khi thêm" của Bước 29.

### Bước 36 — Inventory là expected, Cart là actual
- **Ngày:** 2026-12-12
- **Yêu cầu của mình (prompt):** Info ở Inventory là expected result, dùng để assert info lấy từ Cart (actual).
- **Claude đã làm:** Đổi tên `productInInventory` thành `expectedProduct`, `productsInCart` thành `actualProducts`. Bỏ `expect(productInInventory).toEqual(product)` vì dòng này dùng info ở Inventory làm actual. Chạy lặp 3 lần trên cả 3 project: 10/10 pass. Chạy thử với `visual_user` bằng test tạm (đã xoá): test fail đúng ở bước Cart.
- **File thay đổi:** `tests/tc01-checkout-happy-path.spec.ts`, `README.md` (sửa)
- **Vấn đề / chỉnh sửa lại:** Giá trong test-data giờ chỉ còn được so ở bước Overview (`itemTotal`).

### Bước 37 — TC02 đặt nhiều sản phẩm
- **Ngày:** 2026-12-12
- **Yêu cầu của mình (prompt):** Viết TC02: thêm 3 sản phẩm, xoá 1 sản phẩm ở giỏ, kiểm tra tổng tiền của 2 sản phẩm còn lại.
- **Claude đã làm:** Viết TC02 gồm 5 bước, đi tới khi đặt hàng xong. Info ở Inventory là expected, info ở Cart và Overview là actual. Tiền hàng so với tổng giá trong test-data. Chạy toàn bộ: 7/7 pass. Chạy lặp TC02 5 lần trên cả 3 project: 16/16 pass. Chạy thử bản bỏ bước xoá bằng test tạm (đã xoá): test fail đúng ở bước giỏ hàng.
- **File thay đổi:** `tests/tc02-checkout-multiple-products.spec.ts` (tạo mới), `README.md` (sửa)
- **Vấn đề / chỉnh sửa lại:** TC02 dùng trạng thái đăng nhập sẵn từ setup project, không đi qua màn hình Login như TC01.

### Bước 38 — Tạo model Message
- **Ngày:** 2026-12-12
- **Yêu cầu của mình (prompt):** Đã có `successMessages` trong test-data thì nên define model `Message` rồi truyền data vào.
- **Claude đã làm:** Tạo class `Message` (thuộc tính `text`). `successMessages` và `errorMessages` tạo data bằng `new Message(...)`. TC01 và TC02 đọc nội dung qua `.text`. Chạy toàn bộ: 7/7 pass.
- **File thay đổi:** `models/Message.ts` (tạo mới); `test-data/successMessages.ts`, `test-data/errorMessages.ts`, `tests/tc01-checkout-happy-path.spec.ts`, `tests/tc02-checkout-multiple-products.spec.ts`, `README.md` (sửa)
- **Vấn đề / chỉnh sửa lại:** Áp dụng luôn cho `errorMessages` để đồng nhất.

### Bước 39 — addMultipleProducts(quantity)
- **Ngày:** 2026-12-12
- **Yêu cầu của mình (prompt):** Tạo một hàm thêm nhiều sản phẩm và truyền số lượng vào, không gọi lặp lại `addToCart()` 3 lần.
- **Claude đã làm:** Thêm `addMultipleProducts(quantity)` vào `InventoryPage`: thêm N sản phẩm đầu tiên đang hiển thị, tìm theo vị trí bằng `nth()`. TC02 đọc N sản phẩm đó ở Inventory làm expected, xoá sản phẩm đầu tiên ở giỏ, tính tiền hàng mong đợi từ các sản phẩm còn lại. Chạy lặp 5 lần trên cả 3 project: 31/31 pass. Thử với số lượng 5 bằng test tạm (đã xoá): pass.
- **File thay đổi:** `pages/InventoryPage.ts`, `tests/tc02-checkout-multiple-products.spec.ts`, `README.md` (sửa)
- **Vấn đề / chỉnh sửa lại:**
  - Không được đổi thứ tự sắp xếp giữa lúc đọc danh sách và lúc gọi `addMultipleProducts()`, vì hàm chọn theo vị trí.
  - TC02 giờ so giá với trang Inventory, không còn so với test-data. TC01 vẫn so tiền hàng với test-data.

### Bước 40 — TC01 kiểm tra số lượng sản phẩm
- **Ngày:** 2026-12-12
- **Yêu cầu của mình (prompt):** TC01 cần so sánh số lượng là 1, tương ứng với 1 lần bấm Add to cart.
- **Claude đã làm:** Thêm `getProductQuantity(product)` vào `CartPage`, đọc cột QTY của sản phẩm trong giỏ. TC01 có biến `quantity = 1`, dùng để verify badge và QTY trong giỏ. Chạy lặp 3 lần trên cả 3 project: 19/19 pass. Chạy thử với số lượng mong đợi là 2 bằng test tạm (đã xoá): test fail đúng ở chỗ so QTY.
- **File thay đổi:** `pages/CartPage.ts`, `tests/tc01-checkout-happy-path.spec.ts`, `README.md` (sửa)
- **Vấn đề / chỉnh sửa lại:** Trước đó TC01 chỉ kiểm tra badge.

### Bước 41 — Đưa việc đọc số lượng vào elementUtils
- **Ngày:** 2026-12-12
- **Yêu cầu của mình (prompt):** Phần kiểm tra số lượng nên define ở utils rồi gọi ở từng page.
- **Claude đã làm:** Thêm `getQuantity(quantity)` vào `elementUtils`, nhận locator từ page. `CartPage` và `CheckoutOverviewPage` đều có `getProductQuantity(product)` gọi qua hàm này. TC01 kiểm tra thêm QTY ở trang Overview. Chạy lặp 3 lần trên cả 3 project: 19/19 pass.
- **File thay đổi:** `utils/elementUtils.ts`, `pages/CartPage.ts`, `pages/CheckoutOverviewPage.ts`, `tests/tc01-checkout-happy-path.spec.ts`, `README.md` (sửa)
- **Vấn đề / chỉnh sửa lại:** Utils chỉ đọc số lượng, `expect` vẫn nằm trong test.

### Bước 42 — Chia test thành functional và regression
- **Ngày:** 2026-12-12
- **Yêu cầu của mình (prompt):** Chia test thành functional testing (login hoặc tương tự) và regression test cho TC01, TC02.
- **Claude đã làm:**
  - Chuyển TC01, TC02 vào `tests/regression/`, chỉ sửa đường dẫn import.
  - Viết `tests/functional/login.spec.ts` gồm 5 test: đăng nhập thành công, user bị khoá, sai username và mật khẩu, bỏ trống username, bỏ trống password.
  - Cập nhật cấu trúc thư mục trong CLAUDE.md, thêm lệnh chạy từng nhóm vào CLAUDE.md và README.md.
  - Chạy toàn bộ: 22/22 pass.
- **File thay đổi:** `tests/functional/login.spec.ts` (tạo mới); `tests/regression/tc01-checkout-happy-path.spec.ts`, `tests/regression/tc02-checkout-multiple-products.spec.ts` (chuyển thư mục, sửa import); `CLAUDE.md`, `README.md` (sửa)
- **Vấn đề / chỉnh sửa lại:** Viết lại các trường hợp đăng nhập lỗi đã xoá ở Bước 28.

### Bước 43 — Sửa lỗi chập chờn của form checkout, thêm 15 functional test
- **Ngày:** 2026-12-12
- **Yêu cầu của mình (prompt):** Kiểm tra thêm các function cần test để tăng coverage, viết 15 test nhóm 1 (page và data đã có sẵn).
- **Claude đã làm:**
  - Thêm 15 test vào `tests/functional/`: checkout information (5), inventory (6), cart (1), checkout overview (1), checkout complete (1), login (1).
  - Thêm `isErrorDisplayed()` vào `LoginPage` và `CheckoutInformationPage` cho test đóng thông báo lỗi.
  - Sửa lỗi chập chờn: `fillInformation()` click vào ô First Name trước khi điền.
  - Chạy toàn bộ: 67/67 pass. Chạy lặp regression 100 lần trên mobile-ios: 201/201 pass. Chạy lặp functional 10 lần trên cả 3 project: 601/601 pass.
- **File thay đổi:** `tests/functional/checkout-information.spec.ts`, `tests/functional/inventory.spec.ts`, `tests/functional/cart.spec.ts`, `tests/functional/checkout-overview.spec.ts`, `tests/functional/checkout-complete.spec.ts` (tạo mới); `tests/functional/login.spec.ts`, `pages/LoginPage.ts`, `pages/CheckoutInformationPage.ts`, `README.md` (sửa)
- **Vấn đề / chỉnh sửa lại:**
  - Sau Bước 42, chạy lặp thấy TC02 thỉnh thoảng fail trên mobile-ios. Nguyên nhân: trên WebKit, ô First Name đôi khi bị trống ngay sau `fill()` đầu tiên khi vừa chuyển trang (22/300 lần, Chromium 0/200). Click trước khi điền: 0/300 lần.
  - Claude ban đầu đoán do thiếu bước chờ trang, nhưng thử thì không hết lỗi nên đã bỏ.

### Bước 44 — Khởi tạo git repo
- **Ngày:** 2026-12-12
- **Yêu cầu của mình (prompt):** Tạo repo để push lên.
- **Claude đã làm:** Khởi tạo git với nhánh `main` và tạo commit đầu tiên. Đã kiểm tra `.gitignore` loại `node_modules/`, report và trạng thái đăng nhập trong `playwright/.auth/`.
- **File thay đổi:** `README.md` (sửa)
- **Vấn đề / chỉnh sửa lại:** Máy chưa có GitHub CLI nên cần tạo repo trên GitHub bằng tay rồi mới push.

### Bước 45 — README tiếng Anh, tách log ra file riêng
- **Ngày:** 2026-12-12
- **Yêu cầu của mình (prompt):** Viết lại README bằng tiếng Anh, ngắn gọn cho recruiter. Chuyển toàn bộ log sang file riêng. Kiểm tra GitHub Actions pass rồi gắn badge lên đầu README.
- **Claude đã làm:**
  - Chuyển 44 bước log từ README.md sang `docs/vibe-coding-log.md`, giữ nguyên nội dung.
  - Viết lại README.md bằng tiếng Anh: giới thiệu, cấu trúc thư mục, cách chạy, AI-assisted workflow.
  - Kiểm tra lượt chạy GitHub Actions của commit mới nhất: pass. Gắn badge trạng thái của workflow, tự cập nhật theo kết quả thật.
  - Sửa mục 2 và cấu trúc thư mục trong CLAUDE.md để các bước sau ghi log vào file mới.
- **File thay đổi:** `docs/vibe-coding-log.md` (tạo mới); `README.md`, `CLAUDE.md` (sửa)
- **Vấn đề / chỉnh sửa lại:** Không có.

### Bước 46 — Mô tả rõ step và verify point trong TC01, TC02
- **Ngày:** 2026-12-12
- **Yêu cầu của mình (prompt):** Description của từng step nên nêu rõ step và VP, không ghi ngắn gọn.
- **Claude đã làm:** Viết lại mô tả của 11 `test.step` trong TC01 và TC02 theo dạng `Step N: thao tác | VP: điều cần kiểm tra`. Tên sản phẩm, số lượng và thông báo lấy từ biến trong test nên luôn khớp với data. Step chỉ có thao tác thì không ghi VP. Không đổi logic test. Chạy toàn bộ: 67/67 pass.
- **File thay đổi:** `tests/regression/tc01-checkout-happy-path.spec.ts`, `tests/regression/tc02-checkout-multiple-products.spec.ts`, `docs/vibe-coding-log.md` (sửa)
- **Vấn đề / chỉnh sửa lại:** Không có.

### Bước 47 — Tách chữ trong locator ra file JSON theo ngôn ngữ
- **Ngày:** 2026-12-12
- **Yêu cầu của mình (prompt):** Truyền locator bằng JSON để dự trù web có nhiều ngôn ngữ.
- **Claude đã làm:**
  - Tạo `locales/en.json` chứa chữ hiển thị dùng trong locator, và `locales/index.ts` khai báo các ngôn ngữ. Thiếu key ở một ngôn ngữ thì TypeScript báo lỗi.
  - Tạo `fixtures/locale.fixture.ts` với option `language` (mặc định `en`) và fixture `text`. Các page và `HeaderComponent` nhận `text` qua constructor.
  - Thêm `startsWith()` vào `elementUtils` thay cho các regex viết cứng như `/^Total:/`.
  - Chạy toàn bộ: 67/67 pass. Giả lập Saucedemo tiếng Việt bằng file tạm (đã xoá): TC01 pass trên cả 3 project khi chọn `vi`, và fail khi để `en`.
- **File thay đổi:** `locales/en.json`, `locales/index.ts`, `fixtures/locale.fixture.ts` (tạo mới); `fixtures/pages.fixture.ts`, 6 page trong `pages/`, `pages/components/HeaderComponent.ts`, `utils/elementUtils.ts`, `tsconfig.json`, `CLAUDE.md`, `README.md` (sửa)
- **Vấn đề / chỉnh sửa lại:**
  - Chỉ đưa chữ vào JSON, không đưa cả locator, để locator vẫn nằm trong page class.
  - Chữ trong `test-data/` (thông báo, nhãn sắp xếp, tên sản phẩm) chưa tách theo ngôn ngữ.
