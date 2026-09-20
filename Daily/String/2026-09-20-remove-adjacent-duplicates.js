// Problem: Remove Adjacent Duplicate Characters

function removeAdjacentDuplicates(text) {
  const result = [];

  for (const character of text) {
    if (result[result.length - 1] !== character) {
      result.push(character);
    }
  }

  return result.join("");
}

console.log(removeAdjacentDuplicates("aabbccda"));
