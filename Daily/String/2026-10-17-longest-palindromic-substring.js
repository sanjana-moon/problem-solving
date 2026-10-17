// Problem 15: Find the Longest Palindromic Substring

function longestPalindromicSubstring(text) {
  let longest = "";

  function expand(left, right) {
    while (left >= 0 && right < text.length && text[left] === text[right]) {
      left--;
      right++;
    }

    const candidate = text.slice(left + 1, right);
    if (candidate.length > longest.length) {
      longest = candidate;
    }
  }

  for (let i = 0; i < text.length; i++) {
    expand(i, i);
    expand(i, i + 1);
  }

  return longest;
}

console.log(longestPalindromicSubstring("babad"));
