// Problem: Replace Repeated Whitespace with a Single Space

function normalizeWhitespace(sentence) {
  return sentence.trim().replace(/\s+/g, " ");
}

console.log(normalizeWhitespace("  JavaScript   is\tfun  "));
