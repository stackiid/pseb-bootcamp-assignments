---
title: "Assignment 2 - React JS Fundamentals"
---

# 1. Node.js, npm, import and export

**Node.js** is a runtime that runs JavaScript outside the browser, built on Chrome's V8 engine. React tools such as Vite run on it.

**npm** (Node Package Manager) is installed with Node.js. It downloads libraries, records them in `package.json`, and runs project scripts.

```bash
npm init -y          # create package.json
npm install axios    # add a dependency
npm run dev          # run a script
```

**export** makes code available from a file; **import** brings it into another file. This keeps code modular and reusable.

| Type | Export | Import |
|---|---|---|
| Named (many per file) | `export const add = ...` | `import { add } from "./math"` |
| Default (one per file) | `export default App` | `import App from "./App"` |
| Namespace | named exports | `import * as math from "./math"` |
| Dynamic (on demand) | any | `await import("./math")` |

These are **ES Modules**. Node.js also supports the older **CommonJS** system: `require()` and `module.exports`.

# 2. Components

A component is a reusable, independent piece of UI. In modern React it is a JavaScript function that returns JSX.

```jsx
function Greeting({ name }) {
  return <h1>Hello, {name}</h1>;
}
export default Greeting;

// Usage
<Greeting name="Ali" />
```

To create one: make a file such as `Greeting.jsx`, write a function with a capitalized name, return JSX, export it, then import and use it. Class components also exist, but function components are preferred.

## Component compared with a JavaScript function

| Point | JavaScript function | React component |
|---|---|---|
| Name | Usually camelCase | Must be PascalCase |
| Input | Any arguments | One `props` object |
| Returns | Any value | UI: JSX, text, or `null` |
| Called by | Your code: `add(1, 2)` | React, via `<Greeting />` |
| State and Hooks | No | Yes |
| Runs again | Only when called | When React re-renders it |

# 3. Creating an app with Vite

Vite is a fast build tool with a development server and instant updates (Hot Module Replacement). Install a current Node.js LTS release first.

```bash
npm create vite@latest my-react-app -- --template react
cd my-react-app
npm install
npm run dev
```

Open the local address shown in the terminal, normally `http://localhost:5173`. Use `npm run build` to create the production files in `dist/`.

| File | Purpose |
|---|---|
| `index.html` | Single HTML page containing `<div id="root">` |
| `src/main.jsx` | Entry point that renders React into `root` |
| `src/App.jsx` | Root component |
| `package.json` | Dependencies and scripts |
| `vite.config.js` | Vite settings |

# 4. Flow of a React app

1. The browser loads `index.html`.
2. The page loads `src/main.jsx` as a module.
3. `createRoot` connects React to the `root` element.
4. `<App />` renders, followed by its child components.
5. React builds a description of the UI (the virtual DOM) and creates the real DOM.
6. A user action calls an event handler, which updates **state**.
7. React re-renders the affected components, compares the new result with the previous one, and updates only what changed.

```text
index.html -> main.jsx -> App.jsx -> child components -> DOM
                             ^                            |
                             +---- state update <- event -+
```

Data flows one way: parents pass **props** down, and children report changes by calling functions received as props.
