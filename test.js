const assert = require('assert');
const { mergeTimeRanges } = require('./mergeTimeRanges');

const cases = [
  {
    name: 'Example 1',
    ranges: [
      [1000, 2000],
      [2500, 4000],
      [3900, 4100],
      [8000, 9000],
      [9050, 9500],
    ],
    threshold: 200,
    expected: [
      [1000, 2000],
      [2500, 4100],
      [8000, 9500],
    ],
  },
  {
    name: 'Example 2',
    ranges: [
      [0, 10],
      [15, 20],
      [25, 30],
    ],
    threshold: 4,
    expected: [
      [0, 10],
      [15, 20],
      [25, 30],
    ],
  },
  {
    name: 'Example 3',
    ranges: [
      [0, 10],
      [12, 15],
      [17, 25],
      [27, 35],
    ],
    threshold: 3,
    expected: [[0, 35]],
  },
  {
    name: 'Empty input',
    ranges: [],
    threshold: 10,
    expected: [],
  },
  {
    name: 'Invalid ranges filtered out',
    ranges: [
      [5, 1],
      ['a', 2],
      [10, 20],
    ],
    threshold: 0,
    expected: [[10, 20]],
  },
  {
    name: 'Touching boundaries counted as merge',
    ranges: [
      [0, 10],
      [10, 20],
    ],
    threshold: 0,
    expected: [[0, 20]],
  },
];

cases.forEach(({ name, ranges, threshold, expected }) => {
  const result = mergeTimeRanges(ranges, threshold);
  assert.deepStrictEqual(result, expected, `${name} failed`);
});

console.log('All tests passed');
