import { Locator, Page } from '@playwright/test';
import { CommonLocators } from '@locators/common-locators';
import { TRANSLATIONS } from '@translations/translations';
import { Constants } from '@utilities/constants';

export class ContactLocators extends CommonLocators {
  constructor(page: Page) {
    super(page);
    this.locatorInitialization();
  }

  formContact!: Locator;
  inputName!: Locator;
  inputEmail!: Locator;
  inputEnquiry!: Locator;
  btnSubmit!: Locator;
  msgNameError!: Locator;
  msgEmailError!: Locator;
  msgEnquiryError!: Locator;

  locatorInitialization(): void {
    super.locatorInitialization();
    const labels = TRANSLATIONS.labels[Constants.LANGUAGE];

    this.formContact = this.page.locator('#form-contact');
    this.inputName = this.formContact.getByLabel(labels.yourName);
    this.inputEmail = this.formContact.getByLabel(labels.loginEmail);
    this.inputEnquiry = this.formContact.getByLabel(labels.enquiry);
    this.btnSubmit = this.formContact.getByRole('button', { name: labels.submit });
    this.msgNameError = this.page.locator('#error-name');
    this.msgEmailError = this.page.locator('#error-email');
    this.msgEnquiryError = this.page.locator('#error-enquiry');
  }
}
