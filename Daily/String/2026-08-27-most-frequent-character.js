// Problem: Find the Most Frequent Character

function mostFrequentCharacter(text) {
  const frequency = new Map();
  let mostFrequent = null;
  let highestCount = 0;

  for (const character of text) {
    const count = (frequency.get(character) || 0) + 1;
    frequency.set(character, count);

    if (count > highestCount) {
      mostFrequent = character;
      highestCount = count;
    }
  }

  return mostFrequent;
}

console.log(mostFrequentCharacter("javascript"));
