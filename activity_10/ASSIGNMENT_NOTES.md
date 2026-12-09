# Activity 10: JavaScript Date Object

## 1. What is the Date object?

The JavaScript `Date` object is a built-in object used to work with dates and times. It allows a program to create date values, retrieve date and time components, compare dates, calculate time differences, and format dates for users.

JavaScript represents a date internally as a timestamp. A timestamp is the number of milliseconds that have passed since 1 January 1970 at 00:00:00 UTC. This starting point is known as the Unix epoch.

## 2. Basic syntax

The most common syntax creates a Date object for the current date and time:

```javascript
const currentDate = new Date();
```

The `new` keyword creates a new Date object. The Date constructor can also receive values for a specific date and time.

```javascript
const customDate = new Date(2026, 0, 15, 10, 30);
```

The arguments represent year, month index, day, hours, and minutes. The month index is zero-based. Therefore, `0` means January and `11` means December.

Other useful constructor forms include:

```javascript
new Date(); // Current date and time
new Date(milliseconds); // Date from a timestamp
new Date("2026-01-15T10:30:00"); // Date from a date-time string
new Date(2026, 0, 15); // Specific local date
```

## 3. Common Date methods

| Method                 | Purpose                                                    |
| ---------------------- | ---------------------------------------------------------- |
| `getFullYear()`        | Returns the four-digit year.                               |
| `getMonth()`           | Returns the month index from 0 to 11.                      |
| `getDate()`            | Returns the day of the month from 1 to 31.                 |
| `getDay()`             | Returns the weekday index from 0 (Sunday) to 6 (Saturday). |
| `getHours()`           | Returns the hour from 0 to 23.                             |
| `getMinutes()`         | Returns the minutes from 0 to 59.                          |
| `getSeconds()`         | Returns the seconds from 0 to 59.                          |
| `getTime()`            | Returns the timestamp in milliseconds.                     |
| `toDateString()`       | Converts the date portion to a readable string.            |
| `toLocaleDateString()` | Formats the date according to a locale.                    |
| `toLocaleTimeString()` | Formats the time according to a locale.                    |
| `toISOString()`        | Returns a standardized UTC date-time string.               |

Example:

```javascript
const today = new Date();

console.log(today.getFullYear());
console.log(today.getMonth() + 1);
console.log(today.getDate());
console.log(today.toLocaleDateString());
```

The month value has `+ 1` because `getMonth()` starts counting from zero.

## 4. Why do we use the Date object?

The Date object helps applications work with real-world time. Common uses include:

1. **Displaying the current date and time:** Websites can show the current date, time, or the last time a record was updated.
2. **Managing appointments and schedules:** Booking systems can store appointment dates and times.
3. **Handling deadlines:** Applications can check whether a submission date or payment deadline has passed.
4. **Comparing dates:** Programs can determine which of two dates comes first by comparing their timestamps.
5. **Calculating time differences:** A program can calculate the time between two date values using their timestamps.
6. **Creating activity records:** Applications can record when a user creates, edits, or submits information.
7. **Building calendars and reminders:** Date values support calendar views, event scheduling, and reminder features.

## 5. Practical examples

### Example A: Display the current date

```javascript
const today = new Date();

const readableDate = today.toLocaleDateString();

console.log("Today's date:", readableDate);
```

### Example B: Get the current year

```javascript
const today = new Date();

const currentYear = today.getFullYear();

console.log("Current year:", currentYear);
```

### Example C: Compare two dates

```javascript
const today = new Date();
const deadline = new Date("2027-01-01");

if (today < deadline) {
  console.log("The deadline is still ahead.");
} else {
  console.log("The deadline has arrived or passed.");
}
```

### Example D: Calculate the difference between two dates

```javascript
const startDate = new Date("2026-01-01");
const endDate = new Date("2026-01-10");

const differenceInMilliseconds = endDate.getTime() - startDate.getTime();
const millisecondsPerDay = 1000 * 60 * 60 * 24;
const differenceInDays = differenceInMilliseconds / millisecondsPerDay;

console.log("Difference in days:", differenceInDays);
```

This example calculates the difference in elapsed 24-hour periods. For applications that depend on local calendar days, daylight-saving changes and time zones may require additional care.

## 6. Important points to remember

- `new Date()` creates a Date object for the current date and time.
- JavaScript months are zero-based when using `getMonth()` and the numeric Date constructor.
- `getDate()` returns the day of the month. `getDay()` returns the day of the week.
- `getTime()` returns a timestamp in milliseconds.
- Date objects represent a point in time. Local getter methods display components in the computer's local time zone.
- UTC methods, such as `getUTCFullYear()`, read date components using Coordinated Universal Time.
- Use `toLocaleDateString()` and `toLocaleTimeString()` when a readable, locale-sensitive display is needed.
- Date parsing can depend on the input format. ISO-style date strings are generally the clearest choice for exchanging date values.

## 7. Conclusion

The JavaScript Date object is used whenever a program needs to create, display, compare, or calculate dates and times. It is an important part of web development because many applications depend on schedules, deadlines, bookings, timestamps, and time-based records.

**Assignment summary:** The Date object provides built-in functionality for handling dates and times in JavaScript. We use it to make applications time-aware and to manage date-related tasks accurately.

## 8. How to view the practical output

Open `index.html` in a browser. Then open Developer Tools with `F12` or `Ctrl + Shift + J` and select the **Console** tab. The `scripts/script.js` file prints a formatted explanation, syntax examples, current date components, a timestamp, and practical reasons for using the Date object.
