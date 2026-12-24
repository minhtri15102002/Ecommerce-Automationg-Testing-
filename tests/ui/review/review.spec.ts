import { PRODUCTS } from '@data/products.data';
import {
  ACCEPTED_LENGTH_REVIEWS,
  REJECTED_LENGTH_REVIEWS,
  REVIEW_WITHOUT_AUTHOR,
  REVIEW_WITHOUT_RATING,
  VALID_REVIEW,
} from '@data/reviews.data';
import { test } from '@pages/base-page';
import { knownBug } from '@utilities/known-bug';

test.describe('Product review', { tag: ['@regression', '@review'] }, () => {
  test.beforeEach(async ({ productPage }) => {
    await productPage.open(PRODUCTS.htcTouchHd);
    await productPage.openReviews();
  });

  test(
    'RV-01: should submit a valid review for approval',
    { tag: ['@smoke', '@TC_REV_001', '@creates-data'] },
    async ({ productPage }) => {
      await productPage.submitReview(VALID_REVIEW);
      await productPage.verifyReviewSubmitted();
    },
  );

  test(
    'RV-02: should require a rating',
    {
      tag: '@TC_REV_002',
    },
    async ({ productPage }) => {
      await productPage.submitReview(REVIEW_WITHOUT_RATING);
      knownBug('A PHP warning breaks the JSON response, so no error is shown');
      await productPage.verifyReviewRatingError();
    },
  );

  test('RV-03: should require a name', { tag: '@TC_REV_003' }, async ({ productPage }) => {
    await productPage.submitReview(REVIEW_WITHOUT_AUTHOR);
    await productPage.verifyReviewAuthorError();
  });

  test(
    'RV-04: should enforce the review length limits',
    { tag: ['@TC_REV_004', '@creates-data'] },
    async ({ productPage }) => {
      for (const review of REJECTED_LENGTH_REVIEWS) {
        await productPage.submitReview(review);
        await productPage.verifyReviewTextError();
      }
      for (const review of ACCEPTED_LENGTH_REVIEWS) {
        await productPage.open(PRODUCTS.htcTouchHd);
        await productPage.openReviews();
        await productPage.submitReview(review);
        await productPage.verifyReviewSubmitted();
      }
    },
  );

  test.skip(
    'RV-05: should show HTML in a published review as text',
    {
      tag: '@TC_REV_005',
      annotation: { type: 'manual', description: 'Needs an admin to approve the review first' },
    },
    () => {},
  );
});
