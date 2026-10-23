// Problem 18: Find the Longest Run of the Same Character

function longestCharacterRun(text) {
  if (text === "") {
    return { character: null, length: 0 };
  }

  let bestCharacter = text[0];
  let bestLength = 1;
  let currentLength = 1;

  for (let i = 1; i < text.length; i++) {
    if (text[i] === text[i - 1]) {
      currentLength++;
    } else {
      currentLength = 1;
    }

    if (currentLength > bestLength) {
      bestLength = currentLength;
      bestCharacter = text[i];
    }
  }

  return { character: bestCharacter, length: bestLength };
}

console.log(longestCharacterRun("aaabbccccdd"));
