function calculateDifference(a, b) {
  return a - b;
}

function isOdd(num) {
  return num % 2 !== 0;
}

function findMin(arr) {
  return Math.min(...arr);
}

function filterEvenNumbers(arr) {
  return arr.filter((num) => num % 2 === 0);
}

function sortArrayDescending(arr) {
  return [...arr].sort((a, b) => b - a);
}

function lowercaseFirstLetter(str) {
  if (!str) return str;
  return str.charAt(0).toLowerCase() + str.slice(1);
}

function findAverage(arr) {
  if (arr.length === 0) return 0;
  const sum = arr.reduce((total, num) => total + num, 0);
  return sum / arr.length;
}

function isLeapYear(year) {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

console.log(" 1) Calculate Difference ");
console.log(calculateDifference(10, 4));
console.log(calculateDifference(3, 9));

console.log("\n 2) is Odd ");
console.log(isOdd(7));
console.log(isOdd(12));

console.log("\n 3) find Min ");
console.log(findMin([5, 3, 8, 1, 9]));
console.log(findMin([100, 42, 77]));

console.log("\n 4) filter Even Numbers ");
console.log(filterEvenNumbers([1, 2, 3, 4, 5, 6]));
console.log(filterEvenNumbers([11, 22, 33, 44]));

console.log("\n 5) Sort Array Descending ");
console.log(sortArrayDescending([3, 1, 4, 1, 5, 9, 2, 6]));
console.log(sortArrayDescending([10, 50, 30, 20]));

console.log("\n 6) lowercase First Letter ");
console.log(lowercaseFirstLetter("Hello"));
console.log(lowercaseFirstLetter("JavaScript"));

console.log("\n 7) find Average ");
console.log(findAverage([10, 20, 30, 40]));
console.log(findAverage([5, 15, 25]));

console.log("\n 8) is Leap Year ");
console.log(isLeapYear(2000));
console.log(isLeapYear(1900));
console.log(isLeapYear(2024));
console.log(isLeapYear(2023));
