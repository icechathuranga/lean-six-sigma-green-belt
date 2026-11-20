# Module 3 · Measure (Weeks 11–15)

**Measure** is where opinions turn into facts. You will map the process in detail, decide what data to collect, trust that data, and compute an honest **baseline**. This is the longest module (5 episodes) and includes your first real statistics — gently.

---

## Episode 11 — Detailed process mapping and finding value

### Listen / read

In Define you drew a 7-step SIPOC. Now you zoom in and draw the **detailed process map** (a flowchart): every real step, every decision, every hand-off. Use standard shapes:

- **Oval** = start/end · **Rectangle** = a step/action · **Diamond** = a decision (yes/no) · **Arrow** = flow.

Two upgrades make a map a *Six Sigma* map:

- **Swimlanes** — horizontal lanes, one per person/role. Now every time an arrow crosses a lane, that's a **hand-off** — a classic place for delay and error.
- **Value tagging** — mark each step VA / NVA / NNVA (from Module 1). Count them up. A map that's 70% NNVA/NVA tells you exactly where to hunt.

Beginners often map the process *as they imagine it*. Always map it **as it really is** by walking through it (a "**Gemba walk**" — *gemba* means "the real place" in Japanese: go see the actual work). The real process is always messier than the official one, and that mess is your opportunity.

### Key terms

- **Process map / flowchart** — a detailed step-by-step picture using standard shapes.
- **Swimlane** — a lane per role; crossings reveal hand-offs.
- **Hand-off** — work passing between people; a hotspot for delay/error.
- **Gemba walk** — going to the real workplace to see how work truly happens.

### Do this (40 min)

Draw the *as-is* swimlane map of your process (paper, Google Drawings, or any tool). Mark each step VA/NVA/NNVA. Circle every hand-off. Count: how many steps, how many hand-offs, how many NVA? These counts go in your Measure findings.

### Self-check

1. **What does a diamond mean on a flowchart?** → A decision point (yes/no).
2. **Why do hand-offs matter?** → They're hotspots for delay and error.
3. **What is a Gemba walk?** → Going to see the real work as it actually happens, not as imagined.

---

## Episode 12 — Types of data and operational definitions

### Listen / read

Before collecting data, know what *kind* you have, because it decides which tools you can use later.

- **Continuous (variable) data** — measured on a scale; can take any value, including decimals. Time (2.8 days), money, temperature, length. **Richer** — prefer it when you can get it.
- **Discrete (attribute) data** — counts or categories. Number of defects, pass/fail, yes/no, type of error. Easier to collect but carries less information.

Rule of thumb: *continuous beats discrete.* "Resolution time in hours" (continuous) tells you far more than just "late / on-time" (discrete).

The other essential idea is the **operational definition** — a crystal-clear, agreed rule for *how* you measure something, so two different people get the same number. "Resolution time" is ambiguous. An operational definition pins it down: *"Resolution time = business hours between the timestamp the request is submitted and the timestamp a decision is recorded, Mon–Fri 9:00–17:00, excluding public holidays."* Without this, your data is noise — people will count differently.

### Key terms

- **Continuous (variable) data** — measured on a scale; richer. (time, cost, length)
- **Discrete (attribute) data** — counts/categories. (defects, pass/fail, type)
- **Operational definition** — an exact, agreed rule for how to measure, so results are repeatable.

### Do this (25 min)

For your CTQ's measure, write a full operational definition. Have a colleague read it and ask: "Could you measure this and get the same number I would?" Refine until yes.

### Self-check

1. **Which is richer, continuous or discrete data?** → Continuous.
2. **Classify: "number of rejected invoices".** → Discrete (a count).
3. **Why do you need an operational definition?** → So different people measure the same thing the same way.

---

## Episode 13 — Data collection plan and sampling

### Listen / read

Don't just grab whatever data is lying around. Make a short **data collection plan** answering:

- **What** are we measuring (the operational definition)?
- **How much / how often** (sample size and frequency)?
- **How** (the method — system export, manual tally, stopwatch)?
- **Who** collects it, and over **what period**?
- **How will it be recorded** (a simple sheet with columns)?

**Sampling.** You usually can't measure everything, so you measure a representative **sample**. Two cautions:
- The sample must be **representative** — don't only measure Monday mornings if the process behaves differently on Fridays.
- Bigger samples give more trustworthy estimates, but cost more. For a first baseline, a few dozen to ~100 data points is often plenty for continuous data.

A clean way to record counts as you go is a **check sheet** (a tally sheet): rows = defect types, columns = time periods, and you add tally marks. It doubles as your first simple chart.

### Key terms

- **Data collection plan** — the what/how much/how/who/when of gathering data.
- **Sample** — a representative subset you actually measure.
- **Representative** — the sample reflects the real range of conditions.
- **Check sheet** — a structured tally sheet for collecting counts live.

### Do this (30 min)

Open `templates/data-collection-plan.md`, copy it, and write a plan for your CTQ. Decide your sample size and period. If you can, start collecting — even 20 data points this week.

### Self-check

1. **Name three things a data collection plan specifies.** → What (operational definition), how much/often, how/who/when.
2. **What makes a sample trustworthy?** → It's representative of all real conditions.
3. **What is a check sheet used for?** → Collecting counts/tallies live in a structured way.

---

## Episode 14 — Descriptive statistics: centre and spread

### Listen / read

Now the gentle statistics. The goal is only to **summarise a pile of numbers** with a few honest figures. Open `datasets/ticket-resolution-times.csv` (100 support tickets, resolution hours) in a spreadsheet and follow along.

