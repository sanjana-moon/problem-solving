// Problem: Reverse the Order of Words

function reverseWordOrder(sentence) {
  const words = sentence.trim().split(/\s+/);

  if (sentence.trim() === "") {
    return "";
  }

  let result = "";
  for (let i = words.length - 1; i >= 0; i--) {
    result += (result === "" ? "" : " ") + words[i];
  }

  return result;
}

console.log(reverseWordOrder("JavaScript is fun"));
