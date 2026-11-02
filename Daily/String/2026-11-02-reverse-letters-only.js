// Problem 23: Reverse Letters While Keeping Symbols in Place

function reverseLettersOnly(text) {
  const characters = text.split("");
  let left = 0;
  let right = characters.length - 1;

  while (left < right) {
    if (!/[a-z]/i.test(characters[left])) {
      left++;
    } else if (!/[a-z]/i.test(characters[right])) {
      right--;
    } else {
      [characters[left], characters[right]] = [characters[right], characters[left]];
      left++;
      right--;
    }
  }

  return characters.join("");
}

console.log(reverseLettersOnly("a-bC-dEf-ghIj"));
