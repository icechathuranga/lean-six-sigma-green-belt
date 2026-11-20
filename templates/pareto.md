# Pareto Analysis — [Problem]

> Covered in Module 4, Episode 17. Find the "vital few" causes behind most of the problem.
> **Steps:** 1) count each defect/cause type · 2) sort descending · 3) add a running cumulative % · 4) chart bars (count) + line (cumulative %).

| Defect / cause type | Count | % of total | Cumulative % |
|---|---|---|---|
| | | | |
| | | | |
| | | | |
| | | | |
| | | | |
| **Total** | | 100% | — |

**The vital few (causes making up ~80%):** ________________________________

**Spreadsheet tip:** sort the count column descending, then cumulative % in row n = (sum of counts down to n) ÷ grand total. Insert a combo chart: columns = Count, line = Cumulative %.

### Worked reference — onboarding defects (`datasets/onboarding-defects.csv`)
| Defect type | Count | Cum % |
|---|---|---|
| Missing signature | 47 | 36% |
| Wrong tax code | 29 | 58% ← **top 2 = 58%** |
| Incomplete bank details | 21 | 75% |
| Missing ID copy | 14 | 85% |
| …rest | | 100% |
