import { BaseComponent } from '../BaseComponent';

// One course in the catalog list. No locators of its own yet: tests only check that the card is shown.
export class CourseCard extends BaseComponent {
  static readonly selector = 'article.card';
}
