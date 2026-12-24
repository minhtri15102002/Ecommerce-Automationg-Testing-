import {
  ACCEPTED_LENGTH_ENQUIRIES,
  ENQUIRY_WITH_INVALID_EMAIL,
  INVALID_NEWSLETTER_EMAILS,
  NEWSLETTER_EMAIL,
  REJECTED_LENGTH_ENQUIRIES,
  VALID_ENQUIRY,
} from '@data/contact.data';
import { test } from '@pages/base-page';
import { knownBug } from '@utilities/known-bug';

test.describe('Contact and newsletter', { tag: ['@regression', '@contact'] }, () => {
  test(
    'CN-01: should send a valid enquiry',
    { tag: ['@smoke', '@TC_CONT_001', '@creates-data'] },
    async ({ contactPage }) => {
      await contactPage.open();
      await contactPage.sendEnquiry(VALID_ENQUIRY);
      await contactPage.verifyEnquirySent();
    },
  );

  test(
    'CN-02: should show an error for every empty field',
    { tag: '@TC_CONT_002' },
    async ({ contactPage }) => {
      await contactPage.open();
      await contactPage.submit();
      await contactPage.verifyNameError();
      await contactPage.verifyEmailError();
      await contactPage.verifyEnquiryError();
    },
  );

  test(
    'CN-03: should reject a malformed email',
    { tag: '@TC_CONT_003' },
    async ({ contactPage }) => {
      await contactPage.open();
      await contactPage.sendEnquiry(ENQUIRY_WITH_INVALID_EMAIL);
      await contactPage.verifyEmailError();
    },
  );

  test(
    'CN-04: should enforce the enquiry length limits',
    { tag: ['@TC_CONT_004', '@creates-data'] },
    async ({ contactPage }) => {
      for (const enquiry of REJECTED_LENGTH_ENQUIRIES) {
        await contactPage.open();
        await contactPage.sendEnquiry(enquiry);
        await contactPage.verifyEnquiryError();
      }
      for (const enquiry of ACCEPTED_LENGTH_ENQUIRIES) {
        await contactPage.open();
        await contactPage.sendEnquiry(enquiry);
        await contactPage.verifyEnquirySent();
      }
    },
  );

  test(
    'CN-05: should send the newsletter subscription to the server',
    {
      tag: '@TC_CONT_005',
    },
    async ({ homePage }) => {
      await homePage.open();
      const isSent = await homePage.subscribeNewsletter(NEWSLETTER_EMAIL);
      knownBug('Only the button text changes; nothing is sent');
      await homePage.verifyNewsletterSent(isSent);
    },
  );

  test(
    'CN-06: should reject an empty or malformed newsletter email',
    { tag: '@TC_CONT_006' },
    async ({ homePage }) => {
      for (const email of INVALID_NEWSLETTER_EMAILS) {
        await homePage.open();
        await homePage.subscribeNewsletter(email);
        await homePage.verifyNewsletterEmailInvalid();
      }
    },
  );
});
