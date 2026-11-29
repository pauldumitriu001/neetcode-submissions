class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
        const cleanedString = s.toLowerCase().replace(/[^a-zA-Z0-9]/g, "");
        let left = 0; 
        let right = cleanedString.length - 1;
        while(left < right){
            if(cleanedString.charAt(left++) !== cleanedString.charAt(right--))
                return false;
        }
        return true;
    }
    
}