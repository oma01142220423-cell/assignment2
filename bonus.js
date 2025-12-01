// bonus.js
// k-th missing positive - linear solution

function findKthPositiveLinear(arr, k) {
  let missingCount = 0;
  let current = 1;
  let i = 0;

  while (missingCount < k) {
    if (i < arr.length && arr[i] === current) {
      i++;
    } else {
      missingCount++;
      if (missingCount === k) return current;
    }
    current++;
  }
  return current - 1;
}

// quick test
if (require.main === module) {
  console.log(findKthPositiveLinear([2,3,4,7,11], 5)); // expected 9
}

module.exports = { findKthPositiveLinear };