// Problem: Check a Palindrome Ignoring Punctuation and Case

function isNormalizedPalindrome(text) {
  let left = 0;
  let right = text.length - 1;

  while (left < right) {
    while (left < right && !/[a-z0-9]/i.test(text[left])) {
      left++;
    }
    while (left < right && !/[a-z0-9]/i.test(text[right])) {
      right--;
    }

    if (text[left].toLowerCase() !== text[right].toLowerCase()) {
      return false;
    }
    left++;
    right--;
  }

  return true;
}

console.log(isNormalizedPalindrome("A man, a plan, a canal: Panama!"));
