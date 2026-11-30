/**
 * PROBLEM 2: FizzBuzz & Prime Check
 * fizzBuzz(n): string[] for 1..n
 *   3&5→"FizzBuzz" | 3→"Fizz" | 5→"Buzz" | else→"n"
 * isPrime(n): true if prime (1=false, 2=true)
 */

// ── YOUR SOLUTION ────────────────────────────────────────────
function fizzBuzz(n) { /* TODO */ 
  const response = [];

  for (let i =1; i<=n; i++){
    if(i%15 === 0){
      response.push("FizzBuzz");
    }else if(i%3 === 0){
      response.push("Fizz");
    }else if(i%5 === 0){
      response.push("Buzz");
    }else{
      response.push(String(i));
    }
  }
  return response;
}
function isPrime(n)  { /* TODO */
  if(n <2)return false;
  if(let i=2; i<=Math.sqrt(n); i++) {
    if(n% i ===0 ){
      return false;
    }
    return true;
  }  
 }

// ── VALIDATION (do not modify) ───────────────────────────────

function validate() {
  const eq = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  const fb = fizzBuzz(15) || [];
  const checks = [
    ["fizzBuzz[0]  → '1'",        fb[0],       "1"       ],
    ["fizzBuzz[2]  → 'Fizz'",     fb[2],       "Fizz"    ],
    ["fizzBuzz[4]  → 'Buzz'",     fb[4],       "Buzz"    ],
    ["fizzBuzz[14] → 'FizzBuzz'", fb[14],      "FizzBuzz"],
    ["fizzBuzz length === 15",    fb.length,   15        ],
    ["isPrime(1)  → false",       isPrime(1),  false     ],
    ["isPrime(2)  → true",        isPrime(2),  true      ],
    ["isPrime(17) → true",        isPrime(17), true      ],
    ["isPrime(18) → false",       isPrime(18), false     ],
  ];
  checks.forEach(([label, result, expected]) => {
    const ok = eq(result, expected);
    console.log(`  [${ok?"✓":"✗"}] ${label}${ok?"":`  (got: ${JSON.stringify(result)})`}`);
  });
}

module.exports = { validate };
