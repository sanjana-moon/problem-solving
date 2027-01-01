// Problem 01: Move Zeroes to the End

function moveZeroes(arr) {
  const result = [];
  let zeroCount = 0;

  for (const value of arr) {
    if (value === 0) {
      zeroCount++;
    } else {
      result.push(value);
    }
  }

  while (zeroCount > 0) {
    result.push(0);
    zeroCount--;
  }

  return result;
}

console.log(moveZeroes([0, 1, 0, 3, 12]));


// Problem 02: Rotate an Array to the Left

function rotateLeft(arr, steps) {
  if (arr.length === 0) {
    return [];
  }

  const shift = ((steps % arr.length) + arr.length) % arr.length;
  return arr.slice(shift).concat(arr.slice(0, shift));
}

console.log(rotateLeft([1, 2, 3, 4, 5], 2));


// Problem 03: Find the Missing Number from 1 to n

function findMissingNumber(arr, n) {
  let expectedSum = (n * (n + 1)) / 2;

  for (const value of arr) {
    expectedSum -= value;
  }

  return expectedSum;
}

console.log(findMissingNumber([1, 2, 4, 5], 5));


// Problem 04: Find a Number with Binary Search

function binarySearch(arr, target) {
  let left = 0;
  let right = arr.length - 1;

  while (left <= right) {
    const middle = Math.floor((left + right) / 2);

    if (arr[middle] === target) {
      return middle;
    }
    if (arr[middle] < target) {
      left = middle + 1;
    } else {
      right = middle - 1;
    }
  }

  return -1;
}

console.log(binarySearch([2, 4, 6, 8, 10], 8));


// Problem 05: Merge Two Sorted Arrays

function mergeSortedArrays(first, second) {
  const merged = [];
  let i = 0;
  let j = 0;

  while (i < first.length && j < second.length) {
    if (first[i] <= second[j]) {
      merged.push(first[i]);
      i++;
    } else {
      merged.push(second[j]);
      j++;
    }
  }

  while (i < first.length) {
    merged.push(first[i]);
    i++;
  }
  while (j < second.length) {
    merged.push(second[j]);
    j++;
  }

  return merged;
}

console.log(mergeSortedArrays([1, 4, 7], [2, 3, 8]));


// Problem 06: Find Indices of Two Numbers with a Given Sum

function twoSumIndices(arr, target) {
  const seen = new Map();

  for (let i = 0; i < arr.length; i++) {
    const needed = target - arr[i];
    if (seen.has(needed)) {
      return [seen.get(needed), i];
    }
    seen.set(arr[i], i);
  }

  return null;
}

console.log(twoSumIndices([2, 7, 11, 15], 9));


// Problem 07: Find the Product of All Other Elements

function productExceptSelf(arr) {
  const result = [];
  let prefixProduct = 1;

  for (let i = 0; i < arr.length; i++) {
    result[i] = prefixProduct;
    prefixProduct *= arr[i];
  }

  let suffixProduct = 1;
  for (let i = arr.length - 1; i >= 0; i--) {
    result[i] *= suffixProduct;
    suffixProduct *= arr[i];
  }

  return result;
}

console.log(productExceptSelf([1, 2, 3, 4]));


// Problem 08: Find All Duplicate Values

function findDuplicates(arr) {
  const seen = new Set();
  const duplicates = new Set();

  for (const value of arr) {
    if (seen.has(value)) {
      duplicates.add(value);
    } else {
      seen.add(value);
    }
  }

  return Array.from(duplicates);
}

console.log(findDuplicates([1, 2, 3, 2, 4, 1, 1]));


// Problem 09: Check Whether an Array Is Sorted

function isSorted(arr) {
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] < arr[i - 1]) {
      return false;
    }
  }

  return true;
}

console.log(isSorted([1, 2, 2, 4, 7]));


// Problem 10: Create a Prefix Sum Array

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


// Problem 11: Find the Maximum Subarray Sum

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


// Problem 12: Rotate a Square Matrix 90 Degrees Clockwise

function rotateMatrix(matrix) {
  const size = matrix.length;

  if (matrix.some((row) => row.length !== size)) {
    throw new Error("The matrix must be square");
  }

  const rotated = Array.from({ length: size }, () => Array(size));

  for (let row = 0; row < size; row++) {
    for (let column = 0; column < size; column++) {
      rotated[column][size - 1 - row] = matrix[row][column];
    }
  }

  return rotated;
}

