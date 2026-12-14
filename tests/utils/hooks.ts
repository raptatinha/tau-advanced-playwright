import { Page } from '@playwright/test';
import { buildUrl } from './uiUrlBuilder';
import BookPage from '../ui/pages/book-page';
import LoginPage from '../ui/pages/login-page';
import ProfilePage from '../ui/pages/profile-page';

async function beforeEach<T extends LoginPage|BookPage|ProfilePage>(
  page: Page,
  PageObjectParam: new (page: Page) => T, // changed from LoginPage|BookPage|ProfilePage: a class that can be created with new, so there are no red underlines
  targetPage: string,
  params?: Record<any, any>
) {
  await page.goto(buildUrl(targetPage, params));
  const pageObject = new PageObjectParam(page); // no await: creating a page object is not async
  return pageObject;
}

export default { beforeEach };
