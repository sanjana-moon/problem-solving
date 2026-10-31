// Problem 22: Decode a Run-Length Encoded String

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
