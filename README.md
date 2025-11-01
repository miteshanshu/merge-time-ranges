# Merge Time Ranges

## Quick Start
1. Clone or download this folder.
2. Run `node test.js` to execute the bundled checks.

## Usage
```javascript
const { mergeTimeRanges } = require('./mergeTimeRanges');

const ranges = [
  [1000, 2000],
  [2500, 4000],
  [3900, 4100],
];

const result = mergeTimeRanges(ranges, 200);
console.log(result); // [[1000, 2000], [2500, 4100]]
```

## Design Decisions
- **Sorting approach**: Keeps complexity at O(n log n) while staying easy to reason about.
- **Input validation**: Filters malformed ranges early so the core loop stays clean.
- **Gap handling**: Uses `Math.max` to clamp thresholds and treats overlaps naturally.

## Trade-offs Considered
- **Sweep-line alternative**: Offers similar complexity but adds implementation overhead, so I stayed with sort + merge.
- **Validation cost**: Minor upfront filtering time, accepted to guarantee robustness.

## Test Coverage Highlights
- **Problem samples**: All three provided scenarios pass.
- **Edge protection**: Empty inputs, single ranges, touching intervals, invalid entries, and negative thresholds.

