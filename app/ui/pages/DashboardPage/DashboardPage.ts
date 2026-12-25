import { expect, type Page } from '@playwright/test';
import { CourseProgressCard } from '@app/ui/components';
import { StaticPage } from '../StaticPage';
import { DashboardPageLocators } from './DashboardPageLocators';

export class DashboardPage extends StaticPage {
  readonly url = '/dashboard';

  private readonly locators: DashboardPageLocators;

  constructor(page: Page) {
    super(page);
    this.locators = new DashboardPageLocators(page);
  }

  courseByTitle(title: string): CourseProgressCard {
    return new CourseProgressCard(
      this.locators.courseCards.filter({ has: this.page.getByRole('heading', { name: title }) }),
    );
  }

  async expectWelcome(text: string): Promise<void> {
    await expect(this.locators.welcomeMessage).toContainText(text);
  }
}
