// Problem: Check Whether Two Strings Are Isomorphic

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
