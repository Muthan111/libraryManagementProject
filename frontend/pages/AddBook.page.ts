import { Page, Locator } from '@playwright/test';
import { NavBar } from '../components/nar-bar.component';

type BookDetails = {
    name: string;
    author: string;
    isbn: string;
};

export class AddBookPage {
    readonly navBar: NavBar;
    private readonly addBookName: Locator;
    private readonly addBookAuthor: Locator;
    private readonly addBookISBN: Locator;
    private readonly saveButton: Locator;

    constructor(page: Page) {
        this.navBar = new NavBar(page);
        this.addBookName = page.getByRole('textbox', { name: 'Name' });
        this.addBookAuthor = page.getByRole('textbox', { name: 'Author' });
        this.addBookISBN = page.getByRole('textbox', { name: 'ISBN' });
        this.saveButton = page.getByRole('button', {
            name: 'Save',
            exact: true,
        });
    }

    async addBook(details: BookDetails): Promise<void> {
        await this.addBookName.fill(details.name);
        await this.addBookAuthor.fill(details.author);
        await this.addBookISBN.fill(details.isbn);
        await this.saveButton.click();
    }
}