# Assignment Notes: JavaScript Fundamentals

## 1. What is a function in JavaScript?

A function is a reusable block of code designed to perform a particular task. It can receive input values called parameters and return a result. A function runs when it is called.

Example:

```javascript
function greet(name) {
  return "Hello, " + name;
}

console.log(greet("Ali"));
```

Output:

```text
Hello, Ali
```

In this assignment, `square(number)` accepts a number and returns `number * number`.

## 2. Parameters, arguments, and return values

A parameter is a variable listed in a function definition. An argument is the actual value passed when the function is called. The `return` statement sends a result back to the code that called the function.

Example:

```javascript
function add(firstNumber, secondNumber) {
  return firstNumber + secondNumber;
}

const answer = add(4, 5);
console.log(answer);
```

Output: `9`

The assignment's `multiply(numberOne, numberTwo)` function follows the same pattern and returns the product of its two arguments.

## 3. Arrays and array methods

An array stores multiple values in one ordered collection. Each value has an index. JavaScript array indexes start at `0`.

Two methods used in the color exercise are:

- `push(value)` adds a value to the end of an array.
- `shift()` removes and returns the first value of an array.

Example:

```javascript
const colors = ["Red", "Green", "Blue"];
colors.push("Yellow");
const removedColor = colors.shift();

console.log(removedColor);
console.log(colors);
```

Output:

```text
Red
["Green", "Blue", "Yellow"]
```

## 4. Loops

A loop repeats a block of code while its condition remains true. A `for` loop is useful when an array's length determines how many times an operation must run.

General syntax:

```javascript
for (let index = 0; index < array.length; index++) {
  // Code to execute for each array element
}
```

The sum exercise uses a running total. It starts at `0`, then adds each array element to that total.

Example:

```javascript
const values = [2, 4, 6];
let total = 0;

for (let index = 0; index < values.length; index++) {
  total += values[index];
}

console.log(total);
```

Output: `12`

The student-name exercise uses a loop to access and print every name.

## 5. JavaScript objects and properties

An object stores related data as key-value pairs. A key is also called a property name. A property's value can be accessed using dot notation or bracket notation.

Example:

```javascript
const book = {
  title: "JavaScript Basics",
  pages: 120
};

console.log(book.title);
console.log(book.pages);
```

Output:

```text
JavaScript Basics
120
```

The `car` object has `make`, `model`, and `year` properties. The `person` object has `firstName` and `lastName` properties.

## 6. Conditions and the remainder operator

An `if` statement runs code based on whether a condition is true. The remainder operator `%` returns the remainder after division.

An integer is even when dividing it by `2` leaves a remainder of `0`. Otherwise, it is odd.

Example:

```javascript
function isEven(number) {
  return number % 2 === 0;
}

console.log(isEven(8));
console.log(isEven(7));
```

Output:

```text
true
false
```

The assignment displays a readable `Even` or `Odd` result by using the function's Boolean return value in a conditional expression.

## 7. Finding the largest array value

To find the largest number, begin by treating the first array element as the current largest value. Visit the remaining elements one by one. If an element is greater than the current largest value, update the largest value.

Example:

```javascript
function findLargest(numbers) {
  if (numbers.length === 0) {
    return null;
  }

  let largest = numbers[0];

  for (let index = 1; index < numbers.length; index++) {
    if (numbers[index] > largest) {
      largest = numbers[index];
    }
  }

  return largest;
}

console.log(findLargest([3, 9, 2, 6]));
```

Output: `9`

The empty-array check returns `null` because an empty array has no largest number.

## 8. Combining object properties in a function

A function can receive an object as an argument. It can then read the object's properties and combine their values.

Example:

```javascript
const person = {
  firstName: "Sara",
  lastName: "Khan"
};

function displayFullName(personObject) {
  return personObject.firstName + " " + personObject.lastName;
}

console.log(displayFullName(person));
```

Output: `Sara Khan`

The assignment uses a template literal to combine the two name properties with a space between them.

## 9. Reversing an array without a built-in method

An array can be reversed manually by reading its elements from the last index down to index `0`. Each visited value is assigned to the next available position in a new array.

Example:

```javascript
const original = [1, 2, 3, 4];
const reversed = [];

for (let index = original.length - 1; index >= 0; index--) {
  reversed[reversed.length] = original[index];
}

console.log(reversed);
```

Output:

```text
[4, 3, 2, 1]
```

This solution does not use `reverse()`, `push()`, `unshift()`, or another built-in array method to perform the reversal. It uses a loop and indexed assignment.

## 10. Console output and displaying results on a webpage

`console.log()` writes a value to the browser's developer console. It is commonly used to inspect program results while learning or debugging.

The assignment also writes each result into an HTML `<output>` element by setting its `textContent` property. This makes the results visible on the page without changing the JavaScript exercise logic.

Example:

```javascript
const message = "Task completed";
console.log(message);

document.getElementById("result").textContent = message;
```

## Summary

This assignment demonstrates the following JavaScript fundamentals:

- Functions: defining reusable logic, accepting parameters, and returning values.
- Arrays: storing ordered collections and updating their contents.
- Loops: processing array elements one at a time.
- Objects: grouping related information into properties.
- Conditions: making decisions based on Boolean expressions.
- Operators: using multiplication, addition, comparison, and remainder operations.

The examples use small, fixed data sets so each concept and result remains easy to inspect.
