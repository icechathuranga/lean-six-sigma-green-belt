# Module 4 · Analyze (Weeks 16–19)

**Analyze** answers one question: *what is the real root cause?* This is where Six Sigma beats guesswork. You'll learn to generate possible causes, then use data to prove which ones actually matter. Four episodes.

---

## Episode 16 — Root-cause thinking: 5 Whys and the Fishbone

### Listen / read

A **root cause** is the *deepest* reason a problem happens — fix it and the problem stops returning. A **symptom** is what you see on the surface. Treating symptoms (e.g. "chase managers harder") gives temporary relief; fixing root causes gives lasting change.

Two beginner-friendly tools:

**5 Whys.** Ask "why?" about five times, each answer feeding the next question, until you reach something you can actually act on. Example:
- *Leave approvals are late.* Why? → Managers approve in batches once a week.
- Why? → They don't know a request is waiting.
- Why? → No notification is sent when a request arrives.
- Why? → The system only emails a weekly digest.
- Why? → It was configured that way years ago and never revisited. ← **root cause** (and very fixable).

Warning: 5 Whys is only as good as your knowledge; don't let it become "5 opinions". Verify the chain with data where you can.

**Fishbone diagram (Ishikawa / cause-and-effect).** A picture that organises *all* the possible causes of a problem before you test them. Draw a horizontal arrow to the problem (the "fish head"), then branch off "bones", usually grouped by the **6 Ms**: **Man** (people), **Machine** (equipment/systems), **Method** (process), **Material** (inputs), **Measurement**, **Mother Nature/Environment**. (For office work people often use **People, Process, Technology, Policy, Environment, Measurement**.) Brainstorm causes under each branch. The fishbone doesn't *prove* anything — it makes sure you don't overlook a whole category before moving to data.

### Key terms

- **Root cause** vs **symptom** — the deepest fixable reason vs the surface sign.
- **5 Whys** — repeatedly asking "why" to drill from symptom to root cause.
- **Fishbone (Ishikawa / cause-and-effect) diagram** — a diagram organising possible causes by category.
- **6 Ms** — Man, Machine, Method, Material, Measurement, Mother Nature.

### Do this (40 min)

Open `templates/5-whys.md` and `templates/fishbone.md`. Run a 5 Whys on your project's problem. Then build a fishbone with at least two possible causes under each of 4–6 categories. Circle the 2–3 causes you most suspect — those are your hypotheses to test next.

### Self-check

1. **Difference between a symptom and a root cause?** → Symptom = surface sign; root cause = deepest fixable reason.
2. **What are the 6 Ms for?** → Categories to make sure a fishbone covers all possible cause types.
3. **What's the risk of 5 Whys?** → It can become "5 opinions" if not checked against data.

---

## Episode 17 — Pareto and graphical analysis

### Listen / read

Now bring data to your suspected causes. Start with the single most useful chart in all of quality: the **Pareto chart**.

The **Pareto principle** (the "80/20 rule") says that *most of the problem comes from a few of the causes*. A Pareto chart is a bar chart of causes sorted tallest-first, with a running cumulative line. It instantly shows the **"vital few"** causes worth fixing versus the **"trivial many"** you can ignore for now.

**Worked example.** Open `datasets/onboarding-defects.csv` (types of onboarding paperwork errors and their counts). Sorted tallest-first:

| Defect type | Count | Cumulative % |
|---|---|---|
| Missing signature | 47 | 36% |
| Wrong tax code | 29 | 58% |
| Incomplete bank details | 21 | 75% |
| Missing ID copy | 14 | 85% |
| Wrong start date | 9 | 92% |
| Email address typo | 6 | 97% |
| Missing emergency contact | 4 | 100% |

The **top two causes = 58%** of all defects. Fix "missing signature" and "wrong tax code" and you've killed most of the problem — far smarter than spreading effort evenly across all seven.

Other everyday graphs, each answering a question:
- **Histogram** — what's the shape/spread of one measure? (bell? skewed? two humps?)
- **Box plot** — compare spread across groups at a glance (e.g. resolution time by team).
- **Scatter plot** — is one thing related to another? (e.g. does resolution time rise with ticket age?) A scatter hints at **correlation**.
- **Run chart / time series** — is the measure trending or stable over time?

### Key terms

- **Pareto chart / Pareto principle (80/20)** — most of the effect comes from a few causes; a sorted bar chart with cumulative line.
- **Vital few vs trivial many** — the handful of big causes vs the rest.
- **Histogram / Box plot / Scatter plot / Run chart** — graphs for shape, group comparison, relationship, and trend.
- **Correlation** — two things moving together (not necessarily cause).

### Do this (45 min)

Build a Pareto chart from `onboarding-defects.csv` (sort descending, add a cumulative % column, chart bars + line). Identify the vital few. Then open `templates/pareto.md` and repeat for your own project's defect/cause counts.

### Self-check

1. **What does a Pareto chart help you decide?** → Which few causes to tackle first (the vital few).
2. **Which graph shows the relationship between two variables?** → A scatter plot.
3. **Top 3 of 10 causes make up 85% of defects — what do you do?** → Focus effort on those 3; ignore the rest for now.

---

## Episode 18 — Hypothesis testing in plain English

### Listen / read

