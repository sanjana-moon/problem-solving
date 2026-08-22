// Problem: Find the Product of All Other Elements

function productExceptSelf(arr) {
  const result = [];
  let prefixProduct = 1;

  for (let i = 0; i < arr.length; i++) {
    result[i] = prefixProduct;
    prefixProduct *= arr[i];
  }

  let suffixProduct = 1;
  for (let i = arr.length - 1; i >= 0; i--) {
    result[i] *= suffixProduct;
    suffixProduct *= arr[i];
  }

  return result;
}

console.log(productExceptSelf([1, 2, 3, 4]));
