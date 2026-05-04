/* ============================================
   COMPLETE JAVASCRIPT COURSE - LESSON DATA
   All course content, quizzes, and projects
   ============================================ */

const COURSE_DATA = {
  levels: [
    {
      id: "beginner",
      title: "Beginner Level",
      lessons: [
        {
          id: "intro",
          title: "Introduction to JavaScript",
          content: `
<h2>What is JavaScript?</h2>
<p>JavaScript is the <strong>most popular programming language</strong> in the world. It is used to make websites interactive, build mobile apps, create games, and even run servers. Every modern website uses JavaScript!</p>

<p>JavaScript was created in <strong>1995 by Brendan Eich</strong> in just 10 days. Despite its simple beginnings, it has grown into one of the most powerful and versatile languages.</p>

<div class="info-box">
  <div class="info-title">Did You Know?</div>
  JavaScript has nothing to do with Java! They are completely different languages. The name was chosen for marketing reasons.
</div>

<h2>Why Learn JavaScript?</h2>
<ul>
  <li><strong>It runs everywhere</strong> &mdash; browsers, servers, phones, robots</li>
  <li><strong>Easy to start</strong> &mdash; you only need a browser to begin</li>
  <li><strong>High demand</strong> &mdash; one of the most in-demand skills for jobs</li>
  <li><strong>Huge community</strong> &mdash; millions of developers and resources</li>
</ul>

<h2>Your First JavaScript Code</h2>
<p>Let's write our very first line of JavaScript! We'll use <code>console.log()</code> to print a message.</p>

<div class="code-block" data-lang="javascript">
  <div class="code-block-header">
    <span class="code-block-title">JavaScript</span>
    <div class="code-block-actions">
      <button class="copy-btn" onclick="copyCode(this)">Copy</button>
      <button class="run-btn" onclick="runCode(this)">Run &#9654;</button>
    </div>
  </div>
  <pre><code>// This is a comment - the computer ignores it
console.log("Hello, World!");
console.log("Welcome to JavaScript!");
console.log("Let's start learning!");</code></pre>
  <div class="output-box"></div>
</div>

<h2>Where to Write JavaScript</h2>
<p>There are three main ways to include JavaScript in a web page:</p>

<h3>1. Inline (inside HTML)</h3>
<div class="code-block" data-lang="html">
  <div class="code-block-header">
    <span class="code-block-title">HTML</span>
    <div class="code-block-actions">
      <button class="copy-btn" onclick="copyCode(this)">Copy</button>
    </div>
  </div>
  <pre><code>&lt;button onclick="alert('Hello!')"&gt;Click Me&lt;/button&gt;</code></pre>
</div>

<h3>2. Internal (inside a script tag)</h3>
<div class="code-block" data-lang="html">
  <div class="code-block-header">
    <span class="code-block-title">HTML</span>
    <div class="code-block-actions">
      <button class="copy-btn" onclick="copyCode(this)">Copy</button>
    </div>
  </div>
  <pre><code>&lt;script&gt;
  console.log("This runs when the page loads");
&lt;/script&gt;</code></pre>
</div>

<h3>3. External (separate .js file) - Recommended!</h3>
<div class="code-block" data-lang="html">
  <div class="code-block-header">
    <span class="code-block-title">HTML</span>
    <div class="code-block-actions">
      <button class="copy-btn" onclick="copyCode(this)">Copy</button>
    </div>
  </div>
  <pre><code>&lt;script src="app.js"&gt;&lt;/script&gt;</code></pre>
</div>

<div class="exercise-box">
  <div class="exercise-title">&#128170; Practice Exercise</div>
  <p>Try these challenges on your own:</p>
  <ol>
    <li>Open your browser's Developer Tools (press <code>F12</code>)</li>
    <li>Go to the Console tab</li>
    <li>Type <code>console.log("My name is [your name]")</code> and press Enter</li>
    <li>Try <code>alert("JavaScript is awesome!")</code></li>
    <li>Try some math: <code>console.log(10 + 20)</code></li>
  </ol>
</div>
          `
        },
        {
          id: "variables",
          title: "Variables (var, let, const)",
          content: `
<h2>What Are Variables?</h2>
<p>Think of a variable as a <strong>labeled box</strong> where you store information. You give it a name and put a value inside. Later, you can use the name to get the value back.</p>

<h2>Three Ways to Declare Variables</h2>
<p>JavaScript gives you three keywords to create variables:</p>

<h3>1. <code>let</code> - Use this most of the time</h3>
<p><code>let</code> creates a variable that you can <strong>change later</strong>. It's the modern and recommended way.</p>
<div class="code-block" data-lang="javascript">
  <div class="code-block-header">
    <span class="code-block-title">JavaScript</span>
    <div class="code-block-actions">
      <button class="copy-btn" onclick="copyCode(this)">Copy</button>
      <button class="run-btn" onclick="runCode(this)">Run &#9654;</button>
    </div>
  </div>
  <pre><code>let name = "Ali";
console.log(name);  // Ali

name = "Sara";  // We can change it!
console.log(name);  // Sara

let age = 25;
age = 26;  // Updated!
console.log("Age:", age);</code></pre>
  <div class="output-box"></div>
</div>

<h3>2. <code>const</code> - For values that never change</h3>
<p><code>const</code> creates a <strong>constant</strong>. Once you set a value, you can't change it.</p>
<div class="code-block" data-lang="javascript">
  <div class="code-block-header">
    <span class="code-block-title">JavaScript</span>
    <div class="code-block-actions">
      <button class="copy-btn" onclick="copyCode(this)">Copy</button>
      <button class="run-btn" onclick="runCode(this)">Run &#9654;</button>
    </div>
  </div>
  <pre><code>const PI = 3.14159;
console.log("PI is:", PI);

const COUNTRY = "Pakistan";
console.log("Country:", COUNTRY);

// This would cause an error:
// PI = 3.14;  // TypeError!</code></pre>
  <div class="output-box"></div>
</div>

<h3>3. <code>var</code> - The old way (avoid using it)</h3>
<p><code>var</code> is the original way to create variables. It still works, but <code>let</code> and <code>const</code> are better because they have fewer surprises.</p>
<div class="code-block" data-lang="javascript">
  <div class="code-block-header">
    <span class="code-block-title">JavaScript</span>
    <div class="code-block-actions">
      <button class="copy-btn" onclick="copyCode(this)">Copy</button>
      <button class="run-btn" onclick="runCode(this)">Run &#9654;</button>
    </div>
  </div>
  <pre><code>var message = "Hello from var!";
console.log(message);

// var has function scope, not block scope
// This can cause unexpected bugs</code></pre>
  <div class="output-box"></div>
</div>

<h2>Variable Naming Rules</h2>
<ul>
  <li>Can contain letters, numbers, <code>_</code> and <code>$</code></li>
  <li>Must start with a letter, <code>_</code>, or <code>$</code> (not a number)</li>
  <li>Are case-sensitive (<code>name</code> and <code>Name</code> are different)</li>
  <li>Cannot use reserved words (<code>let</code>, <code>if</code>, <code>for</code>, etc.)</li>
</ul>

<div class="code-block" data-lang="javascript">
  <div class="code-block-header">
    <span class="code-block-title">JavaScript</span>
    <div class="code-block-actions">
      <button class="copy-btn" onclick="copyCode(this)">Copy</button>
      <button class="run-btn" onclick="runCode(this)">Run &#9654;</button>
    </div>
  </div>
  <pre><code>// Good variable names (camelCase is standard)
let firstName = "Ahmad";
let userAge = 20;
let isStudent = true;
let totalPrice = 99.99;

console.log(firstName, "is", userAge, "years old");
console.log("Is student?", isStudent);
console.log("Total:", totalPrice);</code></pre>
  <div class="output-box"></div>
</div>

<div class="info-box">
  <div class="info-title">Best Practice</div>
  Use <code>const</code> by default. Only use <code>let</code> when you know the value will change. Avoid <code>var</code> in modern code.
</div>

<div class="exercise-box">
  <div class="exercise-title">&#128170; Practice Exercise</div>
  <ol>
    <li>Create a <code>const</code> variable for your birth year</li>
    <li>Create a <code>let</code> variable for your favorite color</li>
    <li>Print both values using <code>console.log()</code></li>
    <li>Change the color variable to a different color and print again</li>
    <li>Try to change the birth year &mdash; what happens?</li>
  </ol>
</div>
          `
        },
        {
          id: "datatypes",
          title: "Data Types",
          content: `
<h2>What Are Data Types?</h2>
<p>Every value in JavaScript has a <strong>type</strong>. Just like in real life, numbers are different from text, and true/false is different from a list of items.</p>

<h2>Primitive Data Types</h2>

<h3>1. String - Text</h3>
<p>Strings are text wrapped in quotes. You can use single quotes, double quotes, or backticks.</p>
<div class="code-block" data-lang="javascript">
  <div class="code-block-header">
    <span class="code-block-title">JavaScript</span>
    <div class="code-block-actions">
      <button class="copy-btn" onclick="copyCode(this)">Copy</button>
      <button class="run-btn" onclick="runCode(this)">Run &#9654;</button>
    </div>
  </div>
  <pre><code>let name = "JavaScript";
let greeting = 'Hello!';
let message = \`Welcome to \${name}\`;  // Template literal

console.log(name);
console.log(greeting);
console.log(message);
console.log("Length:", name.length);
console.log("Uppercase:", name.toUpperCase());</code></pre>
  <div class="output-box"></div>
</div>

<h3>2. Number</h3>
<p>JavaScript uses one type for all numbers &mdash; integers and decimals.</p>
<div class="code-block" data-lang="javascript">
  <div class="code-block-header">
    <span class="code-block-title">JavaScript</span>
    <div class="code-block-actions">
      <button class="copy-btn" onclick="copyCode(this)">Copy</button>
      <button class="run-btn" onclick="runCode(this)">Run &#9654;</button>
    </div>
  </div>
  <pre><code>let age = 25;
let price = 19.99;
let negative = -10;

console.log(age, typeof age);
console.log(price, typeof price);
console.log("Sum:", age + price);
console.log("Special:", Infinity, -Infinity, NaN);</code></pre>
  <div class="output-box"></div>
</div>

<h3>3. Boolean - True or False</h3>
<div class="code-block" data-lang="javascript">
  <div class="code-block-header">
    <span class="code-block-title">JavaScript</span>
    <div class="code-block-actions">
      <button class="copy-btn" onclick="copyCode(this)">Copy</button>
      <button class="run-btn" onclick="runCode(this)">Run &#9654;</button>
    </div>
  </div>
  <pre><code>let isRaining = true;
let isSunny = false;

console.log("Is it raining?", isRaining);
console.log("Is it sunny?", isSunny);
console.log("Type:", typeof isRaining);

// Comparison results are booleans
console.log("5 > 3:", 5 > 3);     // true
console.log("2 > 10:", 2 > 10);   // false</code></pre>
  <div class="output-box"></div>
</div>

<h3>4. Undefined and Null</h3>
<div class="code-block" data-lang="javascript">
  <div class="code-block-header">
    <span class="code-block-title">JavaScript</span>
    <div class="code-block-actions">
      <button class="copy-btn" onclick="copyCode(this)">Copy</button>
      <button class="run-btn" onclick="runCode(this)">Run &#9654;</button>
    </div>
  </div>
  <pre><code>// undefined - variable declared but no value assigned
let x;
console.log(x);           // undefined
console.log(typeof x);    // "undefined"

// null - intentionally empty value
let y = null;
console.log(y);           // null
console.log(typeof y);    // "object" (this is a known JS quirk!)</code></pre>
  <div class="output-box"></div>
</div>

<h2>Checking Types with <code>typeof</code></h2>
<div class="code-block" data-lang="javascript">
  <div class="code-block-header">
    <span class="code-block-title">JavaScript</span>
    <div class="code-block-actions">
      <button class="copy-btn" onclick="copyCode(this)">Copy</button>
      <button class="run-btn" onclick="runCode(this)">Run &#9654;</button>
    </div>
  </div>
  <pre><code>console.log(typeof "Hello");    // "string"
console.log(typeof 42);         // "number"
console.log(typeof true);       // "boolean"
console.log(typeof undefined);  // "undefined"
console.log(typeof null);       // "object"
console.log(typeof {});         // "object"
console.log(typeof []);         // "object"</code></pre>
  <div class="output-box"></div>
</div>

<h2>Type Conversion</h2>
<div class="code-block" data-lang="javascript">
  <div class="code-block-header">
    <span class="code-block-title">JavaScript</span>
    <div class="code-block-actions">
      <button class="copy-btn" onclick="copyCode(this)">Copy</button>
      <button class="run-btn" onclick="runCode(this)">Run &#9654;</button>
    </div>
  </div>
  <pre><code>// String to Number
let str = "42";
let num = Number(str);
console.log(num, typeof num);  // 42 "number"

// Number to String
let n = 100;
let s = String(n);
console.log(s, typeof s);  // "100" "string"

// Boolean conversions
console.log(Boolean(0));       // false
console.log(Boolean(""));      // false
console.log(Boolean("hello")); // true
console.log(Boolean(42));      // true</code></pre>
  <div class="output-box"></div>
</div>

<div class="exercise-box">
  <div class="exercise-title">&#128170; Practice Exercise</div>
  <ol>
    <li>Create variables of each type (string, number, boolean)</li>
    <li>Use <code>typeof</code> to check each type</li>
    <li>Convert the string <code>"123"</code> to a number and add 10 to it</li>
    <li>What is <code>typeof NaN</code>? Try it!</li>
  </ol>
</div>
          `
        },
        {
          id: "operators",
          title: "Operators",
          content: `
<h2>What Are Operators?</h2>
<p>Operators are symbols that perform operations on values. Think of them as the <strong>verbs</strong> of programming &mdash; they make things happen!</p>

<h2>Arithmetic Operators</h2>
<div class="code-block" data-lang="javascript">
  <div class="code-block-header">
    <span class="code-block-title">JavaScript</span>
    <div class="code-block-actions">
      <button class="copy-btn" onclick="copyCode(this)">Copy</button>
      <button class="run-btn" onclick="runCode(this)">Run &#9654;</button>
    </div>
  </div>
  <pre><code>let a = 10;
let b = 3;

console.log("Addition:", a + b);        // 13
console.log("Subtraction:", a - b);     // 7
console.log("Multiplication:", a * b);  // 30
console.log("Division:", a / b);        // 3.333...
console.log("Remainder:", a % b);       // 1
console.log("Power:", a ** b);          // 1000</code></pre>
  <div class="output-box"></div>
</div>

<h2>Assignment Operators</h2>
<div class="code-block" data-lang="javascript">
  <div class="code-block-header">
    <span class="code-block-title">JavaScript</span>
    <div class="code-block-actions">
      <button class="copy-btn" onclick="copyCode(this)">Copy</button>
      <button class="run-btn" onclick="runCode(this)">Run &#9654;</button>
    </div>
  </div>
  <pre><code>let x = 10;
console.log("Start:", x);

x += 5;   // x = x + 5
console.log("After += 5:", x);   // 15

x -= 3;   // x = x - 3
console.log("After -= 3:", x);   // 12

x *= 2;   // x = x * 2
console.log("After *= 2:", x);   // 24

x /= 4;   // x = x / 4
console.log("After /= 4:", x);   // 6

x++;      // x = x + 1
console.log("After x++:", x);    // 7

x--;      // x = x - 1
console.log("After x--:", x);    // 6</code></pre>
  <div class="output-box"></div>
</div>

<h2>Comparison Operators</h2>
<div class="code-block" data-lang="javascript">
  <div class="code-block-header">
    <span class="code-block-title">JavaScript</span>
    <div class="code-block-actions">
      <button class="copy-btn" onclick="copyCode(this)">Copy</button>
      <button class="run-btn" onclick="runCode(this)">Run &#9654;</button>
    </div>
  </div>
  <pre><code>console.log(5 == "5");    // true  (loose equality - converts types)
console.log(5 === "5");   // false (strict equality - checks type too)
console.log(5 != "5");    // false
console.log(5 !== "5");   // true

console.log(10 > 5);     // true
console.log(10 < 5);     // false
console.log(10 >= 10);   // true
console.log(10 <= 9);    // false</code></pre>
  <div class="output-box"></div>
</div>

<div class="info-box">
  <div class="info-title">Important</div>
  Always use <code>===</code> (strict equality) instead of <code>==</code> (loose equality). Strict equality checks both value AND type, which prevents unexpected bugs.
</div>

<h2>Logical Operators</h2>
<div class="code-block" data-lang="javascript">
  <div class="code-block-header">
    <span class="code-block-title">JavaScript</span>
    <div class="code-block-actions">
      <button class="copy-btn" onclick="copyCode(this)">Copy</button>
      <button class="run-btn" onclick="runCode(this)">Run &#9654;</button>
    </div>
  </div>
  <pre><code>let age = 20;
let hasID = true;

// AND (&&) - both must be true
console.log("Can enter?", age >= 18 && hasID);  // true

// OR (||) - at least one must be true
let isWeekend = false;
let isHoliday = true;
console.log("Day off?", isWeekend || isHoliday);  // true

// NOT (!) - flips true to false and vice versa
console.log("Not raining:", !false);  // true
console.log("Not true:", !true);      // false</code></pre>
  <div class="output-box"></div>
</div>

<h2>String Concatenation</h2>
<div class="code-block" data-lang="javascript">
  <div class="code-block-header">
    <span class="code-block-title">JavaScript</span>
    <div class="code-block-actions">
      <button class="copy-btn" onclick="copyCode(this)">Copy</button>
      <button class="run-btn" onclick="runCode(this)">Run &#9654;</button>
    </div>
  </div>
  <pre><code>let firstName = "Muhammad";
let lastName = "Ali";

// Using + operator
let fullName = firstName + " " + lastName;
console.log(fullName);

// Using template literals (better!)
let greeting = \`Hello, \${firstName} \${lastName}! Welcome.\`;
console.log(greeting);

// Be careful with + and mixed types!
console.log("5" + 3);    // "53" (string concatenation)
console.log("5" - 3);    // 2   (converts to number)</code></pre>
  <div class="output-box"></div>
</div>

<div class="exercise-box">
  <div class="exercise-title">&#128170; Practice Exercise</div>
  <ol>
    <li>Calculate the area of a rectangle (length 15, width 8)</li>
    <li>Check if 17 is greater than 10 AND less than 20</li>
    <li>What is the result of <code>"10" + 5</code>? Why?</li>
    <li>Use the remainder operator to check if 15 is even or odd</li>
  </ol>
</div>
          `
        },
        {
          id: "conditionals",
          title: "Conditional Statements",
          content: `
<h2>Making Decisions in Code</h2>
<p>Conditional statements let your program <strong>make decisions</strong>. Just like in real life: "If it's raining, take an umbrella. Otherwise, wear sunglasses."</p>

<h2>if Statement</h2>
<div class="code-block" data-lang="javascript">
  <div class="code-block-header">
    <span class="code-block-title">JavaScript</span>
    <div class="code-block-actions">
      <button class="copy-btn" onclick="copyCode(this)">Copy</button>
      <button class="run-btn" onclick="runCode(this)">Run &#9654;</button>
    </div>
  </div>
  <pre><code>let temperature = 35;

if (temperature > 30) {
  console.log("It's hot outside! Stay hydrated.");
}

let age = 20;
if (age >= 18) {
  console.log("You are an adult.");
}</code></pre>
  <div class="output-box"></div>
</div>

<h2>if...else</h2>
<div class="code-block" data-lang="javascript">
  <div class="code-block-header">
    <span class="code-block-title">JavaScript</span>
    <div class="code-block-actions">
      <button class="copy-btn" onclick="copyCode(this)">Copy</button>
      <button class="run-btn" onclick="runCode(this)">Run &#9654;</button>
    </div>
  </div>
  <pre><code>let score = 75;

if (score >= 50) {
  console.log("You passed! Congratulations!");
} else {
  console.log("You failed. Try again!");
}

// Another example
let hour = 14;
if (hour < 12) {
  console.log("Good morning!");
} else {
  console.log("Good afternoon!");
}</code></pre>
  <div class="output-box"></div>
</div>

<h2>if...else if...else</h2>
<div class="code-block" data-lang="javascript">
  <div class="code-block-header">
    <span class="code-block-title">JavaScript</span>
    <div class="code-block-actions">
      <button class="copy-btn" onclick="copyCode(this)">Copy</button>
      <button class="run-btn" onclick="runCode(this)">Run &#9654;</button>
    </div>
  </div>
  <pre><code>let grade = 85;

if (grade >= 90) {
  console.log("Grade: A - Excellent!");
} else if (grade >= 80) {
  console.log("Grade: B - Very Good!");
} else if (grade >= 70) {
  console.log("Grade: C - Good");
} else if (grade >= 60) {
  console.log("Grade: D - Needs Improvement");
} else {
  console.log("Grade: F - Failed");
}</code></pre>
  <div class="output-box"></div>
</div>

<h2>Ternary Operator (Short if-else)</h2>
<div class="code-block" data-lang="javascript">
  <div class="code-block-header">
    <span class="code-block-title">JavaScript</span>
    <div class="code-block-actions">
      <button class="copy-btn" onclick="copyCode(this)">Copy</button>
      <button class="run-btn" onclick="runCode(this)">Run &#9654;</button>
    </div>
  </div>
  <pre><code>let age = 20;

// condition ? valueIfTrue : valueIfFalse
let status = age >= 18 ? "Adult" : "Minor";
console.log(status);  // "Adult"

// Useful for quick decisions
let time = 22;
let greeting = time < 18 ? "Good day!" : "Good evening!";
console.log(greeting);</code></pre>
  <div class="output-box"></div>
</div>

<h2>Switch Statement</h2>
<div class="code-block" data-lang="javascript">
  <div class="code-block-header">
    <span class="code-block-title">JavaScript</span>
    <div class="code-block-actions">
      <button class="copy-btn" onclick="copyCode(this)">Copy</button>
      <button class="run-btn" onclick="runCode(this)">Run &#9654;</button>
    </div>
  </div>
  <pre><code>let day = "Monday";

switch (day) {
  case "Monday":
    console.log("Start of the work week!");
    break;
  case "Friday":
    console.log("TGIF! Almost weekend!");
    break;
  case "Saturday":
  case "Sunday":
    console.log("Weekend! Time to relax.");
    break;
  default:
    console.log("It's a regular day.");
}</code></pre>
  <div class="output-box"></div>
</div>

<div class="exercise-box">
  <div class="exercise-title">&#128170; Practice Exercise</div>
  <ol>
    <li>Write code that checks if a number is positive, negative, or zero</li>
    <li>Create a grading system: A (90+), B (80+), C (70+), D (60+), F (below 60)</li>
    <li>Use a ternary to check if a number is even or odd</li>
    <li>Use a switch to print the name of a month based on a number (1-12)</li>
  </ol>
</div>
          `
        },
        {
          id: "loops",
          title: "Loops (for, while)",
          content: `
<h2>Why Use Loops?</h2>
<p>Loops let you <strong>repeat code</strong> without writing it multiple times. Instead of writing <code>console.log()</code> 100 times, you can use a loop!</p>

<h2>for Loop</h2>
<p>The most common loop. It has three parts: <strong>start</strong>, <strong>condition</strong>, and <strong>step</strong>.</p>
<div class="code-block" data-lang="javascript">
  <div class="code-block-header">
    <span class="code-block-title">JavaScript</span>
    <div class="code-block-actions">
      <button class="copy-btn" onclick="copyCode(this)">Copy</button>
      <button class="run-btn" onclick="runCode(this)">Run &#9654;</button>
    </div>
  </div>
  <pre><code>// Count from 1 to 5
for (let i = 1; i <= 5; i++) {
  console.log("Count:", i);
}

console.log("---");

// Count by 2s
for (let i = 0; i <= 10; i += 2) {
  console.log("Even:", i);
}</code></pre>
  <div class="output-box"></div>
</div>

<h2>while Loop</h2>
<p>Keeps running <strong>as long as the condition is true</strong>. Be careful &mdash; if you forget to update the condition, it loops forever!</p>
<div class="code-block" data-lang="javascript">
  <div class="code-block-header">
    <span class="code-block-title">JavaScript</span>
    <div class="code-block-actions">
      <button class="copy-btn" onclick="copyCode(this)">Copy</button>
      <button class="run-btn" onclick="runCode(this)">Run &#9654;</button>
    </div>
  </div>
  <pre><code>let count = 1;

while (count <= 5) {
  console.log("While count:", count);
  count++;  // Don't forget this!
}

console.log("Loop finished!");

// Countdown
let rocket = 5;
while (rocket > 0) {
  console.log(rocket + "...");
  rocket--;
}
console.log("Liftoff! 🚀");</code></pre>
  <div class="output-box"></div>
</div>

<h2>do...while Loop</h2>
<p>Runs the code <strong>at least once</strong>, then checks the condition.</p>
<div class="code-block" data-lang="javascript">
  <div class="code-block-header">
    <span class="code-block-title">JavaScript</span>
    <div class="code-block-actions">
      <button class="copy-btn" onclick="copyCode(this)">Copy</button>
      <button class="run-btn" onclick="runCode(this)">Run &#9654;</button>
    </div>
  </div>
  <pre><code>let num = 1;

do {
  console.log("Number:", num);
  num++;
} while (num <= 3);

// This runs at least once even if condition is false
let x = 100;
do {
  console.log("This runs once! x =", x);
} while (x < 10);</code></pre>
  <div class="output-box"></div>
</div>

<h2>Loop Control: break and continue</h2>
<div class="code-block" data-lang="javascript">
  <div class="code-block-header">
    <span class="code-block-title">JavaScript</span>
    <div class="code-block-actions">
      <button class="copy-btn" onclick="copyCode(this)">Copy</button>
      <button class="run-btn" onclick="runCode(this)">Run &#9654;</button>
    </div>
  </div>
  <pre><code>// break - stop the loop entirely
console.log("Finding first number > 5:");
for (let i = 1; i <= 10; i++) {
  if (i > 5) {
    console.log("Found it:", i);
    break;
  }
  console.log(i);
}

console.log("---");

// continue - skip current iteration
console.log("Odd numbers only:");
for (let i = 1; i <= 10; i++) {
  if (i % 2 === 0) continue;  // Skip even numbers
  console.log(i);
}</code></pre>
  <div class="output-box"></div>
</div>

<h2>Nested Loops</h2>
<div class="code-block" data-lang="javascript">
  <div class="code-block-header">
    <span class="code-block-title">JavaScript</span>
    <div class="code-block-actions">
      <button class="copy-btn" onclick="copyCode(this)">Copy</button>
      <button class="run-btn" onclick="runCode(this)">Run &#9654;</button>
    </div>
  </div>
  <pre><code>// Multiplication table (1-5)
for (let i = 1; i <= 5; i++) {
  let row = "";
  for (let j = 1; j <= 5; j++) {
    row += (i * j) + "\\t";
  }
  console.log(row);
}</code></pre>
  <div class="output-box"></div>
</div>

<div class="exercise-box">
  <div class="exercise-title">&#128170; Practice Exercise</div>
  <ol>
    <li>Print numbers from 10 to 1 (countdown)</li>
    <li>Calculate the sum of numbers from 1 to 100</li>
    <li>Print all even numbers between 1 and 20</li>
    <li>Use a loop to create a simple pattern: *, **, ***, ****, *****</li>
  </ol>
</div>
          `
        },
        {
          id: "functions",
          title: "Functions (Basic)",
          content: `
<h2>What Are Functions?</h2>
<p>A function is a <strong>reusable block of code</strong> that performs a specific task. Think of it as a recipe &mdash; you write it once and use it whenever you need it.</p>

<h2>Declaring a Function</h2>
<div class="code-block" data-lang="javascript">
  <div class="code-block-header">
    <span class="code-block-title">JavaScript</span>
    <div class="code-block-actions">
      <button class="copy-btn" onclick="copyCode(this)">Copy</button>
      <button class="run-btn" onclick="runCode(this)">Run &#9654;</button>
    </div>
  </div>
  <pre><code>// Declaring a function
function sayHello() {
  console.log("Hello, World!");
}

// Calling (using) the function
sayHello();
sayHello();  // You can call it as many times as you want!</code></pre>
  <div class="output-box"></div>
</div>

<h2>Functions with Parameters</h2>
<p>Parameters are <strong>inputs</strong> that you pass to a function to customize what it does.</p>
<div class="code-block" data-lang="javascript">
  <div class="code-block-header">
    <span class="code-block-title">JavaScript</span>
    <div class="code-block-actions">
      <button class="copy-btn" onclick="copyCode(this)">Copy</button>
      <button class="run-btn" onclick="runCode(this)">Run &#9654;</button>
    </div>
  </div>
  <pre><code>function greet(name) {
  console.log("Hello, " + name + "!");
}

greet("Ali");
greet("Sara");
greet("Ahmad");

// Multiple parameters
function add(a, b) {
  console.log(a + " + " + b + " = " + (a + b));
}

add(5, 3);
add(10, 20);</code></pre>
  <div class="output-box"></div>
</div>

<h2>Return Values</h2>
<p>Functions can <strong>send back a result</strong> using the <code>return</code> keyword.</p>
<div class="code-block" data-lang="javascript">
  <div class="code-block-header">
    <span class="code-block-title">JavaScript</span>
    <div class="code-block-actions">
      <button class="copy-btn" onclick="copyCode(this)">Copy</button>
      <button class="run-btn" onclick="runCode(this)">Run &#9654;</button>
    </div>
  </div>
  <pre><code>function multiply(a, b) {
  return a * b;
}

let result = multiply(4, 5);
console.log("4 x 5 =", result);  // 20

// Use it in expressions
let total = multiply(10, 3) + multiply(2, 7);
console.log("Total:", total);  // 44

// Check if a number is even
function isEven(num) {
  return num % 2 === 0;
}

console.log("4 is even?", isEven(4));   // true
console.log("7 is even?", isEven(7));   // false</code></pre>
  <div class="output-box"></div>
</div>

<h2>Default Parameters</h2>
<div class="code-block" data-lang="javascript">
  <div class="code-block-header">
    <span class="code-block-title">JavaScript</span>
    <div class="code-block-actions">
      <button class="copy-btn" onclick="copyCode(this)">Copy</button>
      <button class="run-btn" onclick="runCode(this)">Run &#9654;</button>
    </div>
  </div>
  <pre><code>function greet(name = "Friend") {
  console.log("Hello, " + name + "!");
}

greet("Ali");      // Hello, Ali!
greet();           // Hello, Friend!

function calculateTax(amount, rate = 0.1) {
  return amount * rate;
}

console.log("Tax:", calculateTax(100));       // 10 (uses default 10%)
console.log("Tax:", calculateTax(100, 0.2));  // 20 (uses 20%)</code></pre>
  <div class="output-box"></div>
</div>

<h2>Real-World Example</h2>
<div class="code-block" data-lang="javascript">
  <div class="code-block-header">
    <span class="code-block-title">JavaScript</span>
    <div class="code-block-actions">
      <button class="copy-btn" onclick="copyCode(this)">Copy</button>
      <button class="run-btn" onclick="runCode(this)">Run &#9654;</button>
    </div>
  </div>
  <pre><code>// Temperature converter
function celsiusToFahrenheit(celsius) {
  return (celsius * 9/5) + 32;
}

function fahrenheitToCelsius(fahrenheit) {
  return (fahrenheit - 32) * 5/9;
}

console.log("30°C =", celsiusToFahrenheit(30) + "°F");
console.log("86°F =", fahrenheitToCelsius(86).toFixed(1) + "°C");

// Calculate age
function calculateAge(birthYear) {
  let currentYear = new Date().getFullYear();
  return currentYear - birthYear;
}

console.log("Born in 2000, age:", calculateAge(2000));</code></pre>
  <div class="output-box"></div>
</div>

<div class="exercise-box">
  <div class="exercise-title">&#128170; Practice Exercise</div>
  <ol>
    <li>Write a function that takes a number and returns its square</li>
    <li>Write a function that checks if a number is positive, negative, or zero</li>
    <li>Write a function that takes two numbers and returns the larger one</li>
    <li>Write a function that converts kilometers to miles (1 km = 0.621 miles)</li>
  </ol>
</div>
          `
        }
      ],
      quiz: {
        title: "Beginner Level Quiz",
        questions: [
          {
            question: "Which keyword should you use to declare a variable that will never change?",
            options: ["var", "let", "const", "define"],
            correct: 2
          },
          {
            question: "What does typeof 42 return?",
            options: ['"integer"', '"number"', '"float"', '"digit"'],
            correct: 1
          },
          {
            question: "What is the result of 5 === '5'?",
            options: ["true", "false", "undefined", "error"],
            correct: 1
          },
          {
            question: "Which loop runs at least once even if the condition is false?",
            options: ["for", "while", "do...while", "forEach"],
            correct: 2
          },
          {
            question: "What does a function return if there is no return statement?",
            options: ["null", "0", "undefined", "false"],
            correct: 2
          },
          {
            question: "What is the output of: console.log('5' + 3)?",
            options: ["8", '"53"', "NaN", "Error"],
            correct: 1
          },
          {
            question: "Which operator checks both value AND type?",
            options: ["==", "===", "!=", ">="],
            correct: 1
          },
          {
            question: "What keyword is used to stop a loop early?",
            options: ["stop", "exit", "break", "end"],
            correct: 2
          }
        ]
      }
    },
    {
      id: "intermediate",
      title: "Intermediate Level",
      lessons: [
        {
          id: "arrays-objects",
          title: "Arrays and Objects",
          content: `
<h2>Arrays - Ordered Lists</h2>
<p>An array is a <strong>list of values</strong> stored in a single variable. Each item has an index (position) starting from 0.</p>

<div class="code-block" data-lang="javascript">
  <div class="code-block-header">
    <span class="code-block-title">JavaScript</span>
    <div class="code-block-actions">
      <button class="copy-btn" onclick="copyCode(this)">Copy</button>
      <button class="run-btn" onclick="runCode(this)">Run &#9654;</button>
    </div>
  </div>
  <pre><code>// Creating arrays
let fruits = ["Apple", "Banana", "Mango", "Orange"];
let numbers = [10, 20, 30, 40, 50];

// Accessing elements (index starts at 0)
console.log("First fruit:", fruits[0]);   // Apple
console.log("Third fruit:", fruits[2]);   // Mango
console.log("Length:", fruits.length);     // 4

// Modifying elements
fruits[1] = "Grape";
console.log("Updated:", fruits);</code></pre>
  <div class="output-box"></div>
</div>

<h2>Array Methods</h2>
<div class="code-block" data-lang="javascript">
  <div class="code-block-header">
    <span class="code-block-title">JavaScript</span>
    <div class="code-block-actions">
      <button class="copy-btn" onclick="copyCode(this)">Copy</button>
      <button class="run-btn" onclick="runCode(this)">Run &#9654;</button>
    </div>
  </div>
  <pre><code>let colors = ["Red", "Blue", "Green"];

// Add to end
colors.push("Yellow");
console.log("After push:", colors);

// Remove from end
let removed = colors.pop();
console.log("Popped:", removed);

// Add to beginning
colors.unshift("Purple");
console.log("After unshift:", colors);

// Remove from beginning
colors.shift();
console.log("After shift:", colors);

// Find index
console.log("Index of Blue:", colors.indexOf("Blue"));

// Check if includes
console.log("Has Green?", colors.includes("Green"));

// Join into string
console.log("Joined:", colors.join(" - "));

// Loop through array
colors.forEach(function(color, index) {
  console.log(index + ": " + color);
});</code></pre>
  <div class="output-box"></div>
</div>

<h2>Array map, filter, reduce</h2>
<div class="code-block" data-lang="javascript">
  <div class="code-block-header">
    <span class="code-block-title">JavaScript</span>
    <div class="code-block-actions">
      <button class="copy-btn" onclick="copyCode(this)">Copy</button>
      <button class="run-btn" onclick="runCode(this)">Run &#9654;</button>
    </div>
  </div>
  <pre><code>let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// map - transform each element
let doubled = numbers.map(n => n * 2);
console.log("Doubled:", doubled);

// filter - keep elements that pass a test
let evens = numbers.filter(n => n % 2 === 0);
console.log("Evens:", evens);

// reduce - combine all elements into one value
let sum = numbers.reduce((total, n) => total + n, 0);
console.log("Sum:", sum);

// Chaining methods
let result = numbers
  .filter(n => n > 3)
  .map(n => n * 10);
console.log("Filtered & mapped:", result);</code></pre>
  <div class="output-box"></div>
</div>

<h2>Objects - Key-Value Pairs</h2>
<div class="code-block" data-lang="javascript">
  <div class="code-block-header">
    <span class="code-block-title">JavaScript</span>
    <div class="code-block-actions">
      <button class="copy-btn" onclick="copyCode(this)">Copy</button>
      <button class="run-btn" onclick="runCode(this)">Run &#9654;</button>
    </div>
  </div>
  <pre><code>// Creating an object
let student = {
  name: "Ali",
  age: 20,
  grade: "A",
  isActive: true,
  hobbies: ["coding", "reading", "gaming"]
};

// Accessing properties
console.log("Name:", student.name);
console.log("Age:", student["age"]);
console.log("First hobby:", student.hobbies[0]);

// Adding/modifying properties
student.email = "ali@example.com";
student.age = 21;
console.log("Updated:", student);

// Object methods
console.log("Keys:", Object.keys(student));
console.log("Values:", Object.values(student));

// Looping through object
for (let key in student) {
  console.log(key + ":", student[key]);
}</code></pre>
  <div class="output-box"></div>
</div>

<div class="exercise-box">
  <div class="exercise-title">&#128170; Practice Exercise</div>
  <ol>
    <li>Create an array of 5 cities. Add one more, remove the last, and print all</li>
    <li>Use <code>map</code> to convert an array of names to uppercase</li>
    <li>Use <code>filter</code> to get numbers greater than 50 from [12, 55, 83, 24, 91, 37]</li>
    <li>Create an object for your favorite book with title, author, pages, and rating</li>
  </ol>
</div>
          `
        },
        {
          id: "dom",
          title: "DOM Manipulation",
          content: `
<h2>What is the DOM?</h2>
<p>The <strong>DOM (Document Object Model)</strong> is how JavaScript sees and interacts with an HTML page. Think of it as a tree where each HTML element is a branch that you can read, change, add, or remove.</p>

<h2>Selecting Elements</h2>
<div class="code-block" data-lang="javascript">
  <div class="code-block-header">
    <span class="code-block-title">JavaScript</span>
    <div class="code-block-actions">
      <button class="copy-btn" onclick="copyCode(this)">Copy</button>
    </div>
  </div>
  <pre><code>// By ID (returns ONE element)
let title = document.getElementById("myTitle");

// By class name (returns a collection)
let items = document.getElementsByClassName("item");

// By tag name (returns a collection)
let paragraphs = document.getElementsByTagName("p");

// Modern selectors (recommended!)
// querySelector - returns FIRST match
let firstBtn = document.querySelector(".btn");
let header = document.querySelector("#header");

// querySelectorAll - returns ALL matches
let allBtns = document.querySelectorAll(".btn");
let allLinks = document.querySelectorAll("a");</code></pre>
</div>

<h2>Changing Content</h2>
<div class="code-block" data-lang="javascript">
  <div class="code-block-header">
    <span class="code-block-title">JavaScript</span>
    <div class="code-block-actions">
      <button class="copy-btn" onclick="copyCode(this)">Copy</button>
    </div>
  </div>
  <pre><code>// Change text content
element.textContent = "New text here";

// Change HTML content
element.innerHTML = "&lt;strong&gt;Bold text&lt;/strong&gt;";

// Change styles
element.style.color = "red";
element.style.backgroundColor = "#f0f0f0";
element.style.fontSize = "20px";
element.style.padding = "10px";

// Change attributes
let img = document.querySelector("img");
img.setAttribute("src", "new-image.jpg");
img.setAttribute("alt", "A beautiful picture");

// Add/remove CSS classes
element.classList.add("active");
element.classList.remove("hidden");
element.classList.toggle("dark-mode");</code></pre>
</div>

<h2>Creating and Removing Elements</h2>
<div class="code-block" data-lang="javascript">
  <div class="code-block-header">
    <span class="code-block-title">JavaScript</span>
    <div class="code-block-actions">
      <button class="copy-btn" onclick="copyCode(this)">Copy</button>
    </div>
  </div>
  <pre><code>// Create a new element
let newDiv = document.createElement("div");
newDiv.textContent = "I was created by JavaScript!";
newDiv.classList.add("my-class");
newDiv.style.color = "blue";

// Add it to the page
document.body.appendChild(newDiv);

// Insert before another element
let parent = document.querySelector("#list");
let reference = document.querySelector("#list li:first-child");
let newItem = document.createElement("li");
newItem.textContent = "New first item";
parent.insertBefore(newItem, reference);

// Remove an element
let oldElement = document.querySelector(".remove-me");
oldElement.remove();</code></pre>
</div>

<h2>Live Example</h2>
<div class="code-block" data-lang="javascript">
  <div class="code-block-header">
    <span class="code-block-title">JavaScript</span>
    <div class="code-block-actions">
      <button class="copy-btn" onclick="copyCode(this)">Copy</button>
      <button class="run-btn" onclick="runCode(this)">Run &#9654;</button>
    </div>
  </div>
  <pre><code>// This code works right here on this page!
let title = document.querySelector(".lesson-title");
console.log("Page title:", title.textContent);
console.log("Title tag:", title.tagName);
console.log("Title classes:", title.className);

// Count all code blocks on this page
let codeBlocks = document.querySelectorAll(".code-block");
console.log("Code blocks on page:", codeBlocks.length);</code></pre>
  <div class="output-box"></div>
</div>

<div class="exercise-box">
  <div class="exercise-title">&#128170; Practice Exercise</div>
  <ol>
    <li>Create an HTML file with a heading, paragraph, and button</li>
    <li>Use JavaScript to change the heading text when the button is clicked</li>
    <li>Change the background color of the paragraph to yellow</li>
    <li>Create a new <code>&lt;li&gt;</code> element and add it to a list</li>
  </ol>
</div>
          `
        },
        {
          id: "events",
          title: "Events (click, input, etc.)",
          content: `
<h2>What Are Events?</h2>
<p>Events are <strong>things that happen</strong> on a web page &mdash; a user clicks a button, types in a field, moves the mouse, or scrolls the page. JavaScript lets you <strong>listen</strong> for these events and respond to them.</p>

<h2>Adding Event Listeners</h2>
<div class="code-block" data-lang="javascript">
  <div class="code-block-header">
    <span class="code-block-title">JavaScript</span>
    <div class="code-block-actions">
      <button class="copy-btn" onclick="copyCode(this)">Copy</button>
    </div>
  </div>
  <pre><code>// The modern way - addEventListener
let button = document.querySelector("#myButton");

button.addEventListener("click", function() {
  console.log("Button was clicked!");
});

// With a named function
function handleClick() {
  console.log("Clicked!");
}
button.addEventListener("click", handleClick);

// Remove an event listener
button.removeEventListener("click", handleClick);</code></pre>
</div>

<h2>Common Events</h2>
<div class="code-block" data-lang="javascript">
  <div class="code-block-header">
    <span class="code-block-title">JavaScript</span>
    <div class="code-block-actions">
      <button class="copy-btn" onclick="copyCode(this)">Copy</button>
    </div>
  </div>
  <pre><code>// Mouse Events
element.addEventListener("click", handler);      // Single click
element.addEventListener("dblclick", handler);    // Double click
element.addEventListener("mouseover", handler);   // Mouse enters
element.addEventListener("mouseout", handler);    // Mouse leaves

// Keyboard Events
input.addEventListener("keydown", handler);   // Key pressed down
input.addEventListener("keyup", handler);     // Key released

// Form Events
input.addEventListener("input", handler);     // Value changes
input.addEventListener("change", handler);    // Value committed
form.addEventListener("submit", handler);     // Form submitted

// Window Events
window.addEventListener("load", handler);     // Page loaded
window.addEventListener("scroll", handler);   // Page scrolled
window.addEventListener("resize", handler);   // Window resized</code></pre>
</div>

<h2>The Event Object</h2>
<div class="code-block" data-lang="javascript">
  <div class="code-block-header">
    <span class="code-block-title">JavaScript</span>
    <div class="code-block-actions">
      <button class="copy-btn" onclick="copyCode(this)">Copy</button>
    </div>
  </div>
  <pre><code>// The event object gives you details about what happened
document.addEventListener("click", function(event) {
  console.log("Clicked element:", event.target);
  console.log("Mouse X:", event.clientX);
  console.log("Mouse Y:", event.clientY);
});

// Keyboard event
document.addEventListener("keydown", function(event) {
  console.log("Key pressed:", event.key);
  console.log("Key code:", event.code);

  if (event.key === "Escape") {
    console.log("Escape pressed!");
  }
});

// Prevent default behavior
let link = document.querySelector("a");
link.addEventListener("click", function(event) {
  event.preventDefault();  // Stop the link from navigating
  console.log("Link click prevented!");
});</code></pre>
</div>

<h2>Event Delegation</h2>
<p>Instead of adding events to every child, add one event to the parent. This is more efficient and works with dynamically added elements.</p>
<div class="code-block" data-lang="javascript">
  <div class="code-block-header">
    <span class="code-block-title">JavaScript</span>
    <div class="code-block-actions">
      <button class="copy-btn" onclick="copyCode(this)">Copy</button>
    </div>
  </div>
  <pre><code>// Instead of adding click to every li...
let list = document.querySelector("#myList");

list.addEventListener("click", function(event) {
  // Check if the clicked element is an li
  if (event.target.tagName === "LI") {
    console.log("Clicked item:", event.target.textContent);
    event.target.style.color = "red";
  }
});</code></pre>
</div>

<h2>Live Example</h2>
<div class="code-block" data-lang="javascript">
  <div class="code-block-header">
    <span class="code-block-title">JavaScript</span>
    <div class="code-block-actions">
      <button class="copy-btn" onclick="copyCode(this)">Copy</button>
      <button class="run-btn" onclick="runCode(this)">Run &#9654;</button>
    </div>
  </div>
  <pre><code>// Try clicking anywhere on the page after running this!
console.log("Click anywhere on the page...");
console.log("(This listener will auto-remove after 3 clicks)");

let clickCount = 0;
function trackClicks(e) {
  clickCount++;
  console.log("Click #" + clickCount + " at (" + e.clientX + ", " + e.clientY + ")");
  if (clickCount >= 3) {
    document.removeEventListener("click", trackClicks);
    console.log("Tracking stopped after 3 clicks!");
  }
}
document.addEventListener("click", trackClicks);</code></pre>
  <div class="output-box"></div>
</div>

<div class="exercise-box">
  <div class="exercise-title">&#128170; Practice Exercise</div>
  <ol>
    <li>Create a button that changes background color when clicked</li>
    <li>Make an input field that shows what you type in real-time</li>
    <li>Create a counter with + and - buttons</li>
    <li>Use event delegation to handle clicks on a list of items</li>
  </ol>
</div>
          `
        },
        {
          id: "es6",
          title: "ES6 Features",
          content: `
<h2>What is ES6?</h2>
<p>ES6 (ECMAScript 2015) was a <strong>major update</strong> to JavaScript that added many powerful features. These features make code shorter, cleaner, and easier to read.</p>

<h2>Arrow Functions</h2>
<p>A shorter way to write functions.</p>
<div class="code-block" data-lang="javascript">
  <div class="code-block-header">
    <span class="code-block-title">JavaScript</span>
    <div class="code-block-actions">
      <button class="copy-btn" onclick="copyCode(this)">Copy</button>
      <button class="run-btn" onclick="runCode(this)">Run &#9654;</button>
    </div>
  </div>
  <pre><code>// Regular function
function add(a, b) {
  return a + b;
}

// Arrow function (same thing, shorter!)
const addArrow = (a, b) => a + b;

console.log(add(5, 3));         // 8
console.log(addArrow(5, 3));    // 8

// One parameter - no parentheses needed
const double = n => n * 2;
console.log(double(7));  // 14

// No parameters - empty parentheses
const sayHi = () => console.log("Hi!");
sayHi();

// Multi-line arrow function
const greet = (name) => {
  let message = "Hello, " + name + "!";
  return message;
};
console.log(greet("Ali"));</code></pre>
  <div class="output-box"></div>
</div>

<h2>Template Literals</h2>
<p>Use backticks for strings with variables and multi-line text.</p>
<div class="code-block" data-lang="javascript">
  <div class="code-block-header">
    <span class="code-block-title">JavaScript</span>
    <div class="code-block-actions">
      <button class="copy-btn" onclick="copyCode(this)">Copy</button>
      <button class="run-btn" onclick="runCode(this)">Run &#9654;</button>
    </div>
  </div>
  <pre><code>let name = "Ali";
let age = 25;

// Old way (concatenation)
let old = "My name is " + name + " and I am " + age + " years old.";

// New way (template literal)
let modern = \`My name is \${name} and I am \${age} years old.\`;

console.log(modern);

// Expressions inside \${}
console.log(\`Next year I'll be \${age + 1}\`);
console.log(\`Is adult: \${age >= 18 ? "Yes" : "No"}\`);

// Multi-line strings
let html = \`
  &lt;div class="card"&gt;
    &lt;h2&gt;\${name}&lt;/h2&gt;
    &lt;p&gt;Age: \${age}&lt;/p&gt;
  &lt;/div&gt;
\`;
console.log(html);</code></pre>
  <div class="output-box"></div>
</div>

<h2>Destructuring</h2>
<p>Extract values from arrays and objects into variables in one line.</p>
<div class="code-block" data-lang="javascript">
  <div class="code-block-header">
    <span class="code-block-title">JavaScript</span>
    <div class="code-block-actions">
      <button class="copy-btn" onclick="copyCode(this)">Copy</button>
      <button class="run-btn" onclick="runCode(this)">Run &#9654;</button>
    </div>
  </div>
  <pre><code>// Array destructuring
let colors = ["red", "green", "blue"];
let [first, second, third] = colors;
console.log(first);   // "red"
console.log(second);  // "green"

// Skip elements
let [a, , c] = [1, 2, 3];
console.log(a, c);  // 1 3

// Object destructuring
let person = { name: "Sara", age: 22, city: "Lahore" };
let { name: personName, age: personAge, city } = person;
console.log(personName);  // "Sara"
console.log(city);        // "Lahore"

// Default values
let { country = "Pakistan" } = person;
console.log(country);  // "Pakistan"

// In function parameters
function displayUser({ name, age }) {
  console.log(\`\${name} is \${age} years old\`);
}
displayUser(person);</code></pre>
  <div class="output-box"></div>
</div>

<h2>Spread and Rest Operators (...)</h2>
<div class="code-block" data-lang="javascript">
  <div class="code-block-header">
    <span class="code-block-title">JavaScript</span>
    <div class="code-block-actions">
      <button class="copy-btn" onclick="copyCode(this)">Copy</button>
      <button class="run-btn" onclick="runCode(this)">Run &#9654;</button>
    </div>
  </div>
  <pre><code>// Spread - expands an array/object
let arr1 = [1, 2, 3];
let arr2 = [4, 5, 6];
let combined = [...arr1, ...arr2];
console.log("Combined:", combined);

// Copy an array
let copy = [...arr1];
copy.push(99);
console.log("Original:", arr1);  // Unchanged!
console.log("Copy:", copy);

// Spread with objects
let defaults = { theme: "light", lang: "en" };
let settings = { ...defaults, theme: "dark" };
console.log("Settings:", settings);

// Rest - collects remaining items
function sum(...numbers) {
  return numbers.reduce((total, n) => total + n, 0);
}
console.log("Sum:", sum(1, 2, 3, 4, 5));

// Rest in destructuring
let [head, ...tail] = [10, 20, 30, 40];
console.log("Head:", head);
console.log("Tail:", tail);</code></pre>
  <div class="output-box"></div>
</div>

<div class="exercise-box">
  <div class="exercise-title">&#128170; Practice Exercise</div>
  <ol>
    <li>Rewrite a regular function as an arrow function</li>
    <li>Use template literals to create an HTML card string</li>
    <li>Destructure an object with name, email, and phone</li>
    <li>Use spread to merge two arrays of your favorite foods</li>
  </ol>
</div>
          `
        },
        {
          id: "error-handling",
          title: "Error Handling",
          content: `
<h2>Why Handle Errors?</h2>
<p>Errors happen! A user might enter wrong data, a network request might fail, or a file might not exist. <strong>Error handling</strong> lets you catch these problems gracefully instead of crashing.</p>

<h2>try...catch</h2>
<div class="code-block" data-lang="javascript">
  <div class="code-block-header">
    <span class="code-block-title">JavaScript</span>
    <div class="code-block-actions">
      <button class="copy-btn" onclick="copyCode(this)">Copy</button>
      <button class="run-btn" onclick="runCode(this)">Run &#9654;</button>
    </div>
  </div>
  <pre><code>try {
  // Code that might cause an error
  let result = JSON.parse("invalid json");
  console.log(result);
} catch (error) {
  // Handle the error
  console.log("An error occurred!");
  console.log("Error message:", error.message);
  console.log("Error type:", error.name);
}

console.log("Program continues running!");</code></pre>
  <div class="output-box"></div>
</div>

<h2>try...catch...finally</h2>
<div class="code-block" data-lang="javascript">
  <div class="code-block-header">
    <span class="code-block-title">JavaScript</span>
    <div class="code-block-actions">
      <button class="copy-btn" onclick="copyCode(this)">Copy</button>
      <button class="run-btn" onclick="runCode(this)">Run &#9654;</button>
    </div>
  </div>
  <pre><code>function divide(a, b) {
  try {
    if (b === 0) {
      throw new Error("Cannot divide by zero!");
    }
    let result = a / b;
    console.log("Result:", result);
    return result;
  } catch (error) {
    console.log("Error:", error.message);
    return null;
  } finally {
    // This ALWAYS runs, error or not
    console.log("Division attempt completed.");
  }
}

divide(10, 2);   // Works fine
console.log("---");
divide(10, 0);   // Throws error</code></pre>
  <div class="output-box"></div>
</div>

<h2>Throwing Custom Errors</h2>
<div class="code-block" data-lang="javascript">
  <div class="code-block-header">
    <span class="code-block-title">JavaScript</span>
    <div class="code-block-actions">
      <button class="copy-btn" onclick="copyCode(this)">Copy</button>
      <button class="run-btn" onclick="runCode(this)">Run &#9654;</button>
    </div>
  </div>
  <pre><code>function validateAge(age) {
  if (typeof age !== "number") {
    throw new TypeError("Age must be a number!");
  }
  if (age < 0 || age > 150) {
    throw new RangeError("Age must be between 0 and 150!");
  }
  return "Valid age: " + age;
}

try {
  console.log(validateAge(25));
  console.log(validateAge("twenty"));
} catch (error) {
  console.log(error.name + ":", error.message);
}

try {
  console.log(validateAge(-5));
} catch (error) {
  console.log(error.name + ":", error.message);
}</code></pre>
  <div class="output-box"></div>
</div>

<h2>Error Types</h2>
<div class="code-block" data-lang="javascript">
  <div class="code-block-header">
    <span class="code-block-title">JavaScript</span>
    <div class="code-block-actions">
      <button class="copy-btn" onclick="copyCode(this)">Copy</button>
      <button class="run-btn" onclick="runCode(this)">Run &#9654;</button>
    </div>
  </div>
  <pre><code>// Different error types
let errors = [
  { code: 'undeclaredVar', desc: 'ReferenceError' },
  { code: 'eval("a b")', desc: 'SyntaxError' },
  { code: 'null.property', desc: 'TypeError' },
  { code: 'decodeURI("%")', desc: 'URIError' }
];

errors.forEach(function(err) {
  try {
    eval(err.code);
  } catch (e) {
    console.log(err.desc + ": " + e.message);
  }
});</code></pre>
  <div class="output-box"></div>
</div>

<div class="exercise-box">
  <div class="exercise-title">&#128170; Practice Exercise</div>
  <ol>
    <li>Write a function that parses JSON with error handling</li>
    <li>Create a function that validates email format (must contain @)</li>
    <li>Use try/catch/finally to handle a division operation</li>
    <li>Create a custom error class for your application</li>
  </ol>
</div>
          `
        }
      ],
      quiz: {
        title: "Intermediate Level Quiz",
        questions: [
          {
            question: "What method adds an element to the end of an array?",
            options: ["push()", "pop()", "shift()", "unshift()"],
            correct: 0
          },
          {
            question: "What does document.querySelector('.item') return?",
            options: ["All elements with class 'item'", "The first element with class 'item'", "An error", "null always"],
            correct: 1
          },
          {
            question: "Which arrow function syntax is correct for a single parameter?",
            options: ["(x) => x * 2", "x => x * 2", "Both are correct", "Neither"],
            correct: 2
          },
          {
            question: "What does the spread operator (...) do with arrays?",
            options: ["Deletes the array", "Expands array elements", "Reverses the array", "Sorts the array"],
            correct: 1
          },
          {
            question: "Which block always executes in try...catch...finally?",
            options: ["try", "catch", "finally", "All of them"],
            correct: 2
          },
          {
            question: "What does array.filter() return?",
            options: ["A single value", "A new array with elements that pass the test", "The original array modified", "undefined"],
            correct: 1
          },
          {
            question: "What is event delegation?",
            options: ["Removing events", "Adding events to child elements", "Adding one event to a parent to handle child events", "Preventing default behavior"],
            correct: 2
          },
          {
            question: "What are template literals wrapped in?",
            options: ["Single quotes ' '", 'Double quotes " "', "Backticks \\` \\`", "Parentheses ( )"],
            correct: 2
          }
        ]
      }
    },
    {
      id: "advanced",
      title: "Advanced Level",
      lessons: [
        {
          id: "async",
          title: "Async JavaScript",
          content: `
<h2>Synchronous vs Asynchronous</h2>
<p><strong>Synchronous</strong> code runs line by line, waiting for each line to finish. <strong>Asynchronous</strong> code can start a task and move on to the next line without waiting.</p>

<div class="code-block" data-lang="javascript">
  <div class="code-block-header">
    <span class="code-block-title">JavaScript</span>
    <div class="code-block-actions">
      <button class="copy-btn" onclick="copyCode(this)">Copy</button>
      <button class="run-btn" onclick="runCode(this)">Run &#9654;</button>
    </div>
  </div>
  <pre><code>// Synchronous
console.log("1. First");
console.log("2. Second");
console.log("3. Third");

console.log("---");

// Asynchronous with setTimeout
console.log("A. Start");
setTimeout(() => console.log("B. This runs after 2 seconds"), 2000);
console.log("C. End (this runs before B!)");</code></pre>
  <div class="output-box"></div>
</div>

<h2>Callbacks</h2>
<p>A callback is a function passed to another function to be called later.</p>
<div class="code-block" data-lang="javascript">
  <div class="code-block-header">
    <span class="code-block-title">JavaScript</span>
    <div class="code-block-actions">
      <button class="copy-btn" onclick="copyCode(this)">Copy</button>
      <button class="run-btn" onclick="runCode(this)">Run &#9654;</button>
    </div>
  </div>
  <pre><code>function fetchData(callback) {
  console.log("Fetching data...");
  setTimeout(() => {
    let data = { name: "Ali", age: 25 };
    callback(data);
  }, 1500);
}

fetchData(function(result) {
  console.log("Data received:", result);
});</code></pre>
  <div class="output-box"></div>
</div>

<h2>Promises</h2>
<p>A Promise represents a value that may be available now, later, or never. It can be <strong>pending</strong>, <strong>fulfilled</strong>, or <strong>rejected</strong>.</p>
<div class="code-block" data-lang="javascript">
  <div class="code-block-header">
    <span class="code-block-title">JavaScript</span>
    <div class="code-block-actions">
      <button class="copy-btn" onclick="copyCode(this)">Copy</button>
      <button class="run-btn" onclick="runCode(this)">Run &#9654;</button>
    </div>
  </div>
  <pre><code>// Creating a Promise
let myPromise = new Promise((resolve, reject) => {
  let success = true;

  setTimeout(() => {
    if (success) {
      resolve("Data loaded successfully!");
    } else {
      reject("Error loading data!");
    }
  }, 1000);
});

// Using the Promise
myPromise
  .then(result => console.log("Success:", result))
  .catch(error => console.log("Error:", error))
  .finally(() => console.log("Promise completed"));</code></pre>
  <div class="output-box"></div>
</div>

<h2>async/await</h2>
<p>The cleanest way to handle asynchronous code. <code>async/await</code> makes promises look like synchronous code.</p>
<div class="code-block" data-lang="javascript">
  <div class="code-block-header">
    <span class="code-block-title">JavaScript</span>
    <div class="code-block-actions">
      <button class="copy-btn" onclick="copyCode(this)">Copy</button>
      <button class="run-btn" onclick="runCode(this)">Run &#9654;</button>
    </div>
  </div>
  <pre><code>function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function fetchUserData() {
  console.log("Starting...");

  await delay(1000);
  console.log("Step 1: User data fetched");

  await delay(500);
  console.log("Step 2: Posts loaded");

  await delay(500);
  console.log("Step 3: Comments loaded");

  return "All data ready!";
}

// Error handling with async/await
async function safeFetch() {
  try {
    let result = await fetchUserData();
    console.log(result);
  } catch (error) {
    console.log("Error:", error);
  }
}

safeFetch();</code></pre>
  <div class="output-box"></div>
</div>

<h2>Promise.all - Run Multiple Promises</h2>
<div class="code-block" data-lang="javascript">
  <div class="code-block-header">
    <span class="code-block-title">JavaScript</span>
    <div class="code-block-actions">
      <button class="copy-btn" onclick="copyCode(this)">Copy</button>
      <button class="run-btn" onclick="runCode(this)">Run &#9654;</button>
    </div>
  </div>
  <pre><code>function fetchUser() {
  return new Promise(resolve =>
    setTimeout(() => resolve({ name: "Ali" }), 1000)
  );
}

function fetchPosts() {
  return new Promise(resolve =>
    setTimeout(() => resolve(["Post 1", "Post 2"]), 800)
  );
}

async function loadAll() {
  console.log("Loading all data at once...");
  let [user, posts] = await Promise.all([fetchUser(), fetchPosts()]);
  console.log("User:", user);
  console.log("Posts:", posts);
  console.log("Both loaded!");
}

loadAll();</code></pre>
  <div class="output-box"></div>
</div>

<div class="exercise-box">
  <div class="exercise-title">&#128170; Practice Exercise</div>
  <ol>
    <li>Create a Promise that resolves after 2 seconds</li>
    <li>Chain three <code>.then()</code> calls together</li>
    <li>Rewrite a callback-based function using async/await</li>
    <li>Use <code>Promise.all</code> to fetch two sets of data at the same time</li>
  </ol>
</div>
          `
        },
        {
          id: "apis",
          title: "APIs (fetch, JSON)",
          content: `
<h2>What is an API?</h2>
<p>An API (Application Programming Interface) is a way for your code to <strong>talk to other services</strong>. For example, getting weather data, user info, or random jokes from the internet.</p>

<h2>JSON - The Data Format</h2>
<div class="code-block" data-lang="javascript">
  <div class="code-block-header">
    <span class="code-block-title">JavaScript</span>
    <div class="code-block-actions">
      <button class="copy-btn" onclick="copyCode(this)">Copy</button>
      <button class="run-btn" onclick="runCode(this)">Run &#9654;</button>
    </div>
  </div>
  <pre><code>// JavaScript Object
let user = {
  name: "Ali",
  age: 25,
  hobbies: ["coding", "reading"]
};

// Convert to JSON string
let jsonString = JSON.stringify(user);
console.log("JSON string:", jsonString);
console.log("Type:", typeof jsonString);

// Parse JSON string back to object
let parsed = JSON.parse(jsonString);
console.log("Parsed object:", parsed);
console.log("Name:", parsed.name);

// Pretty print JSON
let pretty = JSON.stringify(user, null, 2);
console.log("Pretty JSON:\\n" + pretty);</code></pre>
  <div class="output-box"></div>
</div>

<h2>The Fetch API</h2>
<div class="code-block" data-lang="javascript">
  <div class="code-block-header">
    <span class="code-block-title">JavaScript</span>
    <div class="code-block-actions">
      <button class="copy-btn" onclick="copyCode(this)">Copy</button>
      <button class="run-btn" onclick="runCode(this)">Run &#9654;</button>
    </div>
  </div>
  <pre><code>// Basic fetch request
fetch("https://jsonplaceholder.typicode.com/users/1")
  .then(response => response.json())
  .then(data => {
    console.log("User:", data.name);
    console.log("Email:", data.email);
    console.log("City:", data.address.city);
  })
  .catch(error => console.log("Error:", error));</code></pre>
  <div class="output-box"></div>
</div>

<h2>Fetch with async/await</h2>
<div class="code-block" data-lang="javascript">
  <div class="code-block-header">
    <span class="code-block-title">JavaScript</span>
    <div class="code-block-actions">
      <button class="copy-btn" onclick="copyCode(this)">Copy</button>
      <button class="run-btn" onclick="runCode(this)">Run &#9654;</button>
    </div>
  </div>
  <pre><code>async function getUser(id) {
  try {
    let response = await fetch(
      "https://jsonplaceholder.typicode.com/users/" + id
    );

    if (!response.ok) {
      throw new Error("HTTP error! Status: " + response.status);
    }

    let user = await response.json();
    console.log("Name:", user.name);
    console.log("Email:", user.email);
    console.log("Phone:", user.phone);
    return user;
  } catch (error) {
    console.log("Failed to fetch:", error.message);
  }
}

getUser(1);</code></pre>
  <div class="output-box"></div>
</div>

<h2>POST Request</h2>
<div class="code-block" data-lang="javascript">
  <div class="code-block-header">
    <span class="code-block-title">JavaScript</span>
    <div class="code-block-actions">
      <button class="copy-btn" onclick="copyCode(this)">Copy</button>
      <button class="run-btn" onclick="runCode(this)">Run &#9654;</button>
    </div>
  </div>
  <pre><code>async function createPost() {
  try {
    let response = await fetch(
      "https://jsonplaceholder.typicode.com/posts",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          title: "My First Post",
          body: "This is the content of my post.",
          userId: 1
        })
      }
    );

    let data = await response.json();
    console.log("Created post:", data);
    console.log("Post ID:", data.id);
  } catch (error) {
    console.log("Error:", error.message);
  }
}

createPost();</code></pre>
  <div class="output-box"></div>
</div>

<h2>Fetching Multiple Resources</h2>
<div class="code-block" data-lang="javascript">
  <div class="code-block-header">
    <span class="code-block-title">JavaScript</span>
    <div class="code-block-actions">
      <button class="copy-btn" onclick="copyCode(this)">Copy</button>
      <button class="run-btn" onclick="runCode(this)">Run &#9654;</button>
    </div>
  </div>
  <pre><code>async function fetchMultiple() {
  let urls = [
    "https://jsonplaceholder.typicode.com/users/1",
    "https://jsonplaceholder.typicode.com/users/2",
    "https://jsonplaceholder.typicode.com/users/3"
  ];

  try {
    let responses = await Promise.all(urls.map(url => fetch(url)));
    let users = await Promise.all(responses.map(r => r.json()));

    users.forEach(user => {
      console.log(user.name + " - " + user.email);
    });
  } catch (error) {
    console.log("Error:", error.message);
  }
}

fetchMultiple();</code></pre>
  <div class="output-box"></div>
</div>

<div class="exercise-box">
  <div class="exercise-title">&#128170; Practice Exercise</div>
  <ol>
    <li>Fetch all posts from jsonplaceholder.typicode.com/posts and display the first 5 titles</li>
    <li>Create a function that fetches a user and their posts using two API calls</li>
    <li>Handle the case where the API returns an error (try fetching user with id 999)</li>
    <li>Build a simple weather display using a free weather API</li>
  </ol>
</div>
          `
        },
        {
          id: "closures",
          title: "Closures",
          content: `
<h2>What Are Closures?</h2>
<p>A closure is when a function <strong>remembers the variables</strong> from where it was created, even after that outer function has finished running. It's like a function carrying a backpack of variables!</p>

<h2>Basic Closure</h2>
<div class="code-block" data-lang="javascript">
  <div class="code-block-header">
    <span class="code-block-title">JavaScript</span>
    <div class="code-block-actions">
      <button class="copy-btn" onclick="copyCode(this)">Copy</button>
      <button class="run-btn" onclick="runCode(this)">Run &#9654;</button>
    </div>
  </div>
  <pre><code>function outer() {
  let count = 0;  // This variable is "enclosed"

  function inner() {
    count++;
    console.log("Count:", count);
  }

  return inner;
}

let counter = outer();
counter();  // Count: 1
counter();  // Count: 2
counter();  // Count: 3
// The 'count' variable is preserved between calls!</code></pre>
  <div class="output-box"></div>
</div>

<h2>Practical Example: Counter Factory</h2>
<div class="code-block" data-lang="javascript">
  <div class="code-block-header">
    <span class="code-block-title">JavaScript</span>
    <div class="code-block-actions">
      <button class="copy-btn" onclick="copyCode(this)">Copy</button>
      <button class="run-btn" onclick="runCode(this)">Run &#9654;</button>
    </div>
  </div>
  <pre><code>function createCounter(name) {
  let count = 0;

  return {
    increment() {
      count++;
      console.log(name + ": " + count);
    },
    decrement() {
      count--;
      console.log(name + ": " + count);
    },
    getCount() {
      return count;
    }
  };
}

let likes = createCounter("Likes");
let views = createCounter("Views");

likes.increment();  // Likes: 1
likes.increment();  // Likes: 2
views.increment();  // Views: 1
views.increment();  // Views: 2
views.increment();  // Views: 3

console.log("Total likes:", likes.getCount());
console.log("Total views:", views.getCount());</code></pre>
  <div class="output-box"></div>
</div>

<h2>Data Privacy with Closures</h2>
<div class="code-block" data-lang="javascript">
  <div class="code-block-header">
    <span class="code-block-title">JavaScript</span>
    <div class="code-block-actions">
      <button class="copy-btn" onclick="copyCode(this)">Copy</button>
      <button class="run-btn" onclick="runCode(this)">Run &#9654;</button>
    </div>
  </div>
  <pre><code>function createBankAccount(initialBalance) {
  let balance = initialBalance;  // Private!

  return {
    deposit(amount) {
      if (amount > 0) {
        balance += amount;
        console.log("Deposited:", amount, "| Balance:", balance);
      }
    },
    withdraw(amount) {
      if (amount > 0 && amount <= balance) {
        balance -= amount;
        console.log("Withdrawn:", amount, "| Balance:", balance);
      } else {
        console.log("Insufficient funds!");
      }
    },
    getBalance() {
      return balance;
    }
  };
}

let account = createBankAccount(1000);
account.deposit(500);     // Balance: 1500
account.withdraw(200);    // Balance: 1300
account.withdraw(2000);   // Insufficient funds!
console.log("Balance:", account.getBalance());

// Can't access balance directly!
// console.log(account.balance);  // undefined</code></pre>
  <div class="output-box"></div>
</div>

<h2>Common Closure Pitfall</h2>
<div class="code-block" data-lang="javascript">
  <div class="code-block-header">
    <span class="code-block-title">JavaScript</span>
    <div class="code-block-actions">
      <button class="copy-btn" onclick="copyCode(this)">Copy</button>
      <button class="run-btn" onclick="runCode(this)">Run &#9654;</button>
    </div>
  </div>
  <pre><code>// The classic loop problem
console.log("With var (broken):");
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log("var:", i), 100);
}
// Prints: 3, 3, 3 (not 0, 1, 2!)

// Fixed with let (creates new scope each iteration)
setTimeout(() => {
  console.log("\\nWith let (fixed):");
  for (let j = 0; j < 3; j++) {
    setTimeout(() => console.log("let:", j), 100);
  }
}, 500);
// Prints: 0, 1, 2</code></pre>
  <div class="output-box"></div>
</div>

<div class="exercise-box">
  <div class="exercise-title">&#128170; Practice Exercise</div>
  <ol>
    <li>Create a function that generates unique IDs (1, 2, 3, ...)</li>
    <li>Build a simple logger that keeps track of all messages</li>
    <li>Create a memoize function that caches results of expensive calculations</li>
    <li>Build a rate limiter that only allows a function to be called N times</li>
  </ol>
</div>
          `
        },
        {
          id: "oop",
          title: "OOP in JavaScript",
          content: `
<h2>Object-Oriented Programming</h2>
<p>OOP is a way to organize code using <strong>objects</strong> that contain both data (properties) and actions (methods). Think of objects as blueprints for real-world things.</p>

<h2>Classes</h2>
<div class="code-block" data-lang="javascript">
  <div class="code-block-header">
    <span class="code-block-title">JavaScript</span>
    <div class="code-block-actions">
      <button class="copy-btn" onclick="copyCode(this)">Copy</button>
      <button class="run-btn" onclick="runCode(this)">Run &#9654;</button>
    </div>
  </div>
  <pre><code>class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  greet() {
    console.log(\`Hello! I'm \${this.name}, \${this.age} years old.\`);
  }

  birthday() {
    this.age++;
    console.log(\`Happy Birthday, \${this.name}! Now \${this.age}.\`);
  }
}

let person1 = new Person("Ali", 25);
let person2 = new Person("Sara", 22);

person1.greet();
person2.greet();
person1.birthday();</code></pre>
  <div class="output-box"></div>
</div>

<h2>Inheritance</h2>
<p>A class can <strong>extend</strong> another class, inheriting its properties and methods.</p>
<div class="code-block" data-lang="javascript">
  <div class="code-block-header">
    <span class="code-block-title">JavaScript</span>
    <div class="code-block-actions">
      <button class="copy-btn" onclick="copyCode(this)">Copy</button>
      <button class="run-btn" onclick="runCode(this)">Run &#9654;</button>
    </div>
  </div>
  <pre><code>class Animal {
  constructor(name, sound) {
    this.name = name;
    this.sound = sound;
  }

  speak() {
    console.log(\`\${this.name} says \${this.sound}!\`);
  }
}

class Dog extends Animal {
  constructor(name) {
    super(name, "Woof");  // Call parent constructor
    this.tricks = [];
  }

  learnTrick(trick) {
    this.tricks.push(trick);
    console.log(\`\${this.name} learned: \${trick}\`);
  }

  showTricks() {
    console.log(\`\${this.name}'s tricks: \${this.tricks.join(", ")}\`);
  }
}

class Cat extends Animal {
  constructor(name) {
    super(name, "Meow");
  }

  purr() {
    console.log(\`\${this.name} is purring...\`);
  }
}

let dog = new Dog("Buddy");
dog.speak();
dog.learnTrick("Sit");
dog.learnTrick("Shake");
dog.showTricks();

let cat = new Cat("Whiskers");
cat.speak();
cat.purr();</code></pre>
  <div class="output-box"></div>
</div>

<h2>Getters and Setters</h2>
<div class="code-block" data-lang="javascript">
  <div class="code-block-header">
    <span class="code-block-title">JavaScript</span>
    <div class="code-block-actions">
      <button class="copy-btn" onclick="copyCode(this)">Copy</button>
      <button class="run-btn" onclick="runCode(this)">Run &#9654;</button>
    </div>
  </div>
  <pre><code>class Temperature {
  constructor(celsius) {
    this._celsius = celsius;
  }

  // Getter
  get fahrenheit() {
    return (this._celsius * 9/5) + 32;
  }

  // Setter
  set fahrenheit(f) {
    this._celsius = (f - 32) * 5/9;
  }

  get celsius() {
    return this._celsius;
  }

  set celsius(c) {
    if (c < -273.15) {
      console.log("Temperature below absolute zero!");
      return;
    }
    this._celsius = c;
  }

  toString() {
    return \`\${this._celsius.toFixed(1)}°C / \${this.fahrenheit.toFixed(1)}°F\`;
  }
}

let temp = new Temperature(30);
console.log(temp.toString());

temp.fahrenheit = 100;
console.log("After setting 100°F:", temp.toString());

temp.celsius = -300;  // Error!</code></pre>
  <div class="output-box"></div>
</div>

<h2>Static Methods</h2>
<div class="code-block" data-lang="javascript">
  <div class="code-block-header">
    <span class="code-block-title">JavaScript</span>
    <div class="code-block-actions">
      <button class="copy-btn" onclick="copyCode(this)">Copy</button>
      <button class="run-btn" onclick="runCode(this)">Run &#9654;</button>
    </div>
  </div>
  <pre><code>class MathUtils {
  static PI = 3.14159;

  static circleArea(radius) {
    return MathUtils.PI * radius * radius;
  }

  static max(a, b) {
    return a > b ? a : b;
  }

  static random(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }
}

// Use without creating an instance
console.log("PI:", MathUtils.PI);
console.log("Circle area (r=5):", MathUtils.circleArea(5).toFixed(2));
console.log("Max(10, 20):", MathUtils.max(10, 20));
console.log("Random 1-100:", MathUtils.random(1, 100));</code></pre>
  <div class="output-box"></div>
</div>

<div class="exercise-box">
  <div class="exercise-title">&#128170; Practice Exercise</div>
  <ol>
    <li>Create a <code>Car</code> class with make, model, year, and a method to display info</li>
    <li>Create an <code>ElectricCar</code> class that extends Car with a battery property</li>
    <li>Add a getter that returns "Classic" if the car is older than 25 years</li>
    <li>Create a <code>ShoppingCart</code> class with addItem, removeItem, and total methods</li>
  </ol>
</div>
          `
        },
        {
          id: "modules",
          title: "Modules",
          content: `
<h2>What Are Modules?</h2>
<p>Modules let you <strong>split your code into separate files</strong>. Each file can export what it wants to share and import what it needs from other files. This keeps code organized and reusable.</p>

<h2>Exporting</h2>
<div class="code-block" data-lang="javascript">
  <div class="code-block-header">
    <span class="code-block-title">math.js</span>
    <div class="code-block-actions">
      <button class="copy-btn" onclick="copyCode(this)">Copy</button>
    </div>
  </div>
  <pre><code>// Named exports
export const PI = 3.14159;

export function add(a, b) {
  return a + b;
}

export function multiply(a, b) {
  return a * b;
}

// You can also export at the bottom
function subtract(a, b) {
  return a - b;
}

export { subtract };</code></pre>
</div>

<h2>Importing</h2>
<div class="code-block" data-lang="javascript">
  <div class="code-block-header">
    <span class="code-block-title">app.js</span>
    <div class="code-block-actions">
      <button class="copy-btn" onclick="copyCode(this)">Copy</button>
    </div>
  </div>
  <pre><code>// Import specific items
import { PI, add, multiply } from './math.js';

console.log(PI);           // 3.14159
console.log(add(5, 3));    // 8
console.log(multiply(4, 2)); // 8

// Import with alias (rename)
import { subtract as sub } from './math.js';
console.log(sub(10, 4));   // 6

// Import everything
import * as MathUtils from './math.js';
console.log(MathUtils.PI);
console.log(MathUtils.add(1, 2));</code></pre>
</div>

<h2>Default Exports</h2>
<div class="code-block" data-lang="javascript">
  <div class="code-block-header">
    <span class="code-block-title">User.js</span>
    <div class="code-block-actions">
      <button class="copy-btn" onclick="copyCode(this)">Copy</button>
    </div>
  </div>
  <pre><code>// Each file can have ONE default export
export default class User {
  constructor(name, email) {
    this.name = name;
    this.email = email;
  }

  display() {
    return this.name + " (" + this.email + ")";
  }
}

// In another file:
// import User from './User.js';
// (no curly braces for default imports)
// let user = new User("Ali", "ali@example.com");</code></pre>
</div>

<h2>Using Modules in HTML</h2>
<div class="code-block" data-lang="html">
  <div class="code-block-header">
    <span class="code-block-title">index.html</span>
    <div class="code-block-actions">
      <button class="copy-btn" onclick="copyCode(this)">Copy</button>
    </div>
  </div>
  <pre><code>&lt;!-- Use type="module" to enable ES modules --&gt;
&lt;script type="module" src="app.js"&gt;&lt;/script&gt;

&lt;!-- Inline module --&gt;
&lt;script type="module"&gt;
  import { add } from './math.js';
  console.log(add(2, 3));
&lt;/script&gt;</code></pre>
</div>

<h2>Real-World Module Pattern</h2>
<div class="code-block" data-lang="javascript">
  <div class="code-block-header">
    <span class="code-block-title">JavaScript</span>
    <div class="code-block-actions">
      <button class="copy-btn" onclick="copyCode(this)">Copy</button>
      <button class="run-btn" onclick="runCode(this)">Run &#9654;</button>
    </div>
  </div>
  <pre><code>// Simulating modules with IIFE pattern
// (works without module system)
const Calculator = (function() {
  // Private
  let history = [];

  // Public API
  return {
    add(a, b) {
      let result = a + b;
      history.push(a + " + " + b + " = " + result);
      return result;
    },
    subtract(a, b) {
      let result = a - b;
      history.push(a + " - " + b + " = " + result);
      return result;
    },
    getHistory() {
      return [...history];
    }
  };
})();

console.log(Calculator.add(5, 3));
console.log(Calculator.subtract(10, 4));
console.log(Calculator.add(100, 200));
console.log("History:", Calculator.getHistory());</code></pre>
  <div class="output-box"></div>
</div>

<div class="info-box">
  <div class="info-title">Key Takeaways</div>
  <ul>
    <li>Use <code>export</code> to share code from a module</li>
    <li>Use <code>import</code> to use code from another module</li>
    <li>Each file can have many named exports but only one default export</li>
    <li>Add <code>type="module"</code> to your script tag in HTML</li>
    <li>Modules have their own scope &mdash; variables don't leak globally</li>
  </ul>
</div>

<div class="exercise-box">
  <div class="exercise-title">&#128170; Practice Exercise</div>
  <ol>
    <li>Create a <code>utils.js</code> module with helper functions (capitalize, truncate, etc.)</li>
    <li>Create a <code>User</code> class module with default export</li>
    <li>Import and use both modules in a main <code>app.js</code> file</li>
    <li>Try mixing named and default exports in one module</li>
  </ol>
</div>
          `
        }
      ],
      quiz: {
        title: "Advanced Level Quiz",
        questions: [
          {
            question: "What does the 'await' keyword do?",
            options: ["Creates a new thread", "Pauses until the Promise resolves", "Throws an error", "Loops forever"],
            correct: 1
          },
          {
            question: "What does fetch() return?",
            options: ["A string", "A JSON object", "A Promise", "An array"],
            correct: 2
          },
          {
            question: "What is a closure?",
            options: ["A closed file", "A function that remembers its outer variables", "A type of loop", "An HTML element"],
            correct: 1
          },
          {
            question: "What keyword is used to inherit from a class?",
            options: ["inherits", "implements", "extends", "super"],
            correct: 2
          },
          {
            question: "What does 'super()' do in a constructor?",
            options: ["Creates a superclass", "Calls the parent constructor", "Adds superpowers", "Throws an error"],
            correct: 1
          },
          {
            question: "Which is the correct way to use ES modules in HTML?",
            options: ['<script type="module">', '<script type="es6">', '<script module="true">', '<module src="app.js">'],
            correct: 0
          },
          {
            question: "What does Promise.all() do?",
            options: ["Runs promises one by one", "Runs all promises and waits for all to complete", "Cancels all promises", "Returns the fastest promise"],
            correct: 1
          },
          {
            question: "What makes async/await better than .then() chains?",
            options: ["It's faster", "It uses less memory", "It reads like synchronous code", "It prevents all errors"],
            correct: 2
          }
        ]
      }
    }
  ],

  projects: [
    {
      id: "calculator",
      title: "Mini Project: Calculator",
      description: "Build a working calculator using HTML, CSS, and JavaScript.",
      content: `
<h2>Build a Calculator</h2>
<p>This is a fully working calculator built with JavaScript! Try clicking the buttons below.</p>

<div class="project-demo">
  <div class="project-demo-header">Live Demo</div>
  <div class="project-demo-body">
    <div class="calc-container">
      <input type="text" class="calc-display" id="calcDisplay" value="0" readonly>
      <div class="calc-buttons">
        <button class="calc-btn clear" onclick="calcClear()">C</button>
        <button class="calc-btn operator" onclick="calcBackspace()">&#9003;</button>
        <button class="calc-btn operator" onclick="calcInput('/')">/</button>
        <button class="calc-btn" onclick="calcInput('7')">7</button>
        <button class="calc-btn" onclick="calcInput('8')">8</button>
        <button class="calc-btn" onclick="calcInput('9')">9</button>
        <button class="calc-btn operator" onclick="calcInput('*')">*</button>
        <button class="calc-btn" onclick="calcInput('4')">4</button>
        <button class="calc-btn" onclick="calcInput('5')">5</button>
        <button class="calc-btn" onclick="calcInput('6')">6</button>
        <button class="calc-btn operator" onclick="calcInput('-')">-</button>
        <button class="calc-btn" onclick="calcInput('1')">1</button>
        <button class="calc-btn" onclick="calcInput('2')">2</button>
        <button class="calc-btn" onclick="calcInput('3')">3</button>
        <button class="calc-btn operator" onclick="calcInput('+')">+</button>
        <button class="calc-btn" onclick="calcInput('0')">0</button>
        <button class="calc-btn" onclick="calcInput('.')">.</button>
        <button class="calc-btn equals" onclick="calcEquals()">=</button>
      </div>
    </div>
  </div>
</div>

<h2>How It Works</h2>
<p>Here's the JavaScript code that powers this calculator:</p>

<div class="code-block" data-lang="javascript">
  <div class="code-block-header">
    <span class="code-block-title">Calculator JavaScript</span>
    <div class="code-block-actions">
      <button class="copy-btn" onclick="copyCode(this)">Copy</button>
    </div>
  </div>
  <pre><code>let calcValue = "0";

function calcInput(char) {
  if (calcValue === "0" && char !== ".") {
    calcValue = char;
  } else {
    calcValue += char;
  }
  document.getElementById("calcDisplay").value = calcValue;
}

function calcClear() {
  calcValue = "0";
  document.getElementById("calcDisplay").value = "0";
}

function calcBackspace() {
  calcValue = calcValue.slice(0, -1) || "0";
  document.getElementById("calcDisplay").value = calcValue;
}

function calcEquals() {
  try {
    calcValue = String(eval(calcValue));
    document.getElementById("calcDisplay").value = calcValue;
  } catch {
    document.getElementById("calcDisplay").value = "Error";
    calcValue = "0";
  }
}</code></pre>
</div>

<h2>Key Concepts Used</h2>
<ul>
  <li><strong>DOM Manipulation</strong> - Reading/setting the display value</li>
  <li><strong>Functions</strong> - Each button triggers a function</li>
  <li><strong>String Operations</strong> - Building the expression</li>
  <li><strong>Error Handling</strong> - Catching invalid expressions</li>
  <li><strong>Events</strong> - onclick handlers on buttons</li>
</ul>
      `
    },
    {
      id: "todo-app",
      title: "Mini Project: Todo App",
      description: "Build a todo list app with add, complete, and delete functionality.",
      content: `
<h2>Build a Todo App</h2>
<p>This is a working todo list application. Try adding, completing, and deleting tasks!</p>

<div class="project-demo">
  <div class="project-demo-header">Live Demo</div>
  <div class="project-demo-body">
    <div class="todo-container">
      <div class="todo-input-wrapper">
        <input type="text" class="todo-input" id="todoInput" placeholder="Add a new task..." onkeypress="if(event.key==='Enter')addTodo()">
        <button class="todo-add-btn" onclick="addTodo()">Add</button>
      </div>
      <ul class="todo-list" id="todoList"></ul>
    </div>
  </div>
</div>

<h2>How It Works</h2>
<div class="code-block" data-lang="javascript">
  <div class="code-block-header">
    <span class="code-block-title">Todo App JavaScript</span>
    <div class="code-block-actions">
      <button class="copy-btn" onclick="copyCode(this)">Copy</button>
    </div>
  </div>
  <pre><code>let todos = [];

function addTodo() {
  let input = document.getElementById("todoInput");
  let text = input.value.trim();

  if (!text) return;

  todos.push({ text, done: false });
  input.value = "";
  renderTodos();
}

function toggleTodo(index) {
  todos[index].done = !todos[index].done;
  renderTodos();
}

function deleteTodo(index) {
  todos.splice(index, 1);
  renderTodos();
}

function renderTodos() {
  let list = document.getElementById("todoList");
  list.innerHTML = "";

  todos.forEach((todo, index) => {
    let li = document.createElement("li");
    li.className = "todo-item" + (todo.done ? " done" : "");
    li.innerHTML = \\\`
      &lt;span class="todo-checkbox"
            onclick="toggleTodo(\\\${index})"&gt;
        \\\${todo.done ? "&#10003;" : ""}
      &lt;/span&gt;
      &lt;span class="todo-text"&gt;\\\${todo.text}&lt;/span&gt;
      &lt;button class="todo-delete"
              onclick="deleteTodo(\\\${index})"&gt;
        &#10005;
      &lt;/button&gt;
    \\\`;
    list.appendChild(li);
  });
}</code></pre>
</div>

<h2>Key Concepts Used</h2>
<ul>
  <li><strong>Arrays</strong> - Storing the list of todos</li>
  <li><strong>Objects</strong> - Each todo has text and done properties</li>
  <li><strong>DOM Manipulation</strong> - Creating and updating list items</li>
  <li><strong>Events</strong> - Click and keyboard events</li>
  <li><strong>Template Literals</strong> - Building HTML strings</li>
  <li><strong>Array Methods</strong> - push, splice, forEach</li>
</ul>
      `
    }
  ]
};
