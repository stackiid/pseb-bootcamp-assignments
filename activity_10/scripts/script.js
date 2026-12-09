"use strict";

// Activity 10: JavaScript Date Object

const currentDate = new Date();
const specificDate = new Date(2026, 0, 15, 10, 30);

// Read date and time components.
const year = currentDate.getFullYear();
const month = currentDate.getMonth() + 1;
const day = currentDate.getDate();
const weekday = currentDate.getDay();
const hours = currentDate.getHours();
const minutes = currentDate.getMinutes();
const seconds = currentDate.getSeconds();

// Format date and time for display.
const formattedDate = currentDate.toLocaleDateString(undefined, {
  weekday: "long",
  year: "numeric",
  month: "long",
  day: "numeric",
});

const formattedTime = currentDate.toLocaleTimeString(undefined, {
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
});

// Update the webpage.
const dateElement = document.querySelector("#current-date");
const timeElement = document.querySelector("#current-time");

if (dateElement && timeElement) {
  dateElement.textContent = formattedDate;
  timeElement.textContent = formattedTime;
}

// Get timestamp and compare dates.
const timestamp = currentDate.getTime();
const isSpecificDateInFuture = specificDate.getTime() > currentDate.getTime();

console.log(
  "%c ACTIVITY 10 | DATE OBJECT ",
  "background: #5556d8; color: #fff; font-size: 14px; font-weight: bold; padding: 7px 10px; border-radius: 5px;",
);

console.log(
  "\n%c1. Current Date and Time",
  "color: #168b68; font-weight: bold;",
);
console.log("Date:", formattedDate);
console.log("Time:", formattedTime);

console.log("\n%c2. Date Components", "color: #168b68; font-weight: bold;");
console.table({
  Year: year,
  Month: month,
  "Day of Month": day,
  "Day of Week": weekday,
  Hours: hours,
  Minutes: minutes,
  Seconds: seconds,
});

console.log("\n%c3. Specific Date", "color: #168b68; font-weight: bold;");
console.log("Created Date:", specificDate.toString());

console.log("\n%c4. Timestamp", "color: #168b68; font-weight: bold;");
console.log(timestamp);

console.log("\n%c5. Date Comparison", "color: #168b68; font-weight: bold;");
console.log("Is the specific date in the future?", isSpecificDateInFuture);

console.log("\n%c6. ISO Date Format", "color: #168b68; font-weight: bold;");
console.log(currentDate.toISOString());

console.log(
  "\n%c END OF OUTPUT ",
  "background: #20283b; color: #fff; font-weight: bold; padding: 5px 9px;",
);
