// Problem: Create a Prefix Sum Array

function createPrefixSums(arr) {
  const prefixSums = [];
  let runningTotal = 0;

  for (const value of arr) {
    runningTotal += value;
    prefixSums.push(runningTotal);
  }

  return prefixSums;
}

console.log(createPrefixSums([2, 4, 1, 3]));
