// Problem: Find the First Non-Repeating Character

function firstNonRepeatingCharacter(text) {
  const frequency = new Map();

  for (const character of text) {
    frequency.set(character, (frequency.get(character) || 0) + 1);
  }

  for (const character of text) {
    if (frequency.get(character) === 1) {
      return character;
    }
  }

  return null;
}

console.log(firstNonRepeatingCharacter("swiss"));
