// Problem: Move Zeroes to the End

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
