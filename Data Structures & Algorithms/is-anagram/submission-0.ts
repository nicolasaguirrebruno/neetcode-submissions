class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s: string, t: string): boolean {
        if (s.length !== t.length) {
            return false;
        }

        const sLettersMap = new Map<string, number>();
        const tLettersMap = new Map<string, number>();

        for (let i = 0; i < s.length; i++) {
            sLettersMap.set(s[i], sLettersMap.get(s[i]) ? sLettersMap.get(s[i]) + 1 : 1);
            tLettersMap.set(t[i], tLettersMap.get(t[i]) ? tLettersMap.get(t[i]) + 1 : 1);
        }


        for(const [key, value] of sLettersMap){
            if(!tLettersMap.get(key) || tLettersMap.get(key) !== value){
                return false;
            }
        }

        return true;
    }
}
