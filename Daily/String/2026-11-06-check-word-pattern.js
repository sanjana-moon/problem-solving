// Problem 25: Check Whether Words Follow a Pattern

function followsWordPattern(pattern, sentence) {
  const words = sentence.split(/\s+/).filter(Boolean);
  if (pattern.length !== words.length) {
    return false;
  }

  const characterToWord = new Map();
  const wordToCharacter = new Map();

  for (let i = 0; i < pattern.length; i++) {
    const character = pattern[i];
    const word = words[i];

    if (
      (characterToWord.has(character) && characterToWord.get(character) !== word) ||
      (wordToCharacter.has(word) && wordToCharacter.get(word) !== character)
    ) {
      return false;
    }

    characterToWord.set(character, word);
    wordToCharacter.set(word, character);
  }

  return true;
}

console.log(followsWordPattern("abba", "dog cat cat dog"));
