// Problem: Remove Every Occurrence of a Character

function removeCharacter(text, target) {
  let result = "";

  for (const character of text) {
    if (character !== target) {
      result += character;
    }
  }

  return result;
}

console.log(removeCharacter("banana", "a"));
