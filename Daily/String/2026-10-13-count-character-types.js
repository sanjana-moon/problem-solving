// Problem 13: Count Letters, Digits, Spaces, and Other Characters

function countCharacterTypes(text) {
  const counts = { letters: 0, digits: 0, spaces: 0, other: 0 };

  for (const character of text) {
    if (/[a-z]/i.test(character)) {
      counts.letters++;
    } else if (/[0-9]/.test(character)) {
      counts.digits++;
    } else if (character === " ") {
      counts.spaces++;
    } else {
      counts.other++;
    }
  }

  return counts;
}

console.log(countCharacterTypes("Hello 2026!"));
