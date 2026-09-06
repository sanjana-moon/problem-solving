// Problem: Count Occurrences of a Character

function countCharacterOccurrences(text, target) {
  let count = 0;

  for (const character of text) {
    if (character === target) {
      count++;
    }
  }

  return count;
}

console.log(countCharacterOccurrences("mississippi", "s"));
