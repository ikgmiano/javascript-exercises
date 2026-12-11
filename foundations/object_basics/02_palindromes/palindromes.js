const palindromes = function (string) {
  string = string.toLowerCase();
  let isPalindrome = true;
  let left = 0;
  let right = string.length - 1;

  function isAlphaNumeric(c) {
    return (c >= 65 && c <= 90) ||
        (c >= 97 && c <= 122) ||
        (c >= 48 && c <= 57);
  }

  while (left < right) {
    let leftChar = string.charCodeAt(left);
    let rightChar = string.charCodeAt(right);

    while (left < right && !isAlphaNumeric(leftChar)) {
      left++;
      leftChar = string.charCodeAt(left);
    }
    while (left < right && !isAlphaNumeric(rightChar)) {
      right--;
      rightChar = string.charCodeAt(right);
    }

    if (leftChar !== rightChar) {
      isPalindrome = false;
      break;
    }
    
    left++;
    right--;
  }

  return isPalindrome;
};

// Do not edit below this line
module.exports = palindromes;
