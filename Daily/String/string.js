// Problem 01: Reverse the Order of Words

function reverseWordOrder(sentence) {
  const words = sentence.trim().split(/\s+/);

  if (sentence.trim() === "") {
    return "";
  }

  let result = "";
  for (let i = words.length - 1; i >= 0; i--) {
    result += (result === "" ? "" : " ") + words[i];
  }

  return result;
}

console.log(reverseWordOrder("JavaScript is fun"));


// Problem 02: Find the Longest Common Prefix

function longestCommonPrefix(words) {
  if (words.length === 0) {
    return "";
  }

  let prefix = words[0];
  for (let i = 1; i < words.length; i++) {
    while (!words[i].startsWith(prefix)) {
      prefix = prefix.slice(0, -1);
      if (prefix === "") {
        return "";
      }
    }
  }

  return prefix;
}

console.log(longestCommonPrefix(["flower", "flow", "flight"]));


// Problem 03: Check Whether a Sentence Is a Pangram

function isPangram(sentence) {
  const letters = new Set();

  for (const character of sentence.toLowerCase()) {
    if (character >= "a" && character <= "z") {
      letters.add(character);
    }
  }

  return letters.size === 26;
}

console.log(isPangram("The quick brown fox jumps over the lazy dog"));


// Problem 04: Replace Repeated Whitespace with a Single Space

function normalizeWhitespace(sentence) {
  return sentence.trim().replace(/\s+/g, " ");
}

console.log(normalizeWhitespace("  JavaScript   is\tfun  "));


// Problem 05: Count Non-Overlapping Occurrences of a Substring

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


// Problem 06: Compress Consecutive Repeated Characters

function compressString(text) {
  if (text === "") {
    return "";
  }

  let result = "";
  let count = 1;

  for (let i = 1; i <= text.length; i++) {
    if (text[i] === text[i - 1]) {
      count++;
    } else {
      result += text[i - 1] + count;
      count = 1;
    }
  }

  return result;
}

console.log(compressString("aaabbc"));


// Problem 07: Find the First Repeated Character

function firstRepeatedCharacter(text) {
  const seen = new Set();

  for (const character of text) {
    if (seen.has(character)) {
      return character;
    }
    seen.add(character);
  }

  return null;
}

console.log(firstRepeatedCharacter("programming"));


// Problem 08: Check Whether One String Is a Rotation of Another

function areStringRotations(first, second) {
  return first.length === second.length &&
    (first + first).includes(second);
}

console.log(areStringRotations("waterbottle", "erbottlewat"));


// Problem 09: Find the Most Frequent Character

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


// Problem 10: Remove Every Occurrence of a Character

function removeCharacter(text, target) {
  let result = "";

  for (const character of text) {
    if (character !== target) {
      result += character;
    }
  }

  return result;
}

console.log(removeCharacter("banana", "a"));


// Problem 11: Count the Frequency of Each Word

