#  Lesson 1: var / let / const + Hoisting + Scope

## var 
- Old way of declaring variable.
- It ignores `{}` blocks. It can leak out and overwrite other variables. This is why we *NEVER* use it in React code.
- It is `Function scoped`.
- It allows `re-declaration`.

## let
- `let` comes in `ES6`.
- It is `Block-scoped`.
- You does not allow `re-declaration` but allow `re-assignment`

## const
- `const` also comes in `ES6`.
- It does not allow `re-declaration` and `re-assignment`.
- You have to initialize value at the time of declaration only.
- But if it's an object/array you can manipulate values.
- In React use as defalt 90% of the time.

## Hoisting
- Hoisting is a phinamina in JavaScript which allows you to access variables and functions before declaration.
- Because Javascript executes it 2 phases:
    1. Memory allocation phase (it remember declarations)
    2. Code execution phase (it runs your code)
- That's why:
    - Function declarations work before they are defined
    - Variables with `var` are hoisted and initialized with value `undefined`
    - `let` / `const` give `ReferenceError` If you use them before defining due to `Temoporal Dead Zone (TDZ)`

## Temporal Dead Zone (TDZ)
- Temporeal Dead Zone is a time being from variable is declared and the till actual value is assigned.

## Scope 
- Where a variable can be can be accessible and scope is represented bt `{}`
    - `var` has `function-scoped`
    - `let` / `const` has `block-scoped`
- Function-scoped means variable is accessible in entire function
- Block-scoped means variable is accessible in the `{}` block only like if..else, for.. loop etc
> Production-style Code

```js
// ❌ BAD - var leaks
var userRole = 'admin';
if (true) {
  var userRole = 'member'; // overwrites outer one!
}
console.log(userRole); // 'member' -> BUG in production


// ✅ GOOD - let / const
const DEFAULT_ROLE = 'member'; // UPPER_SNAKE for true constants

function getUserPermissions(user){
    let role = user.?role ?? DEFAULT_ROLE; // ?? we will learn soon

    if(user.isSuspended){
        role = 'suspemded'; //let allows reassignment
    }
    return role;
}

// const object - can't reassign, CAN mutate inside
const config = {
    theme: 'dark'
}

config.theme = 'light'; //  ✅ Allowed
config = {} // ❌ TypeError: assignment to constant variable

// Hoisting
console.log(getGreeting()); // // ✅ 'Hello' - function declarations are hoisted
function getGreeting() {
  return 'Hello';
}

console.log(myName); // ❌ ReferenceError: Cannot access 'myName' before initialization
const myName = 'Aman';

// Classic Interview Trap - var vs let in loop
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log('var:', i), 100); // prints 3, 3, 3
}

for (let j = 0; j < 3; j++) {
  setTimeout(() => console.log('let:', j), 100); // prints 0, 1, 2
}
// Why? var has ONE shared box. let creates a NEW box for every loop iteration.
```