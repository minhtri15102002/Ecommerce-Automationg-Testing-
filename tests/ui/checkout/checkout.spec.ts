import { UK_ADDRESS, VIETNAM } from '@data/addresses.data';
import { CHECKOUT_INVALID_EMAIL, ORDER_TOTAL_LINES, SPECIAL_COMMENT } from '@data/checkout.data';
import { PRODUCTS } from '@data/products.data';
import { buildUser } from '@data/users.data';
import { test } from '@pages/base-page';
import { knownBug } from '@utilities/known-bug';

test.describe('Checkout', { tag: ['@regression', '@checkout'] }, () => {
  test.describe('guest', () => {
    test.beforeEach(async ({ productPage, checkoutPage }) => {
      await productPage.addToCart(PRODUCTS.nikonD300);
      await checkoutPage.open();
    });

    test(
      'CK-01: should place an order as a guest',
      { tag: ['@smoke', '@TC_CHK_001', '@creates-order'] },
      async ({ checkoutPage, cartPage }) => {
        await checkoutPage.submitGuest(buildUser(), UK_ADDRESS);
        await checkoutPage.chooseShippingAndPayment();
        await checkoutPage.confirmOrder();
        await checkoutPage.verifyOrderPlaced();
        await cartPage.open();
        await cartPage.verifyEmpty();
      },
    );

    test(
      'CK-03: should register an account during checkout',
      { tag: ['@TC_CHK_003', '@creates-order'] },
      async ({ checkoutPage, loginPage, accountPage }) => {
        const user = buildUser();
        await checkoutPage.submitNewAccount(user, UK_ADDRESS);
        await checkoutPage.chooseShippingAndPayment();
        await checkoutPage.confirmOrder();
        await checkoutPage.verifyOrderPlaced();
        await loginPage.open();
        await loginPage.login(user);
        await accountPage.verifyAccountPageDisplayed();
      },
    );

    test(
      'CK-04: should include shipping and taxes in the total',
      { tag: '@TC_CHK_004' },
      async ({ checkoutPage }) => {
        await checkoutPage.submitGuest(buildUser(), UK_ADDRESS);
        await checkoutPage.chooseShippingAndPayment();
        await checkoutPage.verifyTotals(ORDER_TOTAL_LINES);
      },
    );

    test(
      'CK-05: should update the regions when the country changes',
      { tag: '@TC_CHK_005' },
      async ({ checkoutPage }) => {
        await checkoutPage.chooseCountry(VIETNAM.country);
        await checkoutPage.verifyRegionAvailable(VIETNAM.region);
      },
    );

    test(
      'CK-07: should show an error for every empty required field',
      { tag: '@TC_CHK_007' },
      async ({ checkoutPage }) => {
        await checkoutPage.chooseGuest();
        await checkoutPage.submitCustomer();
        await checkoutPage.verifyRequiredErrors();
      },
    );

    test(
      'CK-08: should reject a malformed email',
      { tag: '@TC_CHK_008' },
      async ({ checkoutPage }) => {
        await checkoutPage.chooseGuest();
        await checkoutPage.fillCustomer({ ...buildUser(), email: CHECKOUT_INVALID_EMAIL });
        await checkoutPage.fillAddress(UK_ADDRESS);
        await checkoutPage.submitCustomer();
        await checkoutPage.verifyEmailError();
      },
    );

    test(
      'CK-09: should not confirm without shipping and payment methods',
      { tag: '@TC_CHK_009' },
      async ({ checkoutPage }) => {
        await checkoutPage.submitGuest(buildUser(), UK_ADDRESS);
        await checkoutPage.verifyConfirmDisabled();
      },
    );

    test(
      'CK-11: should show an error when the network is lost and allow a retry',
      {
        tag: ['@TC_CHK_011', '@creates-order'],
      },
      async ({ checkoutPage, commonPage }) => {
        await checkoutPage.submitGuest(buildUser(), UK_ADDRESS);
        await checkoutPage.chooseShippingAndPayment();
        await commonPage.setOffline(true);
        await checkoutPage.confirmOrder();
        knownBug('No error is shown when the request fails');
        await checkoutPage.verifyConfirmationError();
        await commonPage.setOffline(false);
        await checkoutPage.confirmOrder();
        await checkoutPage.verifyOrderPlaced();
      },
    );
  });

  test.describe('logged in', () => {
    test.beforeEach(
      async ({ loginPage, accountPage, addressBookPage, productPage, checkoutPage, newUser }) => {
        await loginPage.open();
        await loginPage.login(newUser);
        await accountPage.verifyAccountPageDisplayed();
        await accountPage.openAddressBook();
        await addressBookPage.addAddress(UK_ADDRESS);
        await productPage.addToCart(PRODUCTS.nikonD300);
        await checkoutPage.open();
        await checkoutPage.chooseExistingAddress(UK_ADDRESS);
        await checkoutPage.chooseShippingAndPayment();
      },
    );

    test(
      'CK-02: should place an order and list it in Order History',
      { tag: ['@smoke', '@TC_CHK_002', '@creates-order'] },
      async ({ checkoutPage, loginPage, accountPage, orderHistoryPage, newUser }) => {
        await checkoutPage.confirmOrder();
        await checkoutPage.verifyOrderPlaced();
        await loginPage.open();
        await loginPage.login(newUser);
        await accountPage.verifyAccountPageDisplayed();
        await accountPage.openOrderHistory();
        await orderHistoryPage.verifyOrderCount(1);
      },
    );

    test(
      'CK-10: should create one order when Confirm is double clicked',
      { tag: ['@TC_CHK_010', '@creates-order'] },
      async ({ checkoutPage, loginPage, accountPage, orderHistoryPage, newUser }) => {
        await checkoutPage.confirmOrderWithDoubleClick();
        await checkoutPage.verifyOrderPlaced();
        await loginPage.open();
        await loginPage.login(newUser);
        await accountPage.verifyAccountPageDisplayed();
        await accountPage.openOrderHistory();
        await orderHistoryPage.verifyOrderCount(1);
      },
    );

    test(
      'CK-13: should save a long comment with special characters',
      {
        tag: ['@TC_CHK_013', '@creates-order'],
      },
      async ({ checkoutPage, loginPage, accountPage, orderHistoryPage, newUser }) => {
        await checkoutPage.fillComment(SPECIAL_COMMENT);
        await checkoutPage.confirmOrder();
        await checkoutPage.verifyOrderPlaced();
        await loginPage.open();
        await loginPage.login(newUser);
        await accountPage.verifyAccountPageDisplayed();
        await accountPage.openOrderHistory();
        await orderHistoryPage.viewLatestOrder();
        await orderHistoryPage.verifyComment(SPECIAL_COMMENT);
      },
    );
  });

  test(
    'CK-06: should return to the cart when it is empty',
    { tag: '@TC_CHK_006' },
    async ({ checkoutPage, cartPage }) => {
      await checkoutPage.open();
      await cartPage.verifyCartPageDisplayed();
      await cartPage.verifyEmpty();
    },
  );

  test(
    'CK-12: should return to the cart when a product is out of stock',
    { tag: '@TC_CHK_012' },
    async ({ productPage, checkoutPage, cartPage }) => {
      await productPage.addToCart(PRODUCTS.macBookAir);
      await checkoutPage.open();
      await cartPage.verifyCartPageDisplayed();
      await cartPage.verifyQuantity(PRODUCTS.macBookAir, 1);
    },
  );
});
