# Assignment 1 Notes

## 1. What is the DOM?
The Document Object Model is the browser's tree of objects built from HTML. JavaScript reads and changes this tree, and the browser updates the screen.

**Why use it:** it turns a static page into an interactive one.

| Task | API | Used in |
|---|---|---|
| Select | `getElementById` | `$()` helper |
| Listen | `addEventListener`, `onclick` | all buttons |
| Change text | `textContent` | time displays |
| Change style | `classList.toggle`, `style` | bulb, ring |
| Accessibility | `setAttribute` | `aria-pressed` |

## 2. Bulb with a single button
`classList.toggle("on")` adds or removes the class and returns `true` when added. That one value drives the button label, status text and `aria-pressed`. CSS owns the appearance; JavaScript only owns the state.

## 3. Stopwatch
- `setInterval(fn, ms)` schedules repeated calls and returns an ID.
- `clearInterval(id)` stops them.
- Intervals can be delayed or throttled in background tabs, so counting ticks drifts. The app measures real time with `performance.now()` and uses the interval only to redraw.
- State: `elapsed` (saved time), `startedAt`, `timer`.
- Start is disabled while running, which prevents duplicate intervals.

## 4. Digital clock with setInterval
`new Date()` gives the current time, `toLocaleTimeString` formats it, and `setInterval(tick, 1000)` refreshes it. `tick()` is also called once at load so the screen is not blank for the first second.

`setTimeout` runs once; `setInterval` repeats until cleared.

## 5. The event loop

### What it is
JavaScript runs on a single thread with one call stack. The event loop lets it handle timers, clicks and network replies without blocking.

### Parts
- **Call stack:** functions currently running.
- **Web APIs:** browser features that wait in the background (timers, fetch, DOM events).
- **Microtask queue:** promise callbacks, `queueMicrotask`.
- **Task (macrotask) queue:** `setTimeout`, `setInterval`, user events.

### Cycle
1. Run all synchronous code until the stack is empty.
2. Run every microtask.
3. The browser may repaint.
4. Take one task from the task queue, then go to step 2.

### Example
```js
console.log("A");
setTimeout(() => console.log("B"), 0);
Promise.resolve().then(() => console.log("C"));
console.log("D");
// Output: A D C B
```
`A` and `D` are synchronous. `C` is a microtask, so it runs before the timer task `B`, even with a 0 ms delay.

### Why it matters
A long loop blocks the stack, so clicks and repaints freeze. In this project, the clock and stopwatch callbacks are short, so all three panels stay responsive together.
