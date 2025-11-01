const mergeTimeRanges = (ranges, threshold) => {
  // Quick sanity check on incoming ranges list
  if (!Array.isArray(ranges) || ranges.length === 0) {
    return [];
  }
  // Clamp threshold to a usable non-negative gap
  const maxGap = Number.isFinite(Number(threshold)) ? Math.max(0, Number(threshold)) : 0;
  // Normalize ranges so every pair is numeric and well-ordered
  const normalized = ranges
    .filter((range) => Array.isArray(range) && range.length === 2)
    .map(([start, end]) => [Number(start), Number(end)])
    .filter(([start, end]) => Number.isFinite(start) && Number.isFinite(end) && end >= start);
  // No usable ranges means nothing to merge
  if (normalized.length === 0) {
    return [];
  }
  // Handle edge case: overlapping ranges with same start time first
  normalized.sort((a, b) => {
    if (a[0] !== b[0]) {
      return a[0] - b[0];
    }
    return a[1] - b[1];
  });
  // Seed the accumulator with the earliest interval
  const result = [normalized[0].slice()];
  for (let i = 1; i < normalized.length; i += 1) {
    const current = normalized[i];
    const last = result[result.length - 1];
    // Gap within threshold (or overlapping) means we extend the active range
    if (current[0] - last[1] <= maxGap) {
      if (current[1] > last[1]) {
        last[1] = current[1];
      }
    } else {
      // Gap too large, so we start a brand-new block
      result.push(current.slice());
    }
  }
  return result;
};

module.exports = {
  mergeTimeRanges,
};
