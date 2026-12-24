import { Locator, Page } from '@playwright/test';
import { CommonLocators } from '@locators/common-locators';
import { TRANSLATIONS } from '@translations/translations';
import { Constants } from '@utilities/constants';

export class CheckoutLocators extends CommonLocators {
  constructor(page: Page) {
    super(page);
    this.locatorInitialization();
  }

  formRegister!: Locator;
  radioGuest!: Locator;
  selectCustomerGroup!: Locator;
  radioRegister!: Locator;
  inputFirstName!: Locator;
  inputLastName!: Locator;
  inputEmail!: Locator;
  inputPassword!: Locator;
  chkAgree!: Locator;
  btnContinue!: Locator;
  inputAddress1!: Locator;
  inputCity!: Locator;
  inputPostcode!: Locator;
  selectCountry!: Locator;
  selectRegion!: Locator;
  msgFirstNameError!: Locator;
  msgLastNameError!: Locator;
  msgEmailError!: Locator;
  msgAddress1Error!: Locator;
  msgCityError!: Locator;
  radioExistingAddress!: Locator;
  selectExistingAddress!: Locator;
  optionsExistingAddress!: Locator;
  btnChooseShipping!: Locator;
  inputShippingMethod!: Locator;
  radioShippingMethod!: Locator;
  btnApplyShipping!: Locator;
  btnChoosePayment!: Locator;
  inputPaymentMethod!: Locator;
  radioPaymentMethod!: Locator;
  btnApplyPayment!: Locator;
  inputComment!: Locator;
  btnConfirm!: Locator;
  totalAmounts!: Locator;
  textGrandTotal!: Locator;
  rowsTotal!: Locator;

  optionRegion!: (name: string) => Locator;

  locatorInitialization(): void {
    super.locatorInitialization();
    const labels = TRANSLATIONS.labels[Constants.LANGUAGE];

    this.formRegister = this.page.locator('#form-register');
    this.selectCustomerGroup = this.page.locator('#input-customer-group');
    this.radioGuest = this.formRegister.getByLabel(labels.guestCheckout);
    this.radioRegister = this.formRegister.getByLabel(labels.registerAccount);
    this.inputFirstName = this.formRegister.getByLabel(labels.firstName);
    this.inputLastName = this.formRegister.getByLabel(labels.lastName);
    this.inputEmail = this.formRegister.getByLabel(labels.registerEmail);
    this.inputPassword = this.formRegister.getByLabel(labels.password);
    this.chkAgree = this.page.locator('#input-register-agree');
    this.btnContinue = this.page.locator('#button-register');
    this.inputAddress1 = this.page.locator('#input-shipping-address-1');
    this.inputCity = this.page.locator('#input-shipping-city');
    this.inputPostcode = this.page.locator('#input-shipping-postcode');
    this.selectCountry = this.page.locator('#input-shipping-country');
    this.selectRegion = this.page.locator('#input-shipping-zone');
    this.msgFirstNameError = this.page.locator('#error-firstname');
    this.msgLastNameError = this.page.locator('#error-lastname');
    this.msgEmailError = this.page.locator('#error-email');
    this.msgAddress1Error = this.page.locator('#error-shipping-address-1');
    this.msgCityError = this.page.locator('#error-shipping-city');
    this.radioExistingAddress = this.page.getByLabel(labels.existingAddress).first();
    this.selectExistingAddress = this.page.locator('#input-shipping-address');
    this.optionsExistingAddress = this.selectExistingAddress.locator('option:not([value=""])');
    this.btnChooseShipping = this.page.locator('#button-shipping-methods');
    this.inputShippingMethod = this.page.locator('#input-shipping-method');
    this.radioShippingMethod = this.page.locator('#modal-shipping input[type="radio"]').first();
    this.btnApplyShipping = this.page.locator('#button-shipping-method');
    this.btnChoosePayment = this.page.locator('#button-payment-methods');
    this.inputPaymentMethod = this.page.locator('#input-payment-method');
    this.radioPaymentMethod = this.page.locator('#modal-payment input[type="radio"]').first();
    this.btnApplyPayment = this.page.locator('#button-payment-method');
    this.inputComment = this.page.getByLabel(labels.orderComment);
    this.btnConfirm = this.page.getByRole('button', { name: labels.confirmOrder });
    const confirm = this.page.locator('#checkout-confirm');
    this.rowsTotal = confirm.locator('table tr');
    this.totalAmounts = confirm.locator('table tbody td.text-end');
    this.textGrandTotal = confirm.locator('table tfoot td.text-end');

    this.optionRegion = (name: string) =>
      this.selectRegion.locator('option').filter({ hasText: name });
  }
}
