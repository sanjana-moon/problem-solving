// Problem 17: Check Whether a String Is a Shuffle of Two Strings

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
