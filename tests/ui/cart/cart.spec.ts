import { PRODUCTS } from '@data/products.data';
import { test } from '@pages/base-page';
import { knownBug } from '@utilities/known-bug';
import { CartPage } from '@pages/ui/cart-page';

const { htcTouchHd, nikonD300 } = PRODUCTS;

test.describe('Shopping cart', { tag: ['@regression', '@cart'] }, () => {
  test('CA-01: should show an empty cart', { tag: '@TC_CART_001' }, async ({ cartPage }) => {
    await cartPage.open();
    await cartPage.verifyEmpty();
  });

  test(
    'CA-02: should update the cart badge',
    { tag: '@TC_CART_002' },
    async ({ productPage, commonPage }) => {
      await productPage.addToCart(htcTouchHd);
      await commonPage.reload();
      knownBug('Cart badge is always 0');
      await commonPage.verifyCartBadge(1);
    },
  );

  test(
    'CA-03: should merge the same product into one line',
    { tag: '@TC_CART_003' },
    async ({ productPage, cartPage }) => {
      await productPage.addToCart(nikonD300, 2);
      await productPage.addToCart(nikonD300, 1);
      await cartPage.open();
      await cartPage.verifyLineCount(1);
      await cartPage.verifyQuantity(nikonD300, 3);
    },
  );

  test(
    'CA-04: should update the quantity',
    { tag: ['@smoke', '@TC_CART_004'] },
    async ({ productPage, cartPage }) => {
      await productPage.addToCart(nikonD300);
      await cartPage.open();
      await cartPage.updateQuantity(nikonD300, 5);
      await cartPage.verifyUpdated();
      await cartPage.verifyQuantity(nikonD300, 5);
    },
  );

  test(
    'CA-05: should calculate the line total as unit price x quantity',
    {
      tag: '@TC_CART_005',
    },
    async ({ productPage, cartPage }) => {
      await productPage.addToCart(nikonD300, 3);
      await cartPage.open();
      knownBug('Eco Tax is added once per line, not per unit');
      await cartPage.verifyLineTotal(nikonD300);
    },
  );

  test(
    'CA-06: should have line totals that add up to the cart total',
    {
      tag: '@TC_CART_006',
    },
    async ({ productPage, cartPage }) => {
      await productPage.addToCart(htcTouchHd, 1);
      await productPage.addToCart(nikonD300, 2);
      await cartPage.open();
      knownBug('Lines add up to $340.00 but the total is $342.00');
      await cartPage.verifyLineTotalsMatchGrandTotal();
    },
  );

  test(
    'CA-07: should remove a product',
    { tag: ['@smoke', '@TC_CART_007'] },
    async ({ productPage, cartPage }) => {
      await productPage.addToCart(nikonD300);
      await cartPage.open();
      await cartPage.remove(nikonD300);
      await cartPage.verifyEmpty();
    },
  );

  test(
    'CA-08: should remove the product when quantity is set to zero',
    { tag: '@TC_CART_008' },
    async ({ productPage, cartPage }) => {
      await productPage.addToCart(nikonD300);
      await cartPage.open();
      await cartPage.updateQuantity(nikonD300, 0);
      await cartPage.verifyEmpty();
    },
  );

  test(
    'CA-09: should reject a negative quantity',
    {
      tag: '@TC_CART_009',
    },
    async ({ productPage, cartPage }) => {
      await productPage.addToCart(nikonD300, 2);
      await cartPage.open();
      await cartPage.updateQuantity(nikonD300, -3);
      knownBug('Product is removed without any error');
      await cartPage.verifyQuantityRejected();
    },
  );

  test(
    'CA-10: should keep the cart after reload and in a new tab',
    { tag: '@TC_CART_010' },
    async ({ context, productPage, cartPage, commonPage }) => {
      await productPage.addToCart(nikonD300);
      await cartPage.open();
      await commonPage.reload();
      await cartPage.verifyQuantity(nikonD300, 1);
      const cartInNewTab = new CartPage(await context.newPage());
      await cartInNewTab.open();
      await cartInNewTab.verifyQuantity(nikonD300, 1);
    },
  );

  test(
    'CA-11: should keep the guest cart after login',
    { tag: '@TC_CART_011' },
    async ({ productPage, cartPage, loginPage, accountPage, newUser }) => {
      await productPage.addToCart(nikonD300);
      await loginPage.open();
      await loginPage.login(newUser);
      await accountPage.verifyAccountPageDisplayed();
      await cartPage.open();
      await cartPage.verifyQuantity(nikonD300, 1);
    },
  );

  test(
    'CA-12: should stay in sync when edited in two tabs',
    { tag: '@TC_CART_012' },
    async ({ context, productPage, cartPage }) => {
      await productPage.addToCart(nikonD300);
      await cartPage.open();
      const cartInTabB = new CartPage(await context.newPage());
      await cartInTabB.open();
      await cartPage.remove(nikonD300);
      await cartPage.verifyEmpty();
      await cartInTabB.updateQuantity(nikonD300, 2);
      await cartInTabB.verifyEmpty();
    },
  );
});
