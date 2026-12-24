import { Page } from '@playwright/test';
import { ContactLocators } from '@locators/contact-locators';
import { AssertHelper } from '@pages/assert-helper-page';
import { CommonPage } from '@pages/common-page';
import { step } from '@utilities/logging';
import { Messages } from '@data/messages.data';
import { Enquiry } from '@models/enquiry';
import { Routes } from '@utilities/constants';

export class ContactPage extends ContactLocators {
  commonPage: CommonPage;
  assertHelper: AssertHelper;

  constructor(page: Page) {
    super(page);
    this.commonPage = new CommonPage(page);
    this.assertHelper = new AssertHelper();
  }

  @step('Open Contact Us')
  async open(): Promise<void> {
    await this.commonPage.goto(Routes.CONTACT);
  }

  @step('Send enquiry')
  async sendEnquiry(enquiry: Enquiry): Promise<void> {
    await this.commonPage.fill(this.inputName, enquiry.name);
    await this.commonPage.fill(this.inputEmail, enquiry.email);
    await this.commonPage.fill(this.inputEnquiry, enquiry.message);
    await this.submit();
  }

  @step('Submit contact form')
  async submit(): Promise<void> {
    await this.commonPage.click(this.btnSubmit);
  }

  @step('Verify enquiry was sent')
  async verifyEnquirySent(): Promise<void> {
    await this.assertHelper.assertElementContainsText(this.body, Messages.ENQUIRY_SENT);
  }

  @step('Verify name error')
  async verifyNameError(): Promise<void> {
    await this.assertHelper.assertElementHasText(this.msgNameError, Messages.NAME_INVALID);
  }

  @step('Verify email error')
  async verifyEmailError(): Promise<void> {
    await this.assertHelper.assertElementHasText(this.msgEmailError, Messages.EMAIL_INVALID);
  }

  @step('Verify enquiry error')
  async verifyEnquiryError(): Promise<void> {
    await this.assertHelper.assertElementHasText(this.msgEnquiryError, Messages.ENQUIRY_INVALID);
  }
}
