import { Locator, Page } from '@playwright/test';
import { CommonLocators } from '@locators/common-locators';

export class CompareLocators extends CommonLocators {
  constructor(page: Page) {
    super(page);
    this.locatorInitialization();
  }

  table!: Locator;

  linkProduct!: (productName: string) => Locator;
  rowAttribute!: (name: string) => Locator;

  locatorInitialization(): void {
    super.locatorInitialization();

    this.table = this.content.locator('table');

    this.linkProduct = (productName: string) =>
      this.table.getByRole('link', { name: productName, exact: true });
    this.rowAttribute = (name: string) =>
      this.table
        .getByRole('row')
        .filter({ has: this.page.getByRole('cell', { name, exact: true }) });
  }
}