console.log(rotateMatrix([[1, 2], [3, 4]]));


// Problem 13: Remove Duplicates from a Sorted Array

function removeSortedDuplicates(arr) {
  if (arr.length === 0) {
    return [];
  }

  const unique = [arr[0]];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] !== arr[i - 1]) {
      unique.push(arr[i]);
    }
  }

  return unique;
}

console.log(removeSortedDuplicates([1, 1, 2, 2, 3, 4, 4]));


// Problem 14: Find the Sum of Both Diagonals in a Square Matrix

function diagonalSum(matrix) {
  const size = matrix.length;

  if (matrix.some((row) => row.length !== size)) {
    throw new Error("The matrix must be square");
  }

  let sum = 0;
  for (let i = 0; i < size; i++) {
    sum += matrix[i][i];
    if (i !== size - 1 - i) {
      sum += matrix[i][size - 1 - i];
    }
  }

  return sum;
}

console.log(diagonalSum([[1, 2, 3], [4, 5, 6], [7, 8, 9]]));


// Problem 15: Move Negative Numbers Before Non-Negative Numbers

function moveNegativesFirst(arr) {
  const negative = [];
  const nonNegative = [];

  for (const value of arr) {
    if (value < 0) {
      negative.push(value);
    } else {
      nonNegative.push(value);
    }
  }

  return negative.concat(nonNegative);
}

console.log(moveNegativesFirst([3, -1, 0, -7, 5, -2]));


// Problem 16: Find Common Values Including Repeated Occurrences

function intersectionWithDuplicates(first, second) {
  const counts = new Map();
  const result = [];

  for (const value of first) {
    counts.set(value, (counts.get(value) || 0) + 1);
  }

  for (const value of second) {
    const count = counts.get(value) || 0;
    if (count > 0) {
      result.push(value);
      counts.set(value, count - 1);
    }
  }

  return result;
}

console.log(intersectionWithDuplicates([1, 2, 2, 3], [2, 2, 2, 4]));


// Problem 17: Split an Array into Chunks

function splitIntoChunks(arr, chunkSize) {
  if (!Number.isInteger(chunkSize) || chunkSize <= 0) {
    throw new Error("Chunk size must be a positive integer");
  }

  const chunks = [];
  for (let i = 0; i < arr.length; i += chunkSize) {
    chunks.push(arr.slice(i, i + chunkSize));
  }

  return chunks;
}

console.log(splitIntoChunks([1, 2, 3, 4, 5], 2));


// Problem 18: Find the Kth Largest Number

function findKthLargest(arr, k) {
  if (!Number.isInteger(k) || k < 1 || k > arr.length) {
    return null;
  }

  const sorted = arr.slice().sort((first, second) => second - first);
  return sorted[k - 1];
}

console.log(findKthLargest([3, 2, 1, 5, 6, 4], 2));


// Problem 19: Find an Element That Appears More Than Half the Time

function findMajorityElement(arr) {
  let candidate = null;
  let votes = 0;

  for (const value of arr) {
    if (votes === 0) {
      candidate = value;
    }
    votes += value === candidate ? 1 : -1;
  }

  let count = 0;
  for (const value of arr) {
    if (value === candidate) {
      count++;
    }
  }

  return count > arr.length / 2 ? candidate : null;
}

console.log(findMajorityElement([2, 2, 1, 2, 3, 2, 2]));


// Problem 20: Count Contiguous Subarrays with a Target Sum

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


// Problem 21: Read a Matrix in Spiral Order

function spiralOrder(matrix) {
  if (matrix.length === 0 || matrix[0].length === 0) {
    return [];
  }

  const result = [];
  let top = 0;
  let bottom = matrix.length - 1;
  let left = 0;
  let right = matrix[0].length - 1;

  while (top <= bottom && left <= right) {
    for (let column = left; column <= right; column++) {
      result.push(matrix[top][column]);
    }
    top++;

    for (let row = top; row <= bottom; row++) {
      result.push(matrix[row][right]);
    }
    right--;

    if (top <= bottom) {
      for (let column = right; column >= left; column--) {
        result.push(matrix[bottom][column]);
      }
      bottom--;
    }

    if (left <= right) {
      for (let row = bottom; row >= top; row--) {
        result.push(matrix[row][left]);
      }
      left++;
    }
  }

  return result;
}

