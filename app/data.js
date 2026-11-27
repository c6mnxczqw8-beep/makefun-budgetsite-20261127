// Household Budget Planner: the sample household and the
// spending categories the planner starts from. The sample is a
// one-person household in Tokyo on a take-home income of
// ¥230,000 a month; every number is editable in the planner, and
// the sample is labelled a sample wherever it appears — it is a
// starting point for your own figures, not a statistic.

export const sampleIncome = 230000;

export const categories = [
  { id: 'rent', name: 'Rent & housing', amount: 68000, kind: 'need', hint: 'Rent, management fee, insurance' },
  { id: 'food', name: 'Food & groceries', amount: 38000, kind: 'need', hint: 'Supermarket, market, staples' },
  { id: 'utilities', name: 'Utilities', amount: 11000, kind: 'need', hint: 'Electricity, gas, water' },
  { id: 'transport', name: 'Transport', amount: 9000, kind: 'need', hint: 'Train pass, bus, bicycle' },
  { id: 'phone', name: 'Phone & internet', amount: 7000, kind: 'need', hint: 'Mobile plan and home internet' },
  { id: 'subs', name: 'Subscriptions', amount: 3000, kind: 'want', hint: 'Music, video, apps' },
  { id: 'leisure', name: 'Leisure & eating out', amount: 20000, kind: 'want', hint: 'Meals out, hobbies, trips' },
  { id: 'daily', name: 'Clothing & daily goods', amount: 8000, kind: 'want', hint: 'Clothes, toiletries, household goods' },
  { id: 'other', name: 'Other', amount: 4000, kind: 'want', hint: 'Everything that fits nowhere else' },
];

export const defaultGoalRate = 20; // percent of income aimed at savings
