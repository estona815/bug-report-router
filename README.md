# Bug Report Router

When a bug report mentions both a crash and a broken tutorial link, which issue should a maintainer investigate first? Bug Report Router helps a first-time contributor choose one symptom and gather the details a maintainer needs. It offers checklists for Setup, Build, Runtime and Documentation. Report text stays in the browser.

## Try the opening report

1. Open the [live app](https://estona815.github.io/bug-report-router/) and select **Suggest a checklist**. The starter report reads “The app crashes and the tutorial link is broken. These are separate problems.” The app asks for one concrete symptom and leaves the checklist empty.
2. Replace the report with `The app crashes after launch.` and select **Suggest a checklist** again. The app suggests **Runtime** and shows the words “crashes,” “app” and “launch.” The checklist asks what you did, what happened, and what you expected.
3. To work on the broken link first, select **Documentation** in the checklist menu. The app marks this as your choice and asks for the page, the confusing line, and a suggested clarification. You can also choose a checklist directly after the first step.

## How the route is chosen

The browser builds a multinomial Naive Bayes classifier from 24 original synthetic English reports, six per queue. It scores each distinct recognized word with additive smoothing and compares the two highest scores. It asks for more detail if fewer than two known words remain or the score gap is below `ln(2)`. A suggestion includes up to three words that favored the winning queue. The score gap sets the decision threshold.

A short set of language rules filters explicit denials before scoring. With “The app never crashes after launch and the README link is broken,” the remaining words support Documentation. When all reported failures are explicitly denied, the app can ask for a concrete symptom. The sample at the top has two *affirmative* symptoms and produces a close score. Other mixed reports can give different results.

See the two screenshots from the running application for [denied build errors with a broken README link](demo/04-denied-build-errors-and-broken-readme.png) and a [report containing only denied failures](demo/05-denied-only.png).

## Run it locally

From the repository root, start a static server with Python 3.

```sh
python3 -m http.server 8878 --bind 127.0.0.1
```

Open [the local app](http://127.0.0.1:8878/). The app uses HTML, CSS and JavaScript modules. A modern browser can run it without an account, an API key, or a package installation.

## Reproduce the comparison

With Node.js 18 or newer, run both commands from the repository root.

```sh
node --test evaluation/negation.test.mjs
node evaluation/compare.mjs
```

The second command prints the prediction for each of the 32 held-out synthetic reports in `evaluation/cases.tsv`, along with model and baseline totals. Among the 24 clear reports, the classifier routed 20 correctly and deferred four. A keyword vote derived from the same training data routed 21 correctly, misrouted one and deferred two. Among the eight ambiguous reports, the classifier deferred all eight and the keyword vote deferred four. The same development process produced both datasets. Results on real project reports, unfamiliar vocabulary and complex negation remain unmeasured.

## Credits

The entrant chose to open the demonstration with a report that combines two symptoms and asks the user to narrow the issue. OpenAI Codex implemented the classifier and interface, prepared the synthetic examples and tests, wrote the documentation, and ran the verification checks. The classifier and checklists run locally in JavaScript.
