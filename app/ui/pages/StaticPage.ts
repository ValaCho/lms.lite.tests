import { BasePage } from './BasePage';

export abstract class StaticPage extends BasePage {
  abstract readonly url: string;

  async open(): Promise<void> {
    await this.page.goto(this.url);
  }
}
