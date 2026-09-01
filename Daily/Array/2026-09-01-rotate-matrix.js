// Problem: Rotate a Square Matrix 90 Degrees Clockwise

function rotateMatrix(matrix) {
  const size = matrix.length;

  if (matrix.some((row) => row.length !== size)) {
    throw new Error("The matrix must be square");
  }

  const rotated = Array.from({ length: size }, () => Array(size));

  for (let row = 0; row < size; row++) {
    for (let column = 0; column < size; column++) {
      rotated[column][size - 1 - row] = matrix[row][column];
    }
  }

  return rotated;
}

console.log(rotateMatrix([[1, 2], [3, 4]]));
