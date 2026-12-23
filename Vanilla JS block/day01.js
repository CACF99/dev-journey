// Day 1 takeaways: filter before map (avoid ==); reduce needs initial value + explicit return acc inside {}; use acc[role] for dynamic keys.
// Tomorrow (Day 2): sumEntriesByRole(list) -> { user: 5, admin: 12, editor: 0 }

const users = [
  { id: 1, name: "Maya", entries: 5, role: "user" },
  { id: 2, name: "Liam", entries: 0, role: "user" },
  { id: 3, name: "Sara", entries: 12, role: "admin" },
  { id: 4, name: "Noah", entries: 0, role: "editor" },
];

// 1. getActiveUserNames(list): return names of users with entries > 0 (do not mutate `users`)
// Expected: ["Maya", "Sara"] | [] -> []
const getActiveUserNames = (list) =>
  list
    .filter((user) => user.entries > 0)
    .map((user) => user.name);

// 2. getTotalEntries(list): return sum of all users' entries
// Expected: 17 | [] -> 0
const getTotalEntries = (list) =>
  list.reduce((total, user) => total + user.entries, 0);

// 3. countByRole(list): return an object counting users per role
// Expected: { user: 2, admin: 1, editor: 1 } | [] -> {}
const countByRole = (list) =>
  list.reduce((acc, user) => {
    const role = user.role;
    acc[role] = (acc[role] || 0) + 1;
    return acc;
  }, {});

// Run checks in terminal with: node js-recall/day01.js
console.log("1. Active names:", getActiveUserNames(users));
console.log("1. Empty check:", getActiveUserNames([]));

console.log("2. Total entries:", getTotalEntries(users));
console.log("2. Empty check:", getTotalEntries([]));

console.log("3. Count by role:", countByRole(users));
console.log("3. Empty check:", countByRole([]));

console.log("Original users unmutated:", users);