function countWordFrequency(sentence) {
  const frequency = {};
  const words = sentence.toLowerCase().match(/[a-z0-9']+/g) || [];

  for (const word of words) {
    frequency[word] = (frequency[word] || 0) + 1;
  }

  return frequency;
}

console.log(countWordFrequency("Code well, code often."));


// Problem 12: Find the Longest Substring Without Repeating Characters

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


// Problem 13: Check a Palindrome Ignoring Punctuation and Case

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


// Problem 14: Count Occurrences of a Character

function countCharacterOccurrences(text, target) {
  let count = 0;

  for (const character of text) {
    if (character === target) {
      count++;
    }
  }

  return count;
}

console.log(countCharacterOccurrences("mississippi", "s"));


// Problem 15: Toggle the Case of Each Letter

function toggleCase(text) {
  let result = "";

  for (const character of text) {
    if (character >= "a" && character <= "z") {
      result += character.toUpperCase();
    } else if (character >= "A" && character <= "Z") {
      result += character.toLowerCase();
    } else {
      result += character;
    }
  }

  return result;
}

console.log(toggleCase("Hello, World!"));


// Problem 16: Find the First Non-Repeating Character

function firstNonRepeatingCharacter(text) {
  const frequency = new Map();

  for (const character of text) {
    frequency.set(character, (frequency.get(character) || 0) + 1);
  }

  for (const character of text) {
    if (frequency.get(character) === 1) {
      return character;
    }
  }

  return null;
}

console.log(firstNonRepeatingCharacter("swiss"));


// Problem 17: Check Whether Two Strings Are Isomorphic

function areIsomorphic(first, second) {
  if (first.length !== second.length) {
    return false;
  }

  const forward = new Map();
  const reverse = new Map();

  for (let i = 0; i < first.length; i++) {
    const firstCharacter = first[i];
    const secondCharacter = second[i];

    if (
      (forward.has(firstCharacter) && forward.get(firstCharacter) !== secondCharacter) ||
      (reverse.has(secondCharacter) && reverse.get(secondCharacter) !== firstCharacter)
    ) {
      return false;
    }

    forward.set(firstCharacter, secondCharacter);
    reverse.set(secondCharacter, firstCharacter);
  }

  return true;
}

console.log(areIsomorphic("egg", "add"));


// Problem 18: Check Whether Brackets Are Balanced

function hasBalancedBrackets(text) {
  const openings = new Set(["(", "[", "{"]);
  const matchingOpening = { ")": "(", "]": "[", "}": "{" };
  const stack = [];

  for (const character of text) {
    if (openings.has(character)) {
      stack.push(character);
    } else if (Object.prototype.hasOwnProperty.call(matchingOpening, character)) {
      if (stack.pop() !== matchingOpening[character]) {
        return false;
      }
    }
  }

  return stack.length === 0;
}

console.log(hasBalancedBrackets("{[()]}"));


// Problem 19: Convert camelCase Text to snake_case

function camelToSnake(text) {
  return text.replace(/[A-Z]/g, (character) => "_" + character.toLowerCase());
}

console.log(camelToSnake("myFavoriteColor"));


// Problem 20: Check Whether Two Strings Are One Edit Away

function isOneEditAway(first, second) {
  if (Math.abs(first.length - second.length) > 1) {
    return false;
  }

  let i = 0;
  let j = 0;
  let edits = 0;

  while (i < first.length && j < second.length) {
    if (first[i] === second[j]) {
      i++;
      j++;
      continue;
    }

    edits++;
    if (edits > 1) {
      return false;
    }

    if (first.length > second.length) {
      i++;
    } else if (second.length > first.length) {
      j++;
    } else {
      i++;
      j++;
    }
  }

  if (i < first.length || j < second.length) {
    edits++;
  }

  return edits <= 1;
}

console.log(isOneEditAway("pale", "ple"));


// Problem 21: Remove Adjacent Duplicate Characters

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


// Problem 22: Remove All Vowels from a String

function removeVowels(text) {
  let result = "";

  for (const character of text) {
    if (!"aeiouAEIOU".includes(character)) {
      result += character;
    }
  }

  return result;
}

console.log(removeVowels("JavaScript is fun"));


// Problem 23: Count Letters, Digits, Spaces, and Other Characters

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


// Problem 24: Reverse the Letters in Each Word

function reverseLettersInWords(sentence) {
  return sentence.replace(/\S+/g, (word) => {
    let reversed = "";
    for (let i = word.length - 1; i >= 0; i--) {
      reversed += word[i];
    }
    return reversed;
  });
}

console.log(reverseLettersInWords("JavaScript is fun"));


// Problem 25: Find the Longest Palindromic Substring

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


// Problem 26: Check Whether One String Is a Subsequence of Another

function isSubsequence(candidate, text) {
  let candidateIndex = 0;

  for (const character of text) {
    if (character === candidate[candidateIndex]) {
      candidateIndex++;
    }
  }

  return candidateIndex === candidate.length;
}

console.log(isSubsequence("ace", "abcde"));


// Problem 27: Check Whether a String Is a Shuffle of Two Strings

function isValidShuffle(first, second, combined) {
  if (first.length + second.length !== combined.length) {
    return false;
  }

  const canForm = Array.from(
    { length: first.length + 1 },
    () => Array(second.length + 1).fill(false)
  );
  canForm[0][0] = true;

  for (let i = 0; i <= first.length; i++) {
    for (let j = 0; j <= second.length; j++) {
      const position = i + j;
      if (i < first.length && first[i] === combined[position]) {
        canForm[i + 1][j] = canForm[i + 1][j] || canForm[i][j];
      }
      if (j < second.length && second[j] === combined[position]) {
        canForm[i][j + 1] = canForm[i][j + 1] || canForm[i][j];
      }
    }
  }

  return canForm[first.length][second.length];
}

console.log(isValidShuffle("abc", "def", "adbcef"));


// Problem 28: Find the Longest Run of the Same Character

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


// Problem 29: Check Whether All Characters Are Unique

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


// Problem 30: Find Starting Indices of Anagrams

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


// Problem 31: Convert a Signed Digit String to an Integer

function parseInteger(text) {
  if (!/^[+-]?\d+$/.test(text)) {
    return null;
  }

  let sign = 1;
  let start = 0;
  if (text[0] === "-" || text[0] === "+") {
    sign = text[0] === "-" ? -1 : 1;
    start = 1;
  }

  let value = 0;
  for (let i = start; i < text.length; i++) {
    value = value * 10 + (text.charCodeAt(i) - "0".charCodeAt(0));
  }

  return sign * value;
}

console.log(parseInteger("-2048"));


// Problem 32: Decode a Run-Length Encoded String

function decodeRunLength(text) {
  let result = "";
  let i = 0;

  while (i < text.length) {
    const character = text[i];
    i++;

    let digits = "";
    while (i < text.length && /[0-9]/.test(text[i])) {
      digits += text[i];
      i++;
    }

    const count = digits === "" ? 1 : Number(digits);
    result += character.repeat(count);
  }

  return result;
}

console.log(decodeRunLength("a3b2c"));


// Problem 33: Reverse Letters While Keeping Symbols in Place

function reverseLettersOnly(text) {
  const characters = text.split("");
  let left = 0;
  let right = characters.length - 1;

  while (left < right) {
    if (!/[a-z]/i.test(characters[left])) {
      left++;
    } else if (!/[a-z]/i.test(characters[right])) {
      right--;
    } else {
      [characters[left], characters[right]] = [characters[right], characters[left]];
      left++;
      right--;
    }
  }

  return characters.join("");
}

console.log(reverseLettersOnly("a-bC-dEf-ghIj"));


// Problem 34: Compare Two Version Numbers

function compareVersions(first, second) {
  const firstParts = first.split(".");
  const secondParts = second.split(".");
  const length = Math.max(firstParts.length, secondParts.length);

  for (let i = 0; i < length; i++) {
    const firstPart = Number(firstParts[i] || 0);
    const secondPart = Number(secondParts[i] || 0);

    if (firstPart > secondPart) {
      return 1;
    }
    if (firstPart < secondPart) {
      return -1;
    }
  }

  return 0;
}

console.log(compareVersions("1.2.0", "1.1.9"));


// Problem 35: Check Whether Words Follow a Pattern

function followsWordPattern(pattern, sentence) {
  const words = sentence.split(/\s+/).filter(Boolean);
  if (pattern.length !== words.length) {
    return false;
  }

  const characterToWord = new Map();
  const wordToCharacter = new Map();

  for (let i = 0; i < pattern.length; i++) {
    const character = pattern[i];
    const word = words[i];

    if (
      (characterToWord.has(character) && characterToWord.get(character) !== word) ||
      (wordToCharacter.has(word) && wordToCharacter.get(word) !== character)
    ) {
      return false;
    }

    characterToWord.set(character, word);
    wordToCharacter.set(word, character);
  }

  return true;
}

console.log(followsWordPattern("abba", "dog cat cat dog"));


// Problem 36: Remove All Digits from a String

function removeDigits(text) {
  let result = "";

  for (const character of text) {
    if (character < "0" || character > "9") {
      result += character;
    }
  }

  return result;
}

console.log(removeDigits("Room 204, floor 3"));


// Problem 37: Create Initials from a Full Name

function getInitials(fullName) {
  const words = fullName.trim().split(/\s+/).filter(Boolean);
  let initials = "";

  for (const word of words) {
    initials += word[0].toUpperCase();
  }

  return initials;
}

console.log(getInitials("Mary Jane Watson"));


// Problem 38: Convert snake_case to camelCase

function snakeToCamel(text) {
  return text.replace(/_([a-z])/g, (match, letter) => letter.toUpperCase());
}

console.log(snakeToCamel("favorite_programming_language"));


// Problem 39: Find the Longest Common Substring

function longestCommonSubstring(first, second) {
  let previous = Array(second.length + 1).fill(0);
  let longestLength = 0;
  let endIndex = 0;

  for (let i = 1; i <= first.length; i++) {
    const current = Array(second.length + 1).fill(0);

    for (let j = 1; j <= second.length; j++) {
      if (first[i - 1] === second[j - 1]) {
        current[j] = previous[j - 1] + 1;
        if (current[j] > longestLength) {
          longestLength = current[j];
          endIndex = i;
        }
      }
    }

    previous = current;
  }

  return first.slice(endIndex - longestLength, endIndex);
}

console.log(longestCommonSubstring("ABABC", "BABCA"));


// Problem 40: Find the Shortest Word in a Sentence

function findShortestWord(sentence) {
  const words = sentence.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) {
    return "";
  }

  let shortest = words[0];
  for (const word of words) {
    if (word.length < shortest.length) {
      shortest = word;
    }
  }

  return shortest;
}

console.log(findShortestWord("JavaScript makes web apps"));


// Problem 41: Remove Repeated Words from a Sentence

function removeRepeatedWords(sentence) {
  const words = sentence.trim().split(/\s+/).filter(Boolean);
  const seen = new Set();
  const uniqueWords = [];

  for (const word of words) {
    if (!seen.has(word)) {
      seen.add(word);
      uniqueWords.push(word);
    }
  }

  return uniqueWords.join(" ");
}

console.log(removeRepeatedWords("code well and code often"));


// Problem 42: Check Whether a String Is a Valid IPv4 Address

function isValidIPv4(address) {
  const parts = address.split(".");
  if (parts.length !== 4) {
    return false;
  }

  for (const part of parts) {
    if (!/^\d+$/.test(part) || (part.length > 1 && part[0] === "0")) {
      return false;
    }

    const value = Number(part);
    if (value > 255) {
      return false;
    }
  }

  return true;
}

console.log(isValidIPv4("192.168.1.1"));


// Problem 43: Find Words That Start with a Given Letter

function findWordsStartingWith(sentence, letter) {
  const words = sentence.match(/[a-zA-Z0-9']+/g) || [];
  const firstLetter = letter.toLowerCase();

  return words.filter((word) => word[0].toLowerCase() === firstLetter);
}

console.log(findWordsStartingWith("Bright birds build nests", "b"));


// Problem 44: Reverse the Vowels in a String

function reverseVowels(text) {
  const characters = text.split("");
  const vowels = new Set("aeiouAEIOU");
  let left = 0;
  let right = characters.length - 1;

  while (left < right) {
    if (!vowels.has(characters[left])) {
      left++;
    } else if (!vowels.has(characters[right])) {
      right--;
    } else {
      [characters[left], characters[right]] = [characters[right], characters[left]];
      left++;
      right--;
    }
  }

  return characters.join("");
}

console.log(reverseVowels("hello"));
