/**
 * @param {number[]} prices
 * @return {number}
 */
var maxProfit = function(prices) {
    let maxProfit = 0
    for(let i = 0;i < prices.length; i++){
        for(let j = i;j < prices.length; j++){
            if(prices[i] < prices[j]){
              maxProfit = Math.max(maxProfit,prices[j] - prices[i])
            }
        }
    }

    return maxProfit
};