Here's the idea that scares beginners but really is simple. Suppose you change something and the average improves from 14.7 hours to 11.7 hours. **Is that a real improvement, or just random luck?** A **hypothesis test** is a maths rule that answers exactly that.

The logic:
- You start by assuming **nothing changed** — this is the **null hypothesis** (written H₀): "the two groups are really the same; any difference is just chance."
- The **alternative hypothesis** (H₁) is "there's a real difference."
- The test produces a **p-value**: the probability of seeing a difference this big *if nothing had really changed*.
- **If p is small (conventionally < 0.05), the 'just luck' story is implausible** → you reject H₀ and conclude the difference is **statistically significant** (real).
- If p ≥ 0.05, you *can't* claim a real difference — it might be noise.

Think of it like a courtroom: H₀ ("innocent / no difference") stands until the evidence (a small p-value) is strong enough to reject it.

**Worked example.** Open `datasets/cycle-time-before-after.csv` (a process time, 30 samples "before" vs 30 "after" a change).
- Before: mean ≈ **14.7 h**. After: mean ≈ **11.7 h**. Improvement ≈ **3 hours (~20% faster)**.
- A two-sample **t-test** (the right test for comparing two averages of continuous data) gives **t ≈ 2.60**, which is beyond the ~2.0 cut-off → **p < 0.05 → the improvement is statistically significant.** It's very unlikely to be luck.

You don't need to compute t-tests by hand. A spreadsheet does it: `=T.TEST(before_range, after_range, 2, 3)` returns the p-value directly. Which test to use (named for recognition, not memorisation):
- **2-sample t-test** — compare two group averages (continuous).
- **ANOVA** — compare three or more group averages.
- **Chi-square test** — compare counts/proportions across categories (discrete).

The Green Belt skill is: frame the question, pick roughly the right test, read the p-value, and **not over-claim**. Also remember: **correlation is not causation** — two things moving together doesn't prove one causes the other.

### Key terms

- **Hypothesis test** — a rule to decide if a difference is real or chance.
- **Null hypothesis (H₀)** — "no real difference"; the default assumption.
- **Alternative hypothesis (H₁)** — "there is a real difference".
- **p-value** — probability of the observed difference if H₀ were true; **< 0.05 ⇒ significant**.
- **Statistically significant** — unlikely to be due to chance.
- **t-test / ANOVA / chi-square** — tests for 2 means / 3+ means / category counts.
- **Correlation ≠ causation** — moving together isn't proof of cause.

### Do this (40 min)

In `cycle-time-before-after.csv`, use `=AVERAGE()` on each column, then `=T.TEST(beforeRange, afterRange, 2, 3)`. Is p < 0.05? Write a one-line conclusion in plain English: *"The change reduced time from ~14.7 to ~11.7 hours; p < 0.05, so the improvement is real, not luck."*

### Self-check

1. **What is a p-value, in plain words?** → The chance of seeing a difference this big if nothing had really changed.
2. **p = 0.30 — is your result significant?** → No; p ≥ 0.05, so you can't claim a real difference.
3. **Which test compares two group averages?** → A 2-sample t-test.

---

## Episode 19 — FMEA: ranking risk, and closing Analyze

### Listen / read

Before leaving Analyze, look *forward* at risk with an **FMEA — Failure Modes and Effects Analysis**. It's a structured table that asks, for each process step: *what could go wrong, how bad is it, and how do we prioritise fixing it?*

For each potential **failure mode** you score three things 1–10:
- **Severity (S)** — how bad is the impact if it happens?
- **Occurrence (O)** — how often is it likely to happen?
- **Detection (D)** — how likely are we to *catch* it before it reaches the customer? (Here, **high score = bad**: 10 means we'd never notice.)

Multiply them: **RPN = S × O × D** (Risk Priority Number, 1–1000). Sort the table by RPN and attack the highest numbers first. FMEA turns a vague "lots could go wrong" into a ranked to-do list, and it pairs beautifully with your fishbone and Pareto.

**Analyze gate check.** By the end of Analyze you should be able to name your **verified root cause(s)** — the one or two causes you've *shown with data* (Pareto, a t-test, a clear 5-Whys chain) actually drive the problem. If you're still guessing, stay in Analyze. Jumping to solutions without a proven root cause is the number-one reason projects fail.

### Key terms

- **FMEA** — Failure Modes and Effects Analysis; a table that ranks risks.
- **Failure mode** — a specific way a step could go wrong.
- **Severity / Occurrence / Detection** — the three 1–10 risk scores.
- **RPN** — Risk Priority Number = S × O × D; higher = tackle first.
- **Verified root cause** — a cause proven with data, not assumed.

### Do this (40 min)

Open `templates/fmea.md`. List 4–6 failure modes for your process, score S/O/D, compute RPN, and sort. Does the top RPN match the root cause your 5-Whys/Pareto pointed to? Write your one-sentence **verified root cause statement** to close Analyze.

### Self-check

1. **What three scores make up an RPN?** → Severity, Occurrence, Detection.
2. **In FMEA, does a high Detection score mean good or bad?** → Bad — high means you're unlikely to catch the failure.
3. **What must you have before leaving Analyze?** → A root cause verified with data, not a guess.

---

### End of Module 4

You can now find and prove a root cause. Next, **Module 5 (Improve)** — design and test the fix. Tick off Weeks 16–19.
