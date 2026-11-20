# Module 6 · Control (Weeks 23–24)

**Control** is the step beginners skip — and it's why most "improvements" quietly die. Control locks the gain in so the problem can't creep back after you move on. Two episodes.

---

## Episode 23 — Control plans, standard work, and control charts (SPC)

### Listen / read

You've improved the process. How do you stop it sliding back to the old way in three months? Three tools.

**Standard work** (met in Module 5) — the documented, agreed best method, so the improvement is "how we do it now", not a heroic one-off. Pair it with **visual management** (Module 1) so deviations are obvious.

**The Control Plan** — a table that answers, for each important measure: *what do we monitor, how often, by whom, what's the acceptable range, and what do we do if it goes out of range (the reaction plan)?* It's the hand-over document that lets the **process owner** keep the gain without you. No control plan = no sustained improvement.

**Statistical Process Control (SPC) and the control chart** — the signature Control tool. A **control chart** is a run chart of your measure over time with three extra lines:
- a **centre line (CL)** = the process average,
- an **Upper Control Limit (UCL)** and **Lower Control Limit (LCL)**, placed at roughly ±3σ of the process.

The key idea it gives you is the difference between two kinds of variation:
- **Common-cause variation** — the normal, random wobble inside the limits. Leave it alone; reacting to it ("tampering") makes things worse.
- **Special-cause variation** — a point *outside* the limits (or an unnatural pattern). Something specific happened — investigate it.

> **Crucial distinction:** control limits (UCL/LCL) come from *the process's own data* and tell you what the process *does*. Specification limits (USL/LSL) come from *the customer* and tell you what the process *should* do. They are not the same thing — never draw spec limits on a control chart.

**Worked example.** Open `datasets/daily-approval-time.csv` (25 days of "hours to approve a leave request"). Using the standard **Individuals & Moving-Range (I-MR)** method:
- Centre line (average) = **6.3 hours**; average moving range = 1.47.
- UCL = 6.3 + 2.66 × 1.47 = **10.2 hours**; LCL = **2.4 hours**.
- **Day 18 reads 11.4 hours — above the UCL.** That's a **special cause**: on that day something specific went wrong (maybe a manager was off and nobody covered). You investigate *that day*, not the whole process. Every other day is common-cause wobble you leave alone.

That's the whole discipline: chart the measure, react only to special causes, and you'll catch backsliding the moment it starts.

### Key terms

- **Control plan** — the table of what/how-often/who/limits/reaction for each monitored measure.
- **Statistical Process Control (SPC)** — using charts to monitor a process over time.
- **Control chart** — a time chart with a centre line and control limits (UCL/LCL).
- **Common-cause variation** — normal random wobble inside the limits; leave it alone.
- **Special-cause variation** — a point outside the limits / odd pattern; investigate it.
- **Control limits (UCL/LCL)** vs **spec limits (USL/LSL)** — what the process *does* (from its data) vs what it *should* do (from the customer).
- **Tampering** — over-reacting to common-cause noise; it increases variation.

### Do this (45 min)

In `daily-approval-time.csv`, compute the average (centre line) and the moving ranges (`=ABS(this − previous)`), their average, then UCL = avg + 2.66×MRbar and LCL = avg − 2.66×MRbar. Plot the 25 points with the three lines. Confirm Day 18 sits above the UCL. Then open `templates/control-plan.md` and draft a control plan for your own project.

### Self-check

1. **What's the difference between common- and special-cause variation?** → Common = normal random wobble (leave alone); special = outside the limits (investigate).
2. **Do control limits come from the customer?** → No — from the process's own data. Spec limits come from the customer.
3. **What is "tampering"?** → Reacting to normal noise as if it were a real signal, which makes variation worse.

---

## Episode 24 — Sustaining the gain, handoff, and closing the project

### Listen / read

The final stretch is about making the improvement **permanent and owned by someone else**, then closing cleanly.

**Hand the process back to its owner.** The **process owner** (not you) must own the control plan, the standard work, and the monitoring chart going forward. Walk them through it, make sure they can read the control chart and know the reaction plan. Your job as Green Belt was to improve and hand over — not to babysit forever.

**Confirm the gain with data.** Re-measure the process after the change has settled and compare to your baseline. Re-run your capability (Cpk) and, ideally, your hypothesis test. State the result plainly: *"On-time decisions rose from 62% to 96%; mean decision time fell from 2.8 days to under a day; the change is statistically significant (p < 0.05)."* Numbers, not adjectives.

**Translate it to money / value where you can.** Even rough figures ("saves ~15 staff-hours a week and ~40 complaints a month") make the win real to leadership and help the next project get support.

**Document and share — the "replication" idea.** Write a short closure summary: problem, root cause, solution, before/after results, control plan. Then ask: *can this fix be copied to similar processes elsewhere?* Often the biggest payoff of a project is replicating it across other teams.

**Celebrate and close.** Thank the team, record lessons learned, and formally close the project at a final **tollgate** with your sponsor. Then — go find the next problem. That loop, forever, *is* continuous improvement.

### Key terms

- **Hand-off / ownership transfer** — the process owner takes over the control plan and monitoring.
- **Confirming the gain** — re-measuring after the change to prove the improvement held.
- **Closure summary** — short write-up of problem, cause, fix, results, controls.
- **Replication** — copying a proven fix to other similar processes.
- **Lessons learned** — what you'd do differently next time.

### Do this (40 min)

Write a one-page closure summary for your project (even a practice one): problem → baseline → root cause → solution → after-results → control plan → who owns it now. List one place this fix could be replicated. This is the deliverable that proves "Green Belt".

### Self-check

1. **Who owns the process after the project closes?** → The process owner, not the Green Belt.
2. **How do you prove the gain held?** → Re-measure and compare to baseline (capability + hypothesis test).
3. **What is "replication"?** → Copying a proven fix to other similar processes for extra payoff.

---

### End of Module 6

You've completed all five DMAIC steps. Everything now comes together in **Module 7 — your own capstone project.** Tick off Weeks 23–24.
