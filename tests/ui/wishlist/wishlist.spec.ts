import { COMPARE_ATTRIBUTES, PRODUCTS } from '@data/products.data';
import { test } from '@pages/base-page';
import { knownBug } from '@utilities/known-bug';

const { htcTouchHd, nikonD300, ipodTouch, iPhone, iMac } = PRODUCTS;

test.describe('Wish list and comparison', { tag: ['@regression', '@wishlist'] }, () => {
  test.describe('logged in', () => {
    test.beforeEach(async ({ loginPage, accountPage, productPage, newUser }) => {
      await loginPage.open();
      await loginPage.login(newUser);
      await accountPage.verifyAccountPageDisplayed();
      await productPage.open(htcTouchHd);
      await productPage.addToWishList();
      await productPage.openWishListFromToast();
    });

    test(
      'WL-01: should add a product to the wish list',
      { tag: ['@smoke', '@TC_WISH_001'] },
      async ({ wishListPage }) => {
        await wishListPage.verifyProductListed(htcTouchHd);
      },
    );

    test(
      'WL-02: should remove a product from the wish list',
      {
        tag: '@TC_WISH_002',
      },
      async ({ wishListPage }) => {
        await wishListPage.remove(htcTouchHd);
        knownBug('The list is replaced by the login page');
        await wishListPage.verifyEmpty();
      },
    );
  });

  test('WL-03: should ask a guest to log in', { tag: '@TC_WISH_003' }, async ({ productPage }) => {
    await productPage.open(htcTouchHd);
    await productPage.addToWishList();
    await productPage.verifyWishListRequiresLogin(htcTouchHd);
  });

  test(
    'WL-04: should compare several products',
    { tag: '@TC_WISH_004' },
    async ({ productPage, comparePage }) => {
      await productPage.addToCompare(nikonD300, 1);
      await productPage.addToCompare(iPhone, 2);
      await comparePage.open();
      await comparePage.verifyProducts([nikonD300, iPhone]);
      await comparePage.verifyAttributes(COMPARE_ATTRIBUTES);
    },
  );

  test(
    'WL-05: should show an empty comparison',
    { tag: '@TC_WISH_005' },
    async ({ comparePage }) => {
      await comparePage.open();
      await comparePage.verifyEmpty();
    },
  );

  test(
    'WL-06: should tell the user when a fifth product replaces the first',
    {
      tag: '@TC_WISH_006',
    },
    async ({ productPage, comparePage }) => {
      const products = [htcTouchHd, nikonD300, ipodTouch, iPhone];
      for (const [index, product] of products.entries()) {
        await productPage.addToCompare(product, index + 1);
      }
      await productPage.addToCompare(iMac, 4);
      knownBug('The first product is dropped without notice');
      await productPage.verifyCompareLimitMessage();
      await comparePage.open();
      await comparePage.verifyProducts([nikonD300, ipodTouch, iPhone, iMac]);
      await comparePage.verifyProductNotCompared(htcTouchHd);
    },
  );
});
