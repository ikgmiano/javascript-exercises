const fibonacci = function(n) {
  if (n <= 0 || Number.isNaN(n) || typeof n !== "number") {
    return "OOPS";
  }

  if (n === 1 || n === 2) return 1;

  let fibonacci = [1, 1];
  for (let i = 2; i < n; i++) {
    fibonacci.push(fibonacci[i- 1] + fibonacci[i - 2]);
    console.count(fibonacci[i]);
  }

  return fibonacci[n - 1];
};

// Do not edit below this line
module.exports = fibonacci;
