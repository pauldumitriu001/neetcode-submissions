class Solution {
    /**
     * @param {string[]} strs
     * @returns {string}
     */
    encode(strs) {
        let resu = "";
        for(let str of strs){
            resu = resu.concat(`!#${str.length % 10}`, str)
        }
        return resu;
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str) {
        let resu = str.split('!#')
        resu.shift();
        for(let i = 0; i < resu.length; i++)
            resu[i] = resu[i].slice(1)
        return resu;
    }
}
