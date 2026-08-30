// Problem: Find the Maximum Subarray Sum

function maximumSubarraySum(arr) {
  if (arr.length === 0) {
    return null;
  }

  let currentSum = arr[0];
  let maximumSum = arr[0];

  for (let i = 1; i < arr.length; i++) {
    currentSum = Math.max(arr[i], currentSum + arr[i]);
    maximumSum = Math.max(maximumSum, currentSum);
  }

  return maximumSum;
}

console.log(maximumSubarraySum([-2, 1, -3, 4, -1, 2, 1, -5, 4]));
