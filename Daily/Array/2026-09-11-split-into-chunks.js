// Problem: Split an Array into Chunks

function splitIntoChunks(arr, chunkSize) {
  if (!Number.isInteger(chunkSize) || chunkSize <= 0) {
    throw new Error("Chunk size must be a positive integer");
  }

  const chunks = [];
  for (let i = 0; i < arr.length; i += chunkSize) {
    chunks.push(arr.slice(i, i + chunkSize));
  }

  return chunks;
}

console.log(splitIntoChunks([1, 2, 3, 4, 5], 2));