console.log(spiralOrder([[1, 2, 3], [4, 5, 6], [7, 8, 9]]));


// Problem 22: Maximize the Difference by Buying Before Selling

function maximumSingleTradeProfit(prices) {
  if (prices.length < 2) {
    return null;
  }

  let lowestPrice = prices[0];
  let maximumProfit = prices[1] - prices[0];

  for (let i = 1; i < prices.length; i++) {
    maximumProfit = Math.max(maximumProfit, prices[i] - lowestPrice);
    lowestPrice = Math.min(lowestPrice, prices[i]);
  }

  return maximumProfit;
}

console.log(maximumSingleTradeProfit([7, 1, 5, 3, 6, 4]));


// Problem 23: Sort an Array Containing Only 0, 1, and 2

function sortZeroOneTwo(arr) {
  const sorted = arr.slice();
  let low = 0;
  let middle = 0;
  let high = sorted.length - 1;

  while (middle <= high) {
    if (sorted[middle] === 0) {
      [sorted[low], sorted[middle]] = [sorted[middle], sorted[low]];
      low++;
      middle++;
    } else if (sorted[middle] === 1) {
      middle++;
    } else if (sorted[middle] === 2) {
      [sorted[middle], sorted[high]] = [sorted[high], sorted[middle]];
      high--;
    } else {
      throw new Error("Array values must be 0, 1, or 2");
    }
  }

  return sorted;
}

console.log(sortZeroOneTwo([2, 0, 1, 2, 1, 0]));


// Problem 24: Count Pairs with a Given Sum

function countPairsWithSum(arr, target) {
  let count = 0;

  for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[i] + arr[j] === target) {
        count++;
      }
    }
  }

  return count;
}

console.log(countPairsWithSum([1, 5, 7, -1, 5], 6));


// Problem 25: Find an Equilibrium Index

function findEquilibriumIndex(arr) {
  let rightSum = 0;
  for (const value of arr) {
    rightSum += value;
  }

  let leftSum = 0;
  for (let i = 0; i < arr.length; i++) {
    rightSum -= arr[i];
    if (leftSum === rightSum) {
      return i;
    }
    leftSum += arr[i];
  }

  return -1;
}

console.log(findEquilibriumIndex([1, 3, 5, 2, 2]));


// Problem 26: Transpose a Matrix

function transposeMatrix(matrix) {
  if (matrix.length === 0) {
    return [];
  }

  const columnCount = matrix[0].length;
  if (matrix.some((row) => row.length !== columnCount)) {
    throw new Error("All matrix rows must have the same length");
  }

  const transposed = Array.from({ length: columnCount }, () => []);
  for (let row = 0; row < matrix.length; row++) {
    for (let column = 0; column < columnCount; column++) {
      transposed[column].push(matrix[row][column]);
    }
  }

  return transposed;
}

console.log(transposeMatrix([[1, 2, 3], [4, 5, 6]]));


// Problem 27: Remove All Occurrences of a Value

function removeArrayValue(arr, target) {
  const result = [];

  for (const value of arr) {
    if (value !== target) {
      result.push(value);
    }
  }

  return result;
}

console.log(removeArrayValue([2, 3, 2, 4, 2], 2));


// Problem 28: Sort Numbers by Frequency

function sortByFrequency(arr) {
  const frequency = new Map();
  for (const value of arr) {
    frequency.set(value, (frequency.get(value) || 0) + 1);
  }

  return arr.slice().sort((first, second) => {
    const frequencyDifference = frequency.get(second) - frequency.get(first);
    return frequencyDifference !== 0 ? frequencyDifference : first - second;
  });
}

console.log(sortByFrequency([4, 5, 6, 5, 4, 3]));


// Problem 29: Find Elements Greater Than Everything to Their Right

function findArrayLeaders(arr) {
  const leaders = [];
  let greatestOnRight = -Infinity;

  for (let i = arr.length - 1; i >= 0; i--) {
    if (arr[i] > greatestOnRight) {
      leaders.push(arr[i]);
      greatestOnRight = arr[i];
    }
  }

  leaders.reverse();
  return leaders;
}

console.log(findArrayLeaders([16, 17, 4, 3, 5, 2]));


// Problem 30: Add One to a Number Stored as Digits

