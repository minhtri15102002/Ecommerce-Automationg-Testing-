import { Locator, Page } from '@playwright/test';
import { Constants } from '@utilities/constants';
import { CommonLocators } from '@locators/common-locators';
import { TRANSLATIONS } from '@translations/translations';

export class LoginLocators extends CommonLocators {
  constructor(page: Page) {
    super(page);
    this.locatorInitialization();
  }

  formLogin!: Locator;
  inputEmail!: Locator;
  inputPassword!: Locator;
  btnLogin!: Locator;
  linkForgottenPassword!: Locator;
  linkNewCustomerContinue!: Locator;

  locatorInitialization(): void {
    super.locatorInitialization();
    const labels = TRANSLATIONS.labels[Constants.LANGUAGE];

    this.formLogin = this.page.locator('#form-login');
    this.inputEmail = this.formLogin.getByLabel(labels.loginEmail);
    this.inputPassword = this.formLogin.getByLabel(labels.password);
    this.btnLogin = this.formLogin.getByRole('button', { name: labels.login });
    // The sidebar has a link with the same name, so scope to the form.
    this.linkForgottenPassword = this.formLogin.getByRole('link', {
      name: labels.forgottenPassword,
    });
    this.linkNewCustomerContinue = this.page
      .locator('#content')
      .getByRole('link', { name: labels.continue });
  }
}
