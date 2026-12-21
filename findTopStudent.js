function findTopStudent(data) {
  if (data.length === 0) return null;

  let best = data[0];

  for (const student of data) {
    if (student.score > best.score) {
      best = student;
    }
  }

  return best.name;
}

module.exports = findTopStudent;