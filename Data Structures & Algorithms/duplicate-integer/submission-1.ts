class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums: number[]): boolean {
        const numsSet = new Set()

        for(let n of nums){
            if(numsSet.has(n)) return true
            numsSet.add(n)
        }
        
        return false
    }
}
