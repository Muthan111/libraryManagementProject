import { Page, Locator } from '@playwright/test';
import { NavBar } from '../components/nar-bar.component';

type BookDetails = {
    name?: string;
    author?: string;
    isbn?: string;
};

export class EditBookPage {
    readonly navBar: NavBar;
    private readonly editBookName: Locator;
    private readonly editBookAuthor: Locator;
    private readonly editBookISBN: Locator;
    private readonly editBookCode: Locator;
    private readonly saveButton: Locator;
    private readonly cancelButton: Locator;

    constructor(page: Page) {
        this.navBar = new NavBar(page);
        this.editBookName = page.getByRole('textbox', { name: 'Name' });
        this.editBookAuthor = page.getByRole('textbox', { name: 'Author' });
        this.editBookISBN = page.getByRole('textbox', { name: 'ISBN' });
        this.editBookCode = page.getByRole('textbox', { name: 'Book Code' });
        this.saveButton = page.getByRole('button', { name: 'Save', exact: true });
        this.cancelButton = page.getByRole('button', {
            name: 'Cancel',
            exact: true,
        });
    }

    async editBook(details: BookDetails): Promise<void> {
        if (details.name !== undefined) {
            await this.editBookName.fill(details.name);
        }
        if (details.author !== undefined) {
            await this.editBookAuthor.fill(details.author);
        }
        if (details.isbn !== undefined) {
            await this.editBookISBN.fill(details.isbn);
        }
    }

    async saveBook(): Promise<void> {
        await this.saveButton.click();
    }

    async cancelEdit(): Promise<void> {
        await this.cancelButton.click();
    }

    bookCode(): Locator {
        return this.editBookCode;
    }
}
