import { UK_ADDRESS } from '@data/addresses.data';
import { COUPONS, FLAT_SHIPPING_RATE } from '@data/cart.data';
import { Messages } from '@data/messages.data';
import { PRODUCTS } from '@data/products.data';
import { test } from '@pages/base-page';
import { knownBug } from '@utilities/known-bug';

test.describe('Coupon and shipping estimate', { tag: ['@regression', '@coupon'] }, () => {
  test.beforeEach(async ({ productPage, cartPage }) => {
    await productPage.addToCart(PRODUCTS.nikonD300);
    await cartPage.open();
  });

  test(
    'CP-01: should accept the coupon advertised on the banner',
    {
      tag: '@TC_CPN_001',
    },
    async ({ cartPage, commonPage }) => {
      await cartPage.applyCoupon(COUPONS.advertised);
      knownBug('SAVE60 is advertised on every page but is invalid');
      await commonPage.verifySuccessAlert(Messages.COUPON_APPLIED);
    },
  );

  test(
    'CP-02: should reject an unknown coupon',
    { tag: '@TC_CPN_002' },
    async ({ cartPage, commonPage }) => {
      const total = await cartPage.getGrandTotal();
      await cartPage.applyCoupon(COUPONS.unknown);
      await commonPage.verifyErrorAlert(Messages.COUPON_INVALID);
      await cartPage.verifyGrandTotal(total);
    },
  );

  test(
    'CP-03: should reject an empty coupon',
    { tag: '@TC_CPN_003' },
    async ({ cartPage, commonPage }) => {
      const total = await cartPage.getGrandTotal();
      await cartPage.applyCoupon(COUPONS.empty);
      await commonPage.verifyErrorAlert(Messages.COUPON_INVALID);
      await cartPage.verifyGrandTotal(total);
    },
  );

  test.skip(
    'CP-04: should remove an applied coupon',
    {
      tag: '@TC_CPN_004',
      annotation: { type: 'manual', description: 'Needs a valid coupon issued by an admin' },
    },
    () => {},
  );

  test(
    'CP-05: should estimate the shipping cost',
    { tag: ['@smoke', '@TC_CPN_005'] },
    async ({ cartPage }) => {
      await cartPage.openEstimateShipping();
      await cartPage.chooseDestination(UK_ADDRESS);
      await cartPage.fillPostcode(UK_ADDRESS.postcode);
      await cartPage.getQuotes();
      await cartPage.verifyShippingRate(FLAT_SHIPPING_RATE);
    },
  );

  test('CP-06: should require a country', { tag: '@TC_CPN_006' }, async ({ cartPage }) => {
    await cartPage.openEstimateShipping();
    await cartPage.clearCountry();
    await cartPage.getQuotes();
    await cartPage.verifyCountryRequired();
  });

  test('CP-07: should require a post code', { tag: '@TC_CPN_007' }, async ({ cartPage }) => {
    await cartPage.openEstimateShipping();
    await cartPage.chooseDestination(UK_ADDRESS);
    await cartPage.getQuotes();
    await cartPage.verifyPostcodeRequired();
  });
});
