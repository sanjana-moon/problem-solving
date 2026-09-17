// Problem: Count Contiguous Subarrays with a Target Sum

function countSubarraysWithSum(arr, target) {
  const prefixCounts = new Map([[0, 1]]);
  let prefixSum = 0;
  let count = 0;

  for (const value of arr) {
    prefixSum += value;
    count += prefixCounts.get(prefixSum - target) || 0;
    prefixCounts.set(prefixSum, (prefixCounts.get(prefixSum) || 0) + 1);
  }

  return count;
}

console.log(countSubarraysWithSum([1, 1, 1], 2));
