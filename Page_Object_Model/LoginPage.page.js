class LoginPage{
    constructor(page){
        this.usernameTxtField=page.locator("#username");
        this.PasswordTxtField=page.locator("#password");
        this.SubmitButton=page.locator("#submit");
        this.logoutBtn=page.getByRole('link',{name:"Log out"})
    }
    
}

export default LoginPage;