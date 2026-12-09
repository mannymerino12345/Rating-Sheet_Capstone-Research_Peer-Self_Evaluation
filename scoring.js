const criteria = [
  "Participated actively in the development of the project plan",
  "Assumed responsibility for planning tasks and met the agreed-upon deadlines for completing each task",
  "Attended group meetings and/or participated actively in group email communication",
  "Contributed an equal share of the work to the final project",
  "Contributed quality written work or critical data to the project",
  "Addressed challenges to the group project as they arose",
  "Teamwork & Collaboration",
  "Resourcefulness & Initiative",
  "Communication",
  "Time management"
];

const maxStars = 3;
const maxMemberPoints = criteria.length * maxStars;

function formatScore(points, possible) {
  if (!possible) return "—";
  const percent = (points / possible * 100).toFixed(1).replace(/\.0$/, "");
  return `${points} / ${possible} (${percent}%)`;
}

function formatGroupScore(totals) {
  const points = totals.reduce((sum, total) => sum + total, 0);
  return formatScore(points, totals.length * maxMemberPoints);
}

function savedMemberTotal(member) {
  if (member.total != null && member.total !== "" && Number.isFinite(Number(member.total))) {
    return Number(member.total);
  }
  return criteria.reduce((sum, criterion) => sum + (Number(member.ratings?.[criterion]) || 0), 0);
}
