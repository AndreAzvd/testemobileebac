export const config = {
    user: 'oauth-andre.azvd2002-05e72',
    key: 'e822030f-8d6f-4f69-8bc7-7087098a4b27',

    hostname: 'ondemand.us-west-1.saucelabs.com',
    port: 443,
    path: '/wd/hub',

    specs: [
        'specs/test.e2e.js'
    ],

    maxInstances: 1,

    capabilities: [{
        platformName: 'Android',
        'appium:app': 'storage:filename=ebacshop.aab',
        'appium:deviceName': 'Samsung.*',
        'appium:platformVersion': '13',
        'appium:automationName': 'UiAutomator2',

        'sauce:options': {
            build: 'appium-build-Y3MCJ',
            name: 'teste e2e appium',
            deviceOrientation: 'PORTRAIT',
        }
    }],

    logLevel: 'info',
    waitforTimeout: 10000,
    connectionRetryTimeout: 120000,
    connectionRetryCount: 3,

    framework: 'mocha',

    reporters: [
        'spec',
        ['allure', {
            outputDir: 'allure-results',
            disableWebdriverStepsReporting: true,
            disableWebdriverScreenshotsReporting: true
        }]
    ],

    mochaOpts: {
        ui: 'bdd',
        timeout: 60000
    }
};