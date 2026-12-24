import { Page } from '@playwright/test';
import { AccountLocators } from '@locators/account-locators';
import { AssertHelper } from '@pages/assert-helper-page';
import { CommonPage } from '@pages/common-page';
import { step } from '@utilities/logging';
import { Messages } from '@data/messages.data';

import { Routes } from '@utilities/constants';

export class AccountPage extends AccountLocators {
  commonPage: CommonPage;
  assertHelper: AssertHelper;

  constructor(page: Page) {
    super(page);
    this.commonPage = new CommonPage(page);
    this.assertHelper = new AssertHelper();
  }

  @step('Open My Account page')
  async open(): Promise<void> {
    await this.commonPage.goto(Routes.ACCOUNT);
  }

  @step('Logout')
  async logout(): Promise<void> {
    await this.commonPage.click(this.linkLogout);
  }

  @step('Open Edit Account')
  async openEditAccount(): Promise<void> {
    await this.commonPage.click(this.linkEditAccount);
  }

  @step('Change first name')
  async changeFirstName(firstName: string): Promise<void> {
    await this.commonPage.fill(this.inputFirstName, firstName);
    await this.commonPage.click(this.btnSaveEdit);
  }

  @step('Change password')
  async changePassword(password: string, confirmation: string = password): Promise<void> {
    await this.commonPage.click(this.linkPassword);
    await this.commonPage.fill(this.inputNewPassword, password);
    await this.commonPage.fill(this.inputConfirmPassword, confirmation);
    await this.commonPage.click(this.btnSavePassword);
  }

  @step('Open Address Book')
  async openAddressBook(): Promise<void> {
    await this.commonPage.click(this.linkAddressBook);
  }

  @step('Open Order History')
  async openOrderHistory(): Promise<void> {
    await this.commonPage.click(this.linkOrderHistory);
  }

  @step('Open Newsletter')
  async openNewsletter(): Promise<void> {
    await this.commonPage.click(this.linkNewsletter);
  }

  @step('Verify My Account page is displayed')
  async verifyAccountPageDisplayed(expectedTitle: string = Messages.ACCOUNT_TITLE): Promise<void> {
    await this.assertHelper.assertPageHasTitle(this.page, expectedTitle);
    await this.assertHelper.assertElementVisible(this.linkLogout, 'Logout link');
  }

  @step('Verify user is logged out')
  async verifyLoggedOut(expectedTitle: string = Messages.LOGOUT_TITLE): Promise<void> {
    await this.assertHelper.assertPageHasTitle(this.page, expectedTitle);
  }

  @step('Verify saved first name')
  async verifyFirstName(expectedFirstName: string): Promise<void> {
    await this.assertHelper.assertElementHasValue(
      this.inputFirstName,
      expectedFirstName,
      'First name',
    );
  }

  @step('Verify account was updated')
  async verifyAccountUpdated(): Promise<void> {
    await this.commonPage.verifySuccessAlert(Messages.ACCOUNT_UPDATED);
  }

  @step('Verify password was updated')
  async verifyPasswordUpdated(): Promise<void> {
    await this.commonPage.verifySuccessAlert(Messages.PASSWORD_UPDATED);
  }

  @step('Verify password confirmation mismatch')
  async verifyPasswordMismatch(): Promise<void> {
    await this.assertHelper.assertElementHasText(
      this.msgConfirmPasswordError,
      Messages.PASSWORD_MISMATCH,
    );
  }

  @step('Verify newsletter is subscribed')
  async verifyNewsletterSubscribed(): Promise<void> {
    await this.assertHelper.assertCheckboxChecked(this.chkNewsletter, 'Newsletter');
  }
}
