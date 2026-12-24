import { Locator, Page } from '@playwright/test';
import { CommonLocators } from '@locators/common-locators';
import { TRANSLATIONS } from '@translations/translations';
import { Constants } from '@utilities/constants';

export class ProductListLocators extends CommonLocators {
  constructor(page: Page) {
    super(page);
    this.locatorInitialization();
  }

  productCards!: Locator;
  productNames!: Locator;
  productPrices!: Locator;
  textShowing!: Locator;
  selectSort!: Locator;
  selectLimit!: Locator;
  btnListView!: Locator;
  firstProductCard!: Locator;
  inputCriteria!: Locator;
  chkSearchDescription!: Locator;
  selectCategory!: Locator;
  btnSearch!: Locator;

  linkPage!: (pageNumber: number) => Locator;
  linkRefine!: (name: string) => Locator;

  locatorInitialization(): void {
    super.locatorInitialization();
    const labels = TRANSLATIONS.labels[Constants.LANGUAGE];

    this.productCards = this.page.locator('#product-list .product-thumb');
    this.productNames = this.productCards.locator('.title a');
    this.productPrices = this.productCards.locator('.price-new');
    this.textShowing = this.content.getByText(/^\s*Showing /);
    this.selectSort = this.content.getByLabel(labels.sortBy);
    this.selectLimit = this.content.getByLabel(labels.show);
    this.btnListView = this.page.locator('#button-list');
    this.firstProductCard = this.productCards.first();
    this.inputCriteria = this.page.locator('#input-search');
    this.chkSearchDescription = this.content.getByLabel(labels.searchInDescriptions);
    this.selectCategory = this.page.locator('#input-category');
    this.btnSearch = this.page.locator('#button-search');

    this.linkPage = (pageNumber: number) =>
      this.content.locator('.pagination').getByRole('link', { name: `${pageNumber}`, exact: true });
    this.linkRefine = (name: string) => this.content.getByRole('link', { name });
  }
}
