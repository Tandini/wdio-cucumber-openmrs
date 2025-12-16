const path = require("path");

exports.config = {
    runner: 'local',

    specs: [
        './test/features/**/*.feature'
    ],

    exclude: [],

    maxInstances: 1,

    capabilities: [{
        maxInstances: 5,
        browserName: 'chrome',
        acceptInsecureCerts: true,
        'goog:chromeOptions': {
            args: [
                '--user-agent=Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/51.0.2704.103 Safari/537.36',
                '--enable-automation',
                '--window-size=1440,768',
                '--start-maximized',
                '--no-sandbox',
                '--disable-webgl=true',
                '--disable-3d-apis=true',
                '--host-resolver-rules=MAP *.api.useinsider.com/* 127.0.0.1'
            ],
            prefs: {
                'credentials_enable_service': false,
                'profile': {
                  'password_manager_enabled': false,
                  'default_content_setting_values': {
                    'geolocation': 2
                  }
                }
            },
            w3c: true,
        }
    }],

    logLevel: 'error',
    screenshotPath: './test/reports/screenShots/',

    bail: 0,
    baseUrl: 'https://o2.openmrs.org/openmrs',
    waitforTimeout: 10000,
    connectionRetryTimeout: 120000,
    connectionRetryCount: 3,

    services: [
        'chromedriver'
    ],

    framework: 'cucumber',

    reporters: [
        'spec',
        ['allure', {
            outputDir: './test/reports/allure-results',
            disableWebdriverStepsReporting: true,
            disableWebdriverScreenshotsReporting: false,
            useCucumberStepReporter: true,
        }],
        ['json', {
            outputDir: 'json-results'
        }],
    ],

    cucumberOpts: {
        require: ['./test/stepdefinitions/**/*.js'],
        requireModule: ['@babel/register'],
        failFast: false,
        format: ['pretty'],
        strict: false,
        tagExpression: '',
        timeout: 120000,
        ignoreUndefinedDefinitions: false
    },

    before: function (capabilities, specs) {
        const chai = require('chai');
        const chaiWebdriver = require('chai-webdriverio').default;
        chai.use(chaiWebdriver(browser));

        global.expect = chai.expect;
        global.assert = chai.assert;
        global.should = chai.should();
    },

    afterTest: function(test) {
        if (test.error !== undefined) {
            browser.takeScreenshot();
        }
    },

    beforeScenario: function (world) {
        browser.reloadSession();
        global.currentScenario = world.pickle.name;
    },

    beforeStep: function (step) {
        global.currentStep = step.text;
    },

    afterStep: function (uri, feature, step) {
        if(step.passed !== true || step.keyword.includes('Then')) { 
            browser.takeScreenshot();
        }
    },

    afterScenario: function () {
        browser.closeWindow();
    }
}
