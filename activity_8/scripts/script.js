/* ==========================================================
                Activity 8 - JavaScript Functions
   ========================================================== */

// TASK 1: greetUser()
function greetUser(name) {
  console.log(`Welcome, ${name}!`);
}

// TASK 2: addNumbers()
function addNumbers(num1, num2) {
  return num1 + num2;
}

// TASK 3: checkAge(age)
function checkAge(age) {
  if (age >= 18) {
    return "Adult";
  } else {
    return "Minor";
  }
}

// TASK 4: squareNumber()
function squareNumber(num) {
  return num * num;
}

function askNumber(message, defaultValue) {
  const input = prompt(message, defaultValue);

  if (input === null || input.trim() === "") {
    return null;
  }

  const number = Number(input);
  return Number.isNaN(number) ? null : number;
}

/* ----------------------------------------------------------
                          RUN THE PROGRAM
   ---------------------------------------------------------- */

function runActivity() {
  // ----- Task 1: greetUser -----
  const userName = prompt("Task 1: What is your name?", "Ubaid");
  if (userName !== null && userName.trim() !== "") {
    greetUser(userName.trim());
  } else {
    console.log("Task 1: No name entered, skipping greeting.");
  }

  // ----- Task 2: addNumbers -----
  const first = askNumber("Task 2: Enter the first number:", "12");
  const second = askNumber("Task 2: Enter the second number:", "8");
  if (first !== null && second !== null) {
    const sum = addNumbers(first, second);
    console.log(`Task 2: ${first} + ${second} = ${sum}`);
    alert(`The sum of ${first} and ${second} is ${sum}`);
  } else {
    console.log("Task 2: Please enter two valid numbers.");
  }

  // ----- Task 3: checkAge -----
  const userAge = askNumber("Task 3: How old are you?", "20");
  if (userAge !== null) {
    console.log(`Task 3: Age ${userAge} -> ${checkAge(userAge)}`);
  } else {
    console.log("Task 3: Please enter a valid age.");
  }

  // ----- Task 4: squareNumber -----
  const squareInput = askNumber("Task 4: Enter a number to square:", "7");
  if (squareInput !== null) {
    console.log(
      `Task 4: Square of ${squareInput} = ${squareNumber(squareInput)}`,
    );
  } else {
    console.log("Task 4: Please enter a valid number.");
  }
}

runActivity();
