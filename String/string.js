const str = "Hello, World!";


// Problem 01: Reverse a String

let reversed = "";

for (let i = str.length - 1; i >= 0; i--){
    reversed += str[i];
}
console.log("The reverse of the string is: ", reversed);



// Problem 02: Check Whether a String Is a Palindrome

function checkPalindrome(str) {
  let left = 0;
  let right = str.length - 1;

  while (left < right) {
    if (str[left] !== str[right]) {
      console.log(`"${str}" is not palindrome`);
      return false;
    }
    left++;
    right--;
  }

  console.log(`"${str}" is palindrome`);
  return true;
}

checkPalindrome("hello");
checkPalindrome("madam");
checkPalindrome("racecar");


// Problem 03: Count Vowels and Consonants

function countVowelsAndConsonants(str) {
  let vowels = 0;
  let consonants = 0;

  for (let i = 0; i < str.length; i++) {
    const ch = str[i].toLowerCase();

    if (ch >= 'a' && ch <= 'z') {
      if (
        ch === 'a' ||
        ch === 'e' ||
        ch === 'i' ||
        ch === 'o' ||
        ch === 'u'
      ) {
        vowels++;
      } else {
        consonants++;
      }
    }
  }

  console.log(`Vowels: ${vowels}, Consonants: ${consonants}`);
  return { vowels, consonants };
}

countVowelsAndConsonants("Hello World!");


// Problem 04: Count the Frequency of Each Character

function countCharacterFrequency(str) {
  const frequency = {};

  for (let i = 0; i < str.length; i++) {
    const ch = str[i];

    if (ch === ' ') {
      continue;
    }

    if (frequency[ch]) {
      frequency[ch]++;
    } else {
      frequency[ch] = 1;
    }
  }

  console.log(frequency);
  return frequency;
}

countCharacterFrequency("hello world");



// Problem 05: Find the First Non-Repeating Character

function firstNonRepeatingChar(str) {
  for (let i = 0; i < str.length; i++) {
    let count = 0;

    for (let j = 0; j < str.length; j++) {
      if (str[i] === str[j]) {
        count++;
      }
    }

    if (count === 1) {
      console.log(`First non-repeating character: ${str[i]}`);
      return str[i];
    }
  }

  console.log("No non-repeating character found");
  return null;
}

firstNonRepeatingChar("swiss");



// Problem 06: Remove Duplicate Characters

function removeDuplicateChars(str) {
  let result = "";

  for (let i = 0; i < str.length; i++) {
    if (result.indexOf(str[i]) === -1) {
      result += str[i];
    }
  }

  console.log(result);
  return result;
}

removeDuplicateChars("programming");



// Problem 07: Check Whether Two Strings Are Anagrams

function areAnagrams(str1, str2) {
  const s1 = str1.toLowerCase();
  const s2 = str2.toLowerCase();

  if (s1.length !== s2.length) {
    console.log(false);
    return false;
  }

  const frequency = {};

  for (let i = 0; i < s1.length; i++) {
    const ch = s1[i];
    frequency[ch] = (frequency[ch] || 0) + 1;
  }

  for (let i = 0; i < s2.length; i++) {
    const ch = s2[i];

    if (!frequency[ch]) {
      console.log(false);
      return false;
    }

    frequency[ch]--;
  }

  console.log(true);
  return true;
}

areAnagrams("listen", "silent");
areAnagrams("hello", "world");



// Problem 08: Find the Longest Word in a Sentence

function findLongestWord(sentence) {
  let currentWord = "";
  let longestWord = "";

  for (let i = 0; i < sentence.length; i++) {
    const ch = sentence[i];

    if (ch !== " ") {
      currentWord += ch;
    } else {
      if (currentWord.length > longestWord.length) {
        longestWord = currentWord;
      }
      currentWord = "";
    }
  }

  if (currentWord.length > longestWord.length) {
    longestWord = currentWord;
  }

  console.log(`Longest word: "${longestWord}" (${longestWord.length} characters)`);
  return longestWord;
}

findLongestWord("JavaScript is a powerful programming language");



// Problem 09: Count the Number of Words in a Sentence

function countWords(sentence) {
  let wordCount = 0;
  let inWord = false;

  for (let i = 0; i < sentence.length; i++) {
    const ch = sentence[i];

    if (ch !== " " && !inWord) {
      wordCount++;
      inWord = true;
    } else if (ch === " ") {
      inWord = false;
    }
  }

  console.log(`Word count: ${wordCount}`);
  return wordCount;
}

countWords("  JavaScript is fun to learn  ");




// Problem 10: Capitalize the First Letter of Every Word

function capitalizeWords(sentence) {
  let result = "";

  for (let i = 0; i < sentence.length; i++) {
    const ch = sentence[i];

    if (i === 0 || sentence[i - 1] === " ") {
      result += ch.toUpperCase();
    } else {
      result += ch.toLowerCase();
    }
  }

  console.log(result);
  return result;
}

capitalizeWords("javascript is fun to learn");




// Problem 11: Check Whether a String Contains Only Digits

function isOnlyDigits(str) {
  if (str.length === 0) {
    console.log(false);
    return false;
  }

  for (let i = 0; i < str.length; i++) {
    const ch = str[i];

    if (ch < '0' || ch > '9') {
      console.log(false);
      return false;
    }
  }

  console.log(true);
  return true;
}

isOnlyDigits("12345");
isOnlyDigits("123a5");
isOnlyDigits("12 34");
