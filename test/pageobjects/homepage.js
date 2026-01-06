import { $ } from '@wdio/globals';

class HomePage {

    async openMenu() {
        await $(`~id:tab-${menu}`).click();
    }
}

export default new HomePage();