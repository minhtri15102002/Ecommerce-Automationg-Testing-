import { Review } from '@models/review';

const reviewWithLength = (length: number): Review => ({
  author: 'QA Tester',
  text: 'a'.repeat(length),
  rating: 5,
});

export const VALID_REVIEW = reviewWithLength(50);
export const REVIEW_WITHOUT_RATING: Review = { ...VALID_REVIEW, rating: undefined };
export const REVIEW_WITHOUT_AUTHOR: Review = { ...VALID_REVIEW, author: '' };
export const ACCEPTED_LENGTH_REVIEWS = [25, 1000].map(reviewWithLength);
export const REJECTED_LENGTH_REVIEWS = [24, 1001].map(reviewWithLength);
