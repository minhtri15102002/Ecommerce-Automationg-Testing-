import { SEARCH } from '@data/search.data';
import { test } from '@pages/base-page';
import { knownBug } from '@utilities/known-bug';

test.describe('Search', { tag: ['@regression', '@search'] }, () => {
  test.beforeEach(async ({ homePage }) => {
    await homePage.open();
  });

  test(
    'SR-01: should list products matching the keyword',
    { tag: ['@smoke', '@TC_SRCH_001'] },
    async ({ commonPage, productListPage }) => {
      await commonPage.searchKeyword(SEARCH.existing);
      await productListPage.verifySearchTitle(SEARCH.existing);
      await productListPage.verifyResultsMatch(SEARCH.existing);
    },
  );

  test(
    'SR-02: should return the same results with the Enter key',
    { tag: '@TC_SRCH_002' },
    async ({ homePage, commonPage, productListPage }) => {
      await commonPage.searchKeyword(SEARCH.submittedWithEnter);
      await productListPage.verifySearchTitle(SEARCH.submittedWithEnter);
      const names = await productListPage.getProductNames();
      await homePage.open();
      await commonPage.searchKeywordWithEnter(SEARCH.submittedWithEnter);
      await productListPage.verifySearchTitle(SEARCH.submittedWithEnter);
      await productListPage.verifyProductNames(names);
    },
  );

  test(
    'SR-03: should keep the category chosen in the header',
    {
      tag: '@TC_SRCH_003',
    },
    async ({ commonPage, productListPage }) => {
      await commonPage.chooseSearchCategory(SEARCH.withCategory.category);
      await commonPage.searchKeyword(SEARCH.withCategory.keyword);
      await productListPage.verifySearchTitle(SEARCH.withCategory.keyword);
      knownBug('Header category opens the category page and is not used by the search');
      await productListPage.verifySelectedCategory(SEARCH.withCategory.category);
    },
  );

  test(
    'SR-04: should search in descriptions only when requested',
    { tag: '@TC_SRCH_004' },
    async ({ productListPage }) => {
      await productListPage.openSearch();
      await productListPage.search(SEARCH.onlyInDescription);
      await productListPage.verifyNoSearchResult();
      await productListPage.searchInDescriptions();
      await productListPage.verifyHasProducts();
    },
  );

  test(
    'SR-05: should show a message when nothing matches',
    { tag: '@TC_SRCH_005' },
    async ({ commonPage, productListPage }) => {
      await commonPage.searchKeyword(SEARCH.noResult);
      await productListPage.verifySearchTitle(SEARCH.noResult);
      await productListPage.verifyNoSearchResult();
    },
  );

  test(
    'SR-06: should not list products for an empty keyword',
    { tag: '@TC_SRCH_006' },
    async ({ commonPage, productListPage }) => {
      await commonPage.searchKeyword(SEARCH.empty);
      await productListPage.verifyNoSearchResult();
    },
  );

  test(
    'SR-07: should ignore letter case',
    { tag: '@TC_SRCH_007' },
    async ({ commonPage, productListPage }) => {
      await commonPage.searchKeyword(SEARCH.existing);
      await productListPage.verifySearchTitle(SEARCH.existing);
      const names = await productListPage.getProductNames();
      await commonPage.searchKeyword(SEARCH.existingUpperCase);
      await productListPage.verifySearchTitle(SEARCH.existingUpperCase);
      await productListPage.verifyProductNames(names);
    },
  );

  test(
    'SR-08: should treat whitespace as an empty keyword',
    { tag: '@TC_SRCH_008' },
    async ({ commonPage, productListPage }) => {
      await commonPage.searchKeyword(SEARCH.whitespace);
      await productListPage.verifyNoSearchResult();
    },
  );

  test(
    'SR-09: should ignore spaces around the keyword',
    { tag: '@TC_SRCH_009' },
    async ({ commonPage, productListPage }) => {
      await commonPage.searchKeyword(SEARCH.existing);
      await productListPage.verifySearchTitle(SEARCH.existing);
      const names = await productListPage.getProductNames();
      await commonPage.searchKeyword(SEARCH.existingPadded);
      await productListPage.verifyPaddedSearch();
      await productListPage.verifyProductNames(names);
    },
  );

  test(
    'SR-10: should keep the layout for a very long keyword',
    {
      tag: '@TC_SRCH_010',
    },
    async ({ commonPage, productListPage }) => {
      await commonPage.searchKeyword(SEARCH.veryLong);
      await productListPage.verifyNoSearchResult();
      knownBug('A 300-character keyword overflows the page width');
      await productListPage.verifyNoHorizontalScroll();
    },
  );

  test(
    'SR-11: should show HTML in the keyword as text',
    { tag: '@TC_SRCH_011' },
    async ({ commonPage, productListPage }) => {
      await commonPage.searchKeyword(SEARCH.html);
      await productListPage.verifySearchHeading(SEARCH.html);
    },
  );

  test(
    'SR-12: should not return products for an SQL injection string',
    { tag: '@TC_SRCH_012' },
    async ({ commonPage, productListPage }) => {
      await commonPage.searchKeyword(SEARCH.sqlInjection);
      await productListPage.verifySearchHeading(SEARCH.sqlInjection);
      await productListPage.verifyNoSearchResult();
    },
  );

  test(
    'SR-13: should support Vietnamese text and emoji',
    { tag: '@TC_SRCH_013' },
    async ({ commonPage, productListPage }) => {
      await commonPage.searchKeyword(SEARCH.unicode);
      await productListPage.verifySearchHeading(SEARCH.unicode);
      await productListPage.verifyNoSearchResult();
    },
  );
});
