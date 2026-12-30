/**
 * @param {number[]} nums
 * @return {number[]}
 */
var productExceptSelf = function(nums) {
    let products = []
    let productOfBeforeElements = 1
    for(let i = 0 ; i < nums.length ; i++ ){
        let product = 1
        if(i > 0){
                productOfBeforeElements = productOfBeforeElements * 
                    nums[i-1]
        }
        for(let j = i+1 ; j < nums.length ; j++ ){
            product = 
               (product * nums[j])
        }

        products.push(product * productOfBeforeElements)
    }

    return products
};
