import { Enquiry } from '@models/enquiry';

const enquiryWithLength = (length: number): Enquiry => ({
  name: 'QA Tester',
  email: 'qa.contact@example.com',
  message: 'a'.repeat(length),
});

export const VALID_ENQUIRY = enquiryWithLength(50);
export const ENQUIRY_WITH_INVALID_EMAIL: Enquiry = { ...VALID_ENQUIRY, email: 'abc' };
export const ACCEPTED_LENGTH_ENQUIRIES = [10, 3000].map(enquiryWithLength);
export const REJECTED_LENGTH_ENQUIRIES = [9, 3001].map(enquiryWithLength);

export const NEWSLETTER_EMAIL = 'qa.newsletter@example.com';
export const INVALID_NEWSLETTER_EMAILS = ['', 'abc'];
