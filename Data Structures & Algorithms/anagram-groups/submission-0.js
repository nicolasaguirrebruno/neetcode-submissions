class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        let auxiliarArr = new Array(26).fill(0);
        const groupsMap = new Map()

        for (let str of strs) {
            for (let char of str) {
                const index = char.charCodeAt(0) - 97;
                auxiliarArr[index] += 1;
            }
            const key = auxiliarArr.join("-");
            if (groupsMap.has(key)) {
                groupsMap.get(key).push(str);
            }
            else {
                groupsMap.set(key, [str])
            }

            auxiliarArr = new Array(26).fill(0)

        }


        return [...groupsMap.values()]

    }
}
