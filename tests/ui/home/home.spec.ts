import { BRAND, BRANDS, TRENDING_CATEGORIES } from '@data/navigation.data';
import { PRODUCTS } from '@data/products.data';
import { test } from '@pages/base-page';
import { knownBug } from '@utilities/known-bug';
import { Constants } from '@utilities/constants';

test.describe('Home page', { tag: ['@regression', '@home'] }, () => {
  test.beforeEach(async ({ homePage }) => {
    await homePage.open();
  });

  // TC_HOME_011 (cross-browser) is covered by running this case in every configured browser.
  test(
    'HP-01: should display the home page',
    { tag: ['@smoke', '@TC_HOME_001', '@TC_HOME_011'] },
    async ({ homePage, commonPage }) => {
      await homePage.openAndVerifyStatus();
      await homePage.verifyHomePageDisplayed();
      await commonPage.verifyHeaderDisplayed();
      await homePage.verifySectionsDisplayed();
    },
  );

  test('HP-02: should display the header links', { tag: '@smoke' }, async ({ commonPage }) => {
    await commonPage.verifyHeaderLinksDisplayed();
  });

  test(
    'HP-03: should search a product from the header',
    { tag: '@smoke' },
    async ({ commonPage, productListPage }) => {
      await commonPage.searchProduct(PRODUCTS.iPhone);
      await productListPage.verifySearchTitle(PRODUCTS.iPhone.name);
    },
  );

  test(
    'HP-04: should return to the home page from the logo',
    { tag: '@TC_HOME_002' },
    async ({ productPage, commonPage, homePage }) => {
      await productPage.open(PRODUCTS.htcTouchHd);
      await commonPage.clickLogo();
      await homePage.verifyHomePageDisplayed();
    },
  );

  test(
    'HP-05: should change the banner by dot and automatically',
    { tag: '@TC_HOME_003' },
    async ({ homePage }) => {
      for (const index of [1, 2, 0]) {
        await homePage.clickSlideDot(index);
        await homePage.verifyActiveSlide(index);
      }
      await homePage.leaveCarousel();
      await homePage.verifyActiveSlide(1);
    },
  );

  test(
    'HP-06: should open every trending category',
    { tag: '@TC_HOME_004' },
    async ({ homePage, commonPage }) => {
      for (const { link, expected } of TRENDING_CATEGORIES) {
        await homePage.open();
        await homePage.openTrendingCategory(link);
        await commonPage.verifyHeading(expected);
      }
    },
  );

  test(
    'HP-07: should count down in Deals of the Day',
    { tag: '@TC_HOME_005' },
    async ({ homePage }) => {
      await homePage.verifyCountdownDecreasing();
    },
  );

  test(
    'HP-08: should add a deal to the cart from the home page',
    {
      tag: '@TC_HOME_006',
    },
    async ({ homePage, cartPage }) => {
      await homePage.addDealToCart(PRODUCTS.htcTouchHd);
      await cartPage.open();
      knownBug('Add to Cart only opens the product page');
      await cartPage.verifyQuantity(PRODUCTS.htcTouchHd, 1);
    },
  );

  test(
    'HP-09: should show the same price as the product page',
    {
      tag: '@TC_HOME_007',
    },
    async ({ homePage, productPage }) => {
      knownBug('Home shows prices without tax and does not say so');
      for (const product of [PRODUCTS.htcTouchHd, PRODUCTS.iPhone]) {
        await homePage.open();
        const price = await homePage.getDealPrice(product);
        await productPage.open(product);
        await productPage.verifyPrice(price);
      }
    },
  );

  test(
    'HP-10: should load every brand logo',
    {
      tag: '@TC_HOME_008',
    },
    async ({ homePage }) => {
      knownBug('htc.png, hp.png and nikon.png do not load');
      await homePage.verifyBrandLogosLoaded(BRANDS);
    },
  );

  test(
    'HP-11: should open the brand page from its logo',
    {
      tag: '@TC_HOME_009',
    },
    async ({ homePage, commonPage }) => {
      await homePage.openBrand(BRAND);
      knownBug('Logo opens the list of all brands');
      await commonPage.verifyHeading(BRAND);
    },
  );

  test.describe('mobile', () => {
    test.use({ viewport: Constants.MOBILE_VIEWPORT });

    test(
      'HP-12: should fit a mobile screen',
      { tag: '@TC_HOME_010' },
      async ({ homePage, commonPage }) => {
        await commonPage.verifyHeaderDisplayed();
        await homePage.verifyNoHorizontalScroll();
      },
    );
  });
});
