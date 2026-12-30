/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
var twoSum = function(nums, target) {
   let hash = {}
   let result = []

   for(let i =0 ; i < nums.length; i++) {
      if(hash.hasOwnProperty(target - nums[i])){
        result.push(hash[target - nums[i]], i)
      }
      else {
        hash[nums[i]] = i
      }

   }
    
   return result
};