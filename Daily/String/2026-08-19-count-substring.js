// Problem: Count Non-Overlapping Occurrences of a Substring

function countSubstring(text, search) {
  if (search === "") {
    return 0;
  }

  let count = 0;
  let position = 0;

  while ((position = text.indexOf(search, position)) !== -1) {
    count++;
    position += search.length;
  }

  return count;
}

console.log(countSubstring("cat catapult cat", "cat"));
