// Problem: Find the Sum of Both Diagonals in a Square Matrix

function diagonalSum(matrix) {
  const size = matrix.length;

  if (matrix.some((row) => row.length !== size)) {
    throw new Error("The matrix must be square");
  }

  let sum = 0;
  for (let i = 0; i < size; i++) {
    sum += matrix[i][i];
    if (i !== size - 1 - i) {
      sum += matrix[i][size - 1 - i];
    }
  }

  return sum;
}

console.log(diagonalSum([[1, 2, 3], [4, 5, 6], [7, 8, 9]]));
