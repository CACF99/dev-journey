## Day 1 — Wed, Dec 23, 2026
- **Done:** Completed `js-recall/day01.js` (`getActiveUserNames`, `getTotalEntries`, `countByRole`) without autocomplete and `countByRole` kicked my ass.
- **Takeaways:** `.filter()` before `.map()` (avoid loose `==`); `.reduce()` needs an initial value and explicit `return acc` inside `{}`; use `acc[role]` bracket notation for dynamic keys; no `{}` = implicit return.
- **SmartBrain audit:** [fill in smoke-test result, `bcrypt-nodejs` check, and class components list]
- **Blockers:** [none / note any issue]
- **Exact next step (Thu, Dec 24):**
  1. JS recall: write `sumEntriesByRole(list)` -> `{ user: 5, admin: 12, editor: 0 }`
  2. SmartBrain backend: [clean up debug logs / swap `bcrypt-nodejs` / configure `.env` + `dotenv`]