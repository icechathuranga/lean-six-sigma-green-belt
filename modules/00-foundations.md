# Module 0 · Foundations (Weeks 1–3)

The goal of this module: understand *what* Lean Six Sigma is and *why* it works, before you touch any tool. Three episodes.

---

## Episode 1 — What is Six Sigma, and why does it exist?

### Listen / read

Imagine your team promises to approve an employee's leave request within one day. Most of the time you do. But sometimes it takes three days, sometimes five, and nobody can say why. That unpredictability is the real enemy. Customers (here, your employees) don't just want *fast* — they want *predictable*.

Six Sigma is a method for **reducing variation and defects in a process**, using **data** to find out what is really going on. Let's unpack those words.

- A **process** is just a series of steps that turns an input into an output. "Approving a leave request" is a process. So is "paying salaries", "fixing a support ticket", or "onboarding a new hire".
- A **defect** is any time the output does not meet what the customer needs. A leave request approved late is a defect. A payslip with the wrong amount is a defect.
- **Variation** is the spread — the difference between your fastest and slowest, your best and worst. Low variation means predictable. High variation means chaos.

Six Sigma was created at the company **Motorola** in 1986, and made famous by **General Electric** in the 1990s when they credited it with saving billions. The name comes from statistics. **Sigma** (the Greek letter σ) is the symbol for **standard deviation** — a number that measures how spread out your results are. We'll meet it properly in Module 3. For now, just hold this idea: *a "higher sigma" process is more consistent and makes fewer mistakes.*

A **"Six Sigma" process is extremely good** — it produces only about **3.4 defects per million opportunities**. That is the north star. You rarely reach it, but aiming at it drives big improvements.

Why does this matter? Because mistakes cost money and trust. The cost of all that rework, waiting, and fixing is called the **Cost of Poor Quality (COPQ)** — and in most organisations it is shockingly large (often 15–25% of running costs). Six Sigma pays for itself by shrinking that cost.

### Key terms

- **Process** — a series of steps turning inputs into outputs.
- **Defect** — an output that fails to meet the customer's requirement.
- **Variation** — how spread out / inconsistent the results are.
- **Standard deviation (sigma, σ)** — a number measuring that spread.
- **Cost of Poor Quality (COPQ)** — the total cost of doing things wrong (rework, waste, waiting, lost trust).

### Do this (30 min)

Write down **three processes** from your own work or daily life (e.g. "my morning commute", "closing a support ticket", "sending an invoice"). For each one, answer:
1. Who is the customer of this process?
2. What would count as a *defect*?
3. Is the process *predictable*, or does it vary a lot?

Keep this note — you may turn one of these into your capstone project in Module 7.

### Self-check

1. **In one sentence, what is Six Sigma trying to reduce?**
   → Variation and defects in a process, using data.
2. **What is a "defect"?**
   → Any output that doesn't meet the customer's requirement.
3. **Why do we care about variation, not just the average?**
   → Because customers want *predictable* results; high variation means unreliable, even if the average looks fine.

---

## Episode 2 — What is Lean, and what are "belts"?

### Listen / read

Six Sigma fights **variation**. Its partner, **Lean**, fights **waste**. Put them together and you get **Lean Six Sigma**: make the process both consistent (Six Sigma) *and* fast and waste-free (Lean).

**Lean** came from the **Toyota Production System** in Japan. Its core idea is beautifully simple: look at everything you do through the eyes of the customer, and ask *"would the customer be willing to pay for this step?"* If yes, it is **value-added**. If no, it is **waste** — and waste should be removed. Waiting, re-doing work, needless approvals, hunting for information — all waste. (We spend all of Module 1 on this.)

Now, the **belts**. Lean Six Sigma borrows the idea from martial arts: your belt shows your level of training.

- **White Belt** — knows the basic vocabulary. A few hours of training.
- **Yellow Belt** — understands the DMAIC steps and helps on projects.
- **Green Belt** — *this is you.* Can **lead a small improvement project** part-time, alongside a normal job. Knows the core tools and basic statistics.
- **Black Belt** — a full-time improvement expert who leads bigger, harder projects and coaches Green Belts. Deeper statistics.
- **Master Black Belt** — trains and mentors Black Belts; sets strategy.

A Green Belt is the workhorse of continuous improvement. You don't need to be a statistician. You need to know the roadmap, pick the right tool at the right moment, and work well with people — because most improvement is about *people and process*, not maths.

### Key terms

- **Lean** — a method focused on removing **waste** and improving **flow/speed**; from the Toyota Production System.
- **Value-added** — a step the customer would be willing to pay for.
- **Waste** — any step that adds no value (also called *muda* in Japanese).
- **Belt** — a training level (White, Yellow, Green, Black, Master Black).

### Do this (20 min)

Take one of the three processes from Episode 1. List its steps roughly. Beside each step write **V** (value-added) or **W** (waste). Don't worry about getting it perfect — just notice how many steps are actually **W**. Most people are surprised.

