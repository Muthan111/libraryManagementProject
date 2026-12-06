// components/nav-bar.component.ts
import { Page, Locator } from '@playwright/test';

export class NavBar {
  private readonly nav: Locator;

  constructor(page: Page) {
    this.nav = page.getByRole('navigation');
  }

  link(name: 'Home' | 'Books' | 'Borrowed Books' | 'Profile' | 'Admin' | 'Login'): Locator {
    return this.nav.getByRole('link', { name, exact: true });
  }

  async go(name: 'Home' | 'Books' | 'Borrowed Books' | 'Profile' | 'Admin' | 'Login') {
    await this.link(name).click();
  }
}