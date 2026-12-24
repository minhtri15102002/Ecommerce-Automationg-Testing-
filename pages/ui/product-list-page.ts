import { Page } from '@playwright/test';
import { ProductListLocators } from '@locators/product-list-locators';
import { AssertHelper } from '@pages/assert-helper-page';
import { CommonPage } from '@pages/common-page';
import { step } from '@utilities/logging';
import { Messages } from '@data/messages.data';

import { Routes } from '@utilities/constants';
import { Assertions } from '@utilities/assertions';
import { Currency } from '@utilities/currency';

export class ProductListPage extends ProductListLocators {
  commonPage: CommonPage;
  assertHelper: AssertHelper;

  constructor(page: Page) {
    super(page);
    this.commonPage = new CommonPage(page);
    this.assertHelper = new AssertHelper();
  }

  @step('Open category')
  async openCategory(path: number | string, query = ''): Promise<void> {
    await this.commonPage.goto(Routes.category(path, query));
  }

  @step('Open Search page')
  async openSearch(): Promise<void> {
    await this.commonPage.goto(Routes.SEARCH);
  }

  @step('Search with the Search page form')
  async search(keyword: string): Promise<void> {
    await this.commonPage.fill(this.inputCriteria, keyword);
    await this.commonPage.click(this.btnSearch);
    await this.verifySearchTitle(keyword);
  }

  @step('Search in product descriptions')
  async searchInDescriptions(): Promise<void> {
    await this.commonPage.check(this.chkSearchDescription);
    await this.commonPage.click(this.btnSearch);
    await this.assertHelper.assertPageHasURL(this.page, /description=1/);
  }

  @step('Sort products')
  async sortBy(option: string): Promise<void> {
    await this.commonPage.selectOption(this.selectSort, option);
    await this.assertHelper.assertPageHasURL(this.page, /[?&]sort=/);
    await this.commonPage.waitForPageLoad();
  }

  @step('Change number of products per page')
  async showPerPage(limit: string): Promise<void> {
    await this.commonPage.selectOption(this.selectLimit, limit);
  }

  @step('Open results page')
  async openPage(pageNumber: number): Promise<void> {
    await this.commonPage.click(this.linkPage(pageNumber));
  }

  @step('Refine by sub-category')
  async refineBy(linkName: string): Promise<void> {
    await this.commonPage.click(this.linkRefine(linkName));
  }

  @step('Switch to list view')
  async switchToListView(): Promise<void> {
    await this.commonPage.click(this.btnListView);
  }

  @step('Read product names')
  async getProductNames(): Promise<string[]> {
    await this.commonPage.waitForVisible(this.productCards.first());
    return (await this.commonPage.allTextContents(this.productNames)).map((name) => name.trim());
  }

  @step('Read product prices')
  async getProductPrices(): Promise<number[]> {
    await this.commonPage.waitForVisible(this.productCards.first());
    return (await this.commonPage.allTextContents(this.productPrices)).map((price) =>
      Currency.parse(price),
    );
  }

  @step('Verify search results title')
  async verifySearchTitle(keyword: string): Promise<void> {
    await this.assertHelper.assertPageHasTitle(this.page, Messages.searchTitle(keyword.trim()));
  }

  @step('Verify results of a keyword with surrounding spaces')
  async verifyPaddedSearch(): Promise<void> {
    await this.assertHelper.assertPageHasURL(this.page, /search=(\+|%20)/);
    await this.commonPage.waitForPageLoad();
  }

  @step('Verify search results heading shows the keyword as text')
  async verifySearchHeading(keyword: string): Promise<void> {
    await this.commonPage.verifyHeading(Messages.searchTitle(keyword));
  }

  @step('Verify results contain the keyword and match the shown total')
  async verifyResultsMatch(keyword: string): Promise<void> {
    const names = await this.getProductNames();
    for (const name of names) {
      Assertions.assertContains(name.toLowerCase(), keyword.toLowerCase(), 'Product name');
    }
    await this.verifyShowing(new RegExp(`Showing 1 to ${names.length} of \\d+ `));
  }

  @step('Verify product names')
  async verifyProductNames(expectedNames: string[]): Promise<void> {
    Assertions.assertDeepEqual(await this.getProductNames(), expectedNames, 'Product names');
  }

  @step('Verify there are products')
  async verifyHasProducts(): Promise<void> {
    await this.assertHelper.assertElementVisible(this.firstProductCard, 'First product');
  }

  @step('Verify there is no search result')
  async verifyNoSearchResult(): Promise<void> {
    await this.assertHelper.assertElementContainsText(this.content, Messages.SEARCH_NO_RESULT);
    await this.verifyProductCount(0);
  }

  @step('Verify number of products')
  async verifyProductCount(expectedCount: number): Promise<void> {
    await this.assertHelper.assertElementCount(this.productCards, expectedCount, 'Products');
  }

  @step('Verify results summary')
  async verifyShowing(expectedText: string | RegExp): Promise<void> {
    await this.assertHelper.assertElementContainsText(
      this.textShowing,
      expectedText,
      'Results summary',
    );
  }

  @step('Verify selected search category')
  async verifySelectedCategory(expectedCategory: string): Promise<void> {
    await this.assertHelper.assertElementHasText(
      this.selectCategory.locator('option:checked'),
      expectedCategory,
      'Selected category',
    );
  }

  @step('Verify product names are sorted')
  async verifyNamesSorted(order: 'asc' | 'desc'): Promise<void> {
    const names = (await this.getProductNames()).map((name) => name.toLowerCase());
    const sorted = [...names].sort();
    Assertions.assertDeepEqual(names, order === 'asc' ? sorted : sorted.reverse(), 'Name order');
  }

  @step('Verify product prices are sorted')
  async verifyPricesSorted(order: 'asc' | 'desc'): Promise<void> {
    const prices = await this.getProductPrices();
    const sorted = [...prices].sort((a, b) => (order === 'asc' ? a - b : b - a));
    Assertions.assertDeepEqual(prices, sorted, 'Price order');
  }

  @step('Verify products are displayed as a list')
  async verifyListLayout(): Promise<void> {
    const boxes = await Promise.all(
      [0, 1].map((index) => this.commonPage.boundingBox(this.productCards.nth(index))),
    );
    // In a list the second product is below the first one, not beside it.
    Assertions.assertToBeGreaterThan(boxes[1].y, boxes[0].y, 'Second product is below the first');
  }

  @step('Verify empty category message')
  async verifyNoProductMessage(): Promise<void> {
    await this.assertHelper.assertElementContainsText(
      this.content,
      Messages.CATEGORY_NO_PRODUCT,
      'Empty category message',
    );
  }

  @step('Verify page layout is not broken')
  async verifyNoHorizontalScroll(): Promise<void> {
    Assertions.assertToBeFalsy(await this.commonPage.hasHorizontalScroll(), 'Horizontal scroll');
  }
}
