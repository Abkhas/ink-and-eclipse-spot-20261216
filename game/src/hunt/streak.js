// Streak bookkeeping: consecutive finds multiply, a scrape or a wrong
// click breaks the chain.
export function streakLabel(hunt) {
  return hunt.streak > 1 ? `×${hunt.streak} STREAK` : '';
}
