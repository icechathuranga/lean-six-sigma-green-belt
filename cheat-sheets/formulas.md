# Cheat Sheet — Formulas (with worked numbers)

> Every formula you'll use, each with a real example from the course datasets.

### Defects & yield
- **DPO** = defects ÷ (units × opportunities)
- **DPMO** = DPO × 1,000,000
- **Yield** = (1 − DPO) × 100%
  - *Example:* 23 defects, 1,200 units × 5 opp = 6,000 opp → DPO 0.00383 → **DPMO 3,833**, **Yield 99.617%**, ≈ **4.17σ**.
- **Rolled Throughput Yield (RTY)** = y₁ × y₂ × … × yₙ
  - *Example:* 0.95 × 0.90 × 0.98 × 0.92 = **0.771 → 77.1%**.

### Spread
- **Standard deviation** σ = √( Σ(xᵢ − mean)² ÷ (n − 1) )  →  in a sheet just use `=STDEV()`.
  - *Example (ticket times):* mean **11.6h**, σ **2.75h**.

### Process capability (needs spec limits from your CTQ)
- **Cp** = (USL − LSL) ÷ (6σ)
- **Cpk** = min[ (USL − mean) ÷ 3σ , (mean − LSL) ÷ 3σ ]
  - *Example:* USL 20h, mean 11.6h, σ 2.75h → Cpk(upper) = (20 − 11.6)/(3×2.75) = **1.02** (marginal).

### Takt & efficiency (Lean)
- **Takt time** = available work time ÷ customer demand
  - *Example:* 8 h ÷ 40 requests = **12 min/request**.
- **Process Cycle Efficiency** = value-added time ÷ total lead time.

### Control chart limits — Individuals & Moving Range (I-MR)
- **MR̄** = average of |xᵢ − xᵢ₋₁|
- **Individuals chart:** UCL = x̄ + 2.66 × MR̄ ; LCL = x̄ − 2.66 × MR̄
- **Moving-range chart:** UCL = 3.267 × MR̄ ; LCL = 0
  - *Example (daily approval hrs):* x̄ **6.3**, MR̄ **1.47** → **UCL 10.2, LCL 2.4**. Day 18 (11.4h) is a **special cause**.

*(Constants 2.66 and 3.267 are the standard I-MR factors. For subgrouped X̄-R charts you'd use A₂, D₃, D₄ from a control-chart constants table.)*

### Hypothesis test (two averages)
- Spreadsheet: `=T.TEST(before, after, 2, 3)` → **p-value**. p < 0.05 = significant.
  - *Example:* before mean 14.7h, after 11.7h, **t ≈ 2.60 → p < 0.05 → real improvement**.
