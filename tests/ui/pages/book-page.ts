import { type Page, type Locator , expect } from '@playwright/test';
import { buildUrl } from '../../utils/uiUrlBuilder';
import messages from '../../utils/messages';
import pages from '../../utils/pages';

class BookPage {
  readonly page: Page;
  readonly addToYourCollectionButton: Locator;
  readonly backToBookStoreButton: Locator;
  readonly isbnLabel: Locator;
  readonly speakingJSBook: Locator;
  readonly speakingJSBookIsbnLabel: Locator;
  readonly titleLabel: Locator;
 
  constructor(page: Page) {
    this.page = page;
    this.addToYourCollectionButton = page.getByText('Add To Your Collection', { exact: true });
    this.backToBookStoreButton = page.getByText('Back To Book Store', { exact: true });
    this.isbnLabel = page.locator('#ISBN-wrapper').nth(1); // suggestion: page.getByText('9781449365035', { exact: true })
    this.speakingJSBook = page.getByText('Speaking JavaScript', { exact: true });
    this.speakingJSBookIsbnLabel = page.getByText('9781449365035', { exact: true });
    this.titleLabel = page.locator('#title-wrapper').locator('#userName-value'); // suggestion: page.getByText('Speaking JavaScript', { exact: true })
  }

  async goto(isbn: string) {
    const params = { search: isbn }; // changed from the video: demoqa now uses ?search= instead of ?book=
    const url = buildUrl(pages.bookStorePage, params);
    await this.page.goto(url);
  }

  // Changed from the video, which used page.on('dialog'). That listener didn't make the test wait,
  // so the test could end before the message was checked, and new books were never checked.
  // waitForEvent waits for the message and checks it for new and duplicate books.
  // Promise.all starts waiting before the click, and stops waiting if the click fails.
  async addToYourCollection(isDupe?: boolean) {
    const expectedMessage = isDupe ? messages.book.duplicate : messages.book.added;
    const [dialog] = await Promise.all([
      this.page.waitForEvent('dialog'),
      this.addToYourCollectionButton.click(),
    ]);
    const dialogMessage = dialog.message();
    await dialog.accept();
    expect(dialogMessage).toBe(expectedMessage);
  }

  async checkSpeakingJSIsbn() {
    await expect (this.speakingJSBookIsbnLabel).toBeVisible();
  }

  async checkTitle(title: string) {
  }

  async checkAddedToYourCollection(isDupe: boolean) {
  }

  async clickAtSpeakingJSBook() {
    await this.speakingJSBook.click();
  }
}

export default BookPage;
