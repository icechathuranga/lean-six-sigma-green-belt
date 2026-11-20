# Module 2 · Define (Weeks 7–10)

**Define** is the first DMAIC step. Its job: turn a vague complaint ("leave approvals are too slow!") into a **clear, scoped, agreed project**. A sloppy Define sinks the whole project, so we take four episodes.

---

## Episode 7 — Voice of the Customer (VOC) and CTQ

### Listen / read

Everything in Six Sigma starts with the **customer** — the person who receives and judges the output. For leave approvals, the customer is the **employee** waiting for an answer (and arguably their manager and HR too).

**Voice of the Customer (VOC)** means actually *gathering what customers need* — through surveys, interviews, complaints, support tickets — instead of assuming. VOC is usually messy and vague: *"I never know if my leave is approved."* Your job is to translate that into something measurable.

That translation is called a **CTQ — Critical to Quality** requirement. A CTQ has three parts:

1. The **need** (from VOC): "I want a quick, clear decision."
2. The **measurable characteristic**: time from submitting the request to getting a decision.
3. The **target / spec limit**: "decision within 1 working day."

So the vague voice *"approvals are slow"* becomes a crisp CTQ: **"95% of leave requests get a decision within 8 working hours."** Now it's measurable — which means improvable.

A helpful tool here is the **CTQ Tree**: start with the broad need on the left, branch into drivers, then branch again into specific measurable requirements on the right.

### Key terms

- **Customer** — whoever receives and judges the output.
- **Voice of the Customer (VOC)** — the gathered, raw statements of what customers need.
- **Critical to Quality (CTQ)** — a VOC need translated into a measurable requirement with a target.
- **CTQ Tree** — a diagram turning broad needs into specific measurable requirements.

### Do this (30 min)

For your chosen process, write down 3 real or likely VOC statements (quote them). Translate each into a CTQ with a measurable characteristic and a target. Use `templates/` later for a fuller charter.

### Self-check

1. **Who is the "customer" of a process?** → Whoever receives and judges its output.
2. **What does a CTQ add to a VOC statement?** → A measurable characteristic and a target/spec.
3. **Turn "the payslip is often wrong" into a CTQ.** → e.g. "≥99.5% of payslips are error-free each month."

---

## Episode 8 — The Project Charter

### Listen / read

The **Project Charter** is the single most important Define document. It's a one-page agreement that says *what we're doing and why* — and it stops the project drifting. Everyone signs up to it before work starts. A charter has these sections:

