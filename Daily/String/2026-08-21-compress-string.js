// Problem: Compress Consecutive Repeated Characters

function compressString(text) {
  if (text === "") {
    return "";
  }

  let result = "";
  let count = 1;

  for (let i = 1; i <= text.length; i++) {
    if (text[i] === text[i - 1]) {
      count++;
    } else {
      result += text[i - 1] + count;
      count = 1;
    }
  }

  return result;
}

console.log(compressString("aaabbc"));
