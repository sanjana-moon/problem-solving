const str = "Hello, World!";


// Problem 01: Reverse a String

let reversed = "";

for (let i = str.length - 1; i >= 0; i--){
    reversed += str[i];
}
console.log("The reverse of the string is: ", reversed);
