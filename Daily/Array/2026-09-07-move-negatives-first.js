// Problem: Move Negative Numbers Before Non-Negative Numbers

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
