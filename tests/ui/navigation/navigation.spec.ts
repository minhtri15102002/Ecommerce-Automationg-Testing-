import {
  ADDONS_MENU,
  ADDONS_MENU_ITEMS,
  BLOG_LINK,
  BLOG_TITLE,
  FOOTER_LINKS,
  GIFT_CERTIFICATES_LINK,
  GIFT_CERTIFICATES_TITLE,
  MEGA_MENU,
  MEGA_MENU_ITEMS,
  SPECIAL_LINK,
} from '@data/navigation.data';
import { test } from '@pages/base-page';
import { knownBug } from '@utilities/known-bug';
import { Routes } from '@utilities/constants';

test.describe('Navigation', { tag: ['@regression', '@navigation'] }, () => {
  test.beforeEach(async ({ homePage }) => {
    await homePage.open();
  });

  test(
    'NV-01: should open every Mega Menu item',
    { tag: ['@smoke', '@TC_NAV_001'] },
    async ({ homePage, commonPage }) => {
      await homePage.open();
      for (const { link, expected } of MEGA_MENU_ITEMS) {
        await commonPage.openDropdownItem(MEGA_MENU, link);
        await commonPage.verifyHeading(expected);
      }
    },
  );

  test(
    'NV-02: should open every AddOns item',
    { tag: '@TC_NAV_002' },
    async ({ homePage, commonPage }) => {
      await homePage.open();
      for (const { link, expected } of ADDONS_MENU_ITEMS) {
        await commonPage.openDropdownItem(ADDONS_MENU, link);
        await commonPage.verifyHeading(expected);
      }
    },
  );

  test(
    'NV-03: should open the blog from the menu',
    {
      tag: '@TC_NAV_003',
    },
    async ({ commonPage }) => {
      await commonPage.clickNavigationLink(BLOG_LINK);
      knownBug('Blog opens About Us');
      await commonPage.verifyPageTitle(BLOG_TITLE);
    },
  );

  test(
    'NV-04: should list discounted products in Special',
    {
      tag: '@TC_NAV_004',
    },
    async ({ commonPage, productListPage }) => {
      await commonPage.clickNavigationLink(SPECIAL_LINK);
      knownBug('Special is empty while Home shows sale products');
      await productListPage.verifyHasProducts();
    },
  );

  test(
    'NV-05: should open every information page from the footer',
    { tag: '@TC_NAV_005' },
    async ({ homePage, commonPage }) => {
      for (const { link, expected } of FOOTER_LINKS) {
        await homePage.open();
        await commonPage.clickFooterLink(link);
        await commonPage.verifyPageTitle(expected);
      }
    },
  );

  test(
    'NV-06: should open Gift Certificates from the footer',
    {
      tag: '@TC_NAV_006',
    },
    async ({ commonPage }) => {
      await commonPage.clickFooterLink(GIFT_CERTIFICATES_LINK);
      knownBug('Gift Certificates returns 404');
      await commonPage.verifyPageTitle(GIFT_CERTIFICATES_TITLE);
    },
  );

  test(
    'NV-07: should show a 404 page and return home for an unknown URL',
    { tag: '@TC_NAV_007' },
    async ({ commonPage, homePage }) => {
      await commonPage.goto(Routes.NOT_FOUND);
      await commonPage.verifyNotFoundPage();
      await commonPage.clickContinue();
      await homePage.verifyHomePageDisplayed();
    },
  );
});
