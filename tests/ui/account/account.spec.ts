import { MISMATCHED_PASSWORD, NEW_FIRST_NAME, NEW_PASSWORD } from '@data/account.data';
import { UK_ADDRESS } from '@data/addresses.data';
import { PRODUCTS } from '@data/products.data';
import { test } from '@pages/base-page';

test.describe('My account', { tag: ['@regression', '@account'] }, () => {
  test.beforeEach(async ({ loginPage, accountPage, newUser }) => {
    await loginPage.open();
    await loginPage.login(newUser);
    await accountPage.verifyAccountPageDisplayed();
  });

  test(
    'AC-01: should update the personal details',
    { tag: ['@smoke', '@TC_ACC_001'] },
    async ({ accountPage }) => {
      await accountPage.openEditAccount();
      await accountPage.changeFirstName(NEW_FIRST_NAME);
      await accountPage.verifyAccountUpdated();
      await accountPage.openEditAccount();
      await accountPage.verifyFirstName(NEW_FIRST_NAME);
    },
  );

  test(
    'AC-02: should replace the old password with the new one',
    { tag: '@TC_ACC_002' },
    async ({ accountPage, loginPage, newUser }) => {
      await accountPage.changePassword(NEW_PASSWORD);
      await accountPage.verifyPasswordUpdated();
      await accountPage.logout();
      await accountPage.verifyLoggedOut();
      await loginPage.open();
      await loginPage.login(newUser);
      await loginPage.verifyLoginError();
      await loginPage.login({ email: newUser.email, password: NEW_PASSWORD });
      await accountPage.verifyAccountPageDisplayed();
    },
  );

  test(
    'AC-03: should reject a password confirmation that does not match',
    { tag: '@TC_ACC_003' },
    async ({ accountPage }) => {
      await accountPage.changePassword(NEW_PASSWORD, MISMATCHED_PASSWORD);
      await accountPage.verifyPasswordMismatch();
    },
  );

  test(
    'AC-04: should add an address',
    { tag: '@TC_ACC_004' },
    async ({ accountPage, addressBookPage }) => {
      await accountPage.openAddressBook();
      await addressBookPage.addAddress(UK_ADDRESS);
    },
  );

  test(
    'AC-05: should require Address 1 and City',
    { tag: '@TC_ACC_005' },
    async ({ accountPage, addressBookPage }) => {
      await accountPage.openAddressBook();
      await addressBookPage.openNewAddress();
      await addressBookPage.fillAddress({ ...UK_ADDRESS, address1: '', city: '' });
      await addressBookPage.save();
      await addressBookPage.verifyAddressAndCityRequired();
    },
  );

  test(
    'AC-06: should not show an order of another customer',
    { tag: ['@TC_ACC_006', '@creates-order'] },
    async ({
      accountPage,
      addressBookPage,
      productPage,
      checkoutPage,
      loginPage,
      orderHistoryPage,
      commonPage,
      newUser,
      registeredUser,
    }) => {
      await accountPage.openAddressBook();
      await addressBookPage.addAddress(UK_ADDRESS);
      await productPage.addToCart(PRODUCTS.nikonD300);
      await checkoutPage.open();
      await checkoutPage.chooseExistingAddress(UK_ADDRESS);
      await checkoutPage.chooseShippingAndPayment();
      await checkoutPage.confirmOrder();
      await checkoutPage.verifyOrderPlaced();

      await loginPage.open();
      await loginPage.login(newUser);
      await accountPage.verifyAccountPageDisplayed();
      await accountPage.openOrderHistory();
      await orderHistoryPage.viewLatestOrder();
      const orderId = orderHistoryPage.getOrderId();
      await orderHistoryPage.verifyOrderDisplayed(orderId);

      await accountPage.logout();
      await accountPage.verifyLoggedOut();
      await loginPage.open();
      await loginPage.login(registeredUser);
      await accountPage.verifyAccountPageDisplayed();
      await orderHistoryPage.openOrderById(orderId);
      await commonPage.verifyNotFoundPage();
    },
  );
});
