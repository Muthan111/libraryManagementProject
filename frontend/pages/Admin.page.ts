import { Page, Locator } from '@playwright/test';
import { NavBar } from '../components/nar-bar.component';
import { AddBookPage } from './AddBook.page';
import { EditBookPage } from './EditBook.page';

export class AdminPage {
    readonly navBar: NavBar;
    private readonly adminHeading: Locator;
    private readonly bookRows: Locator;
    private readonly userRows: Locator;

    constructor(private readonly page: Page) {
        this.navBar = new NavBar(page);
        this.adminHeading = page.getByRole('heading', { name: 'Admin Panel' });
        this.bookRows = page.getByRole('row').filter({
            has: page.getByRole('cell'),
        });
        this.userRows = page
            .getByRole('heading', { name: 'Users', exact: true })
            .locator('..')
            .getByRole('row')
            .filter({
                has: page.getByRole('cell'),
            });
    }

    bookRow(title: string): Locator {
        return this.bookRows.filter({
            has: this.page.getByRole('cell', { name: title, exact: true }),
        });
    }

    editBookButton(title: string): Locator {
        return this.bookRow(title).getByRole('button', {
            name: 'Edit',
            exact: true,
        });
    }

    deleteBookButton(title: string): Locator {
        return this.bookRow(title).getByRole('button', {
            name: 'Delete',
            exact: true,
        });
    }

    userRow(email: string): Locator {
        return this.userRows.filter({
            has: this.page.getByRole('cell', { name: email, exact: true }),
        });
    }

    userRole(email: string): Locator {
        return this.userRow(email).getByRole('cell').nth(1);
    }

    editUserButton(email: string): Locator {
        return this.userRow(email).getByRole('button', {
            name: 'Edit',
            exact: true,
        });
    }
    addLibraryBookButton(): Locator {
        return this.page.getByRole('button', {
            name: 'Add Book',
            exact: true,
        });
    }

    deleteUserButton(email: string): Locator {
        return this.userRow(email).getByRole('button', {
            name: 'Delete',
            exact: true,
        });
    }

    async navigateToAdmin(): Promise<void> {
    await this.navBar.go('Admin');
  }
  async navigateToEditBookPage(title: string): Promise<EditBookPage> {
    await this.editBookButton(title).click();
    return new EditBookPage(this.page);
  }

  async navigateToAddBookPage(): Promise<AddBookPage> {
    await this.addLibraryBookButton().click();
    return new AddBookPage(this.page);
  }


}