function addOneToDigits(digits) {
  const result = digits.slice();

  for (let i = result.length - 1; i >= 0; i--) {
    if (result[i] < 9) {
      result[i]++;
      return result;
    }
    result[i] = 0;
  }

  result.unshift(1);
  return result;
}

console.log(addOneToDigits([1, 2, 9]));


// Problem 31: Find the Length of the Longest Increasing Subsequence

function longestIncreasingSubsequenceLength(arr) {
  if (arr.length === 0) {
    return 0;
  }

  const lengths = Array(arr.length).fill(1);
  let longest = 1;

  for (let i = 1; i < arr.length; i++) {
    for (let j = 0; j < i; j++) {
      if (arr[j] < arr[i]) {
        lengths[i] = Math.max(lengths[i], lengths[j] + 1);
      }
    }
    longest = Math.max(longest, lengths[i]);
  }

  return longest;
}

console.log(longestIncreasingSubsequenceLength([10, 9, 2, 5, 3, 7, 101, 18]));


// Problem 32: Find the Smallest Missing Positive Number

function smallestMissingPositive(arr) {
  const values = new Set(arr);
  let smallest = 1;

  while (values.has(smallest)) {
    smallest++;
  }

  return smallest;
}

console.log(smallestMissingPositive([3, 4, -1, 1]));


// Problem 33: Set Matrix Rows and Columns to Zero

function setMatrixZeroes(matrix) {
  if (matrix.length === 0) {
    return [];
  }

  const columnCount = matrix[0].length;
  if (matrix.some((row) => row.length !== columnCount)) {
    throw new Error("All matrix rows must have the same length");
  }

  const rowsWithZero = new Set();
  const columnsWithZero = new Set();

  for (let row = 0; row < matrix.length; row++) {
    for (let column = 0; column < columnCount; column++) {
      if (matrix[row][column] === 0) {
        rowsWithZero.add(row);
        columnsWithZero.add(column);
      }
    }
  }

  return matrix.map((row, rowIndex) =>
    row.map((value, columnIndex) =>
      rowsWithZero.has(rowIndex) || columnsWithZero.has(columnIndex) ? 0 : value
    )
  );
}

console.log(setMatrixZeroes([[1, 1, 1], [1, 0, 1], [1, 1, 1]]));


// Problem 34: Find a Peak Element

function findPeakIndex(arr) {
  if (arr.length === 0) {
    return -1;
  }

  let left = 0;
  let right = arr.length - 1;

  while (left < right) {
    const middle = Math.floor((left + right) / 2);
    if (arr[middle] < arr[middle + 1]) {
      left = middle + 1;
    } else {
      right = middle;
    }
  }

  return left;
}

console.log(findPeakIndex([1, 2, 3, 1]));


// Problem 35: Find the Maximum Product of a Contiguous Subarray

function maximumSubarrayProduct(arr) {
  if (arr.length === 0) {
    return null;
  }

  let maximumEndingHere = arr[0];
  let minimumEndingHere = arr[0];
  let maximumProduct = arr[0];

  for (let i = 1; i < arr.length; i++) {
    const value = arr[i];
    if (value < 0) {
      [maximumEndingHere, minimumEndingHere] = [minimumEndingHere, maximumEndingHere];
    }

    maximumEndingHere = Math.max(value, maximumEndingHere * value);
    minimumEndingHere = Math.min(value, minimumEndingHere * value);
    maximumProduct = Math.max(maximumProduct, maximumEndingHere);
  }

  return maximumProduct;
}

console.log(maximumSubarrayProduct([2, 3, -2, 4]));


// Problem 36: Sum Values at Even Indices

function sumEvenIndexValues(arr) {
  let sum = 0;

  for (let i = 0; i < arr.length; i += 2) {
    sum += arr[i];
  }

  return sum;
}

console.log(sumEvenIndexValues([5, 10, 15, 20, 25]));


// Problem 37: Find the Largest Gap Between Sorted Numbers

function largestSortedGap(arr) {
  if (arr.length < 2) {
    return 0;
  }

  const sorted = arr.slice().sort((first, second) => first - second);
  let largestGap = 0;

  for (let i = 1; i < sorted.length; i++) {
    largestGap = Math.max(largestGap, sorted[i] - sorted[i - 1]);
  }

  return largestGap;
}

console.log(largestSortedGap([3, 10, 6, 1]));


