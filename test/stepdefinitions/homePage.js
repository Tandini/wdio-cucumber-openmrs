const { Given, When, Then } = require('@cucumber/cucumber');
const HomePage = require('../pageobjects/homePage'); 

Then(/^User can see current location as '(.*)'$/, async (loc) => {
  await HomePage.verifyCurrentLoc(loc);
});

Then(/^User should be redirected to Homepage$/, async () => {
  await HomePage.verifyRedirectedHomepage();
});

Then(/^User should see text "([^"]*)"$/, async (text) => {
  await HomePage.verifyHomepageText(text);
});

Then(/^User should see homepage main menu tiles$/, async () => {
  await HomePage.verifyMainMenu();
});

Then(/^User should see header$/, async () => {
  await HomePage.verifyHeader();
});

When(/^User access Homepage URL directly$/, async () => {
  await HomePage.openHomepage();
});

Then(/^User should be redirected to Login Page$/, async () => {
  await HomePage.verifyRedirectedLoginPage();
});

When(/^User click menu '(.*)'$/, async (menu) => {
  await HomePage.clickMenu(menu);
});

Then(/^User should be redirected to '(.*)' page$/, async (page) => {
  await HomePage.verifyRedirectedToPage(page);
});


