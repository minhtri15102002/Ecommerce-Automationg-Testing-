import { Locator, Page } from '@playwright/test';
import { CommonLocators } from '@locators/common-locators';
import { TRANSLATIONS } from '@translations/translations';
import { Constants } from '@utilities/constants';

export class AccountLocators extends CommonLocators {
  constructor(page: Page) {
    super(page);
    this.locatorInitialization();
  }

  sidebar!: Locator;
  linkLogout!: Locator;
  linkEditAccount!: Locator;
  linkPassword!: Locator;
  linkAddressBook!: Locator;
  linkOrderHistory!: Locator;
  linkNewsletter!: Locator;
  formEdit!: Locator;
  inputFirstName!: Locator;
  btnSaveEdit!: Locator;
  formPassword!: Locator;
  inputNewPassword!: Locator;
  inputConfirmPassword!: Locator;
  btnSavePassword!: Locator;
  msgConfirmPasswordError!: Locator;
  chkNewsletter!: Locator;

  locatorInitialization(): void {
    super.locatorInitialization();
    const labels = TRANSLATIONS.labels[Constants.LANGUAGE];

    this.sidebar = this.page.locator('#column-right');
    this.linkLogout = this.sidebar.getByRole('link', { name: labels.logout });
    this.linkEditAccount = this.sidebar.getByRole('link', { name: labels.editAccount });
    this.linkPassword = this.sidebar.getByRole('link', { name: labels.password });
    this.linkAddressBook = this.sidebar.getByRole('link', { name: labels.addressBook });
    this.linkOrderHistory = this.sidebar.getByRole('link', { name: labels.orderHistory });
    this.linkNewsletter = this.sidebar.getByRole('link', { name: labels.newsletter });
    this.formEdit = this.page.locator('#form-customer');
    this.inputFirstName = this.formEdit.getByLabel(labels.firstName);
    this.btnSaveEdit = this.formEdit.getByRole('button', { name: labels.continue });
    this.formPassword = this.page.locator('#form-password');
    this.inputNewPassword = this.formPassword.getByLabel(labels.password, { exact: true });
    this.inputConfirmPassword = this.formPassword.getByLabel(labels.passwordConfirm);
    this.btnSavePassword = this.formPassword.getByRole('button', { name: labels.continue });
    this.msgConfirmPasswordError = this.page.locator('#error-confirm');
    this.chkNewsletter = this.page.locator('#form-newsletter #input-newsletter');
  }
}
