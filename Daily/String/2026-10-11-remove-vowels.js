// Problem 12: Remove All Vowels from a String

function removeVowels(text) {
  let result = "";

  for (const character of text) {
    if (!"aeiouAEIOU".includes(character)) {
      result += character;
    }
  }

  return result;
}

console.log(removeVowels("JavaScript is fun"));
