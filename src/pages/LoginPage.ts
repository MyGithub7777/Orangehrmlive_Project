import type { Page, Locator } from '@playwright/test';

export class LoginPage {
  private readonly username_input: Locator;
  private readonly password_input: Locator;
  private readonly login_button: Locator;
  private readonly products_title: Locator;
  private readonly error_message: Locator;

  constructor(private readonly page: Page) {
    this.username_input = page.locator('#user-name');
    this.password_input = page.locator('#password');
    this.login_button = page.locator('#login-button');
    this.products_title = page.locator('.title');
    this.error_message = page.locator('[data-test="error"]');
  }

  async navigate() {
    await this.page.goto('/');
  }

  async enterUsernameInInput(username: string) {
    await this.username_input.fill(username);
  }

  async enterPasswordInInput(password: string) {
    await this.password_input.fill(password);
  }

  async clickOnLogin() {
    await this.login_button.click();
  }

  getProductsTitle(): Locator {
    return this.products_title;
  }

  getErrorMessage(): Locator {
    return this.error_message;
  }
}
