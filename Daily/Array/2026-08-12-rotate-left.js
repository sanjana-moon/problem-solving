// Problem: Rotate an Array to the Left

function rotateLeft(arr, steps) {
  if (arr.length === 0) {
    return [];
  }

  const shift = ((steps % arr.length) + arr.length) % arr.length;
  return arr.slice(shift).concat(arr.slice(0, shift));
}

console.log(rotateLeft([1, 2, 3, 4, 5], 2));
