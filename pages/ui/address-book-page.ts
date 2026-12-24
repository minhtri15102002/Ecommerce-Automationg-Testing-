import { Page } from '@playwright/test';
import { AddressBookLocators } from '@locators/address-book-locators';
import { AssertHelper } from '@pages/assert-helper-page';
import { CommonPage } from '@pages/common-page';
import { step } from '@utilities/logging';
import { Messages } from '@data/messages.data';
import { Address } from '@models/address';

export class AddressBookPage extends AddressBookLocators {
  commonPage: CommonPage;
  assertHelper: AssertHelper;

  constructor(page: Page) {
    super(page);
    this.commonPage = new CommonPage(page);
    this.assertHelper = new AssertHelper();
  }

  @step('Open New Address form')
  async openNewAddress(): Promise<void> {
    await this.commonPage.click(this.btnNewAddress);
  }

  @step('Fill address form')
  async fillAddress(address: Address): Promise<void> {
    await this.commonPage.fill(this.inputFirstName, address.firstName);
    await this.commonPage.fill(this.inputLastName, address.lastName);
    await this.commonPage.fill(this.inputAddress1, address.address1);
    await this.commonPage.fill(this.inputCity, address.city);
    await this.commonPage.fill(this.inputPostcode, address.postcode);
    await this.commonPage.selectOption(this.selectCountry, address.country);
    await this.commonPage.selectOption(this.selectRegion, address.region);
  }

  @step('Save address')
  async save(): Promise<void> {
    await this.commonPage.click(this.btnSave);
  }

  @step('Add address')
  async addAddress(address: Address): Promise<void> {
    await this.openNewAddress();
    await this.fillAddress(address);
    await this.save();
    await this.verifyAddressListed(address);
  }

  @step('Verify address is in the address book')
  async verifyAddressListed(address: Address): Promise<void> {
    await this.assertHelper.assertElementContainsText(
      this.addressList,
      address.address1,
      'Address book',
    );
  }

  @step('Verify Address 1 and City are required')
  async verifyAddressAndCityRequired(): Promise<void> {
    await this.assertHelper.assertElementHasText(this.msgAddress1Error, Messages.ADDRESS_INVALID);
    await this.assertHelper.assertElementHasText(this.msgCityError, Messages.CITY_INVALID);
  }
}
