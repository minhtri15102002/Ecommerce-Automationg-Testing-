import { Page } from '@playwright/test';
import { RegisterLocators } from '@locators/register-locators';
import { AssertHelper } from '@pages/assert-helper-page';
import { CommonPage } from '@pages/common-page';
import { step } from '@utilities/logging';
import { Messages } from '@data/messages.data';
import { UserProfile } from '@models/user-profile';
import { Routes } from '@utilities/constants';

export class RegisterPage extends RegisterLocators {
  commonPage: CommonPage;
  assertHelper: AssertHelper;

  constructor(page: Page) {
    super(page);
    this.commonPage = new CommonPage(page);
    this.assertHelper = new AssertHelper();
  }

  @step('Open Register page')
  async open(): Promise<void> {
    await this.commonPage.goto(Routes.REGISTER);
  }

  @step('Fill registration form')
  async fillForm(user: UserProfile): Promise<void> {
    await this.commonPage.fill(this.inputFirstName, user.firstName);
    await this.commonPage.fill(this.inputLastName, user.lastName);
    await this.commonPage.fill(this.inputEmail, user.email);
    await this.commonPage.fill(this.inputPassword, user.password);
  }

  @step('Agree to Privacy Policy')
  async agreeToPrivacyPolicy(): Promise<void> {
    await this.commonPage.check(this.chkAgree);
  }

  @step('Subscribe to newsletter while registering')
  async subscribeNewsletter(): Promise<void> {
    await this.commonPage.check(this.chkNewsletter);
  }

  @step('Click Continue')
  async submit(): Promise<void> {
    await this.commonPage.click(this.btnContinue);
  }

  @step('Double click Continue')
  async submitWithDoubleClick(): Promise<void> {
    await this.commonPage.dblclick(this.btnContinue);
  }

  @step('Submit registration form')
  async submitRegistration(user: UserProfile): Promise<void> {
    await this.fillForm(user);
    await this.agreeToPrivacyPolicy();
    await this.submit();
  }

  @step('Register a new account')
  async register(user: UserProfile): Promise<void> {
    await this.submitRegistration(user);
    await this.commonPage.waitForVisible(this.headingAccountCreated);
  }

  @step('Verify Register page is displayed')
  async verifyRegisterPageDisplayed(
    expectedTitle: string = Messages.REGISTER_TITLE,
  ): Promise<void> {
    await this.assertHelper.assertPageHasTitle(this.page, expectedTitle);
    await this.assertHelper.assertElementVisible(this.formRegister, 'Register form');
  }

  @step('Verify account is created')
  async verifyAccountCreated(): Promise<void> {
    await this.assertHelper.assertPageHasTitle(this.page, Messages.REGISTER_SUCCESS_TITLE);
  }

  @step('Verify all required field errors')
  async verifyRequiredErrors(): Promise<void> {
    await this.verifyFirstNameError();
    await this.verifyLastNameError();
    await this.assertHelper.assertElementHasText(this.msgEmailError, Messages.EMAIL_INVALID);
    await this.verifyPasswordError();
    await this.verifyPrivacyRequired();
  }

  @step('Verify first name error')
  async verifyFirstNameError(): Promise<void> {
    await this.assertHelper.assertElementHasText(
      this.msgFirstNameError,
      Messages.FIRST_NAME_INVALID,
    );
  }

  @step('Verify last name error')
  async verifyLastNameError(): Promise<void> {
    await this.assertHelper.assertElementHasText(this.msgLastNameError, Messages.LAST_NAME_INVALID);
  }

  @step('Verify password error')
  async verifyPasswordError(): Promise<void> {
    await this.assertHelper.assertElementHasText(this.msgPasswordError, Messages.PASSWORD_INVALID);
  }

  @step('Verify Privacy Policy is required')
  async verifyPrivacyRequired(): Promise<void> {
    await this.commonPage.verifyErrorAlert(Messages.PRIVACY_REQUIRED);
  }

  @step('Verify email is already registered')
  async verifyEmailAlreadyRegistered(): Promise<void> {
    await this.commonPage.verifyErrorAlert(Messages.EMAIL_REGISTERED);
  }

  @step('Verify email format is rejected')
  async verifyEmailFormatRejected(): Promise<void> {
    await this.assertHelper.assertElementVisible(this.inputEmailInvalid, 'Invalid email input');
    await this.verifyRegisterPageDisplayed();
  }
}
