function calculateAverage(data) {
  if (data.length === 0) return null;

  let total = 0;

  for (const student of data) {
    total += student.score;
  }

  return total / data.length;
}

module.exports = calculateAverage;