import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { NavBar } from '../components/nar-bar.component';
import { ApiClient } from '../api/api-client';
import { UserFactory,User, createWebsiteUser } from '../data/factories/user.factory';
import {Homepage} from '../pages/Homepage.page';
import { AdminPage } from '../pages/Admin.page';
import {userCredentials} from '../components/userCred.component';
type Fixtures = {
  loginPage: LoginPage;
  Homepage: Homepage;
  AdminPage: AdminPage;
  userCredentials: userCredentials;
  navBar: NavBar;
  api: ApiClient;
  user: User;
  websiteUser: createWebsiteUser;
  createdUser: User;
  createNewWebsiteUser: createWebsiteUser;
};

export const test = base.extend<Fixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  Homepage: async ({ page }, use) => {
    await use(new Homepage(page));
  },
  AdminPage: async ({ page }, use) => {
    await use(new AdminPage(page));
  },
  userCredentials: async ({}, use) => {
    await use(userCredentials.fromEnv());
  },

  api: async ({ request }, use) => {
    await use(new ApiClient(request));
  },
  user: async ({}, use) => {
    await use(UserFactory.standard());
  },
  websiteUser: async({},use) =>
{
  await use(UserFactory.createWebsiteUser());
},  // Seeded via API before the test, deleted after it, even if the test fails.
  createdUser: async ({ api, user }, use) => {
    const created = await api.createUser(user);
    await use(created);
    await api.deleteUser(created.customerCode);
  },

  createNewWebsiteUser: async ({ websiteUser }, use) => {
    await use(websiteUser);
  }
});

export { expect };