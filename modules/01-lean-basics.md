# Module 1 · Lean Basics (Weeks 4–6)

Lean is the "speed and waste" half of Lean Six Sigma. This module trains your eyes to **see waste** — once you can see it, you can't unsee it. Three episodes.

---

## Episode 4 — Value and the 8 wastes

### Listen / read

Lean splits every activity into three buckets:

- **Value-added (VA)** — the customer would pay for it; it changes the product/service toward what they want. (Example: actually reviewing a leave request and deciding.)
- **Non-value-added (NVA)** — pure waste; remove it. (Example: a request sitting in an inbox for two days.)
- **Necessary but non-value-added (NNVA)** — the customer wouldn't pay for it, but you can't drop it yet (e.g. a legally required check). Minimise it.

Toyota (specifically Taiichi Ohno) originally named **7 types of waste**; an 8th — *non-utilised talent* — was added later as Lean spread into offices. A popular way to remember all eight is the word **DOWNTIME**:

| Letter | Waste | Office / software example |
|---|---|---|
| **D** | **Defects** | A payslip with the wrong tax code; a bug released to production |
| **O** | **Overproduction** | Running a report nobody reads; building a feature no one asked for |
| **W** | **Waiting** | A leave request waiting for a manager who's on holiday |
| **N** | **Non-utilised talent** | A skilled engineer stuck doing manual copy-paste all day |
| **T** | **Transportation** | A document emailed between five people to collect signatures |
| **I** | **Inventory** | 200 half-finished tickets sitting in a backlog |
| **M** | **Motion** | Clicking through seven screens to find one piece of data |
| **E** | **Excess processing** | Three people re-checking the same form "just in case" |

(Another common memory word is **TIMWOODS** — same list, different order. The "N / non-utilised talent" is the one people forget, so DOWNTIME is handy.)

The big insight: in most office processes, **the item spends 95%+ of its time waiting**, not being worked on. The actual value-added work might take 10 minutes, but the request takes 3 days to clear — because of waiting, hand-offs, and re-checks. Lean attacks that gap.

### Key terms

- **Value-added (VA)** / **Non-value-added (NVA)** / **Necessary NVA (NNVA)** — the three activity buckets.
- **The 8 wastes (DOWNTIME)** — Defects, Overproduction, Waiting, Non-utilised talent, Transportation, Inventory, Motion, Excess processing.
- **Muda** — the Japanese word for waste.

### Do this (40 min)

Take the leave-approval process (our running example) or one of your own. List its steps. Beside each, tag the waste type if any (D/O/W/N/T/I/M/E). Then estimate: of the total time a request takes end-to-end, how many minutes are *actually value-added work*? The ratio (VA time ÷ total time) is called **Process Cycle Efficiency**. Most office processes are under 10%.

### Self-check

1. **Name the three activity buckets.** → Value-added, Non-value-added, Necessary-but-non-value-added.
2. **What does DOWNTIME stand for?** → Defects, Overproduction, Waiting, Non-utilised talent, Transportation, Inventory, Motion, Excess processing.
3. **In a typical office process, where does most of the time go?** → Waiting, not working.

---

## Episode 5 — 5S and visual management

### Listen / read

**5S** is the simplest Lean tool and a great first win. It organises a workspace — physical *or* digital — so that waste and problems become obvious. Five steps, all starting with S:

1. **Sort (Seiri)** — remove what you don't need. (Delete dead files; archive stale tickets.)
2. **Set in order (Seiton)** — a place for everything, everything in its place. (A clear folder structure; a standard naming convention.)
3. **Shine (Seiso)** — clean and inspect regularly. (Clear your inbox daily; keep the shared drive tidy.)
4. **Standardise (Seiketsu)** — make the first three a routine everyone follows. (A documented folder standard.)
5. **Sustain (Shitsuke)** — keep the discipline; audit it. (A monthly 10-minute tidy-up checklist.)

