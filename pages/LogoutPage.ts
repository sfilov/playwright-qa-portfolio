import { Page, Locator } from "@playwright/test";

export class LogoutPage {
   readonly page: Page;
   readonly hamburgerMenu: Locator;
   readonly logoutButton: Locator;

   constructor (page: Page) {
     this.page = page;
     this.hamburgerMenu = page.locator('#react-burger-menu-btn');
     this.logoutButton = page.locator('[data-test="logout-sidebar-link"]');
}

  async logout() {
    await this.hamburgerMenu.click();
    await this.logoutButton.click();
  }
}