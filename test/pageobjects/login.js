const Page = require('./page');

class LoginPage extends Page {
    get fieldUsername() { return $('#username'); }
    get fieldPassword() { return $('#password'); }
    get btnLogin() { return $('#loginButton'); }
    get inpatientWardLoc() { return $('.border .select li:nth-of-type(1)'); }
    get isolationWardLoc() { return $('.border .select li:nth-of-type(2)'); }
    get laboratoryLoc() { return $('.border .select li:nth-of-type(3)'); }
    get outpatientClinicLoc() { return $('.border .select li:nth-of-type(4)'); }
    get pharmacyLoc() { return $('.border .select li:nth-of-type(5)'); }
    get registrationDeskLoc() { return $('.border .select li:nth-of-type(6)'); }
    get errorMessage() { return $('#error-message'); }
    get errorMessageLoc() { return $('#sessionLocationError'); }
    get logoHeader() { return $('.logo'); }
    get loginTitle() { return $('.w-auto'); }
    get usernameLabel() { return $("[for='username']"); }
    get passwordLabel() { return $("[for='password']"); }
    get locationLabel() { return $("[for='sessionLocation']"); }
    get cantLoginChoice() { return $('#cantLogin'); }
    get togglePass() { return $('#togglePassword'); }
    get cantLoginPopUp() { return $('#cannotLoginPopup'); }
    get cantLoginPopupTitle() { return $('.dialog-header h3'); }
    get cantLoginPopupDesc() { return $('.dialog-instructions'); }
    get okayBtn() { return $('.dialog-content button'); } 

    setObjectMappingLocation(){
        return {
            'Inpatient Ward': this.inpatientWardLoc,
            'Isolation Ward': this.isolationWardLoc,
            'Laboratory': this.laboratoryLoc,
            'Outpatient Clinic': this.outpatientClinicLoc,
            'Pharmacy': this.pharmacyLoc,
            'Registration Desk': this.registrationDeskLoc,
        }
    };

    async openLoginPage() {
        await super.open('/login.htm');
    }

    async inputUsername(username) {
        await super.inputElement(this.fieldUsername, username);
    }

    async inputPassword(password) {
        await super.inputElement(this.fieldPassword, password);
    }

    async descLogin(loc) {
        await super.clickElement(this.setObjectMappingLocation()[loc]);
    }

    async clickLogin() {
        await super.clickElement(this.btnLogin);
    }

    async verifyLoginSuccess() {
        await super.urlShouldEquals(`${browser.options.baseUrl}/referenceapplication/home.page`)
    }

    async verifyErrorMessage(error) {
        await super.elementShouldDisplayed(this.errorMessage);
        await super.elementShouldHaveText(this.errorMessage, error);
    }

    async verifyLocErrorMessage(error) {
        await super.elementShouldDisplayed(this.errorMessageLoc);
        await super.elementShouldHaveText(this.errorMessageLoc, error);
    }

    async verifyLoginPage() {
        await super.elementShouldDisplayed(this.logoHeader);
        await super.elementShouldDisplayed(this.loginTitle);
        await super.elementShouldHaveText(this.loginTitle, 'LOGIN');
        await super.elementShouldDisplayed(this.usernameLabel);
        await super.elementShouldHaveText(this.usernameLabel, 'Username:');
        await super.elementShouldDisplayed(this.fieldUsername);
        await super.elementShouldDisplayed(this.usernameLabel);
        await super.elementShouldHaveText(this.passwordLabel, 'Password:');
        await super.elementShouldDisplayed(this.fieldPassword);
        await super.elementShouldDisplayed(this.locationLabel);
        await super.elementShouldHaveText(this.locationLabel, 'Location for this session:');
        await super.elementShouldDisplayed(this.inpatientWardLoc);
        await super.elementShouldDisplayed(this.isolationWardLoc);
        await super.elementShouldDisplayed(this.laboratoryLoc);
        await super.elementShouldDisplayed(this.outpatientClinicLoc);
        await super.elementShouldDisplayed(this.pharmacyLoc);
        await super.elementShouldDisplayed(this.registrationDeskLoc);
        await super.elementShouldDisplayed(this.btnLogin);
        await super.elementShouldDisplayed(this.cantLoginChoice);
    }

    async clickShowPass() {
        await super.clickElement(this.togglePass);
    }

    async verifyTextPass() {
        await super.elementShouldHaveAttribute(this.fieldPassword, 'type', 'text');
    }

    async verifyPassMasked() {
        await super.elementShouldHaveAttribute(this.fieldPassword, 'type', 'password');
    }

    async clickCantLogin() {
        await super.clickElement(this.cantLoginChoice);
    }

    async verifyCantLoginPopup() {
        await super.elementShouldDisplayed(this.cantLoginPopUp);
        await super.elementShouldDisplayed(this.cantLoginPopupTitle);
        await super.elementShouldHaveText(this.cantLoginPopupTitle, "Can't log in?");
        await super.elementShouldDisplayed(this.cantLoginPopupDesc);
        await super.elementShouldHaveText(this.cantLoginPopupDesc, 'Please contact your System Administrator.');
        await super.elementShouldDisplayed(this.okayBtn);
    }

    async clickOK() {
        await super.clickElement(this.okayBtn);
    }

    async verifyCantLoginPopupClose() {
        await super.elementShouldNotDisplayed(this.cantLoginPopUp);
    }

    async clickOpenMRSLogo() {
        await super.clickElement(this.logoHeader);
    }
}

module.exports = new LoginPage();
