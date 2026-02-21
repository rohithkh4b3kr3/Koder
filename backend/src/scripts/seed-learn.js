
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
                description: "Make web pages come alive with simple, kid-friendly code.",
                icon: "Javascript",
                topics: [
                    {
                        title: "1. Welcome to JavaScript",
                        slug: "intro",
                        content: `
# Welcome to JavaScript

JavaScript (JS) lets us add **actions** to websites: clicks, games, and fun animations.

## Say hello
\`\`\`javascript
console.log("Hello, coder!");
\`\`\`

## A tiny program
\`\`\`javascript
const name = "Ava";
const message = "Hi " + name + "!";
console.log(message);
\`\`\`

### Kid Tip
Think of JavaScript as a **robot brain** for your webpage.
`
                    },
                    {
                        title: "2. Variables (Boxes for Values)",
                        slug: "variables",
                        content: `
# Variables

Variables are **boxes** that hold values.

## const vs let
- **const** = the box label never changes
- **let** = the label can change

\`\`\`javascript
const pet = "cat";
let score = 0;

score = score + 1;
\`\`\`

## Try it
\`\`\`javascript
let coins = 5;
coins = coins + 10;
console.log(coins); // 15
\`\`\`
`
                    },
                    {
                        title: "3. Data Types (Kinds of Values)",
                        slug: "data-types",
                        content: `
# Data Types

Values come in different kinds.

## Common types
- **String**: words in quotes like \`"pizza"\`
- **Number**: \`7\` or \`3.14\`
- **Boolean**: \`true\` or \`false\`
- **Array**: a list like \`["red", "blue"]\`
- **Object**: a thing with labels like \`{ name: "Luna" }\`

## Example
\`\`\`javascript
const age = 9;
const likesCoding = true;
const colors = ["red", "blue", "green"];
\`\`\`
`
                    },
                    {
                        title: "4. If/Else and Loops",
                        slug: "logic-loops",
                        content: `
# If/Else and Loops

## If/Else
Make choices.
\`\`\`javascript
const score = 12;
if (score >= 10) {
  console.log("Level up!");
} else {
  console.log("Try again!");
}
\`\`\`

## Loops
Repeat steps.
\`\`\`javascript
for (let i = 1; i <= 3; i++) {
  console.log("Round " + i);
}
\`\`\`
`
                    },
                    {
                        title: "5. Functions (Reusable Tricks)",
                        slug: "functions",
                        content: `
# Functions

Functions are reusable **tricks**.

\`\`\`javascript
function greet(name) {
  return "Hi " + name + "!";
}

console.log(greet("Sam"));
\`\`\`

## Arrow functions
\`\`\`javascript
const add = (a, b) => a + b;
console.log(add(2, 3)); // 5
\`\`\`
`
                    },
                    {
                        title: "6. Arrays and Easy Methods",
                        slug: "array-methods",
                        content: `
# Arrays and Easy Methods

Arrays are lists of things.

## map (change each item)
\`\`\`javascript
const nums = [1, 2, 3];
const doubled = nums.map(n => n * 2);
// [2, 4, 6]
\`\`\`

## filter (keep some items)
\`\`\`javascript
const pets = ["cat", "dog", "fish"];
const longNames = pets.filter(p => p.length > 3);
// ["fish"]
\`\`\`

## reduce (turn list into one value)
\`\`\`javascript
const coins = [1, 5, 10];
const total = coins.reduce((sum, c) => sum + c, 0);
// 16
\`\`\`
`
                    },
                    {
                        title: "7. Waiting for Things (Async)",
                        slug: "async",
                        content: `
# Waiting for Things (Async)

Some actions take time, like loading data.

## Promise
\`\`\`javascript
const wait = new Promise(resolve => {
  setTimeout(() => resolve("Done!"), 500);
});
\`\`\`

## async/await
\`\`\`javascript
async function run() {
  const message = await wait;
  console.log(message);
}
\`\`\`
`
                    }
                ]
            },
            {
                name: "Python",
                slug: "python",
                description: "A friendly language that reads like English.",
                icon: "Python",
                topics: [
                    {
                        title: "1. Python Style and Indentation",
                        slug: "syntax",
                        content: `
# Python Style and Indentation

Python uses **spaces** to show blocks of code. That makes it easy to read.

## Example
\`\`\`python
if 5 > 2:
    print("Five is bigger!")
\`\`\`

## Comments
\`\`\`python
# This is a comment
\`\`\`
`
                    },
                    {
                        title: "2. Variables and Types",
                        slug: "variables",
                        content: `
# Variables

Variables are labels for values.

\`\`\`python
name = "Mia"
age = 10
\`\`\`

## Types you will use
- **str**: "hello"
- **int**: 5
- **float**: 3.14
- **bool**: True or False

## Check a type
\`\`\`python
print(type(name))
\`\`\`
`
                    },
                    {
                        title: "3. If/Else (Making Choices)",
                        slug: "conditionals",
                        content: `
# If/Else

Use if/else to make choices.

\`\`\`python
score = 7
if score >= 10:
    print("Level up!")
else:
    print("Try again!")
\`\`\`
`
                    },
                    {
                        title: "4. Loops (Repeat Steps)",
                        slug: "loops",
                        content: `
# Loops

Loops repeat steps.

## For loop
\`\`\`python
for i in range(1, 4):
    print("Round", i)
\`\`\`

## While loop
\`\`\`python
count = 3
while count > 0:
    print(count)
    count -= 1
\`\`\`
`
                    },
                    {
                        title: "5. Lists, Tuples, Sets",
                        slug: "lists",
                        content: `
# Collections

## List (changeable)
\`\`\`python
fruits = ["apple", "banana"]
fruits.append("orange")
\`\`\`

## Tuple (fixed)
\`\`\`python
colors = ("red", "blue")
\`\`\`

## Set (no duplicates)
\`\`\`python
numbers = {1, 2, 2, 3}
print(numbers)  # {1, 2, 3}
\`\`\`
`
                    },
                    {
                        title: "6. Dictionaries (Label + Value)",
                        slug: "dictionaries",
                        content: `
# Dictionaries

Dictionaries store **label and value** pairs.

\`\`\`python
player = {
    "name": "Kai",
    "level": 3
}
print(player["name"])
\`\`\`
`
                    },
                    {
                        title: "7. Functions (Mini Programs)",
                        slug: "functions",
                        content: `
# Functions

Functions are mini programs you can reuse.

\`\`\`python
def greet(name):
    return "Hi " + name + "!"

print(greet("Zoe"))
\`\`\`

## Quick math function
\`\`\`python
def add(a, b):
    return a + b
\`\`\`
`
                    }
                ]
            },
            {
                name: "Scratch",
                slug: "scratch",
                description: "Build games with colorful blocks. No typing needed!",
                icon: "Cpu",
                topics: [
                    {
                        title: "1. Welcome to Scratch",
                        slug: "intro",
                        content: `
# Welcome to Scratch

Scratch uses **blocks** you snap together like LEGO.

## Your first project
1. Pick a sprite (character).
2. Drag **when green flag clicked**.
3. Add **say Hello! for 2 seconds**.

That is it. You made your first program!
`
                    },
                    {
                        title: "2. Motion Blocks",
                        slug: "motion",
                        content: `
# Motion Blocks

Move your sprite around the screen.

## Example
- **move 10 steps**
- **turn 15 degrees**

Try making your sprite walk in a square:
1. move 50 steps
2. turn 90 degrees
3. repeat 4 times
`
                    },
                    {
                        title: "3. Looks and Sounds",
                        slug: "looks-sounds",
                        content: `
# Looks and Sounds

Make your sprite talk and change costumes.

## Example
- **say "Hello!"**
- **switch costume**
- **play sound meow**
`
                    },
                    {
                        title: "4. Events (Start Buttons)",
                        slug: "events",
                        content: `
# Events

Events tell your program **when** to start.

## Example
- **when green flag clicked**
- **when sprite clicked**
`
                    },
                    {
                        title: "5. Loops and If/Else",
                        slug: "loops-logic",
                        content: `
# Loops and If/Else

## Repeat
Use **repeat 10** to do something again and again.

## If/Else
Use **if** to make choices.
Example: If touching edge, then bounce.
`
                    },
                    {
                        title: "6. Variables (Score and Timer)",
                        slug: "variables",
                        content: `
# Variables

Variables store numbers like **score** or **time**.

## Example
1. Make a variable called score.
2. When a coin is touched, **change score by 1**.
`
                    }
                ]
            },
            {
                name: "C++",
                slug: "cpp",
                description: "A strong language for building fast games and apps.",
                icon: "Cpu",
                topics: [
                    {
                        title: "1. C++ Basics",
                        slug: "basics",
                        content: `
# C++ Basics

C++ is like a **power tool** for building programs.

\`\`\`cpp
#include <iostream>
using namespace std;

int main() {
  cout << "Hello, C++!";
  return 0;
}
\`\`\`
`
                    },
                    {
                        title: "2. Variables and Output",
                        slug: "variables-io",
                        content: `
# Variables and Output

\`\`\`cpp
#include <iostream>
using namespace std;

int main() {
  int score = 10;
  string name = "Nina";
  cout << name << " has " << score << " points.";
  return 0;
}
\`\`\`
`
                    },
                    {
                        title: "3. If/Else and Loops",
                        slug: "logic-loops",
                        content: `
# If/Else and Loops

\`\`\`cpp
int score = 7;
if (score >= 10) {
  cout << "Level up!";
} else {
  cout << "Try again!";
}
\`\`\`

\`\`\`cpp
for (int i = 1; i <= 3; i++) {
  cout << "Round " << i << endl;
}
\`\`\`
`
                    },
                    {
                        title: "4. Memory: Pointers & References",
                        slug: "memory",
                        content: `
# Pointers & References

Pointers are **addresses** in memory. References are **nicknames**.

\`\`\`cpp
string food = "Pizza";
string &meal = food;
string* ptr = &food;

cout << meal; // Pizza
cout << *ptr; // Pizza
\`\`\`
`
                    },
                    {
                        title: "5. Object-Oriented Programming",
                        slug: "oop",
                        content: `
# Classes and Objects

Classes are blueprints for objects.

\`\`\`cpp
class Pet {
  public:
    string name;
};

int main() {
  Pet dog;
  dog.name = "Rex";
  cout << dog.name;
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