### Self-check

1. **Lean fights ____, Six Sigma fights ____.**
   → waste; variation.
2. **What is the test for whether a step is "value-added"?**
   → Would the customer be willing to pay for it?
3. **What can a Green Belt do?**
   → Lead a small improvement project part-time, using the core tools and basic statistics.

---

## Episode 3 — The DMAIC roadmap, and measuring "how good"

### Listen / read

Every Lean Six Sigma project follows the same five-step road, called **DMAIC**. Learn these five words and you have the skeleton of everything that follows:

1. **Define** — What is the problem? Who cares? What's the goal? (Module 2)
2. **Measure** — How big is the problem *really*? Get the baseline with data. (Module 3)
3. **Analyze** — What is the **root cause**? Prove it, don't guess. (Module 4)
4. **Improve** — Design, test, and roll out a fix that removes the root cause. (Module 5)
5. **Control** — Lock the gain in so the problem doesn't creep back. (Module 6)

The discipline of DMAIC is that you **don't jump to solutions**. Beginners (and busy managers) love to leap from "here's a problem" straight to "here's my fix". DMAIC forces you to *measure* and *find the root cause* first. That's why it works.

Now, how do we put a number on "how good is this process"? Two simple measures:

**DPMO — Defects Per Million Opportunities.** We scale everything to "per million" so any process can be compared on one ruler.

> DPMO = (number of defects ÷ (number of units × opportunities per unit)) × 1,000,000

An **opportunity** is a chance to get something wrong. An onboarding form with 5 fields that each could be wrong has 5 opportunities per form.

**Worked example (onboarding forms).** You check **1,200** onboarding forms. Each form has **5** fields that could be wrong (5 opportunities). You find **23** wrong fields in total.

- Opportunities = 1,200 forms × 5 fields = 6,000 opportunities.
- DPMO = 23 ÷ 6,000 × 1,000,000 = **3,833 DPMO**.
- **Yield** (the % done right) = 99.617%.
- That corresponds to roughly a **4.17 sigma** process. Not bad!

Here is the ruler that connects sigma level to defects (this is the famous table, with the standard "1.5 sigma shift" built in):

| Sigma level | DPMO | Yield (% right) |
|---|---|---|
| 2σ | 308,538 | 69.1% |
| 3σ | 66,807 | 93.3% |
| 4σ | 6,210 | 99.38% |
| 5σ | 233 | 99.977% |
| 6σ | 3.4 | 99.99966% |

Notice how brutally hard the top end is. Going from 3σ to 4σ cuts defects ten-fold. Most everyday business processes sit around **3 to 4 sigma**. That's exactly where a Green Belt creates value.

One more useful number for multi-step processes: **Rolled Throughput Yield (RTY)** — the chance a unit gets through *every* step with no defect. You multiply the steps' yields together.

> Example: a 4-step process with step yields 95%, 90%, 98%, 92% → RTY = 0.95 × 0.90 × 0.98 × 0.92 = **77.1%**.

So even though every single step looks "pretty good", only **77%** of items sail through clean. RTY reveals hidden rework.

### Key terms

- **DMAIC** — Define, Measure, Analyze, Improve, Control. The five-step project roadmap.
- **Opportunity** — a single chance to create a defect.
- **DPMO** — Defects Per Million Opportunities; a universal "how good" ruler.
- **Yield** — the percentage of outputs with no defect.
- **Sigma level** — a score (2–6) summarising process quality; higher is better.
- **Rolled Throughput Yield (RTY)** — the chance of passing *all* steps defect-free; the product of each step's yield.

### Do this (40 min)

Open `datasets/` later for bigger exercises. For now, use a calculator or spreadsheet:

1. A payroll team runs **500** payslips. Each payslip is one opportunity. **8** are wrong. Compute DPMO and yield. *(Answer: 16,000 DPMO; 98.4% yield; ≈3.64σ.)*
2. A recruitment process has 5 stages with yields 90%, 85%, 95%, 80%, 98%. Compute RTY. *(Answer: 0.90×0.85×0.95×0.80×0.98 ≈ 57.0%.)*
3. Which result surprised you more, and why?

### Self-check

1. **Put the DMAIC steps in order and say what each is for.**
   → Define (frame the problem), Measure (baseline with data), Analyze (find root cause), Improve (fix it), Control (keep it fixed).
2. **Why do we convert everything to DPMO?**
   → So any process, big or small, can be compared on one ruler.
3. **A 3-step process has yields of 99%, 99%, 99%. Is the overall yield 99%?**
   → No — RTY = 0.99³ ≈ 97%. Small losses stack up.

---

### End of Module 0

You now know the *why* and the *map*. Next, **Module 1** gives you the Lean lens — how to see waste everywhere. Tick off Weeks 1–3 in `progress-tracker.md`.
