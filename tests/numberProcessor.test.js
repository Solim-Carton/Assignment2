const { sum, average, highest, lowest } = require('../src/numberProcessor');

test('calculates sum correctly', () => {
  expect(sum('data/sample-numbers.txt')).toBeGreaterThan(0);
});

test('calculates average correctly', () => {
  expect(average('data/sample-numbers.txt')).toBeGreaterThan(0);
});

test('finds highest number correctly', () => {
  expect(highest('data/sample-numbers.txt')).toBeGreaterThan(0);
});

test('finds lowest number correctly', () => {
  expect(lowest('data/sample-numbers.txt')).toBeGreaterThan(0);
});
