// Problem: Find the Missing Number from 1 to n

function findMissingNumber(arr, n) {
  let expectedSum = (n * (n + 1)) / 2;

  for (const value of arr) {
    expectedSum -= value;
  }

  return expectedSum;
}

console.log(findMissingNumber([1, 2, 4, 5], 5));
