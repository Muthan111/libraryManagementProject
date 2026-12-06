import { Page, Locator } from '@playwright/test';
import { NavBar } from '../components/nar-bar.component';
import { createWebsiteUser } from '../data/factories/user.factory';
export class Homepage {
    readonly navBar: NavBar;
    private readonly welcomeHeading: Locator;
    private readonly fullNameInput: Locator;
    private readonly emailInput: Locator;
    private readonly passwordInput: Locator;
    private readonly isAdminCheckbox: Locator;
    private readonly signUpButton: Locator

    constructor(private readonly page: Page) {
        this.navBar = new NavBar(page);
        this.welcomeHeading = page.getByRole('heading', { name: 'Welcome to your library.' });
        this.fullNameInput = page.getByRole('textbox', { name: 'Full Name' });
        this.emailInput = page.getByRole('textbox', { name: 'Email' });
        this.passwordInput = page.getByRole('textbox', { name: 'Password' });
        this.isAdminCheckbox = page.getByRole('checkbox', { name: 'Admin' });
        this.signUpButton = page.getByRole('button', { name: 'Create account' });
    }
    async navigateToHome(): Promise<void> {
    await this.navBar.go('Home');
  }
  async signUp(websiteUser: createWebsiteUser): Promise<void> {
    await this.fullNameInput.fill(websiteUser.fullName);
    await this.emailInput.fill(websiteUser.email);
    await this.passwordInput.fill(websiteUser.password);
    await this.isAdminCheckbox.check();
    await this.signUpButton.click();
  }
}