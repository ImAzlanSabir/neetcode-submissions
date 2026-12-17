class Solution {
    /**
     * @param {string[]} strs
     * @return {string}
     */
    encode(strs) {
        let res = "";
        for (let i of strs) {
            res += `${i.length + "#" + i}`;
        }

        return res;
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str) {
        let res = [];
        let i = 0;

        while (i < str.length) {
            let j = i;

            while (str[j] !== "#") j++;

            const length = parseInt(str.slice(i, j), 10);
            const wordStart = j + 1;
            const wordEnd = wordStart + length;

            res.push(str.slice(wordStart, wordEnd));

            i = wordEnd;
        }

        return res;
    }
}
