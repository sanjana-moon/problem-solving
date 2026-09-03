// Problem: Remove Duplicates from a Sorted Array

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