5S sounds trivial, but a tidy, standardised workspace removes **Motion** and **Searching** waste every single day. It's also a culture-builder: it proves small disciplines create real improvement.

**Visual management** is the sibling idea: make the *status* of work visible at a glance so problems jump out. A Kanban board (to-do / doing / done) is visual management. A red/amber/green dashboard is visual management. If you have to *ask* how things are going, your management isn't visual enough.

### Key terms

- **5S** — Sort, Set in order, Shine, Standardise, Sustain. A method to organise a space so waste is visible.
- **Visual management** — making work status obvious at a glance (boards, dashboards, signals).

### Do this (30 min)

Run a **digital 5S** on one folder or your email:
- **Sort:** delete/archive anything untouched in 6 months.
- **Set in order:** agree one naming pattern (e.g. `YYYY-MM-DD_topic`).
- **Shine/Standardise/Sustain:** write a 3-line rule and a reminder to repeat monthly.
Note how long you *used* to spend hunting for files. That reclaimed time is your saving.

### Self-check

1. **List the 5 S's.** → Sort, Set in order, Shine, Standardise, Sustain.
2. **Which two wastes does 5S mainly attack?** → Motion and excess processing (all the time lost searching for things).
3. **What is visual management for?** → So the status of work is obvious without having to ask.

---

## Episode 6 — Value Stream Mapping, flow, and pull

### Listen / read

A **Value Stream Map (VSM)** is a picture of the *whole* end-to-end process — every step, plus the **time** each step takes and the **waiting** between steps. Unlike a quick flowchart, a VSM deliberately records two numbers per step:

- **Process time (PT)** — how long the actual work takes.
- **Lead time (LT)** — how long the item is in that stage *including waiting*.

Add up all the lead times and you get the **total lead time** (how long the customer waits). Add up just the process times and you get the **value-added time**. The gap between them is your opportunity. Seeing "4 hours of real work spread across 5 days" on one page is a powerful wake-up call.

Three Lean concepts a VSM helps you improve:

- **Flow** — work moving smoothly, one piece at a time, without piling up. The opposite of flow is **batching** (letting work stack up, then processing it all at once), which creates waiting and inventory.
- **Pull** — only start new work when there is real demand/capacity downstream, instead of **pushing** work into an already-full queue. A **Kanban** system (a board or signal that limits work-in-progress) is how you create pull.
- **Takt time** — the rhythm of customer demand. If 40 leave requests arrive in an 8-hour day, takt = 8 hrs ÷ 40 = 12 minutes. It tells you the pace the process must keep up with.

### Key terms

- **Value Stream Map (VSM)** — an end-to-end process picture with process time and waiting time recorded.
- **Process time** vs **Lead time** — hands-on work time vs total elapsed time including waiting.
- **Flow** — smooth one-piece movement; opposite of **batching**.
- **Pull** vs **Push** — start work on real demand vs force it into queues.
- **Kanban** — a visual signal/board that limits work-in-progress to create pull.
- **Takt time** — available time ÷ customer demand; the required pace.

### Do this (40 min)

Sketch a simple VSM for the leave-approval process on paper. For each step write two numbers: *process time* and *lead time (incl. waiting)*. Sum both. Compute **Process Cycle Efficiency = total process time ÷ total lead time**. If it's under 25%, you have a classic "mostly waiting" process — the sweet spot for Lean. Save this sketch; it feeds Module 2.

### Self-check

1. **What two times does a VSM record for each step?** → Process time and lead time (incl. waiting).
2. **What's the difference between push and pull?** → Push forces work into queues; pull starts work only on real downstream demand.
3. **Demand is 60 requests across a 6-hour window. What's takt time?** → 6 hrs ÷ 60 = 6 minutes per request.

---

### End of Module 1

You can now see waste and map a process. Next, **Module 2 (Define)** turns a vague complaint into a sharp, scoped project. Tick off Weeks 4–6.
