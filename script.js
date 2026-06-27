let competitors = [
  {
    name: "Amina",
    books: ["Harry Potter", "Atomic Habits"],
    totalPages: [400, 250],
    pagesRead: [220, 100],
  },
  {
    name: "Omar",
    books: ["Dune", "1984"],
    totalPages: [500, 300],
    pagesRead: [205, 276],
  },
  {
    name: "Sara",
    books: ["The Alchemist", "Sapiens"],
    totalPages: [200, 600],
    pagesRead: [173, 420],
  },
  {
    name: "Hassan",
    books: ["Clean Code", "JS Guide"],
    totalPages: [450, 350],
    pagesRead: [306, 280],
  },
];
for (let i = 0; i < competitors.length; i++) {
  console.log(
    `Name: ${competitors[i].name} \nBooks: ${competitors[i].books} \nTotal Pages: ${competitors[i].totalPages} \nPages Read: ${competitors[i].pagesRead}`,
  );
}

function calculateProgress(pagesRead, totalPages) {
  let progress = (pagesRead / totalPages) * 100;
  return progress;
}
// console.log(calculateProgress(100, 200))

function calculateTotalPagesRead(pagesReadArray) {
  let totalPagesRead = 0;
  for (let i = 0; i < pagesReadArray.length; i++) {
    totalPagesRead += pagesReadArray[i];
  }
  return totalPagesRead;
}

function calculateCompletionRate(pagesReadArray, totalPagesArray) {
  let sum = 0;
  for (let i = 0; i < pagesReadArray.length; i++) {
    sum += calculateProgress(pagesReadArray[i], totalPagesArray[i]);
  }
  return sum / pagesReadArray.length;
}

function awardPoints(totalPages, completionRate) {
  let points = totalPages + completionRate * 2;
  return points;
}

let scores = [];
for (let i = 0; i < competitors.length; i++) {
  let competitor = competitors[i];
  let totalPagesRead = calculateTotalPagesRead(competitor.pagesRead);
  let completionRate = calculateCompletionRate(competitor.pagesRead, competitor.totalPages,);
  let points = awardPoints(totalPagesRead, completionRate);
  scores.push({
    name: competitor.name,
    score: points,
  });

  console.log(
    `Name: ${competitor.name} \nTotal Pages Read: ${totalPagesRead} \nAverage Completion: ${completionRate}% \nFinal Score: ${points}`,
  );
}

let winner = scores[0];
for (let i = 1; i < scores.length; i++) {
  if (scores[i].score > winner.score) {
    winner = scores[i];
  }
}
console.log(
  `🏆 Champion of the Reading Championship: ${winner.name} with ${winner.score} points!`);
