// pages/loginPage.ts
import type { Page } from '@playwright/test';
import { GlobalLocators } from '../locators/globalLocators';
import { PlaywrightUtils } from '../utils/playwrightUtils';

export class LoginPage {
  private utils: PlaywrightUtils;

  constructor(private page: Page) {
    this.utils = new PlaywrightUtils(page);
  }

  async login(username: string, password: string) {
    await this.utils.type(GlobalLocators.login.usernameInput, username);
    await this.utils.type(GlobalLocators.login.passwordInput, password);
    await this.utils.click(GlobalLocators.login.submitButton);
  }
}
