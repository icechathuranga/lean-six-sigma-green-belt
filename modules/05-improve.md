# Module 5 · Improve (Weeks 20–22)

**Improve** is the fun part: design a fix that removes the root cause, test it safely, and roll it out. The discipline here is *don't fall in love with your first idea* — generate several, pick well, and pilot before you commit. Three episodes.

---

## Episode 20 — Generating and choosing solutions

### Listen / read

You have a verified root cause (e.g. "no notification is sent when a leave request arrives"). Now generate **many** possible solutions before choosing — quantity first, judgement later.

**Generating ideas:**
- **Brainstorming** — get the team to throw out ideas with no criticism; wild ideas welcome. More ideas = better final choice.
- **Affinity diagram** — when you have 30 sticky-notes of ideas, group them into natural themes to see patterns.
- **Benchmarking** — look at how others (other teams, companies, industries) solved a similar problem; borrow shamelessly.
- **Anti-solution trick** — ask "how could we make this *worse*?" then reverse each answer; it unlocks fresh ideas.

**Choosing between them** — don't pick by loudest voice. Use a simple tool:
- **Impact/Effort matrix** — plot each idea on two axes: how much **impact** (benefit) vs how much **effort** (cost/difficulty). The gold is **high-impact / low-effort** — the "quick wins" — do those first. High-impact/high-effort are projects for later; low-impact ideas you drop.
- **Solution selection matrix (weighted)** — for tougher calls, score each idea against weighted criteria (impact, cost, time, risk, ease) and total them.

A good fix **removes the root cause**, is **feasible**, and the team will actually **adopt** it. An elegant solution nobody uses is worthless.

### Key terms

- **Brainstorming / Affinity diagram / Benchmarking** — ways to generate and organise ideas.
- **Impact/Effort matrix** — plotting ideas by benefit vs cost to find quick wins.
- **Quick win** — high-impact, low-effort improvement; do it first.
- **Solution selection matrix** — weighted scoring of options against criteria.

### Do this (40 min)

Brainstorm at least 8 possible solutions to your root cause (alone or with colleagues). Plot them on an impact/effort grid (just draw 4 quadrants). Pick 1–2 quick wins to pilot. Write down *why* you chose them.

### Self-check

1. **Why generate many solutions before choosing?** → More options lead to a better final choice; the first idea is rarely the best.
2. **Which quadrant of the impact/effort matrix do you do first?** → High impact, low effort (quick wins).
3. **What makes a solution actually good?** → It removes the root cause, is feasible, and people will adopt it.

---

## Episode 21 — Mistake-proofing, kaizen, and piloting

### Listen / read

Some of the most durable improvements don't rely on people "trying harder" — they change the process so the error is **impossible or obvious**.

**Poka-yoke (mistake-proofing)** — designing a step so a mistake can't be made, or is caught instantly. Everyday examples: a web form that won't submit until the required field is filled; a USB-C plug that fits either way so you can't insert it wrong; a dropdown instead of a free-text field so no one types an invalid value. For our leave example: make "manager" a required, validated field so a request can never be routed to nobody. Poka-yoke beats training because it doesn't depend on memory.

**Kaizen** — Japanese for "change for the better" / **continuous improvement**: a mindset of many small, frequent improvements rather than rare giant ones. A **Kaizen event** (or "rapid improvement event") is a focused 2–5 day workshop where a team quickly implements improvements on one process. Great for quick wins.

**Standard work** — once you find the best way to do a step, write it down as the agreed method so everyone does it the same way. (It becomes the backbone of Control, next module.)

**Pilot before full rollout.** *Never* flip a change on for everyone at once. Run a **pilot** — a small-scale test (one team, one week, a subset of cases). A pilot (a) proves the fix works in reality, (b) surfaces side-effects cheaply, and (c) wins over sceptics with evidence. Measure the pilot the same way you measured the baseline, so you can compare fairly (and run the hypothesis test from Episode 18 on the before/after data!).

### Key terms

- **Poka-yoke (mistake-proofing)** — designing steps so errors can't happen or are caught instantly.
- **Kaizen** — continuous improvement; many small changes. A **Kaizen event** is a short focused improvement workshop.
- **Standard work** — the documented agreed best method for a task.
- **Pilot** — a small-scale test of the solution before full rollout.

### Do this (30 min)

For your chosen solution, design at least one **poka-yoke** (how could you make the error impossible or auto-caught?). Then write a simple **pilot plan**: who, how long, how many cases, and how you'll measure results to compare against your baseline.

### Self-check

1. **What's a poka-yoke?** → A design that makes an error impossible or immediately obvious.
2. **Why pilot before full rollout?** → To prove it works, catch side-effects cheaply, and build buy-in with evidence.
3. **What is kaizen?** → Continuous improvement through many small changes.

---

## Episode 22 — A gentle intro to Design of Experiments (DOE), and planning rollout

### Listen / read

Sometimes several factors affect your outcome and you want to find the *best combination* — efficiently. **Design of Experiments (DOE)** is the smart way to do that. Instead of changing one thing at a time (slow, and it misses interactions), DOE changes **several factors together in a planned pattern** and uses the results to learn each factor's effect *and* how factors interact.

Tiny example: suppose two things might speed up ticket resolution — (A) a new template, and (B) a triage step. A **full factorial** experiment tries all four combinations: neither, A only, B only, both. From just those runs you learn A's effect, B's effect, and whether A+B together help more than the sum (an **interaction**). That's far more than "try A for a month, then try B for a month".

As a Green Belt beginner you don't need to master DOE maths — you need to **recognise when it's useful** (multiple factors, and you can run controlled trials) and know it exists. Many Green Belt projects never need it; your t-test, Pareto, and pilot do the job. Keep DOE in your back pocket for the multi-factor cases.

**Planning the full rollout.** Once the pilot succeeds, plan the wider implementation: update **standard work**, train the people, sort out any system changes, communicate the "why", and set a date. Crucially, line up the **Control** measures (next module) *before* you roll out — you want the monitoring running from day one so gains don't silently erode.

### Key terms

- **Design of Experiments (DOE)** — planned experiments varying several factors at once to find the best settings efficiently.
- **Factor** — an input you can change (e.g. template, triage step).
- **Full factorial** — testing all combinations of the factors' levels.
- **Interaction** — when factors' combined effect differs from the sum of their separate effects.

### Do this (30 min)

Decide: does your project have *one* clear change (go straight to pilot) or *several* factors worth testing (sketch a tiny 2-factor DOE table of 4 combinations)? Then draft your rollout checklist: standard work updated, people trained, systems changed, communication sent, control plan ready.

### Self-check

1. **Why is DOE better than changing one factor at a time?** → It's more efficient and reveals interactions between factors.
2. **Do all Green Belt projects need DOE?** → No — many are solved with Pareto, a pilot, and a t-test.
3. **What should be ready *before* full rollout?** → The control/monitoring plan.

---

### End of Module 5

You can now design, test, and plan a fix. Last DMAIC step: **Module 6 (Control)** — make the gain permanent. Tick off Weeks 20–22.
