/**
 * PROBLEM 1: Array Methods
 * Complete using map / filter / reduce. No for-loops allowed.
 */
const users = [
  { name: "Alice", age: 25, active: true  },
  { name: "Bob",   age: 17, active: true  },
  { name: "Carol", age: 32, active: false },
  { name: "Dave",  age: 19, active: true  },
  { name: "Eve",   age: 28, active: false },
];

// ── YOUR SOLUTION ────────────────────────────────────────────

// 1) Return names of active users → ["Alice","Bob","Dave"]
function getActiveNames(users) { /* TODO */
  return users.filter(user => user.active === true).map(x => x.name);
 }
// 2) Return average age rounded to 2 decimals → 24.20
function averageAge(users) { /* TODO */ 
  const totalAge = users.reduce ((sum,user) => sum + user.age,
  0
  )
  return Number((totalAge/users.length)).toFixed(2)
}
// 3) Return [{ name, isAdult }] where isAdult = age >= 18
function toAdultFlags(users) { /* TODO */
  return users.map(user => ({
    name: user.name,
    isAdult: user.age >= 18
  }));
 }

// ── VALIDATION (do not modify) ───────────────────────────────
function validate() {
  const eq = (a,b) => JSON.stringify(a)===JSON.stringify(b);
  const f = toAdultFlags(users)||[];
  [
    ["getActiveNames → [Alice,Bob,Dave]", getActiveNames(users), ["Alice","Bob","Dave"]],
    ["averageAge → 24.20",               averageAge(users),      24.20],
    ["toAdultFlags[0] {Alice,true}",     f[0], {name:"Alice",isAdult:true }],
    ["toAdultFlags[1] {Bob,false}",      f[1], {name:"Bob",  isAdult:false}],
  ].forEach(([l,r,e])=>{
    const ok=eq(r,e);
    console.log(`  [${ok?"✓":"✗"}] ${l}${ok?"":`  (got: ${JSON.stringify(r)})`}`);
  });
}
module.exports = { validate };
