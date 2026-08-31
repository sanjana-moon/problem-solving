// Problem: Count the Frequency of Each Word

function countWordFrequency(sentence) {
  const frequency = {};
  const words = sentence.toLowerCase().match(/[a-z0-9']+/g) || [];

  for (const word of words) {
    frequency[word] = (frequency[word] || 0) + 1;
  }

  return frequency;
}

console.log(countWordFrequency("Code well, code often."));
