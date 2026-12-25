import { expect, type Cookie, type Page } from '@playwright/test';
import { Footer, Header } from '@app/ui/components';

export abstract class BasePage {
  readonly header: Header;
  readonly footer: Footer;

  constructor(protected readonly page: Page) {
    this.header = new Header(page);
    this.footer = new Footer(page);
  }

  // For addresses without a constant url, e.g. a course page with a slug
  async openPath(path: string): Promise<void> {
    await this.page.goto(path);
  }

  async expectUrl(url: string | RegExp): Promise<void> {
    await expect(this.page).toHaveURL(url);
  }

  async expectCookie(name: string, attributes: Partial<Cookie>): Promise<void> {
    await expect.poll(() => this.cookie(name), { message: `cookie ${name}` }).toMatchObject(attributes);
  }

  async expectNoCookie(name: string): Promise<void> {
    await expect.poll(() => this.cookie(name), { message: `cookie ${name}` }).toBeUndefined();
  }

  private async cookie(name: string): Promise<Cookie | undefined> {
    const cookies = await this.page.context().cookies();

    return cookies.find((cookie) => cookie.name === name);
  }
}
