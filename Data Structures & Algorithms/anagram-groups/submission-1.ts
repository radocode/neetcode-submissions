class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs: string[]): string[][] {
        
       const groups = Object.values(
            strs.reduce<Record<string, string[]>>((acc, str) => {
                const key = str.split("").sort().join("");

                (acc[key] ??= []).push(str);

                return acc;
            }, {})
        );
        return groups
    }
}
