import {
  COMPONENTS,
  INVALID_PAGING_QUERIES,
  ITEMS_PER_PAGE,
  MONITORS,
  PAGE_OUT_OF_RANGE,
  SORT,
  UNKNOWN_CATEGORY_PATH,
} from '@data/category.data';
import { test } from '@pages/base-page';
import { knownBug } from '@utilities/known-bug';

test.describe('Category', { tag: ['@regression', '@category'] }, () => {
  test.beforeEach(async ({ productListPage }) => {
    await productListPage.openCategory(COMPONENTS.path);
  });

  test(
    'CT-01: should list the products of a category',
    { tag: ['@smoke', '@TC_CAT_001'] },
    async ({ commonPage, productListPage }) => {
      await commonPage.verifyHeading(COMPONENTS.name);
      await productListPage.verifyProductCount(COMPONENTS.pageSize);
      await productListPage.verifyShowing(COMPONENTS.firstPage);
    },
  );

  test(
    'CT-02: should sort by price from low to high',
    { tag: '@TC_CAT_002' },
    async ({ productListPage }) => {
      await productListPage.sortBy(SORT.priceAsc);
      await productListPage.verifyPricesSorted('asc');
    },
  );

  test(
    'CT-03: should sort by price from high to low',
    { tag: '@TC_CAT_003' },
    async ({ productListPage }) => {
      await productListPage.sortBy(SORT.priceDesc);
      await productListPage.verifyPricesSorted('desc');
    },
  );

  test(
    'CT-04: should sort by name in both directions',
    { tag: '@TC_CAT_004' },
    async ({ productListPage }) => {
      await productListPage.sortBy(SORT.nameAsc);
      await productListPage.verifyNamesSorted('asc');
      await productListPage.openCategory(COMPONENTS.path);
      await productListPage.sortBy(SORT.nameDesc);
      await productListPage.verifyNamesSorted('desc');
    },
  );

  test(
    'CT-05: should change the number of products per page',
    { tag: '@TC_CAT_005' },
    async ({ productListPage }) => {
      await productListPage.showPerPage(ITEMS_PER_PAGE);
      await productListPage.verifyShowing(COMPONENTS.with25PerPage);
      await productListPage.verifyProductCount(Number(ITEMS_PER_PAGE));
    },
  );

  test(
    'CT-06: should open the next results page',
    { tag: '@TC_CAT_006' },
    async ({ productListPage }) => {
      await productListPage.openPage(2);
      await productListPage.verifyShowing(COMPONENTS.secondPage);
    },
  );

  test(
    'CT-07: should switch to list view',
    {
      tag: '@TC_CAT_007',
    },
    async ({ productListPage }) => {
      await productListPage.switchToListView();
      knownBug('List and Grid buttons do nothing');
      await productListPage.verifyListLayout();
    },
  );

  test(
    'CT-08: should refine by sub-category',
    { tag: '@TC_CAT_008' },
    async ({ commonPage, productListPage }) => {
      await productListPage.refineBy(MONITORS.link);
      await commonPage.verifyHeading(MONITORS.name);
      await productListPage.verifyShowing(MONITORS.total);
    },
  );

  test(
    'CT-09: should show a 404 page for an unknown category',
    { tag: '@TC_CAT_009' },
    async ({ commonPage, productListPage }) => {
      await productListPage.openCategory(UNKNOWN_CATEGORY_PATH);
      await commonPage.verifyNotFoundPage();
    },
  );

  test(
    'CT-10: should show the remaining products on the last page',
    { tag: '@TC_CAT_010' },
    async ({ productListPage }) => {
      await productListPage.openPage(8);
      await productListPage.verifyShowing(COMPONENTS.lastPage);
      await productListPage.verifyProductCount(COMPONENTS.lastPageSize);
    },
  );

  test(
    'CT-11: should show a message when the page is out of range',
    {
      tag: '@TC_CAT_011',
    },
    async ({ productListPage }) => {
      await productListPage.openCategory(COMPONENTS.path, PAGE_OUT_OF_RANGE);
      knownBug('Product area is blank without any message');
      await productListPage.verifyNoProductMessage();
    },
  );

  test(
    'CT-12: should fall back to defaults for invalid paging values',
    {
      tag: '@TC_CAT_012',
    },
    async ({ productListPage }) => {
      knownBug('Summary shows negative numbers, e.g. "Showing -19 to -10 of 75 (8 Pages)"');
      for (const query of INVALID_PAGING_QUERIES) {
        await productListPage.openCategory(COMPONENTS.path, query);
        await productListPage.verifyShowing(COMPONENTS.firstPage);
      }
    },
  );
});
