import { expect } from '@wdio/globals'
import homePage from '../test/pageobjects/homepage';
import profilepage from '../test/pageobjects/profilepage';
import loginPage from '../test/pageobjects/loginpage';

describe('My Login application', () => {
    it('should login with valid credentials', async () => {
        await homePage.openMenu('profile');
        await loginPage.login('cliente@ebac.art.br', 'GD*peToHNJ1#c$sgk08EaYJQ');
        await homePage.openMenu('profile');
        expect(await profilepage.profilename('cliente').isDisplayed()).to.be.true;
        await driver.pause(10000);
    })
});

