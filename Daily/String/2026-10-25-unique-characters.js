// Problem 19: Check Whether All Characters Are Unique

function hasUniqueCharacters(text) {
  const seen = new Set();

  for (const character of text) {
    if (seen.has(character)) {
      return false;
    }
    seen.add(character);
  }

  return true;
}

console.log(hasUniqueCharacters("planet"));
