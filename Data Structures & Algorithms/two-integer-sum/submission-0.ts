class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums: number[], target: number): number[] {
        for(let i = 0; i < nums.length ; i++){
            const complementIndex = nums.findIndex((n, j) => n === target - nums[i] && j !== i);

            if(complementIndex !== -1){
                return [i,complementIndex]
            }
        }

        return [-1,-1];
    }
}
