class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        let grp = {};
        for (let item of strs) {
            let key = item.split("").sort().join("");
            if (!grp[key]) {
                grp[key] = [];
            }

            grp[key].push(item);
        }
        return Object.values(grp);
    }
}
