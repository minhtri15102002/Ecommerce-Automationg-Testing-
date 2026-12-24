import { Locator, Page } from '@playwright/test';
import { CommonLocators } from '@locators/common-locators';
import { TRANSLATIONS } from '@translations/translations';
import { Constants } from '@utilities/constants';

export class WishListLocators extends CommonLocators {
  constructor(page: Page) {
    super(page);
    this.locatorInitialization();
  }

  list!: Locator;

  rowProduct!: (productName: string) => Locator;
  btnRemove!: (productName: string) => Locator;

  locatorInitialization(): void {
    super.locatorInitialization();
    const labels = TRANSLATIONS.labels[Constants.LANGUAGE];

    this.list = this.page.locator('#wishlist');

    this.rowProduct = (productName: string) =>
      this.list.locator('tbody tr').filter({ hasText: productName });
    this.btnRemove = (productName: string) =>
      this.rowProduct(productName).getByText(labels.remove, { exact: true });
  }
}
