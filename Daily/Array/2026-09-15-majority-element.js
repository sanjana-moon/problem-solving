// Problem: Find an Element That Appears More Than Half the Time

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
