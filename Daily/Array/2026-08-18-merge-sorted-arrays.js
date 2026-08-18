// Problem: Merge Two Sorted Arrays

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
