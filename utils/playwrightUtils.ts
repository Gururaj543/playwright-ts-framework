import type { Page, Locator } from '@playwright/test';

export class PlaywrightUtils {
  constructor(private page: Page) {}

  /** Click an element */
  async click(selector: string) {
    await this.page.click(selector);
  }

  /** Fill an input field */
  async type(selector: string, text: string) {
    await this.page.fill(selector, text);
  }

  /** Check if element is visible */
  async isVisible(selector: string): Promise<boolean> {
    return await this.page.isVisible(selector);
  }

  /** Wait for an element to appear */
  async waitForSelector(selector: string) {
    await this.page.waitForSelector(selector);
  }

  /** Get text content of an element */
  async getText(selector: string): Promise<string> {
    const text = await this.page.textContent(selector);
    return text ?? '';
  }

  /** Get attribute value from element */
  async getAttribute(selector: string, attribute: string): Promise<string> {
    const attr = await this.page.getAttribute(selector, attribute);
    return attr ?? '';
  }

  /** Select dropdown by value */
  async selectByValue(selector: string, value: string) {
    await this.page.selectOption(selector, { value });
  }

  /** Select dropdown by visible text */
  async selectByLabel(selector: string, label: string) {
    await this.page.selectOption(selector, { label });
  }

  /** Check a checkbox */
  async check(selector: string) {
    await this.page.check(selector);
  }

  /** Uncheck a checkbox */
  async uncheck(selector: string) {
    await this.page.uncheck(selector);
  }

  /** Hover over an element */
  async hover(selector: string) {
    await this.page.hover(selector);
  }

  /** Upload a file */
  async uploadFile(selector: string, filePath: string) {
    const input = this.page.locator(selector);
    await input.setInputFiles(filePath);
  }

  /** Press a key in an input */
  async pressKey(selector: string, key: string) {
    await this.page.locator(selector).press(key);
  }

  /** Get element count */
  async getElementCount(selector: string): Promise<number> {
    return await this.page.locator(selector).count();
  }

  /** Get all inner texts matching selector */
  async getAllTexts(selector: string): Promise<string[]> {
    const elements = this.page.locator(selector);
    const count = await elements.count();
    const texts = [];

    for (let i = 0; i < count; i++) {
      const text = await elements.nth(i).textContent();
      texts.push(text ?? '');
    }

    return texts;
  }

  /** Assert that an element contains text */
  async assertContainsText(selector: string, expectedText: string): Promise<boolean> {
    const actual = await this.getText(selector);
    return actual.includes(expectedText);
  }

  /** Scroll to element */
  async scrollToElement(selector: string) {
    await this.page.locator(selector).scrollIntoViewIfNeeded();
  }

  /** Wait for navigation */
  async waitForNavigation() {
    await this.page.waitForNavigation();
  }

  /** Reload the current page */
  async reload() {
    await this.page.reload();
  }

  /** Navigate to a URL */
  async navigateTo(url: string) {
    await this.page.goto(url);
  }

  /** Take screenshot */
  async takeScreenshot(path: string) {
    await this.page.screenshot({ path });
  }
}
