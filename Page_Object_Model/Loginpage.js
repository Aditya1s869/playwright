class LoginPage {
      constructor(page) {

        this.page = page;

        this.username = page.getByLabel("Username");

        this.password = page.getByLabel("Password");

        this.submitButton = page.getByRole("button",{name:"Submit"});

        this.errorMessage = page.locator("#error");
    }

    async login(username,password) {

        await this.username.fill(username);

        await this.password.fill(password);

        await this.submitButton.click();
    }
}

export default LoginPage