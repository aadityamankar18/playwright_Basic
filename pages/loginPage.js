class LoginPage {
    constructor(page) {
        this.page = page;
        this.userName = page.getByPlaceholder('Username');
        this.password = page.getByPlaceholder('Password');
        this.loginBtn = page.getByRole('button', { name: 'Login' });
    }

    async goto() {
        await this.page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    }

    async loginToApplication(user = 'Admin', pass = 'admin123') {
        await this.userName.fill(user);
        await this.password.fill(pass);
        await this.loginBtn.click();
    }
}

module.exports = LoginPage;