**Measures of centre** (where's the middle?):
- **Mean** — the average (add them up, divide by how many). For our file: **mean ≈ 11.6 hours** (`=AVERAGE(...)`).
- **Median** — the middle value when sorted. For our file: **median ≈ 11.6 hours** (`=MEDIAN(...)`). When mean and median are close, the data is fairly symmetric. When the mean is dragged far above the median, you have a few big outliers.
- **Mode** — the most common value (useful for categories).

**Measures of spread** (how spread out — the heart of Six Sigma):
- **Range** — max minus min. Our file: 18.1 − 4.1 = **14 hours**. Simple but fragile (one outlier swings it).
- **Standard deviation (σ, "sigma")** — the typical distance of a value from the mean. Our file: **σ ≈ 2.75 hours** (`=STDEV(...)`). *This is the number Six Sigma lives on.* Smaller σ = more consistent = better.
- **Variance** — just the standard deviation squared; you'll see it, but σ is what you report.

Why spread matters more than average: two teams can both *average* 12 hours, but if Team A's σ is 1 hour and Team B's is 6 hours, Team A is reliable and Team B is a lottery. The customer feels the σ.

Finally, many natural measures follow a **normal distribution** — the bell curve. For a bell curve, about **68%** of values fall within 1σ of the mean, **95%** within 2σ, and **99.7%** within 3σ. That "68–95–99.7 rule" is why σ is so powerful: it predicts how often you'll land far from target.

### Key terms

- **Mean / Median / Mode** — three measures of the centre.
- **Range** — max − min; a crude spread.
- **Standard deviation (σ)** — typical distance from the mean; the key spread measure.
- **Variance** — σ²; spread in squared units.
- **Normal distribution (bell curve)** — a common symmetric shape; 68/95/99.7% within 1/2/3σ.
- **Outlier** — a value far from the rest.

### Do this (45 min)

In `ticket-resolution-times.csv`, compute with formulas: mean, median, range, standard deviation. Then make a **histogram** (chart the counts in buckets of e.g. 2 hours). Does it look roughly bell-shaped? Where is most of the data? Note anything surprising. (Expected: mean ≈ median ≈ 11.6, σ ≈ 2.75.)

### Self-check

1. **Which single statistic best captures "consistency"?** → Standard deviation (σ).
2. **Mean = 50, median = 20. What does that tell you?** → The data is skewed — a few large outliers pull the mean up.
3. **Roughly what % of a bell curve sits within 2σ of the mean?** → About 95%.

---

## Episode 15 — Trusting your data (MSA) and the baseline (capability)

### Listen / read

Two final Measure ideas: can you *trust* the measurements, and how good is the process *today*?

**Measurement System Analysis (MSA).** Before blaming the process, check your *ruler*. If two people time the same request and get very different numbers, your data is partly measurement noise, not process reality. MSA asks: is the measurement **accurate** (right on average) and **precise** (consistent when repeated)? For continuous data, the formal study is a **Gage R&R** (Repeatability — same person, same item, same result? — and Reproducibility — different people, same result?). You don't need to run a full Gage R&R as a Green Belt beginner, but you must *ask the question*: "Do I trust how this was measured?" Timestamps from a system are usually trustworthy; human stopwatch timing often isn't.

**Process capability — your baseline.** Capability compares your process's *spread* to the customer's *spec limits* (from your CTQ). Two indices:

- **Cp** — potential capability: how the spread compares to the spec width, *ignoring* whether you're centred. Cp = (USL − LSL) ÷ (6σ).
- **Cpk** — actual capability: same idea but *penalises being off-centre*. Cpk = the smaller of (USL − mean)/3σ and (mean − LSL)/3σ.

Interpretation: **Cpk ≥ 1.33** is generally considered capable/healthy; **1.0** is marginal; **below 1.0** means you're regularly producing defects.

**Worked example (our ticket file).** CTQ/SLA: resolve within **20 hours** (that's the upper spec limit, USL; there's no meaningful lower limit). Mean ≈ 11.6, σ ≈ 2.75.
- Cpk(upper) = (USL − mean) ÷ 3σ = (20 − 11.6) ÷ (3 × 2.75) ≈ **1.02**.
- A Cpk of ~1.0 is marginal: today, essentially all tickets meet SLA, but there's little safety margin — a small worsening of the average or the spread would start breaking SLA.

This baseline number is the headline of your Measure phase: *"Today the process runs at Cpk ≈ 1.0 against our 20-hour SLA, mean 11.6h, σ 2.75h."* In Analyze you find *why*; in Improve you push that number up.

### Key terms

- **Measurement System Analysis (MSA)** — checking that your measurements are accurate and precise.
- **Gage R&R** — a study of measurement Repeatability and Reproducibility.
- **Specification limits (USL/LSL)** — the customer's upper/lower acceptable bounds (from the CTQ).
- **Cp** — potential capability (spread vs spec), ignoring centring.
- **Cpk** — actual capability, penalising off-centre; **≥1.33 = healthy**.
- **Baseline** — the measured "before" performance you'll improve against.

### Do this (45 min)

Using `ticket-resolution-times.csv` and USL = 20 hours, compute Cpk(upper) = (20 − mean) ÷ (3 × σ). Confirm you get ≈ 1.0. Then write your one-paragraph **baseline statement** for your own project (fill in real numbers if you have them, estimates if not). This closes Measure.

### Self-check

1. **What is MSA checking?** → Whether you can trust the measurements (accuracy + precision).
2. **What does Cpk add over Cp?** → It penalises the process being off-centre (not just the spread).
3. **Is a Cpk of 0.8 good?** → No — below 1.0 means the process regularly produces out-of-spec results.

---

### End of Module 3

You can now measure a process honestly and state a baseline. Next, **Module 4 (Analyze)** — find the *root cause*. Tick off Weeks 11–15.
