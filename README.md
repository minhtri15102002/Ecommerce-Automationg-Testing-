# Ecommerce Automation Testing

Bộ kiểm thử UI tự động cho [LambdaTest Ecommerce Playground](https://ecommerce-playground.lambdatest.io/), viết bằng **Playwright + TypeScript** theo mô hình **Page Object Model (POM)**.

## Sản phẩm được kiểm thử

Ecommerce Playground là một cửa hàng trực tuyến demo công khai, chạy trên nền tảng OpenCart. Khách có thể tìm và xem sản phẩm, thêm vào giỏ, đăng ký tài khoản, đặt hàng, lưu wishlist và so sánh sản phẩm.

Bộ test tự động hóa danh sách 135 test case thủ công trong [TestCases_LambdaTest_Ecommerce.csv](TestCases_LambdaTest_Ecommerce.csv), cộng thêm một số case bổ sung. Tổng cộng có 146 test, chạy trên Chromium, Firefox và WebKit.

| Module | Mã test | Số test | Nội dung chính |
| --- | --- | --- | --- |
| [home](tests/ui/home/) | HP | 12 | Trang chủ, deal, logo thương hiệu |
| [navigation](tests/ui/navigation/) | NV | 7 | Mega Menu, AddOns, link footer |
| [search](tests/ui/search/) | SR | 13 | Tìm kiếm, từ khóa đặc biệt |
| [category](tests/ui/category/) | CT | 12 | Lọc, sắp xếp, phân trang |
| [product](tests/ui/product/) | PD | 16 | Chi tiết sản phẩm, số lượng, tùy chọn |
| [review](tests/ui/review/) | RV | 5 | Gửi đánh giá |
| [cart](tests/ui/cart/) | CA | 12 | Thêm, sửa, xóa, tính tiền |
| [coupon](tests/ui/coupon/) | CP | 7 | Mã giảm giá, ước tính phí giao hàng |
| [register](tests/ui/register/) | RG | 10 | Đăng ký tài khoản |
| [login](tests/ui/login/) | LG | 21 | Đăng nhập, đăng xuất, quên mật khẩu |
| [account](tests/ui/account/) | AC | 6 | Thông tin tài khoản, địa chỉ, đơn hàng |
| [wishlist](tests/ui/wishlist/) | WL | 6 | Wishlist và so sánh sản phẩm |
| [checkout](tests/ui/checkout/) | CK | 13 | Đặt hàng |
| [contact](tests/ui/contact/) | CN | 6 | Form liên hệ, newsletter |

Hai case phải kiểm tra bằng tay nên được bỏ qua khi chạy: **RV-05** (cần admin duyệt đánh giá) và **CP-04** (cần mã giảm giá còn hiệu lực).

## Cài đặt

Cần có Node.js (dự án đang dùng bản 26) và kết nối Internet.

```bash
git clone <repo-url>
cd <thư-mục-dự-án>
npm ci
npx playwright install
```

Không cần file `.env` hay tài khoản có sẵn: test tự đăng ký tài khoản mới khi chạy.

## Chạy test

> **Lưu ý:** test chạy trên site demo dùng chung. Mỗi lần chạy sẽ tạo tài khoản, đơn hàng (Cash On Delivery, không thanh toán thật), đánh giá và tin liên hệ giả.

| Mục đích | Lệnh |
| --- | --- |
| Toàn bộ test, cả 3 trình duyệt (khoảng 15 phút) | `npm test` |
| Chỉ test UI | `npm run test:ui` |
| Nhóm smoke | `npm run test:smoke` |
| Một trình duyệt | `npx playwright test --project=chromium` |
| Một module | `npx playwright test tests/ui/cart` |
| Một test theo mã | `npx playwright test -g "CA-04"` |
| Một test theo mã trong CSV | `npx playwright test --grep @TC_CART_001` |
| Xem trình duyệt khi chạy | `npx playwright test -g "CA-04" --headed` |
| Gỡ lỗi từng bước | `npx playwright test -g "CA-04" --debug` |
| Mở báo cáo HTML | `npm run report` |

Chạy mà không đặt đơn, gửi đánh giá hay liên hệ (vẫn có thể tạo tài khoản):

```bash
npx playwright test --grep-invert "@creates-order|@creates-data"
```

### Tag

| Tag | Ý nghĩa |
| --- | --- |
| `@smoke` | Các luồng quan trọng nhất |
| `@regression` | Toàn bộ kiểm thử hồi quy |
| `@cart`, `@checkout`, ... | Theo module |
| `@TC_...` | Mã test case tương ứng trong CSV |
| `@creates-order`, `@creates-data` | Test tạo đơn hàng, đánh giá hoặc tin liên hệ |

## Đọc kết quả

Một số test gặp bug có thật của site. Chúng được đánh dấu bằng `knownBug('mô tả bug')` ngay trước bước kiểm tra bị lỗi:

- **Bug vẫn còn:** test được tính là đạt (lỗi đúng như dự kiến). Mô tả bug nằm trong báo cáo HTML.
- **Bug đã được sửa:** test báo `Expected to fail, but passed`. Hãy xóa dòng `knownBug` trong test đó.

Liệt kê tất cả bug đã biết:

```bash
git grep --untracked -n -A 2 "knownBug(" -- tests
```

## Cấu trúc dự án

```text
├── tests/
│   ├── ui/<module>/      Test giao diện, mỗi module một thư mục
│   ├── api/              Dành cho test API (chưa có test)
│   └── data/             Dành cho test dữ liệu (chưa có test)
├── pages/
│   ├── ui/               Page object: thao tác và kiểm tra của từng trang
│   ├── base-page.ts      Fixture: page object, newUser, registeredUser
│   ├── common-page.ts    Thao tác dùng chung, header, menu, footer
│   └── assert-helper-page.ts
├── locators/             Locator của từng trang
├── data/                 Dữ liệu test (*.data.ts)
├── models/               Kiểu dữ liệu TypeScript
├── translations/         Chuỗi văn bản hiển thị trên giao diện
├── utilities/            Hằng số, route, assertion, logging, knownBug
└── playwright.config.ts
```

Luồng phụ thuộc: `tests → pages → locators`.

## Thêm test mới

1. Thêm locator vào `locators/<trang>-locators.ts`.
2. Thêm thao tác và hàm `verify...` vào `pages/ui/<trang>-page.ts`. Nếu là trang mới, khai báo fixture trong [pages/base-page.ts](pages/base-page.ts).
3. Đặt dữ liệu test vào `data/<module>.data.ts`.
4. Viết test trong `tests/ui/<module>/<module>.spec.ts`:

```ts
import { COUPONS } from '@data/cart.data';
import { Messages } from '@data/messages.data';
import { test } from '@pages/base-page';

test(
  'CP-02: should reject an unknown coupon',
  { tag: '@TC_CPN_002' },
  async ({ cartPage, commonPage }) => {
    await cartPage.applyCoupon(COUPONS.unknown);
    await commonPage.verifyErrorAlert(Messages.COUPON_INVALID);
  },
);
```

Quy ước:

- Tên test bắt đầu bằng mã module và số thứ tự, ví dụ `CP-02`. Nếu test có trong CSV, gắn thêm tag `@TC_...`.
- Không viết dữ liệu test trong file spec. Hằng số và route đặt trong [utilities/constants.ts](utilities/constants.ts).
- Không gọi `expect` trong `tests/` và page object; dùng các hàm `verify...` của page object. ESLint sẽ báo lỗi nếu vi phạm.
- Import giữa các thư mục bằng alias: `@pages`, `@locators`, `@data`, `@models`, `@utilities`, `@translations`.
- Dùng `newUser` khi test thay đổi tài khoản hoặc đặt hàng. `registeredUser` dùng chung cho nhiều test nên không được đổi email hay mật khẩu.

Có thể lấy nhanh locator bằng codegen:

```bash
npx playwright codegen https://ecommerce-playground.lambdatest.io/
```

Hướng dẫn chi tiết: [pom-generator.md](pom-generator.md) và [playwright-test-generator-prompt.md](playwright-test-generator-prompt.md).

## Kiểm tra code trước khi commit

```bash
npm run format
npm run typecheck
npm run linter
```

## Xử lý sự cố

| Hiện tượng | Cách xử lý |
| --- | --- |
| `Executable doesn't exist` | Chạy `npx playwright install` |
| Nhiều test hết thời gian chờ | Site demo có thể đang chậm. Giảm số test chạy song song: `npx playwright test --workers=2` |
| Không đăng nhập được sau nhiều lần sai | Site khóa tài khoản 1 giờ sau 5 lần sai. Dùng tài khoản khác |
