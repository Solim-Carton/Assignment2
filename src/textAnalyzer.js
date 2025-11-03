const fs = require('fs');
const path = require('path');

// Reads a text file
function readTextFile(filePath) {
  const fullPath = path.resolve(filePath); // resolves relative to project root
  return fs.readFileSync(fullPath, 'utf-8');
}

// Count total words in a file
function countWords(filePath) {
  const text = readTextFile(filePath);
  const words = text.split(/\s+/).filter(Boolean);
  return words.length;
}

// Find the longest word in a file
function longestWord(filePath) {
  const text = readTextFile(filePath);
  const words = text.split(/\s+/).filter(Boolean);
  return words.reduce((longest, word) => word.length > longest.length ? word : longest, '');
}

// Count total lines in a file
function countLines(filePath) {
  const text = readTextFile(filePath);
  return text.split('\n').length;
}

module.exports = { countWords, longestWord, countLines };


