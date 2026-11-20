# Practice Datasets

Small, realistic CSV files used in the course exercises. Open them in Google Sheets, Excel, or LibreOffice Calc. The numbers are generated so the answer keys below are correct.

| File | Used in | What's inside | Key answers (so you can check yourself) |
|---|---|---|---|
| `ticket-resolution-times.csv` | Module 3, Ep. 14–15 | 100 support tickets, resolution hours, team | mean ≈ **11.6h**, median ≈ 11.6h, σ ≈ **2.75h**, range ≈ 14h. With SLA/USL = 20h → **Cpk(upper) ≈ 1.02** |
| `onboarding-defects.csv` | Module 4, Ep. 17 | 7 onboarding defect types + counts | Sorted: Missing signature 47, Wrong tax code 29… **top 2 = 58%** of all defects (the "vital few") |
| `cycle-time-before-after.csv` | Module 4, Ep. 18 | A process time, 30 "before" vs 30 "after" | before mean ≈ **14.7h**, after ≈ **11.7h** (~20% faster); 2-sample t ≈ **2.60 → p < 0.05, significant** |
| `daily-approval-time.csv` | Module 6, Ep. 23 | 25 days of hours-to-approve | I-MR: CL **6.3h**, UCL **10.2h**, LCL **2.4h**. **Day 18 (11.4h) is out of control** = special cause |

### Handy spreadsheet formulas
- Average: `=AVERAGE(B2:B101)` · Median: `=MEDIAN(...)` · Std dev: `=STDEV(...)`
- Cpk(upper): `=(20-AVERAGE(range))/(3*STDEV(range))`
- Two-sample t-test p-value: `=T.TEST(beforeRange, afterRange, 2, 3)`
- Moving range: in C3 put `=ABS(B3-B2)` and fill down; then `=AVERAGE(C3:C26)` for MR̄.

> Want more or different practice data (bigger samples, a messier set to clean, a recruitment-funnel file)? Just ask and more can be generated.
