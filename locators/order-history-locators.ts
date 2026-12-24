import { Locator, Page } from '@playwright/test';
import { CommonLocators } from '@locators/common-locators';
import { TRANSLATIONS } from '@translations/translations';
import { Constants } from '@utilities/constants';

export class OrderHistoryLocators extends CommonLocators {
  constructor(page: Page) {
    super(page);
    this.locatorInitialization();
  }

  linksViewOrder!: Locator;
  linkViewOrder!: Locator;

  locatorInitialization(): void {
    super.locatorInitialization();
    const labels = TRANSLATIONS.labels[Constants.LANGUAGE];

    this.linksViewOrder = this.content.locator(`table tbody [aria-label="${labels.view}"]`);
    this.linkViewOrder = this.linksViewOrder.first();
  }
}
