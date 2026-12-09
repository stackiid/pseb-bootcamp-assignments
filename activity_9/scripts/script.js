// 01. Function to calculate the square of a number
function square(number) {
  return number * number;
}

const squareResult = square(6);
console.log("01. Square of 6:", squareResult);
document.getElementById("result-square").textContent = squareResult;

// 02. Function to return the product of two numbers
function multiply(numberOne, numberTwo) {
  return numberOne * numberTwo;
}

const productResult = multiply(7, 8);
console.log("02. Product of 7 and 8:", productResult);
document.getElementById("result-product").textContent = productResult;

// 03. Add a color to the end and remove the first color
const colors = ["Red", "Green", "Blue"];
colors.push("Yellow");
const removedColor = colors.shift();
console.log("03. Removed color:", removedColor);
console.log("03. Updated colors:", colors);
document.getElementById("result-colors").textContent = `[${colors.join(", ")}]`;

// 04. Calculate the sum of an array using a loop
const numbers = [10, 20, 30, 40, 50];
let sum = 0;

for (let index = 0; index < numbers.length; index++) {
  sum += numbers[index];
}

console.log("04. Sum of numbers:", sum);
document.getElementById("result-sum").textContent =
  `${numbers.join(" + ")} = ${sum}`;

// 05. Create a car object and print each property
const car = {
  make: "Toyota",
  model: "Corolla",
  year: 2022,
};

console.log("05. Car make:", car.make);
console.log("05. Car model:", car.model);
console.log("05. Car year:", car.year);
document.getElementById("result-car").textContent =
  `Make: ${car.make}\nModel: ${car.model}\nYear: ${car.year}`;

// 06. Check whether a number is even or odd
function isEven(number) {
  return number % 2 === 0;
}

const checkedNumber = 14;
const evenOddResult = isEven(checkedNumber) ? "Even" : "Odd";
console.log(`06. ${checkedNumber} is ${evenOddResult}.`);
document.getElementById("result-even").textContent =
  `${checkedNumber} is ${evenOddResult}`;

// 07. Print each student name using a loop
const students = ["Ayesha", "Hamza", "Ali", "Fatima"];

console.log("07. Student names:");
let studentOutput = "";
for (let index = 0; index < students.length; index++) {
  console.log(students[index]);
  studentOutput += `${index + 1}. ${students[index]}\n`;
}
document.getElementById("result-students").textContent =
  studentOutput.trimEnd();

// 08. Return the largest number in an array
function findLargest(numberArray) {
  if (numberArray.length === 0) {
    return null;
  }

  let largest = numberArray[0];

  for (let index = 1; index < numberArray.length; index++) {
    if (numberArray[index] > largest) {
      largest = numberArray[index];
    }
  }

  return largest;
}

const values = [18, 42, 7, 95, 31, 64];
const largestResult = findLargest(values);
console.log("08. Largest number:", largestResult);
document.getElementById("result-largest").textContent =
  `${values.join(", ")}  →  ${largestResult}`;

// 09. Display the full name from a person object
const person = {
  firstName: "Ubaid",
  lastName: "Ahmad",
};

function displayFullName(personObject) {
  return `${personObject.firstName} ${personObject.lastName}`;
}

const fullName = displayFullName(person);
console.log("09. Full name:", fullName);
document.getElementById("result-name").textContent = fullName;

// 10. Reverse an array without using built-in array methods
const originalArray = [1, 2, 3, 4, 5, 6];
const reversedArray = [];

for (let index = originalArray.length - 1; index >= 0; index--) {
  reversedArray[reversedArray.length] = originalArray[index];
}

console.log("10. Original array:", originalArray);
console.log("10. Reversed array:", reversedArray);
document.getElementById("result-reverse").textContent =
  `[${reversedArray.join(", ")}]`;
