const numbers = [12, 45, 7, 89, 23, 56, 12, 45, 7, 89, 23, 56];
const array1 = [1, 2, 3, 4, 5, 6];
const array2 = [5, 6, 7, 8, 9, 10];


// Problem 01: Find the Maximum Number

let max = numbers[0];

for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] > max) {
        max = numbers[i];
    }
}
console.log("The maximum number is : ", max)


// Problem 02: Find the Minimum Number

let min = numbers[0];

for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] < min) {
        min = numbers[i];
    }
}
console.log("The minimum number is : ", min)


// Problem 03: Sort Numbers in Ascending Order

for (let i = 0; i < numbers.length; i++) {
    for (let j = i + 1; j < numbers.length; j++) {
        if (numbers[i] > numbers[j]) {
            let temp = numbers[i];
            numbers[i] = numbers[j];
            numbers[j] = temp;
        }
    }
}
console.log("The sorted array in ascending order is : ", numbers)


// Problem 04: Sort Numbers in Descending Order

for (let i = 0; i < numbers.length; i++) {
    for (let j = i + 1; j < numbers.length; j++) {
        if (numbers[i] < numbers[j]) {
            let temp = numbers[i];
            numbers[i] = numbers[j];
            numbers[j] = temp;
        }
    }
}
console.log("The sorted array in descending order is : ", numbers)


// Problem 05: Find the Sum of All Numbers

function sumOfNumbers(numbers) {
    let sum = 0;
    for (const number of numbers) {
        sum += number;
    }
    return sum;
}

console.log(" The sum of all numbers in the array is: ", sumOfNumbers(numbers))


// Problem 06: Calculate the Average

function avgOfNumbers(numbers) {
    if (numbers.length === 0) {
        return 0;
    }
    let sum = 0;
    for (const number of numbers) {
        sum += number;
    }
    const avg = sum / numbers.length
    return avg;
}

console.log(" The average of all numbers in the array is: ", avgOfNumbers(numbers))



// Problem 07: Count Even and Odd Numbers

let evenCount = 0;
let oddCount = 0;

for (const number of numbers) {
    if (number % 2 === 0) {
        evenCount++;
    } else {
        oddCount++;
    }
}
console.log("Total even numbers are: ", evenCount)
console.log("Total odd numbers are: ", oddCount)



// Problem 08: Remove Duplicate Numbers

const uniqueNumbers = [];

for (let i = 0; i < numbers.length; i++) {
    if (!uniqueNumbers.includes(numbers[i])) {
        uniqueNumbers.push(numbers[i]);
    }
}

console.log(uniqueNumbers);




// Problem 09: Find a Specific Number in an Array

const targetNum = 23;
let found = false;

for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] === targetNum) {
        found = true;
        break;
    }
}
if (found) {
    console.log(`The number ${targetNum} is found in the array at index ${numbers.indexOf(targetNum)}`)
} else {
    console.log(`The number ${targetNum} is not found in the array`)
}




// Problem 08: Find the Second-Largest Number

function findSecondLargest(arr) {
    let largest = -Infinity;
    let secondLargest = -Infinity;

    for (let i = 0; i < arr.length; i++) {
        let current = arr[i];

        if (current > largest) {
            secondLargest = largest;
            largest = current;
        } else if (current > secondLargest && current !== largest) {
            secondLargest = current;
        }
    }
    return secondLargest === -Infinity ? null : secondLargest;
}
console.log(findSecondLargest(numbers));




// Problem 11: Find the Second-Smallest Number

function findSecondSmallest(arr) {
    let smallest = Infinity;
    let secondSmallest = Infinity;

    for (let i = 0; i < arr.length; i++) {
        let current = arr[i];

        if (current < smallest) {
            secondSmallest = smallest;
            smallest = current;
        } else if (current < secondSmallest && current !== smallest) {
            secondSmallest = current;
        }
    }
    return secondSmallest === Infinity ? null : secondSmallest;
}
console.log(findSecondSmallest(numbers));




// Problem 12: Reverse an Array

function reverseArray(arr) {
    const reversed = [];

    for (let i = arr.length - 1; i >= 0; i--) {
        reversed.push(arr[i]);
    }

    return reversed;
}
console.log(reverseArray(numbers));




// Problem 13: Find the Frequency of Each Number

function countFrequency(arr) {
    const frequency = {};

    for (let i = 0; i < arr.length; i++) {
        let num = arr[i];

        if (frequency[num]) {
            frequency[num]++;
        } else {
            frequency[num] = 1;
        }
    }

    return frequency;
}

console.log(countFrequency(numbers));



// Problem 14: Merge Two Arrays

function mergeArrays(arr1, arr2) {
    const merged = [];

    for (let i = 0; i < arr1.length; i++) {
        merged.push(arr1[i]);
    }

    for (let i = 0; i < arr2.length; i++) {
        merged.push(arr2[i]);
    }

    return merged;
}
console.log(mergeArrays(array1, array2));



// Problem 15: Find Common Elements Between Two Arrays

const common = [];

for (let i = 0; i < array1.length; i++) {
    if (array2.includes(array1[i]) && !common.includes(array1[i])) {
        common.push(array1[i]);
    }
}
console.log(common);



// Problem 17: Rotate an Array to the Right

const array = [1, 2, 3, 4, 5]

const k = 2;
const rotated = [];

const n = array.length;
const steps = k % n;

for (let i = 0; i < n; i++) {
    const newIndex = (i + steps) % n;
    rotated[newIndex] = array[i];
}

console.log(rotated);


// Problem 19: Find a Pair With a Given Sum

function findPairWithSum(arr, targetSum) {
  for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[i] + arr[j] === targetSum) {
        console.log(`Pair found: (${arr[i]}, ${arr[j]})`);
        return [arr[i], arr[j]];
      }
    }
  }

  console.log("No pair found");
  return null;
}

const target = 14;
findPairWithSum(numbers, target);

