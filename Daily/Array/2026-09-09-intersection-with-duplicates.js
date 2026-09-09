// Problem: Find Common Values Including Repeated Occurrences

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
