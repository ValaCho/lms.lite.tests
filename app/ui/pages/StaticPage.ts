import { BasePage } from './BasePage';

// A page with a constant address. Pages whose address has a slug or an id extend BasePage instead:
// they have no open(), so a test cannot open the wrong page by mistake.
export abstract class StaticPage extends BasePage {
  abstract readonly url: string;

  async open(): Promise<void> {
    await this.page.goto(this.url);
  }
}
