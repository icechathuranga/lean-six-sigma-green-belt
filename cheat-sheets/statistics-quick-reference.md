# Cheat Sheet — Statistics in Plain English

> Everything a Green Belt beginner needs. No scary maths — just what each thing *means* and the spreadsheet formula.

### Centre (where's the middle?)
| Term | Meaning | Spreadsheet |
|---|---|---|
| Mean | The average | `=AVERAGE(range)` |
| Median | The middle value when sorted (ignores outliers) | `=MEDIAN(range)` |
| Mode | The most common value | `=MODE(range)` |

*If mean ≫ median, your data is skewed by big outliers.*

### Spread (how consistent?) — the heart of Six Sigma
| Term | Meaning | Spreadsheet |
|---|---|---|
| Range | Max − min (crude; one outlier swings it) | `=MAX()-MIN()` |
| **Standard deviation (σ)** | Typical distance from the mean. **Smaller = more consistent.** | `=STDEV(range)` |
| Variance | σ² (spread in squared units) | `=VAR(range)` |

### The bell curve (normal distribution)
About **68%** of values fall within **1σ** of the mean, **95%** within **2σ**, **99.7%** within **3σ**. This is why σ predicts how often you'll miss target.

### Is a difference real or luck? (hypothesis testing)
- **p-value** = chance of seeing this difference if nothing really changed.
- **p < 0.05 → statistically significant** (real). p ≥ 0.05 → can't claim a difference.
- Compare two averages: `=T.TEST(rangeA, rangeB, 2, 3)` → returns the p-value directly.
- 3+ groups → ANOVA. Category counts → chi-square.
- **Correlation ≠ causation.**

### "How good is the process?"
| Term | Formula | Reading |
|---|---|---|
| DPMO | defects ÷ (units × opportunities) × 1,000,000 | lower = better |
| Yield | (1 − defects/opportunities) × 100% | higher = better |
| RTY (whole process) | yield₁ × yield₂ × … | multiply each step |
| **Cp** | (USL − LSL) ÷ (6σ) | potential (ignores centring) |
| **Cpk** | min[(USL − mean)/3σ, (mean − LSL)/3σ] | **≥1.33 healthy**, 1.0 marginal, <1.0 defects |

### Sigma ↔ DPMO reference (with 1.5σ shift)
| Sigma | DPMO | Yield |
|---|---|---|
| 2σ | 308,538 | 69.1% |
| 3σ | 66,807 | 93.3% |
| 4σ | 6,210 | 99.38% |
| 5σ | 233 | 99.977% |
| 6σ | 3.4 | 99.99966% |
