class Solution {
    /**
     * @param {number[]} nums1
     * @param {number[]} nums2
     * @return {number}
     */
    findMedianSortedArrays(nums1, nums2) {
        let i = 0; 
        let j = 0;
        let resu = [];
        while(i < nums1.length && j < nums2.length){
            if(nums1[i] <= nums2[j])
                resu.push(nums1[i++])
            else
                resu.push(nums2[j++])
        }
        if(i === nums1.length){
            resu.push(...nums2.slice(j))
        }
        else{
            resu.push(...nums1.slice(i))
        }
        console.log(resu[(resu.length/2) - 1])
        if((nums1.length + nums2.length) % 2)
            return resu[Math.floor(resu.length/2)]
        else
            return (resu[(resu.length/2)] + resu[(resu.length/2) - 1]) /2
    }
}
