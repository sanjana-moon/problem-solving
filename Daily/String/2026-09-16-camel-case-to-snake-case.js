// Problem: Convert camelCase Text to snake_case

function camelToSnake(text) {
  return text.replace(/[A-Z]/g, (character) => "_" + character.toLowerCase());
}

console.log(camelToSnake("myFavoriteColor"));
