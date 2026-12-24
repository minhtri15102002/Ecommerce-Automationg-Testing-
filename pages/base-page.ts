import { Browser, test as base } from '@playwright/test';
import { buildUser } from '@data/users.data';
import { UserProfile } from '@models/user-profile';
import { CommonPage } from '@pages/common-page';
import { AccountPage } from '@pages/ui/account-page';
import { AddressBookPage } from '@pages/ui/address-book-page';
import { CartPage } from '@pages/ui/cart-page';
import { CheckoutPage } from '@pages/ui/checkout-page';
import { ComparePage } from '@pages/ui/compare-page';
import { ContactPage } from '@pages/ui/contact-page';
import { ForgottenPasswordPage } from '@pages/ui/forgotten-password-page';
import { HomePage } from '@pages/ui/home-page';
import { LoginPage } from '@pages/ui/login-page';
import { OrderHistoryPage } from '@pages/ui/order-history-page';
import { ProductPage } from '@pages/ui/product-page';
import { ProductListPage } from '@pages/ui/product-list-page';
import { RegisterPage } from '@pages/ui/register-page';
import { WishListPage } from '@pages/ui/wish-list-page';
import { Constants } from '@utilities/constants';

interface PageFixtures {
  commonPage: CommonPage;
  accountPage: AccountPage;
  addressBookPage: AddressBookPage;
  cartPage: CartPage;
  checkoutPage: CheckoutPage;
  comparePage: ComparePage;
  contactPage: ContactPage;
  forgottenPasswordPage: ForgottenPasswordPage;
  homePage: HomePage;
  loginPage: LoginPage;
  orderHistoryPage: OrderHistoryPage;
  productPage: ProductPage;
  productListPage: ProductListPage;
  registerPage: RegisterPage;
  wishListPage: WishListPage;
  /** Fresh account for tests that change, lock or order with it. */
  newUser: UserProfile;
}

interface WorkerFixtures {
  /** Account registered once per worker; tests must not change its credentials. */
  registeredUser: UserProfile;
}

async function registerUser(browser: Browser): Promise<UserProfile> {
  const user = buildUser();
  // Separate context: registering also logs the user in.
  const context = await browser.newContext({ baseURL: Constants.BASE_URL });
  const registerPage = new RegisterPage(await context.newPage());
  await registerPage.open();
  await registerPage.register(user);
  await context.close();
  return user;
}

/** Specs import `test` from here so page objects are injected as fixtures. */
export const test = base.extend<PageFixtures, WorkerFixtures>({
  commonPage: async ({ page }, use) => {
    await use(new CommonPage(page));
  },
  accountPage: async ({ page }, use) => {
    await use(new AccountPage(page));
  },
  addressBookPage: async ({ page }, use) => {
    await use(new AddressBookPage(page));
  },
  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },
  checkoutPage: async ({ page }, use) => {
    await use(new CheckoutPage(page));
  },
  comparePage: async ({ page }, use) => {
    await use(new ComparePage(page));
  },
  contactPage: async ({ page }, use) => {
    await use(new ContactPage(page));
  },
  forgottenPasswordPage: async ({ page }, use) => {
    await use(new ForgottenPasswordPage(page));
  },
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  orderHistoryPage: async ({ page }, use) => {
    await use(new OrderHistoryPage(page));
  },
  productPage: async ({ page }, use) => {
    await use(new ProductPage(page));
  },
  productListPage: async ({ page }, use) => {
    await use(new ProductListPage(page));
  },
  registerPage: async ({ page }, use) => {
    await use(new RegisterPage(page));
  },
  wishListPage: async ({ page }, use) => {
    await use(new WishListPage(page));
  },
  newUser: async ({ browser }, use) => {
    await use(await registerUser(browser));
  },
  registeredUser: [
    async ({ browser }, use) => {
      await use(await registerUser(browser));
    },
    { scope: 'worker' },
  ],
});
