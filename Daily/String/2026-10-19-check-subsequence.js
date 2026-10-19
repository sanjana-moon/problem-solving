// Problem 16: Check Whether One String Is a Subsequence of Another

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
