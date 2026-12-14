import { test as setup } from '@playwright/test';
import LoginPage from '../ui/pages/login-page';
import mock from '../utils/mockLogin';
import uiPages from '../utils/uiPages';

const authFile = '.auth/mocked.json';

setup('authenticate with a mocked login', async ({ page, context }) => {
  const user = process.env.USERNAME || 'mock-user'; // the mock accepts any user, so .env is optional
  const password = process.env.PASSWORD || 'mock-password';
  const loginPage = new LoginPage(page);

  await mock.mockLogin(context, user, password);
  await page.goto(uiPages.login);
  await loginPage.doLogin(user, password);
  await loginPage.checkLoggedIn();
  await context.storageState({ path: authFile });
});
