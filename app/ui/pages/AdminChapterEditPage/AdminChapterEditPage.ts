import { expect, type Page } from '@playwright/test';
import {
  ChapterForm,
  CollapsibleSection,
  ExerciseForm,
  type CodeData,
  type QuizData,
} from '../../components';
import { BasePage } from '../BasePage';
import { AdminChapterEditPageLocators } from './AdminChapterEditPageLocators';

export class AdminChapterEditPage extends BasePage {
  url = '/admin/courses';

  readonly contentForm: ChapterForm;

  private readonly locators: AdminChapterEditPageLocators;

  constructor(page: Page) {
    super(page);
    this.locators = new AdminChapterEditPageLocators(page);
    this.contentForm = new ChapterForm(this.locators.contentForm);
  }

  async preview(): Promise<void> {
    await this.locators.previewLink.click();
    await this.expectUrl(/\/learn\//);
  }

  async addQuiz(data: QuizData): Promise<void> {
    const form = await this.openNewExerciseForm();

    await form.fillQuiz(data);
    await form.submit();
  }

  async addCode(data: CodeData): Promise<void> {
    const form = await this.openNewExerciseForm();

    await form.fillCode(data);
    await form.submit();
  }

  async deleteExercise(title: string): Promise<void> {
    const exercise = this.exerciseSection(title);

    await exercise.expand();
    await exercise.clickAndConfirm('Видалити вправу');
  }

  async expectExercisesCount(count: number): Promise<void> {
    await expect(this.locators.exercisesHeading).toHaveText(`Вправи (${count})`);
  }

  private async openNewExerciseForm(): Promise<ExerciseForm> {
    const section = this.exerciseSection('Нова вправа');

    await section.expand();
    return new ExerciseForm(section.formRoot);
  }

  private exerciseSection(summary: string): CollapsibleSection {
    return new CollapsibleSection(
      this.locators.exerciseSections.filter({
        has: this.page.locator('summary', { hasText: summary }),
      }),
    );
  }
}
