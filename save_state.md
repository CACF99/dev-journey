## Day 1 — Wed, Dec 23, 2026
- **Done:**
  - Completed `Vanilla JS block/day01.js` (`getActiveUserNames`, `getTotalEntries`, `countByRole`) without autocomplete, that last function kicked my ass.
  - Completed full SmartBrain front-end, back-end, and repo-hygiene audit via Repomix.
  - Cleaned up the nested `my-app/.git/` issue and confirmed `save_state.md` lives at the repo root (no separate `where i left off.md`).
- **Takeaways:** `.filter()` before `.map()` (avoid loose `==`); `.reduce()` needs an initial value and explicit `return acc` inside `{}`; use `acc[role]` bracket notation for dynamic keys; no `{}` = implicit return.
- Why did .filter() before .map() beat .map() then .filter(item => !item == 0)?
.map() always returns an array the same length as the input, so skipping a return leaves undefined gaps. !item == 0 also relied on loose equality (==) type coercion (which can accidentally drop valid falsy values like ""). Filter first, then map, and prefer strict equality (=== / !==).

What does "idiomatic" mean—does it mean "ideal"?
Not quite. It means the natural, standard pattern experienced developers in that language write so teammates can read it quickly—not necessarily the fastest or most "optimal" version in every scenario.

How does .reduce() work with objects and strings, not just numbers?
Treat acc (the accumulator) like a clipboard passed down the array, starting at the initial value (0, "", or {}). Each step updates acc and hands it back with return acc. Never write return acc[role] = ...—an assignment returns the assigned value (1), wiping out the object on the next iteration.

Is acc[role] the same as acc.user.role?
No. acc and user are separate objects: acc[role] (bracket notation) uses the string inside role as a dynamic key, acc.role (dot notation) always writes to a literal "role" key, and acc.user.role throws a TypeError because acc.user is undefined.

When do arrow functions need return?
No curly braces { } = concise body with an implicit return (even when split across multiple lines after =>). With { } = block body requiring an explicit return (otherwise it returns undefined). To implicitly return an object literal directly, wrap it in parentheses: () => ({ key: "value" }).

- **Not done yet (left over from Day 1):**
  - Live Render smoke test (Sign in / Register / Detect / Supabase entry count check).
  - Optional: SmartBrain Security lessons (`#67`, `#70`, `#74`, `#77`, `#80`, `#82`, `#83`, `#84`).
- **SmartBrain audit backlog:**
  - Backend: swap `bcrypt-nodejs` → `bcrypt`/`bcryptjs` (async), remove unused `body-parser`, move `nodemon` to `devDependencies`, fix `"main": "server.js"`, add `dotenv`, fix `profile.js` missing `.catch()` + `404`, fix `register.js` typo/debug log/transaction order, fix `signin.js` `data.length` check + `401`, guard `image.js` `entries.length`, lock down `cors()`, plan auth for `/profile/:id` and `/image`.
  - Frontend: convert 3 class components (`App.jsx`, `Signin.jsx`, `Register.jsx`) to functional components + Hooks; fix sign-out routing bug (renders `<Register />`); fix `Object.assign` mutating `this.state.user`; cache `pipeline()` detector instead of recreating per click; add `res.ok`/loading/error UI; destructure `Rank.jsx` props; fix `ImageLinkForm.css` fixed `700px` width.
- **Blockers:** None recorded yet.
- **Exact next step (Thu, Dec 24):**
  1. Run live Render smoke test (if not done tonight) and record the result above.
  2. JS recall (30m, autocomplete off): write `sumEntriesByRole(list)` -> `{ user: 5, admin: 12, editor: 0 }`.
  3. Quick repo cleanup (5–10m): remove stray root `package.json`, rename `Vanilla JS block/` → `js-recall/`.
  4. SmartBrain backend cleanup (2h): `package.json` deps + `dotenv` + controller fixes.