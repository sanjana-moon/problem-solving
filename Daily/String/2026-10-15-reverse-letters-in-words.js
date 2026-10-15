// Problem 14: Reverse the Letters in Each Word

function reverseLettersInWords(sentence) {
  return sentence.replace(/\S+/g, (word) => {
    let reversed = "";
    for (let i = word.length - 1; i >= 0; i--) {
      reversed += word[i];
    }
    return reversed;
  });
}

console.log(reverseLettersInWords("JavaScript is fun"));
