// Problem 24: Compare Two Version Numbers

function compareVersions(first, second) {
  const firstParts = first.split(".");
  const secondParts = second.split(".");
  const length = Math.max(firstParts.length, secondParts.length);

  for (let i = 0; i < length; i++) {
    const firstPart = Number(firstParts[i] || 0);
    const secondPart = Number(secondParts[i] || 0);

    if (firstPart > secondPart) {
      return 1;
    }
    if (firstPart < secondPart) {
      return -1;
    }
  }

  return 0;
}

console.log(compareVersions("1.2.0", "1.1.9"));
