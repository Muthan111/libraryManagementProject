import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { NavBar } from '../components/nar-bar.component';
import { ApiClient } from '../api/api-client';
import { UserFactory,User } from '../data/factories/user.factory';
type Fixtures = {
  loginPage: LoginPage;
  navBar: NavBar;
  api: ApiClient;
  user: User;
  createdUser: User;
};

export const test = base.extend<Fixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  api: async ({ request }, use) => {
    await use(new ApiClient(request));
  },
  user: async ({}, use) => {
    await use(UserFactory.standard());
  },
  // Seeded via API before the test, deleted after it, even if the test fails.
  createdUser: async ({ api, user }, use) => {
    const created = await api.createUser(user);
    await use(created);
    await api.deleteUser(created.customerCode);
  },
});

export { expect };