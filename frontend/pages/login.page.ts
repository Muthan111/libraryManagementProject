import { Page, Locator } from '@playwright/test';
import { NavBar } from '../components/nar-bar.component';
import { User } from '../data/factories/user.factory';
export class LoginPage {
  readonly navBar: NavBar;
  private readonly email: Locator;
  private readonly passwordInput: Locator;
  private readonly submitButton: Locator;

  constructor(private readonly page: Page) {
    this.navBar = new NavBar(page);
    // await this.navBar.go('Login');'
    // this.navBar.go('Login');
    this.email = page.getByRole('textbox', { name: 'Email' })
    this.passwordInput = page.getByRole('textbox', { name: 'Password' })
    this.submitButton = page.getByRole('button', { name: 'Sign in' });
  }

  async navigateToLogin(): Promise<void> {
    await this.navBar.go('Login');
  }
  async signIn(user: User) {
    await this.email.fill(user.email);
    await this.passwordInput.fill(user.password);
    await this.submitButton.click();
  }

  async signInWithCredentials(email: string, password: string) {
    await this.email.fill(email);
    await this.passwordInput.fill(password);
    await this.submitButton.click();
  }
}