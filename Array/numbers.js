// Find the Maximum Number
const numbers = [12, 45, 7, 89, 23, 56];

let max = numbers[0];

for(let i = 0; i<numbers.length; i++){
    if(numbers[i]>max){
        max = numbers[i];
    }
}

console.log("The maximum number is : ", max)

// Find the Minimum Number

let min = numbers[0];

for(let i = 0; i<numbers.length; i++){
    if(numbers[i]<min){
        min = numbers[i];
    }
}
console.log("The minimum number is : ", min)