const { countWords, longestWord, countLines } = require('../src/textAnalyzer');

test('counts words correctly', () => {
  expect(countWords('data/sample-text.txt')).toBeGreaterThan(0);
});

test('finds longest word', () => {
  const word = longestWord('data/sample-text.txt');
  expect(word.length).toBeGreaterThan(0);
});

test('counts lines correctly', () => {
  expect(countLines('data/sample-text.txt')).toBeGreaterThan(0);
});


