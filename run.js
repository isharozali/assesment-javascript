/**
 * run.js — Test Runner
 * Execute with: node run.js
 *
 * Edit only problem1.js and problem2.js (inside the TODO blocks).
 */

const p1 = require("./problem1");
const p2 = require("./problem2");

const PROBLEMS = [
  { title: "Problem 1 · Array Methods (map / filter / reduce)", mod: p1 },
  { title: "Problem 2 · FizzBuzz & Prime Check",                mod: p2 },
];

(async () => {
  console.log("=".repeat(55));
  console.log("  JavaScript Mid-Level Developer Skill Test  (3–5 min)");
  console.log("=".repeat(55));

  for (const { title, mod } of PROBLEMS) {
    console.log(`\n${title}`);
    console.log("-".repeat(55));
    try {
      await mod.validate();
    } catch (err) {
      console.log(`  [!] Runtime error: ${err.message}`);
    }
  }

  console.log("\n" + "=".repeat(55));
  console.log("  Done. Fix any [✗] items above.");
  console.log("=".repeat(55));
})();
