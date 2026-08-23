// Problem: Find the First Repeated Character

function firstRepeatedCharacter(text) {
  const seen = new Set();

  for (const character of text) {
    if (seen.has(character)) {
      return character;
    }
    seen.add(character);
  }

  return null;
}

console.log(firstRepeatedCharacter("programming"));
