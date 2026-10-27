// Problem 20: Find Starting Indices of Anagrams

function findAnagramStarts(text, word) {
  const result = [];

  if (word.length === 0 || word.length > text.length) {
    return result;
  }

  const target = word.split("").sort().join("");
  for (let i = 0; i <= text.length - word.length; i++) {
    const window = text.slice(i, i + word.length).split("").sort().join("");
    if (window === target) {
      result.push(i);
    }
  }

  return result;
}

console.log(findAnagramStarts("cbaebabacd", "abc"));