// Problem 38: Count Occurrences of a Target Number

function countTargetNumber(arr, target) {
  let count = 0;

  for (const value of arr) {
    if (value === target) {
      count++;
    }
  }

  return count;
}

console.log(countTargetNumber([2, 4, 2, 5, 2], 2));


// Problem 39: Find the Longest Consecutive Number Sequence

function longestConsecutiveSequence(arr) {
  const values = new Set(arr);
  let longest = 0;

  for (const value of values) {
    if (!values.has(value - 1)) {
      let current = value;
      let length = 1;

      while (values.has(current + 1)) {
        current++;
        length++;
      }

      longest = Math.max(longest, length);
    }
  }

  return longest;
}

console.log(longestConsecutiveSequence([100, 4, 200, 1, 3, 2]));


// Problem 40: Find the Median of an Array

function findMedian(arr) {
  if (arr.length === 0) {
    return null;
  }

  const sorted = arr.slice().sort((first, second) => first - second);
  const middle = Math.floor(sorted.length / 2);

  if (sorted.length % 2 === 1) {
    return sorted[middle];
  }

  return (sorted[middle - 1] + sorted[middle]) / 2;
}

console.log(findMedian([7, 1, 3, 5]));


// Problem 41: Find the Product of All Numbers

function productOfNumbers(arr) {
  let product = 1;

  for (const value of arr) {
    product *= value;
  }

  return product;
}

console.log(productOfNumbers([2, 3, 4]));


// Problem 42: Find the Pair Closest to a Target Sum

function closestPairToSum(arr, target) {
  if (arr.length < 2) {
    return null;
  }

  let closestPair = [arr[0], arr[1]];
  let smallestDifference = Math.abs(arr[0] + arr[1] - target);

  for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      const difference = Math.abs(arr[i] + arr[j] - target);
      if (difference < smallestDifference) {
        smallestDifference = difference;
        closestPair = [arr[i], arr[j]];
      }
    }
  }

  return closestPair;
}

console.log(closestPairToSum([1, 3, 4, 7, 10], 15));


// Problem 43: Move Even Numbers Before Odd Numbers

function evenNumbersFirst(arr) {
  const even = [];
  const odd = [];

  for (const value of arr) {
    if (value % 2 === 0) {
      even.push(value);
    } else {
      odd.push(value);
    }
  }

  return even.concat(odd);
}

console.log(evenNumbersFirst([3, 2, 4, 1, 6, 5]));


// Problem 44: Find the Matrix Row with the Largest Sum

function rowWithLargestSum(matrix) {
  if (matrix.length === 0) {
    return null;
  }

  let bestIndex = 0;
  let bestSum = -Infinity;

  for (let rowIndex = 0; rowIndex < matrix.length; rowIndex++) {
    let sum = 0;
    for (const value of matrix[rowIndex]) {
      sum += value;
    }

    if (sum > bestSum) {
      bestSum = sum;
      bestIndex = rowIndex;
    }
  }

  return { index: bestIndex, sum: bestSum, row: matrix[bestIndex] };
}

console.log(rowWithLargestSum([[1, 2, 3], [4, 5, 6], [7, 8, 9]]));


// Problem 45: Find the Longest Increasing Contiguous Run

function longestIncreasingRun(arr) {
  if (arr.length === 0) {
    return [];
  }

  let bestStart = 0;
  let bestLength = 1;
  let currentStart = 0;

  for (let i = 1; i <= arr.length; i++) {
    if (i < arr.length && arr[i] > arr[i - 1]) {
      continue;
    }

    const currentLength = i - currentStart;
    if (currentLength > bestLength) {
      bestStart = currentStart;
      bestLength = currentLength;
    }
    currentStart = i;
  }

  return arr.slice(bestStart, bestStart + bestLength);
}

console.log(longestIncreasingRun([3, 4, 5, 2, 8, 9, 10, 1]));


// Problem 46: Find the Second Largest Distinct Number

function secondLargestDistinct(arr) {
  let largest = null;
  let secondLargest = null;

  for (const value of arr) {
    if (largest === null || value > largest) {
      secondLargest = largest;
      largest = value;
    } else if (value !== largest && (secondLargest === null || value > secondLargest)) {
      secondLargest = value;
    }
  }

  return secondLargest;
}

console.log(secondLargestDistinct([12, 35, 1, 10, 34, 1]));
