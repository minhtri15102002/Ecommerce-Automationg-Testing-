import { Page } from '@playwright/test';
import { CheckoutLocators } from '@locators/checkout-locators';
import { AssertHelper } from '@pages/assert-helper-page';
import { CommonPage } from '@pages/common-page';
import { step } from '@utilities/logging';
import { Messages } from '@data/messages.data';
import { Address } from '@models/address';
import { UserProfile } from '@models/user-profile';
import { Routes } from '@utilities/constants';
import { Assertions } from '@utilities/assertions';
import { Currency } from '@utilities/currency';

export class CheckoutPage extends CheckoutLocators {
  commonPage: CommonPage;
  assertHelper: AssertHelper;

  constructor(page: Page) {
    super(page);
    this.commonPage = new CommonPage(page);
    this.assertHelper = new AssertHelper();
  }

  @step('Open Checkout')
  async open(): Promise<void> {
    await this.commonPage.goto(Routes.CHECKOUT);
  }

  // The form fails on the server if it is submitted while this field is still loading.
  @step('Wait for the customer form')
  async waitForCustomerForm(): Promise<void> {
    await this.assertHelper.assertElementEnabled(this.selectCustomerGroup, 'Customer group');
  }

  @step('Choose Guest Checkout')
  async chooseGuest(): Promise<void> {
    await this.waitForCustomerForm();
    await this.commonPage.check(this.radioGuest);
  }

  @step('Fill customer details')
  async fillCustomer(user: UserProfile): Promise<void> {
    await this.commonPage.fill(this.inputFirstName, user.firstName);
    await this.commonPage.fill(this.inputLastName, user.lastName);
    await this.commonPage.fill(this.inputEmail, user.email);
  }

  @step('Fill shipping address')
  async fillAddress(address: Address): Promise<void> {
    await this.commonPage.fill(this.inputAddress1, address.address1);
    await this.commonPage.fill(this.inputCity, address.city);
    await this.commonPage.fill(this.inputPostcode, address.postcode);
    await this.chooseCountry(address.country);
    await this.commonPage.selectOption(this.selectRegion, address.region);
  }

  @step('Choose shipping country')
  async chooseCountry(country: string): Promise<void> {
    await this.commonPage.selectOption(this.selectCountry, country);
  }

  @step('Submit customer details')
  async submitCustomer(): Promise<void> {
    await this.commonPage.click(this.btnContinue);
  }

  @step('Submit guest details')
  async submitGuest(user: UserProfile, address: Address): Promise<void> {
    await this.chooseGuest();
    await this.fillCustomer(user);
    await this.fillAddress(address);
    await this.runAndWaitForSummary(() => this.submitCustomer());
  }

  @step('Register an account during checkout')
  async submitNewAccount(user: UserProfile, address: Address): Promise<void> {
    await this.waitForCustomerForm();
    await this.commonPage.check(this.radioRegister);
    await this.fillCustomer(user);
    await this.fillAddress(address);
    await this.commonPage.fill(this.inputPassword, user.password);
    await this.commonPage.check(this.chkAgree);
    await this.runAndWaitForSummary(() => this.submitCustomer());
  }

  @step('Choose an existing address')
  async chooseExistingAddress(address: Address): Promise<void> {
    await this.commonPage.check(this.radioExistingAddress);
    const option = this.optionsExistingAddress.filter({ hasText: address.address1 }).first();
    const value = await this.commonPage.getAttribute(option, 'value');
    await this.runAndWaitForSummary(() =>
      this.commonPage.selectOption(this.selectExistingAddress, value ?? ''),
    );
  }

  @step('Choose shipping method')
  async chooseShippingMethod(): Promise<void> {
    await this.commonPage.click(this.btnChooseShipping);
    await this.commonPage.check(this.radioShippingMethod);
    await this.runAndWaitForSummary(() => this.commonPage.click(this.btnApplyShipping));
    await this.assertHelper.assertElementHasValue(this.inputShippingMethod, /\S/, 'Shipping');
  }

