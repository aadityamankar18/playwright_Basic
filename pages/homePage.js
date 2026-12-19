import { expect } from '@playwright/test';

class HomePage {
    constructor(page) {
        this.page = page;
        this.upgradeTab = page.getByRole('button', { name: 'Upgrade' });
        this.imageBtn   = page.locator("img.oxd-userdropdown-img");
        this.logoutBtn  = page.getByText('Logout');
        this.dashboardURL = /dashboard/;
        this.loginURL     = /login/;
    }

    async verifyDashboard() {
        await expect(this.page).toHaveURL(this.dashboardURL);
    }

    async verifyUpgradeTab() {
        await expect(this.upgradeTab).toBeVisible();
    }

    async dashboardActions() {         // renamed from "deshboard"
        await this.imageBtn.click();
        await this.logoutBtn.click();
    }

    async verifyLoggedOut() {
        await expect(this.page).toHaveURL(this.loginURL);
    }
}

module.exports = HomePage;