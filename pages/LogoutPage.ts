import { Page, Locator } from "@playwright/test";

import class LogoutPage {
   readonly page: Page;
   readonly HamburgerMenu: Locator;
   readonly LogoutButton: Locator;

   constructor (page: Page) {
     this.page = page;
     this.HamburgerMenu = page.locator('[data-test="open-menu"]');
     this.LogoutButton = page.locator('[data-test="logout-sidebar-link"]');
}
}