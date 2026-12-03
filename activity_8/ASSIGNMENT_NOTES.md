# Assignment Notes: Activity 8 (JavaScript Functions)

## Topic

**Functions in JavaScript**: how to write reusable blocks of code, give them input (parameters), and get output back (return values).

---

## What We Covered

### 1. What is a function?

A function is a named block of code that does one job. You write it once and call it as many times as you need.

```js
function greetUser(name) {
  console.log(`Welcome, ${name}!`);
}
greetUser("Ubaid"); // Welcome, Ubaid!
```

### 2. Parameters vs Arguments

- **Parameter**: the variable name in the function definition (`name`).
- **Argument**: the real value you pass when calling it (`"Ubaid"`).

### 3. `prompt()`: taking user input

`prompt("question", "default")` opens a box and returns what the user typed **as a string**, or `null` if they press Cancel. Because the result is text, we validate it before using it.

### 4. `return` vs `console.log`

- `console.log()` only **shows** a value.
- `return` **sends the value back** to the code that called the function, so it can be stored, printed or reused.

`addNumbers`, `checkAge` and `squareNumber` all use `return`.

### 5. Type conversion with `Number()`

`prompt()` gives `"12"` and `"8"` as text. `"12" + "8"` would give `"128"`, not `20`. So we convert first:

```js
Number("12") + Number("8"); // 20
```

`Number.isNaN()` checks whether the conversion failed (for example `Number("abc")`).

### 6. Conditions: `if / else`

`checkAge(age)` uses a comparison operator (`>=`) to decide between two results:

```js
if (age >= 18) {
  return "Adult";
} else {
  return "Minor";
}
```

### 7. Template literals

Backticks with `${}` put variables inside text:

```js
`Task 2: ${first} + ${second} = ${sum}`;
```

### 8. Arithmetic operators

`+` for addition and `*` for multiplication (square = `num * num`).

---

## Task Summary

| #   | Function                 | Input                      | Output                               |
| --- | ------------------------ | -------------------------- | ------------------------------------ |
| 1   | `greetUser(name)`        | Name via `prompt()`        | Prints `Welcome, [name]!`            |
| 2   | `addNumbers(num1, num2)` | Two numbers via `prompt()` | Returns the sum, then displays it    |
| 3   | `checkAge(age)`          | Age as argument            | Returns `"Adult"` (18+) or `"Minor"` |
| 4   | `squareNumber(num)`      | One number as argument     | Returns `num * num`                  |

### Sample test values

| Function call        | Result            |
| -------------------- | ----------------- |
| `greetUser("Hamza")` | `Welcome, Hamza!` |
| `addNumbers(12, 8)`  | `20`              |
| `checkAge(18)`       | `Adult`           |
| `checkAge(17)`       | `Minor`           |
| `squareNumber(9)`    | `81`              |
| `squareNumber(-5)`   | `25`              |

---

## Extra Good Practices Used

- Input validation, so Cancel, empty input and non-numbers do not break the program.
- Small helper function `askNumber()` to avoid repeating code (DRY principle).
- Script runs after the page loads, so the heading shows before the prompts.
- Clear comments and commit messages for every task.
- Responsive CSS using `clamp()`, `grid` and `100dvh`.

## How to Check the Output

1. Open `index.html` in a browser.
2. Answer the prompt boxes.
3. Press **F12** > **Console** to see the printed results.

## Key Takeaway

> Functions let us **take input, process it, and give output**, keeping code clean, reusable and easy to test.