- **Business case** — why this matters (link it to cost, customers, or risk). *"Late leave approvals cause scheduling conflicts and 40+ complaints a month."*
- **Problem statement** — the pain, with numbers, no causes and no solutions. *"Over the last 3 months, only 62% of leave requests were decided within 1 working day; average decision time was 2.8 days."*
- **Goal statement** — specific and measurable, usually "improve X from current to target by when". *"Increase on-time decisions from 62% to 95% by the end of Q2."* (A good goal is **SMART**: Specific, Measurable, Achievable, Relevant, Time-bound.)
- **Scope** — what's **in** and, crucially, what's **out**. (In: manager approval step. Out: the separate payroll system.) Use **"in-frame / out-of-frame"** to stop **scope creep** (the project quietly growing until it's unfinishable).
- **Team & roles** — who's involved (see Episode 10).
- **Milestones / timeline** — rough dates for each DMAIC phase.

Two rules beginners break:
1. **The problem statement must not contain a cause or a solution.** "Approvals are slow *because managers are lazy*" is a guess, not a problem statement. You haven't done Analyze yet.
2. **The goal must be measurable.** "Make approvals better" is not a goal.

### Key terms

- **Project Charter** — the one-page agreement defining the project.
- **Problem statement** — the measured pain, with no causes or solutions.
- **Goal statement / SMART goal** — Specific, Measurable, Achievable, Relevant, Time-bound.
- **Scope** — what's in and out.
- **Scope creep** — the uncontrolled growth of a project's boundaries.

### Do this (45 min)

Open `templates/project-charter.md`, copy it, and fill it in for your chosen process. Write the problem statement with at least one number (estimate if you must — you'll replace it with real data in Measure). This charter becomes the spine of your capstone.

### Self-check

1. **What two things must a problem statement NOT contain?** → A cause and a solution.
2. **What does SMART stand for?** → Specific, Measurable, Achievable, Relevant, Time-bound.
3. **Why is defining what's *out* of scope so important?** → It prevents scope creep — the project growing until it can't be finished.

---

## Episode 9 — SIPOC and the high-level process map

### Listen / read

Before you dive into detail, you need a **bird's-eye view** of the process. The tool for that is **SIPOC**, five columns:

- **S — Suppliers:** who provides the inputs. (The employee; their manager.)
- **I — Inputs:** what goes in. (The leave request form; remaining leave balance.)
- **P — Process:** the 5–7 high-level steps. (Submit → validate balance → route to manager → decision → notify.)
- **O — Outputs:** what comes out. (An approved/rejected decision; updated leave balance.)
- **C — Customers:** who receives the outputs. (The employee; payroll; the manager's planning.)

The trick with SIPOC: **keep the Process column to 5–7 steps, no more.** It's a summary, not a detailed map. The detailed map comes in Measure. SIPOC's value is that it aligns everyone on the *boundaries* of the process — where it starts, where it ends — which prevents the "I thought we were fixing a different thing" problem.

Fill SIPOC **P first** (the steps), then outputs and customers (go right), then inputs and suppliers (go left). It reads S→I→P→O→C but you build it P→O→C→I→S.

### Key terms

- **SIPOC** — Suppliers, Inputs, Process, Outputs, Customers; a one-page process overview.
- **High-level process map** — the 5–7 step summary of the process (the "P" in SIPOC).

### Do this (30 min)

Open `templates/sipoc.md`, copy it, and complete a SIPOC for your process. Limit the Process column to 7 steps. Share it with someone who knows the process and see if they agree on where it starts and ends — disagreements here are gold.

### Self-check

1. **What do the letters SIPOC stand for?** → Suppliers, Inputs, Process, Outputs, Customers.
2. **How many steps should the Process column have?** → About 5–7 — it's a summary.
3. **What problem does SIPOC prevent?** → Confusion/disagreement about the process boundaries and scope.

---

## Episode 10 — Stakeholders, teams, and wrapping up Define

### Listen / read

Improvement is a team sport, and projects fail more often on **people** than on maths. Two tools:

**Roles on a project:**
- **Sponsor / Champion** — a senior person who wants this fixed, removes blockers, and owns the budget. No sponsor, no project.
- **Process owner** — the person who runs the process day-to-day and will own the result after you leave. Involve them early or the fix won't stick.
- **Team members** — the people who actually do the work; they know where the bodies are buried.
- **You (Green Belt)** — lead the project, pick the tools, keep it moving.

**Stakeholder analysis:** list everyone affected, and for each judge (a) how much they're **impacted** and (b) whether they currently **support or resist** the change. Resistance is normal — people fear more work or blame. Plan how you'll bring the resistant ones along (usually: involve them, listen, show them data).

A simple grid: plot stakeholders by **Power** (high/low) against **Interest** (high/low). High-power/high-interest people you *manage closely*; low/low you just *monitor*.

**Define gate check** — before leaving Define, you should have: a signed charter, a CTQ, a SIPOC, and the key stakeholders on board. If any is missing, don't move to Measure yet.

### Key terms

- **Sponsor / Champion** — senior owner who clears blockers.
- **Process owner** — who runs the process and inherits the fix.
- **Stakeholder analysis** — mapping who's affected and who supports vs resists.
- **Power/Interest grid** — a tool to decide how much attention each stakeholder needs.
- **Gate / tollgate** — a checkpoint at the end of each DMAIC phase before you proceed.

### Do this (30 min)

List the stakeholders of your process. Mark each as Supporter / Neutral / Resister, and jot one action to engage each resister. Then run your Define gate check: do you have charter + CTQ + SIPOC + stakeholders? Tick it in `progress-tracker.md`.

### Self-check

1. **Why must you involve the process owner early?** → They inherit the fix; without them it won't stick.
2. **What is a "tollgate"?** → A checkpoint at the end of a DMAIC phase before moving on.
3. **Name the four things you need to finish Define.** → Charter, CTQ, SIPOC, engaged stakeholders.

---

### End of Module 2

You can now frame a real project. Next, **Module 3 (Measure)** — the longest module — teaches you to put honest numbers on the problem. Tick off Weeks 7–10.
