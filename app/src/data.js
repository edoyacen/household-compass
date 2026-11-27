// One job: BLS Consumer Expenditure Survey figures, each tied to its year and release.
export const BLS_2025 = 'https://www.bls.gov/news.release/cesan.nr0.htm';
export const BLS_REPORT = 'https://www.bls.gov/opub/reports/consumer-expenditures/2024/home.htm';
export const BLS_TED = 'https://www.bls.gov/opub/ted/2026/housing-and-transportation-accounted-for-50-percent-of-household-spending-in-2024.htm';

export const TOTALS = [
  { year: 2021, spend: 66928, income: 87432 },
  { year: 2022, spend: 72973, income: 94003 },
  { year: 2023, spend: 77158, income: 101805 },
  { year: 2024, spend: 78535, income: 104207 },
  { year: 2025, spend: 81905, income: 110847 },
];

export const CATEGORIES = {
  2024: [
    { name: 'Housing', share: 33.4, annual: 26266 },
    { name: 'Transportation', share: 17.0, annual: 13318 },
    { name: 'Food', share: 12.9, annual: 10169 },
    { name: 'Insurance & pensions', share: 12.5, annual: 9797 },
    { name: 'Healthcare', share: 7.9, annual: 6197 },
    { name: 'Entertainment', share: 4.6, annual: 3609 },
    { name: 'Cash contributions', share: 2.9, annual: 2292 },
    { name: 'Apparel & services', share: 2.5, annual: 2001 },
    { name: 'Education', share: 2.0, annual: 1569 },
  ],
  2025: [
    { name: 'Housing', share: 33.9, annual: 27790 },
    { name: 'Transportation', share: 16.5, annual: 13492 },
    { name: 'Food', share: 13.0, annual: 10633 },
    { name: 'Insurance & pensions', share: 12.4, annual: 10175 },
    { name: 'Healthcare', share: 7.9, annual: 6470 },
    { name: 'Entertainment', share: 5.0, annual: 4084 },
    { name: 'Cash contributions', share: 2.7, annual: 2237 },
    { name: 'Apparel & services', share: 2.5, annual: 2010 },
    { name: 'Education', share: 1.9, annual: 1583 },
  ],
};

export function latest(year) { return TOTALS.find((row) => row.year === Number(year)); }
export function categories(year) { return CATEGORIES[String(year)] || CATEGORIES[2025]; }
