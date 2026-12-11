const add = function(x, y) {
	return x + y;
};

const subtract = function(x, y) {
	return x - y;
};

const sum = function(numbers) {
	return numbers.reduce((acc, curr) => acc + curr, 0);
};

const multiply = function(numbers) {
  return numbers.reduce((acc, curr) => acc * curr, 1)
};

const power = function(base, exponent) {
  return base ** exponent;
};

const factorial = function(n) {
  let product = 1;
	for (let i = n; i > 1; i--) {
    product *= i;
  }
  return product;
};

// Do not edit below this line
module.exports = {
  add,
  subtract,
  sum,
  multiply,
  power,
  factorial
};
