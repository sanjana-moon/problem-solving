// Problem: Toggle the Case of Each Letter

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
