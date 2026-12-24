import { Locator, Page } from '@playwright/test';
import { CommonLocators } from '@locators/common-locators';
import { TRANSLATIONS } from '@translations/translations';
import { Constants } from '@utilities/constants';

export class ForgottenPasswordLocators extends CommonLocators {
  constructor(page: Page) {
    super(page);
    this.locatorInitialization();
  }

  formForgotten!: Locator;
  inputEmail!: Locator;
  btnContinue!: Locator;

  locatorInitialization(): void {
    super.locatorInitialization();
    const labels = TRANSLATIONS.labels[Constants.LANGUAGE];

    this.formForgotten = this.page.locator('#form-forgotten');
    this.inputEmail = this.formForgotten.getByLabel(labels.loginEmail);
    this.btnContinue = this.formForgotten.getByRole('button', { name: labels.continue });
  }
}
