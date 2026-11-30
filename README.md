# JavaScript Skill Test

Two focused problems — estimated time **3–5 minutes**.
No external packages required. Results print directly to the console.

**Requires:** Node.js 14+

## How to Run

```bash
node run.js
```

`[✓]` = pass · `[✗]` = fail · `[!]` = runtime error

---

## Problems

### Problem 1 · Array Methods (`problem1.js`)
Work with an array of user objects using `map`, `filter`, and `reduce`.  
Implement three functions:
- `getActiveNames(users)` — return names of active users
- `averageAge(users)` — return the average age rounded to 2 decimals
- `toAdultFlags(users)` — return `{ name, isAdult }` objects

### Problem 2 · FizzBuzz & Prime Check (`problem2.js`)
Implement two classic functions:
- `fizzBuzz(n)` — return a string array from 1 to n with Fizz/Buzz rules
- `isPrime(n)` — return true if n is a prime number

---

## Rules

- Write solutions **only** inside the `// TODO` blocks.
- Do **not** modify the `validate()` functions or `run.js`.
- Each problem can also be run individually:
  ```bash
  node -e "require('./problem1.js').validate()"
  node -e "require('./problem2.js').validate()"
  ```
