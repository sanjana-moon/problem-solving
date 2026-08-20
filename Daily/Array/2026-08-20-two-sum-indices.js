// Problem: Find Indices of Two Numbers with a Given Sum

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
