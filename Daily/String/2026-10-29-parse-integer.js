// Problem 21: Convert a Signed Digit String to an Integer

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
