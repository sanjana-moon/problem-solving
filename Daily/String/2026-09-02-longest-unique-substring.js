// Problem: Find the Longest Substring Without Repeating Characters

function longestUniqueSubstring(text) {
  const lastSeen = new Map();
  let start = 0;
  let longest = "";

  for (let end = 0; end < text.length; end++) {
    const character = text[end];
    if (lastSeen.has(character) && lastSeen.get(character) >= start) {
      start = lastSeen.get(character) + 1;
    }
    lastSeen.set(character, end);

    if (end - start + 1 > longest.length) {
      longest = text.slice(start, end + 1);
    }
  }

  return longest;
}

console.log(longestUniqueSubstring("abcabcbb"));
