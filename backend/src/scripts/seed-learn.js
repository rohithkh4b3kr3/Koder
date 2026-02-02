
import pool from "../config/db.js";
import crypto from "crypto";

const seedLearn = async () => {
    try {
        const client = await pool.connect();
        console.log("Connected to database...");

        const languages = [
            {
                name: "JavaScript",
                slug: "javascript",
                description: "The lightweight, interpreted, or just-in-time compiled programming language with first-class functions.",
                icon: "Javascript",
                topics: [
                    {
                        title: "1. Introduction & Syntax",
                        slug: "intro",
                        content: `
# JavaScript Introduction

JavaScript (JS) is a cross-platform, object-oriented scripting language used to make webpages interactive (e.g., having complex animations, clickable buttons, popup menus, etc.). 

## The "Hello World" Standard
To output data in JavaScript, we typically use \`console.log()\`.

\`\`\`javascript
console.log("Hello, World!");
\`\`\`

## Statements
JavaScript applications consist of statements with an appropriate syntax. A single statement may span multiple lines. Multiple statements may occur on a single line if each statement is separated by a semicolon.

\`\`\`javascript
// This is a comment
let x = 5; let y = 6; // Valid but not recommended
let z = x + y;
\`\`\`

---
*Source: MDN Web Docs*
`
                    },
                    {
                        title: "2. Variables & Scoping",
                        slug: "variables",
                        content: `
# Variables: var, let, and const

Modern JavaScript (ES6+) provides three keywords to declare variables.

## \`const\`
**Best Practice**: Use \`const\` by default.
It creates a **read-only** reference to a value. It does **not** mean the value it holds is immutable—just that the variable identifier cannot be reassigned.

\`\`\`javascript
const PI = 3.14;
PI = 3; // Type Error

const user = { name: "John" };
user.name = "Doe"; // Allowed! (Mutation)
\`\`\`

## \`let\`
Use \`let\` when you need to reassign a variable (e.g., counters in loops).
It is **block-scoped** (lives only inside \`{}\`).

\`\`\`javascript
for (let i = 0; i < 5; i++) {
  // i is visible here
}
// i is NOT visible here
\`\`\`

## \`var\` (Legacy)
Avoid \`var\` in modern code. It is **function-scoped** and hoisted, which leads to bugs.

\`\`\`javascript
console.log(x); // undefined (No error!)
var x = 5;
\`\`\`
`
                    },
                    {
                        title: "3. Data Types",
                        slug: "data-types",
                        content: `
# JavaScript Data Types

JavaScript is a **dynamically typed** language. This means you don't declare the type of a variable ahead of time. The type is determined automatically during program execution.

## Primitive Types
1.  **String**: \`"Hello"\`
2.  **Number**: \`42\`, \`3.14\`
3.  **BigInt**: \`9007199254740991n\`
4.  **Boolean**: \`true\`, \`false\`
5.  **Undefined**: A variable that has not been assigned a value.
6.  **Null**: A deliberate non-value.
7.  **Symbol**: A unique and immutable identifier.

## Object Types
*   **Object**: \`{ key: "value" }\`
*   **Array**: \`[1, 2, 3]\`
*   **Date**: \`new Date()\`

\`\`\`javascript
let x = 16 + "Volvo"; // "16Volvo" (Coercion)
\`\`\`
`
                    },
                    {
                        title: "4. Functions",
                        slug: "functions",
                        content: `
# Functions

Functions are one of the fundamental building blocks in JavaScript.

## Function Declaration
The standard way. These are **hoisted**.
\`\`\`javascript
function square(number) {
  return number * number;
}
\`\`\`

## Function Expression
Defining a function inside a variable. Not hoisted.
\`\`\`javascript
const square = function(number) {
  return number * number;
};
\`\`\`

## Arrow Functions (ES6)
A concise syntax for writing function expressions. They do not bind their own \`this\`.

\`\`\`javascript
// concise body
const add = (a, b) => a + b;

// block body
const multiply = (a, b) => {
    const result = a * b;
    return result;
}
\`\`\`
`
                    },
                    {
                        title: "5. Array Methods (map, filter, reduce)",
                        slug: "array-methods",
                        content: `
# High-Order Array Methods

Mastering these is essential for modern JS development (React, Node, etc.).

## .map()
Creates a **new array** by calling a function on every element.
\`\`\`javascript
const numbers = [1, 4, 9];
const roots = numbers.map(Math.sqrt);
// roots is [1, 2, 3], numbers is still [1, 4, 9]
\`\`\`

## .filter()
Creates a **new array** with elements that pass the test.
\`\`\`javascript
const words = ['spray', 'limit', 'elite', 'exuberant'];
const result = words.filter(word => word.length > 6);
// ["exuberant"]
\`\`\`

## .reduce()
Executes a reducer function on each element, resulting in a **single output value**.
\`\`\`javascript
const nums = [1, 2, 3, 4];
const sum = nums.reduce((acc, curr) => acc + curr, 0);
// 10
\`\`\`
`
                    },
                    {
                        title: "6. Async/Await & Promises",
                        slug: "async",
                        content: `
# Asynchronous JavaScript

JavaScript is single-threaded. To handle operations like network requests without freezing the UI, we use Promises.

## Promises
A \`Promise\` represents the eventual completion (or failure) of an asynchronous operation.

\`\`\`javascript
const myPromise = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("Foo");
  }, 300);
});
\`\`\`

## Async / Await
Syntactic sugar built on top of Promises. It makes async code look synchronous.

\`\`\`javascript
async function fetchData() {
    try {
        const response = await fetch('/api/user');
        const data = await response.json();
        console.log(data);
    } catch (error) {
        console.error("Error", error);
    }
}
\`\`\`
`
                    }
                ]
            },
            {
                name: "Python",
                slug: "python",
                description: "An interpreted, high-level and general-purpose programming language. Created to be readable.",
                icon: "Python",
                topics: [
                    {
                        title: "1. Syntax & Indentation",
                        slug: "syntax",
                        content: `
# Python Syntax

Python was designed for readability. It uses **English keywords** frequently where other languages use punctuation.

## Indentation
Indentation is not just for style in Python—it is **mandatory**. It defines scope (loops, functions, classes).

\`\`\`python
if 5 > 2:
    print("Five is greater than two!") 
    # Correct indentation
\`\`\`

## Comments
\`\`\`python
# This is a single line comment
"""
This is a 
multiline docstring
"""
\`\`\`
`
                    },
                    {
                        title: "2. Variables & Types",
                        slug: "variables",
                        content: `
# Python Variables

Python has no command for declaring a variable. A variable is created the moment you first assign a value to it.

\`\`\`python
x = 5
y = "John"
\`\`\`

## Casting
If you want to specify the data type, you can use casting.
\`\`\`python
x = str(3)    # x will be '3'
y = int(3)    # y will be 3
z = float(3)  # z will be 3.0
\`\`\`

## Getting the Type
\`\`\`python
print(type(x))
\`\`\`
`
                    },
                    {
                        title: "3. Lists, Tuples, Sets",
                        slug: "lists",
                        content: `
# Python Collections

There are four collection data types in the Python programming language:

## List
Ordered and **changeable**. Allows duplicate members.
\`\`\`python
mylist = ["apple", "banana", "cherry"]
mylist.append("orange")
mylist[0] = "kiwi"
\`\`\`

## Tuple
Ordered and **unchangeable** (immutable). Allows duplicate members.
\`\`\`python
mytuple = ("apple", "banana", "cherry")
# mytuple[1] = "kiwi" # ERROR
\`\`\`

## Set
Unordered, unchangeable*, and unindexed. **No duplicate members**.
\`\`\`python
myset = {"apple", "banana", "cherry"}
myset.add("orange")
\`\`\`
`
                    },
                    {
                        title: "4. Dictionaries",
                        slug: "dictionaries",
                        content: `
# Python Dictionaries

A Dictionary is a collection which is ordered (as of Python 3.7) and changeable. No duplicate keys.

\`\`\`python
thisdict = {
  "brand": "Ford",
  "model": "Mustang",
  "year": 1964
}
\`\`\`

## Accessing Items
\`\`\`python
x = thisdict["model"]
y = thisdict.get("model") # Safer, returns None if missing
\`\`\`

## Loop Through
\`\`\`python
for x, y in thisdict.items():
  print(x, y)
\`\`\`
`
                    },
                    {
                        title: "5. Functions & Lambda",
                        slug: "functions",
                        content: `
# Python Functions

A function is a block of code which only runs when it is called.

\`\`\`python
def my_function(fname):
  print("Hello " + fname)

my_function("Emil")
\`\`\`

## Arbitrary Arguments (*args)
If you do not know how many arguments will be passed:
\`\`\`python
def my_function(*kids):
  print("The youngest child is " + kids[2])
\`\`\`

## Lambda Functions
A small anonymous function.
\`\`\`python
x = lambda a : a + 10
print(x(5)) # 15
\`\`\`
`
                    }
                ]
            },
            {
                name: "C++",
                slug: "cpp",
                description: "A cross-platform language that can be used to create high-performance applications.",
                icon: "Cpu",
                topics: [
                    {
                        title: "1. C++ Basics",
                        slug: "basics",
                        content: `
# C++ Introduction

C++ was developed by Bjarne Stroustrup, as an extension to the C language. It gives programmers a high level of control over system resources and memory.

## Syntax
\`\`\`cpp
#include <iostream>
using namespace std;

int main() {
  cout << "Hello World!";
  return 0;
}
\`\`\`

*   **#include <iostream>**: Header file library that lets us work with input and output objects.
*   **using namespace std**: Means we can use names for objects and variables from the standard library.
*   **int main()**: The entry point.
`
                    },
                    {
                        title: "2. Memory: Pointers & References",
                        slug: "memory",
                        content: `
# Pointers & References

## References
A reference variable is a "reference" to an existing variable, and it is created with the \`&\` operator.
\`\`\`cpp
string food = "Pizza";
string &meal = food; // reference to food

cout << food; // Pizza
cout << meal; // Pizza
\`\`\`

## Pointers
A pointer is a variable that stores the **memory address** as its value.
\`\`\`cpp
string food = "Pizza";
string* ptr = &food; // A pointer variable that stores the address of food

cout << &food; // 0x6dfed4
cout << ptr;   // 0x6dfed4
cout << *ptr;  // Pizza (Dereferencing)
\`\`\`
`
                    },
                    {
                        title: "3. Object-Oriented Programming",
                        slug: "oop",
                        content: `
# Classes and Objects

C++ is an object-oriented programming language.

\`\`\`cpp
class MyClass {       // The class
  public:             // Access specifier
    int myNum;        // Attribute (int variable)
    string myString;  // Attribute (string variable)
};

int main() {
  MyClass myObj;  // Create an object of MyClass

  // Access attributes and set values
  myObj.myNum = 15; 
  myObj.myString = "Some text";

  cout << myObj.myNum << "\\n";
  cout << myObj.myString;
  return 0;
}
\`\`\`
`
                    }
                ]
            }
        ];

        for (const lang of languages) {
            // Upsert Language
            let langId;
            const langRes = await client.query("SELECT id FROM languages WHERE slug=$1", [lang.slug]);

            if (langRes.rows.length > 0) {
                langId = langRes.rows[0].id;
                // Update description just in case
                await client.query("UPDATE languages SET description=$1, icon=$2 WHERE id=$3", [lang.description, lang.icon, langId]);
            } else {
                langId = crypto.randomUUID();
                await client.query(
                    "INSERT INTO languages (id, name, slug, description, icon) VALUES ($1, $2, $3, $4, $5)",
                    [langId, lang.name, lang.slug, lang.description, lang.icon]
                );
            }

            // Sync Topics
            let idx = 0;
            for (const topic of lang.topics) {
                idx++;

                // Upsert by slug
                const check = await client.query(
                    "SELECT id FROM topics WHERE language_id=$1 AND slug=$2",
                    [langId, topic.slug]
                );

                if (check.rows.length > 0) {
                    await client.query(
                        "UPDATE topics SET title=$1, content=$2, order_index=$3 WHERE id=$4",
                        [topic.title, topic.content, idx, check.rows[0].id]
                    );
                    console.log(`  Updated Topic ${topic.title}`);
                } else {
                    await client.query(
                        "INSERT INTO topics (id, language_id, title, slug, content, order_index) VALUES ($1, $2, $3, $4, $5, $6)",
                        [crypto.randomUUID(), langId, topic.title, topic.slug, topic.content, idx]
                    );
                    console.log(`  Inserted Topic ${topic.title}`);
                }
            }
        }

        console.log("Docs updated successfully.");
        client.release();
        process.exit(0);

    } catch (error) {
        console.error("Seeding failed:", error);
        process.exit(1);
    }
};

seedLearn();
