import { Page } from '@playwright/test';
import { ForgottenPasswordLocators } from '@locators/forgotten-password-locators';
import { AssertHelper } from '@pages/assert-helper-page';
import { CommonPage } from '@pages/common-page';
import { step } from '@utilities/logging';
import { Messages } from '@data/messages.data';

import { Routes } from '@utilities/constants';

export class ForgottenPasswordPage extends ForgottenPasswordLocators {
  commonPage: CommonPage;
  assertHelper: AssertHelper;

  constructor(page: Page) {
    super(page);
    this.commonPage = new CommonPage(page);
    this.assertHelper = new AssertHelper();
  }

  @step('Open Forgotten Password page')
  async open(): Promise<void> {
    await this.commonPage.goto(Routes.FORGOTTEN_PASSWORD);
  }

  @step('Request password reset')
  async requestReset(email: string): Promise<void> {
    await this.commonPage.fill(this.inputEmail, email);
    await this.commonPage.click(this.btnContinue);
  }

  @step('Verify reset email was sent')
  async verifyResetEmailSent(): Promise<void> {
    await this.assertHelper.assertElementContainsText(this.body, Messages.RESET_EMAIL_SENT);
  }
}
