const { Given, When, Then } = require('@cucumber/cucumber');
const LoginPage = require('../pageobjects/login'); 

Given(/^a web browser is on the OpenMRS Login Page$/, async () => {
  await LoginPage.openLoginPage();
});

When(/^User fill Username '(.*)'$/, async (username) => {
  await LoginPage.inputUsername(username);
});

When(/^User fill Password '(.*)'$/, async (password) => {
  await LoginPage.inputPassword(password);
});

When(/^User select Location '(.*)'$/, async (loc) => {
  await LoginPage.descLogin(loc);
});

When(/^User click Log In button$/, async () => {
  await LoginPage.clickLogin();
});

Then(/^User Login successfully$/, async () => {
  await LoginPage.verifyLoginSuccess();
});

Then(/^User can see error message "([^"]*)"$/, async (error) => {
  await LoginPage.verifyErrorMessage(error);
});

Then(/^User can see location error message "([^"]*)"$/, async (error) => {
  await LoginPage.verifyLocErrorMessage(error);
});

Then(/^User can see all required elements on Login Page$/, async () => {
  await LoginPage.verifyLoginPage();
});

When(/^User click show Password icon$/, async () => {
  await LoginPage.clickShowPass();
});

Then(/^Password is displayed as plain text$/, async () => {
  await LoginPage.verifyTextPass();
});

Then(/^Password characters are masked$/, async () => {
  await LoginPage.verifyPassMasked();
});

When(/^User clicks Can't Login link$/, async () => {
  await LoginPage.clickCantLogin();
});

Then(/^User can see Can't Login popup$/, async () => {
  await LoginPage.verifyCantLoginPopup();
});

When(/^User clicks OK button on Can't Login popup$/, async () => {
  await LoginPage.clickOK();
});

Then(/^Can't Login popup is closed$/, async () => {
  await LoginPage.verifyCantLoginPopupClose();
});

When(/^User clicks OpenMRS logo$/, async () => {
  await LoginPage.clickOpenMRSLogo();
});

Then(/^Login Page is refreshed$/, async () => {
  await LoginPage.verifyLoginPage();
});