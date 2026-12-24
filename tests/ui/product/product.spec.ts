import {
  HTC_DETAILS,
  INVALID_QUANTITIES,
  NON_NUMERIC_PRODUCT_ID,
  PRODUCTS,
  QUANTITY_OVER_STOCK,
  UNKNOWN_PRODUCT_ID,
} from '@data/products.data';
import { test } from '@pages/base-page';
import { knownBug } from '@utilities/known-bug';

test.describe('Product page', { tag: ['@regression', '@product'] }, () => {
  test(
    'PD-01: should display the product details',
    { tag: ['@smoke', '@TC_PDP_001'] },
    async ({ productPage, commonPage }) => {
      await productPage.open(PRODUCTS.htcTouchHd);
      await commonPage.verifyHeading(PRODUCTS.htcTouchHd.name);
      await productPage.verifyDetails(Object.values(HTC_DETAILS));
    },
  );

  test(
    'PD-02: should browse and close the enlarged images',
    { tag: '@TC_PDP_002' },
    async ({ productPage }) => {
      await productPage.open(PRODUCTS.htcTouchHd);
      await productPage.openMainImage();
      await productPage.verifyImagePosition(1);
      await productPage.showNextImage();
      await productPage.verifyImagePosition(2);
      await productPage.closeImage();
      await productPage.verifyImageViewerClosed();
    },
  );

  test(
    'PD-03: should add one product to the cart by default',
    { tag: ['@smoke', '@TC_PDP_003'] },
    async ({ productPage, cartPage }) => {
      await productPage.open(PRODUCTS.htcTouchHd);
      await productPage.clickAddToCart();
      await productPage.verifyAddedToCart(PRODUCTS.htcTouchHd);
      await cartPage.open();
      await cartPage.verifyQuantity(PRODUCTS.htcTouchHd, 1);
    },
  );

  test(
    'PD-04: should add several units to the cart',
    { tag: '@TC_PDP_004' },
    async ({ productPage, cartPage }) => {
      await productPage.addToCart(PRODUCTS.nikonD300, 3);
      await cartPage.open();
      await cartPage.verifyQuantity(PRODUCTS.nikonD300, 3);
    },
  );

  test(
    'PD-05: should offer values for a required option',
    {
      tag: '@TC_PDP_005',
    },
    async ({ productPage }) => {
      await productPage.open(PRODUCTS.canonEos5d);
      knownBug('Size has no value, so the product cannot be bought');
      await productPage.verifySizeAvailable();
    },
  );

  test(
    'PD-06: should require the size option',
    { tag: '@TC_PDP_006' },
    async ({ productPage, cartPage }) => {
      await productPage.open(PRODUCTS.canonEos5d);
      await productPage.clickAddToCart();
      await productPage.verifySizeRequired();
      await cartPage.open();
      await cartPage.verifyEmpty();
    },
  );

  for (const { id, csvId, title, quantity } of INVALID_QUANTITIES) {
    test(
      `${id}: should reject ${title} quantity`,
      {
        tag: csvId,
      },
      async ({ productPage, cartPage }) => {
        await productPage.open(PRODUCTS.nikonD300);
        await productPage.submitQuantity(quantity);
        knownBug('Shows Success instead of a quantity error');
        await productPage.verifyQuantityRejected();
        await cartPage.open();
        await cartPage.verifyEmpty();
      },
    );
  }

  test(
    'PD-12: should warn and block checkout when quantity exceeds stock',
    { tag: '@TC_PDP_012' },
    async ({ productPage, cartPage, checkoutPage }) => {
      await productPage.open(PRODUCTS.ipodNano);
      await productPage.submitQuantity(QUANTITY_OVER_STOCK);
      await productPage.verifyAddedToCart(PRODUCTS.ipodNano);
      await cartPage.open();
      await cartPage.verifyOutOfStockWarning();
      await checkoutPage.open();
      await cartPage.verifyCartPageDisplayed();
    },
  );

  test(
    'PD-13: should block checkout for an out of stock product',
    { tag: '@TC_PDP_013' },
    async ({ productPage, cartPage, checkoutPage }) => {
      await productPage.addToCart(PRODUCTS.macBookAir);
      await checkoutPage.open();
      await cartPage.verifyCartPageDisplayed();
      await cartPage.verifyOutOfStockWarning();
    },
  );

  test(
    'PD-14: should show a 404 page for an unknown product',
    { tag: '@TC_PDP_014' },
    async ({ productPage, commonPage }) => {
      await productPage.openById(UNKNOWN_PRODUCT_ID);
      await commonPage.verifyNotFoundPage();
    },
  );

  test(
    'PD-15: should show a 404 page for a non-numeric product ID',
    {
      tag: '@TC_PDP_015',
    },
    async ({ productPage, commonPage }) => {
      await productPage.openById(NON_NUMERIC_PRODUCT_ID);
      knownBug('Shows a PHP error with server paths and backtrace');
      await commonPage.verifyNotFoundPage();
    },
  );

  test(
    'PD-16: should use the product name as the page title',
    { tag: '@TC_PDP_016' },
    async ({ productPage, commonPage }) => {
      await productPage.open(PRODUCTS.canonEos5d);
      knownBug('Page title is "sdf"');
      await commonPage.verifyPageTitle(PRODUCTS.canonEos5d.name);
    },
  );
});
