class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        //     let val = {};
        //     for (let i in nums) {
        //         val[nums[i]] = (val[nums[i]] || 0) + 1;
        //     }

        //     return Object.keys(val)
        //         .sort((a, b) => val[b] - val[a])
        //         .slice(0, k)
        //         .map(Number);
        // }

        let fre = {};

        for (let val of nums) {
            fre[val] = (fre[val] || 0) + 1;
        }

        let res = Object.entries(fre)
            .sort(([, a], [, b]) => b - a)
            .slice(0, k)
            .map(([key]) => Number(key));

        return res;
    }
}
