const reporter = require('@wdio/allure-reporter');
const { expect } = require('chai');
const mergeImg = require('merge-img');
const fs = require('fs');

const timeout = 10000;

const methodOptions = {
    returnAllCompareData: true,
};

class Page {
    async open(path) {
        await browser.url(path);
    }

    async waitElementDisplayed(element, timeout = 10000) {
        await element.waitForDisplayed({ timeout });
    }

    async inputElement(element, value) {
        await this.waitElementDisplayed(element);
        await element.clearValue();
        await element.setValue(value);
    }

    async clickElement(element) {
        await this.waitElementDisplayed(element);
        await element.click();
    }

    async urlShouldEquals(expectedUrl) {
        const currentUrl = await browser.getUrl();
        expect(currentUrl).to.equal(expectedUrl);
    }

    async getElementText(element) {
        return await element.getText();
    }

    async elementShouldHaveText(element, text) {
        await this.waitElementDisplayed(element);
        const res = await this.getElementText(element);
        expect(res).to.equal(text);
    }

    async elementShouldContainText(element, expectedText) {
        await this.waitElementDisplayed(element);
        const actualText = await this.getElementText(element);

        expect(
            actualText,
            `Expected element text to contain "${expectedText}" but got "${actualText}"`
        ).to.contain(expectedText);
    }

    async elementShouldDisplayed(element) {
        const isDisplayed = await element.isDisplayed();
        expect(isDisplayed).to.be.true;
    }

    async elementShouldNotDisplayed(element) {
        await element.waitForDisplayed({
            reverse: true,
            timeoutMsg: 'Element is still displayed'
        });
    }

    async elementShouldHaveAttribute(element, attribute, expectedValue, timeout = 10000) {
        await element.waitForDisplayed({ timeout, timeoutMsg: `Element ${await element.selector} not displayed` });
        const value = await element.getAttribute(attribute);
        expect(value).to.equal(expectedValue);
    }

    async urlShouldContain(expectedPartialUrl) {
        await browser.waitUntil(
            async () => (await browser.getUrl()).includes(expectedPartialUrl),
            { timeout: 10000 }
        );

        expect(await browser.getUrl()).to.contain(expectedPartialUrl);
    }
}

module.exports = Page;