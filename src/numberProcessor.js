const fs = require('fs');
const path = require('path');

// Reads a numbers file and converts to array of numbers
function getNumbers(filePath) {
  const fullPath = path.resolve(filePath);
  const text = fs.readFileSync(fullPath, 'utf-8');
  return text
    .split(/\s+/)
    .filter(Boolean)
    .map(Number);
}

// Sum of numbers
function sum(filePath) {
  const numbers = getNumbers(filePath);
  return numbers.reduce((a, b) => a + b, 0);
}

// Average of numbers
function average(filePath) {
  const numbers = getNumbers(filePath);
  return sum(filePath) / numbers.length;
}

// Highest number
function highest(filePath) {
  const numbers = getNumbers(filePath);
  return Math.max(...numbers);
}

// Lowest number
function lowest(filePath) {
  const numbers = getNumbers(filePath);
  return Math.min(...numbers);
}

module.exports = { sum, average, highest, lowest };