  @step('Choose payment method')
  async choosePaymentMethod(): Promise<void> {
    await this.commonPage.click(this.btnChoosePayment);
    await this.commonPage.check(this.radioPaymentMethod);
    await this.runAndWaitForSummary(() => this.commonPage.click(this.btnApplyPayment));
    await this.assertHelper.assertElementHasValue(this.inputPaymentMethod, /\S/, 'Payment');
    await this.assertHelper.assertElementEnabled(this.btnConfirm, 'Confirm Order button');
  }

  @step('Choose shipping and payment methods')
  async chooseShippingAndPayment(): Promise<void> {
    await this.chooseShippingMethod();
    await this.choosePaymentMethod();
  }

  @step('Fill order comment')
  async fillComment(comment: string): Promise<void> {
    await this.commonPage.fill(this.inputComment, comment);
    // The page saves the comment shortly after a key press, which fill() does not trigger.
    await this.commonPage.runAndWaitForResponse(
      () => this.commonPage.press(this.inputComment, 'End'),
      Routes.CHECKOUT_COMMENT_API,
    );
  }

  @step('Confirm order')
  async confirmOrder(): Promise<void> {
    await this.commonPage.click(this.btnConfirm);
  }

  @step('Double click Confirm Order')
  async confirmOrderWithDoubleClick(): Promise<void> {
    await this.commonPage.dblclick(this.btnConfirm);
  }

  @step('Verify order is placed')
  async verifyOrderPlaced(): Promise<void> {
    await this.assertHelper.assertPageHasTitle(this.page, Messages.ORDER_PLACED);
  }

  @step('Verify required field errors')
  async verifyRequiredErrors(): Promise<void> {
    await this.assertHelper.assertElementHasText(
      this.msgFirstNameError,
      Messages.FIRST_NAME_INVALID,
    );
    await this.assertHelper.assertElementHasText(this.msgLastNameError, Messages.LAST_NAME_INVALID);
    await this.verifyEmailError();
    await this.assertHelper.assertElementHasText(this.msgAddress1Error, Messages.ADDRESS_INVALID);
    await this.assertHelper.assertElementHasText(this.msgCityError, Messages.CITY_INVALID);
  }

  @step('Verify email error')
  async verifyEmailError(): Promise<void> {
    await this.assertHelper.assertElementHasText(this.msgEmailError, Messages.EMAIL_INVALID);
  }

  @step('Verify order cannot be confirmed')
  async verifyConfirmDisabled(): Promise<void> {
    await this.assertHelper.assertElementDisabled(this.btnConfirm, 'Confirm Order button');
  }

  @step('Verify region is available')
  async verifyRegionAvailable(region: string): Promise<void> {
    await this.assertHelper.assertElementCount(this.optionRegion(region), 1, `Region ${region}`);
  }

  @step('Verify order totals add up')
  async verifyTotals(expectedLines: string[]): Promise<void> {
    for (const line of expectedLines) {
      await this.assertHelper.assertElementCount(this.rowsTotal.filter({ hasText: line }), 1, line);
    }
    const amounts = await this.commonPage.allTextContents(this.totalAmounts);
    const sum = amounts.reduce((total, amount) => total + Currency.parse(amount), 0);
    const total = Currency.parse(await this.commonPage.innerText(this.textGrandTotal));
    Assertions.assertAlmostEqual(total, sum, 0.01, `Total of ${amounts.join(' + ')}`);
  }

  @step('Verify an error is shown for the failed confirmation')
  async verifyConfirmationError(): Promise<void> {
    await this.assertHelper.assertElementVisible(this.msgAlertDanger, 'Confirmation error');
  }

  /**
   * Every step reloads the order summary. Starting the next step before it finishes makes both
   * requests overwrite the same server session and the choice is lost.
   */
  private async runAndWaitForSummary(action: () => Promise<void>): Promise<void> {
    await this.commonPage.runAndWaitForResponse(action, Routes.CHECKOUT_SUMMARY_API);
  }
}
