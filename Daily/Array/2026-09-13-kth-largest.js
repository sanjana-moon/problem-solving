// Problem: Find the Kth Largest Number

function findKthLargest(arr, k) {
  if (!Number.isInteger(k) || k < 1 || k > arr.length) {
    return null;
  }

  const sorted = arr.slice().sort((first, second) => second - first);
  return sorted[k - 1];
}

console.log(findKthLargest([3, 2, 1, 5, 6, 4], 2));
