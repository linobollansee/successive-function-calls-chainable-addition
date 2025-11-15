# Successive Function Calls: Chainable Addition
## ❓ Task
Build a function `add` that allows numbers to be added together through successive function calls.

Each time you call the function with a number, it returns another function that accepts the next number. When the final result is needed (e.g. using `console.log`, arithmetic operations, or comparisons), the total sum is returned.

This pattern is known as *function chaining or currying with implicit evaluation.*

## ✅ Examples
```
add(1)(2); // returns 3
add(1)(2)(3); // returns 6
add(1)(2)(3)(4); // returns 10
add(1)(2)(3)(4)(5); // returns 15
// and so on...
```