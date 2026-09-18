// Problem: Check Whether Two Strings Are One Edit Away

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
