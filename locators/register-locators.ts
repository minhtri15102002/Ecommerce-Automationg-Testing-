import { Locator, Page } from '@playwright/test';
import { CommonLocators } from '@locators/common-locators';
import { TRANSLATIONS } from '@translations/translations';
import { Constants } from '@utilities/constants';

export class RegisterLocators extends CommonLocators {
  constructor(page: Page) {
    super(page);
    this.locatorInitialization();
  }

  formRegister!: Locator;
  inputFirstName!: Locator;
  inputLastName!: Locator;
  inputEmail!: Locator;
  inputEmailInvalid!: Locator;
  inputPassword!: Locator;
  chkNewsletter!: Locator;
  chkAgree!: Locator;
  btnContinue!: Locator;
  headingAccountCreated!: Locator;
  msgFirstNameError!: Locator;
  msgLastNameError!: Locator;
  msgEmailError!: Locator;
  msgPasswordError!: Locator;

  locatorInitialization(): void {
    super.locatorInitialization();
    const labels = TRANSLATIONS.labels[Constants.LANGUAGE];

    this.formRegister = this.page.locator('#form-register');
    this.inputFirstName = this.formRegister.getByLabel(labels.firstName);
    this.inputLastName = this.formRegister.getByLabel(labels.lastName);
    this.inputEmail = this.formRegister.getByLabel(labels.registerEmail);
    this.inputEmailInvalid = this.formRegister.locator('#input-email:invalid');
    this.inputPassword = this.formRegister.getByLabel(labels.password);
    // These labels are not linked to their inputs, so getByLabel cannot find them.
    this.chkNewsletter = this.formRegister.locator('#input-newsletter');
    this.chkAgree = this.formRegister.locator('input[type="checkbox"][name="agree"]');
    this.btnContinue = this.formRegister.getByRole('button', { name: labels.continue });
    this.headingAccountCreated = this.page.getByRole('heading', { name: labels.accountCreated });
    this.msgFirstNameError = this.page.locator('#error-firstname');
    this.msgLastNameError = this.page.locator('#error-lastname');
    this.msgEmailError = this.page.locator('#error-email');
    this.msgPasswordError = this.page.locator('#error-password');
  }
}
