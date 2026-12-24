import { Page } from '@playwright/test';
import { Routes } from '@utilities/constants';
import { Messages } from '@data/messages.data';
import { LoginLocators } from '@locators/login-locators';
import { Credentials } from '@models/credentials';
import { AssertHelper } from '@pages/assert-helper-page';
import { CommonPage } from '@pages/common-page';
import { step } from '@utilities/logging';

export class LoginPage extends LoginLocators {
  commonPage: CommonPage;
  assertHelper: AssertHelper;

  constructor(page: Page) {
    super(page);
    this.commonPage = new CommonPage(page);
    this.assertHelper = new AssertHelper();
  }

  @step('Open Login page')
  async open(): Promise<void> {
    await this.commonPage.goto(Routes.LOGIN);
  }

  @step('Fill login credentials')
  async fillCredentials(credentials: Credentials): Promise<void> {
    await this.commonPage.fill(this.inputEmail, credentials.email);
    await this.commonPage.fill(this.inputPassword, credentials.password);
  }

  @step('Click Login button')
  async clickLogin(): Promise<void> {
    await this.commonPage.click(this.btnLogin);
  }

  @step('Submit login form with Enter key')
  async submitWithEnter(): Promise<void> {
    await this.commonPage.press(this.inputPassword, 'Enter');
  }

  @step('Login')
  async login(credentials: Credentials): Promise<void> {
    await this.fillCredentials(credentials);
    await this.clickLogin();
  }

  @step('Click Forgotten Password link')
  async clickForgottenPassword(): Promise<void> {
    await this.commonPage.click(this.linkForgottenPassword);
  }

  @step('Click Continue as new customer')
  async clickNewCustomerContinue(): Promise<void> {
    await this.commonPage.click(this.linkNewCustomerContinue);
  }

  @step('Verify Login page is displayed')
  async verifyLoginPageDisplayed(expectedTitle: string = Messages.LOGIN_TITLE): Promise<void> {
    await this.assertHelper.assertPageHasTitle(this.page, expectedTitle);
    await this.assertHelper.assertElementVisible(this.formLogin, 'Login form');
  }

  @step('Verify login error message')
  async verifyLoginError(expectedMessage: string = Messages.LOGIN_FAILED): Promise<void> {
    await this.commonPage.verifyErrorAlert(expectedMessage);
  }

  @step('Verify password is masked')
  async verifyPasswordMasked(): Promise<void> {
    await this.assertHelper.assertElementHasAttribute(
      this.inputPassword,
      'type',
      'password',
      'Password input',
    );
  }

  @step('Verify Forgotten Password page is displayed')
  async verifyForgottenPasswordPageDisplayed(
    expectedTitle: string = Messages.FORGOTTEN_PASSWORD_TITLE,
  ): Promise<void> {
    await this.assertHelper.assertPageHasTitle(this.page, expectedTitle);
  }
}
