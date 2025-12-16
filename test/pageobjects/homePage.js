const Page = require('./page');

class HomePage extends Page {
    get selectedLoc() { return $('#selected-location'); }
    get homepageText() { return $('#content h4'); }
    get findPatientRecordMenu() { return $('#coreapps-activeVisitsHomepageLink-coreapps-activeVisitsHomepageLink-extension'); }
    get activeVisitsMenu() { return $('#org-openmrs-module-coreapps-activeVisitsHomepageLink-org-openmrs-module-coreapps-activeVisitsHomepageLink-extension'); }
    get captureVitalsMenu() { return $('#referenceapplication-vitals-referenceapplication-vitals-extension'); }
    get registPatientMenu() { return $('#referenceapplication-registrationapp-registerPatient-homepageLink-referenceapplication-registrationapp-registerPatient-homepageLink-extension'); }
    get appointmentSchedulingMenu() { return $('#appointmentschedulingui-homeAppLink-appointmentschedulingui-homeAppLink-extension'); }
    get reportsMenu() { return $('#reportingui-reports-homepagelink-reportingui-reports-homepagelink-extension'); }
    get dataManagementMenu() { return $('#coreapps-datamanagement-homepageLink-coreapps-datamanagement-homepageLink-extension'); }
    get configureMetadataMenu() { return $('#org-openmrs-module-adminui-configuremetadata-homepageLink-org-openmrs-module-adminui-configuremetadata-homepageLink-extension'); }
    get systemAdministrationMenu() { return $('#coreapps-systemadministration-homepageLink-coreapps-systemadministration-homepageLink-extension'); }
    get logoHeader() { return $('.logo'); }
    get myAccountMenu() { return $('.identifier'); }
    get locationDropdown() { return $('.change-location'); }
    get logoutBtn() { return $('.logout > a'); }
    get breadcrumbs() { return $('#breadcrumbs > li:nth-of-type(2)'); }

    setObjectMappingMenu(){
        return {
            'Find Patient Record': this.findPatientRecordMenu,
            'Active Visits': this.activeVisitsMenu,
            'Capture Vitals': this.captureVitalsMenu,
            'Register a patient': this.registPatientMenu,
            'Appointment Scheduling': this.appointmentSchedulingMenu,
            'Reports': this.reportsMenu,
            'Data Management': this.dataManagementMenu,
            'Configure Metadata': this.configureMetadataMenu,
            'System Administration': this.systemAdministrationMenu,
        }
    };

    async verifyCurrentLoc(loc) {
        await super.elementShouldHaveText(this.selectedLoc, loc);
    }

    async verifyRedirectedHomepage() {
        await super.urlShouldEquals(`${browser.options.baseUrl}/referenceapplication/home.page`)
    }

    async verifyHeader() {
        await super.elementShouldDisplayed(this.logoHeader);
        await super.elementShouldDisplayed(this.myAccountMenu);
        await super.elementShouldDisplayed(this.locationDropdown);
        await super.elementShouldDisplayed(this.logoutBtn);
    }

    async verifyHomepageText(text) {
        await super.elementShouldDisplayed(this.homepageText);
        await super.elementShouldHaveText(this.homepageText, text);
    }

    async verifyMainMenu() {
        await super.elementShouldDisplayed(this.findPatientRecordMenu);
        await super.elementShouldDisplayed(this.activeVisitsMenu);
        await super.elementShouldDisplayed(this.captureVitalsMenu);
        await super.elementShouldDisplayed(this.registPatientMenu);
        await super.elementShouldDisplayed(this.appointmentSchedulingMenu);
        await super.elementShouldDisplayed(this.reportsMenu);
        await super.elementShouldDisplayed(this.dataManagementMenu);
        await super.elementShouldDisplayed(this.configureMetadataMenu);
        await super.elementShouldDisplayed(this.systemAdministrationMenu);
    }

    async openHomepage() {
        await super.open('/referenceapplication/home.page');
    }

    async verifyRedirectedLoginPage() {
        await super.urlShouldEquals(`${browser.options.baseUrl}/login.htm`)
    }

    async clickMenu(menu) {
        await super.clickElement(this.setObjectMappingMenu()[menu]);
    }

    async verifyRedirectedToPage(page) {
        await super.elementShouldDisplayed(this.breadcrumbs);
        await super.elementShouldHaveText(this.breadcrumbs, page);
    }

}

module.exports = new HomePage();
