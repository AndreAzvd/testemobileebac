import { $ } from '@wdio/globals';

class profilepage{

    async profilename (name) { 
        return await $('id:profile_name'); }
}

export default new profilepage();