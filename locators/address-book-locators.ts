import { Locator, Page } from '@playwright/test';
import { CommonLocators } from '@locators/common-locators';
import { TRANSLATIONS } from '@translations/translations';
import { Constants } from '@utilities/constants';

export class AddressBookLocators extends CommonLocators {
  constructor(page: Page) {
    super(page);
    this.locatorInitialization();
  }

  addressList!: Locator;
  btnNewAddress!: Locator;
  formAddress!: Locator;
  inputFirstName!: Locator;
  inputLastName!: Locator;
  inputAddress1!: Locator;
  inputCity!: Locator;
  inputPostcode!: Locator;
  selectCountry!: Locator;
  selectRegion!: Locator;
  btnSave!: Locator;
  msgAddress1Error!: Locator;
  msgCityError!: Locator;

  locatorInitialization(): void {
    super.locatorInitialization();
    const labels = TRANSLATIONS.labels[Constants.LANGUAGE];

    this.addressList = this.page.locator('#address');
    this.btnNewAddress = this.content.getByRole('link', { name: labels.newAddress });
    this.formAddress = this.page.locator('#form-address');
    this.inputFirstName = this.formAddress.getByLabel(labels.firstName);
    this.inputLastName = this.formAddress.getByLabel(labels.lastName);
    this.inputAddress1 = this.formAddress.getByLabel(labels.address1);
    this.inputCity = this.formAddress.getByLabel(labels.city);
    this.inputPostcode = this.formAddress.getByLabel(labels.postcode);
    this.selectCountry = this.formAddress.getByLabel(labels.country);
    this.selectRegion = this.formAddress.getByLabel(labels.region);
    this.btnSave = this.formAddress.getByRole('button', { name: labels.continue });
    this.msgAddress1Error = this.page.locator('#error-address-1');
    this.msgCityError = this.page.locator('#error-city');
  }
}
