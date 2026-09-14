// Problem: Check Whether Brackets Are Balanced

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
