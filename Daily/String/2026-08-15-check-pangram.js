// Problem: Check Whether a Sentence Is a Pangram

function isPangram(sentence) {
  const letters = new Set();

  for (const character of sentence.toLowerCase()) {
    if (character >= "a" && character <= "z") {
      letters.add(character);
    }
  }

  return letters.size === 26;
}

console.log(isPangram("The quick brown fox jumps over the lazy dog"));
