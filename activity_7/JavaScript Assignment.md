# JavaScript

## Assignment 1

**Subject:** JavaScript  
**Topic:** Introduction to JavaScript and Web Development  

---

## 1. What is JavaScript?

JavaScript is a high-level programming and scripting language mainly used to make websites interactive and dynamic. HTML provides the structure of a webpage, CSS controls its appearance, and JavaScript adds behaviour. For example, JavaScript can respond when a user clicks a button, validate a form, display a message, update page content, or create animations.

JavaScript usually runs in the web browser, where it can work with the Document Object Model (DOM) to change webpage content. It can also run outside the browser through Node.js, which allows developers to build server-side applications and APIs. This makes JavaScript useful for both frontend and backend development.

## 2. How do you include JavaScript in an HTML file?

JavaScript can be included in an HTML file in two common ways: internal JavaScript and external JavaScript.

### A. Internal JavaScript

In this method, JavaScript code is written directly inside the HTML file using the `<script>` tag. It is suitable for small examples or short scripts.

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Internal JavaScript</title>
</head>
<body>
  <h1>My First Page</h1>

  <script>
    console.log("Hello, JavaScript!");
  </script>
</body>
</html>
```

### B. External JavaScript

In this method, JavaScript is written in a separate file with the .js extension. The HTML file connects to it by using the src attribute of the <script> tag. This keeps HTML and JavaScript separate, makes the code easier to manage, and allows the same script to be reused on different pages.

```html
HTML file (index.html):
<script src="script.js"></script>

JavaScript file (script.js):
console.log("Hello, JavaScript!");
```

For a simple external script, I can place the script tag just before the closing `</body>` tag so the page elements are parsed before the script runs. Another common option is to use defer when loading an external script from the <head> section.

## 3. What is console.log() used for?

The console.log() method displays a message or value in the browser's developer console. Developers commonly use it to test code, inspect variable values, and find problems while debugging a program. It does not normally display the message on the webpage itself.

I can open the browser's Developer Tools, select the Console tab, and view the output. In Chrome, I can usually open Developer Tools by pressing F12 or Ctrl + Shift + I.

## 4. Write a JavaScript script to print "Hello, JavaScript!" in the console.

The following JavaScript statement prints the required message in the browser console:

```javascript
console.log("Hello, JavaScript!");
```

When I run this statement, the console displays:

> Hello, JavaScript!

## 5. What is an alert box in JavaScript?

An alert box is a small popup dialog displayed by the browser to show a message to the user. JavaScript creates it by using the built-in alert() function. The user must usually press the OK button to close it before continuing to interact with the page.

An alert box is useful for simple messages or demonstrations. However, it can interrupt the user's work, so it should not be used for every notification.

## 6. Write a script to display an alert box with the message "Welcome to JavaScript!".

I can use the alert() function and place the required message inside quotation marks:

```javascript
alert("Welcome to JavaScript!");
```

When this statement runs in a browser, a popup appears with the message:

> Welcome to JavaScript!

## 7. Name some popular JavaScript frameworks and their uses.

JavaScript has a large ecosystem of libraries, frameworks, and runtime tools. They help developers build user interfaces, complete web applications, and server-side services. Some popular examples are:

- React: A JavaScript library used to build user interfaces from reusable components. It is commonly used for interactive websites and single-page applications.
- Vue.js: A progressive JavaScript framework used to build user interfaces. It is known for its approachable syntax and reactive, component-based development model.
- Angular: A web application framework maintained by Google. It provides a structured set of tools for building large and complex applications.
- Express.js: A lightweight web framework for Node.js. It is used to create web servers, routes, and backend APIs.
- Next.js: A React framework used to build full-stack web applications. It provides features such as routing, server rendering, and static generation.
- jQuery: A JavaScript library that simplifies tasks such as DOM manipulation, event handling, and working with browser differences.
A useful distinction is that a library gives developers tools they call when needed, while a framework provides a structure that guides how an application is built. React is generally described as a library, Vue and Angular as frameworks, and jQuery as a library. Node.js is a JavaScript runtime environment, not a framework. Express.js is a framework that runs on Node.js.

## 8. What is the MERN stack?

MERN is a full-stack web development technology stack made up of four technologies. It allows developers to use JavaScript for much of the application, from the user interface to the server-side logic.

- M: MongoDB. A NoSQL database used to store application data in flexible, document-based records.
- E: Express.js. A backend web framework used with Node.js to handle routes, requests, responses, and APIs.
- R: React.js. A frontend JavaScript library used to build interactive user interfaces with reusable components.
- N: Node.js. A JavaScript runtime environment that allows JavaScript code to run on the server.
These technologies work together in a typical MERN application. React displays the interface to the user. It can send requests to an Express application running on Node.js. The backend processes those requests and communicates with MongoDB to store or retrieve data. The result is then sent back to the frontend.

The main advantage of MERN is that developers can use JavaScript across the frontend and backend. This can make development more consistent and reduce the need to switch between different programming languages.

## 9. Compare JavaScript and PHP.

JavaScript and PHP are both widely used programming languages in web development, but they are commonly used in different parts of a web application. JavaScript is widely used in browsers for frontend interactivity and can also run on servers through Node.js. PHP is mainly used for server-side web development and can be embedded in HTML to generate dynamic webpages.

| Comparison | JavaScript | PHP |
| --- | --- | --- |
| Main use | Frontend interactivity and server-side development with Node.js. | Primarily server-side web development. |
| Where it runs | In web browsers and server environments such as Node.js. | On a server with a PHP runtime. It can also run from the command line. |
| Browser interaction | Can directly interact with webpage elements through browser APIs and the DOM. | Usually generates a response on the server. Browser-side interaction normally uses JavaScript. |
| Syntax example | console.log("Hello"); | echo "Hello"; |
| Typical applications | Interactive interfaces, browser applications, APIs, and real-time applications. | Dynamic webpages, server-rendered websites, APIs, and content management systems. |
| Typing | Dynamically typed. | Dynamically typed. |

Example of JavaScript:

```javascript
console.log("Hello from JavaScript!");
```

Example of PHP:

```html
<?php
echo "Hello from PHP!";
?>
```

In simple terms, JavaScript is the common choice when I need interactive behaviour in the browser, while PHP is commonly used when I need server-side processing and dynamically generated webpages. Both can be used to build the backend of a website, and the best choice depends on the project requirements, available tools, and developer experience.

## References

The instructor's PowerPoint presentation was the primary course reference. I also used the following official documentation to check definitions and technical details:

- Instructor's class presentation. JavaScript, PowerPoint slides provided for Assignment 1. Used as the primary reference for the course topics and examples.
- [MDN Web Docs, What is JavaScript?](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/What_is_JavaScript)
- [MDN Web Docs, Introduction to JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Introduction)
- [MDN Web Docs, Adding JavaScript to a web page](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/What_is_JavaScript#how_do_you_add_javascript_to_your_page)
- [React Documentation, Quick Start](https://react.dev/learn)
- [Vue.js Documentation, Introduction](https://vuejs.org/guide/introduction)
- [Angular Documentation, Overview](https://angular.dev/overview)
- [Node.js Documentation, Introduction](https://nodejs.org/en/learn/getting-started/introduction-to-nodejs)
- [Express.js Documentation](https://expressjs.com/)
- [MongoDB, MERN Stack Explained](https://www.mongodb.com/resources/languages/mern-stack)
- [PHP Manual, General Information](https://www.php.net/general)

