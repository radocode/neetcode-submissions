class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s: string, t: string): boolean {
        s = [...s].sort((a, b) => a.localeCompare(b)).join('')
        t = [...t].sort((a, b) => a.localeCompare(b)).join('')
        
        
        return s === t
    }
}
