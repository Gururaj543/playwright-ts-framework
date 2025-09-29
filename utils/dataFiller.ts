// utils/dataFiller.ts
import type { Page } from '@playwright/test';
import { PlaywrightUtils } from './playwrightUtils';

export class DataFiller {
  constructor(private page: Page, private utils = new PlaywrightUtils(page)) {}

  async fillFields(data: Record<string, string>) {
    for (const [selector, value] of Object.entries(data)) {
      await this.utils.type(selector, value);
    }
  }
}
