export interface Review {
  author: string;
  text: string;
  /** Leave undefined to submit without choosing a rating. */
  rating?: 1 | 2 | 3 | 4 | 5;
}
