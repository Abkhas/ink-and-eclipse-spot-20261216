// Naming audit: every slip carries a log line a keeper could read aloud.
export function namingProblems(chart) {
  return chart.diffs
    .filter((d) => !d.log || d.log.length < 8 || /tampered with$/.test(d.log))
    .map((d) => `chart ${chart.number}: unnamed slip ${d.objectId}`);
}
