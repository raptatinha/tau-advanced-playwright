import { type Page, type Locator , type BrowserContext, expect } from '@playwright/test';
import uiPages from '../../utils/uiPages';

class MenuPage {
  readonly page: Page;
  readonly bookStoreAPI: Locator;
  readonly context: BrowserContext;
  readonly swaggerEndpoint: Locator;

  constructor(page: Page, context: BrowserContext) {
    this.page = page;
    this.context = context;
    this.bookStoreAPI = page.getByText('Book Store API', { exact: true });
    this.swaggerEndpoint = page.getByRole('button', { name: 'GET /BookStore/v1/Books', exact: true });
  }

  async openSwaggerAndCheck() {
    await this.page.goto(uiPages.bookStore);
    await this.bookStoreAPI.click();
    await expect(this.page).toHaveURL(/.*swagger/);
    // changed from the video: the Swagger page can take more than the default 5 seconds to load
    await expect(this.swaggerEndpoint).toBeVisible({ timeout: 15_000 }); // the URL changes before the content
  }
}

export default MenuPage;
