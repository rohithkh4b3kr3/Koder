export type LearnTopic = {
  title: string;
  slug: string;
  content: string;
};

export type LearnLanguage = {
  name: string;
  slug: string;
  description: string;
  topics: LearnTopic[];
};

export const fallbackLanguages: LearnLanguage[] = [
  {
    name: 'JavaScript',
    slug: 'javascript',
    description: 'Make web pages come alive with simple, kid-friendly code.',
    topics: [
      {
        title: '1. Welcome to JavaScript',
        slug: 'intro',
        content: `# Welcome to JavaScript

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
`,
      },
      {
        title: '2. Variables (Boxes for Values)',
        slug: 'variables',
        content: `# Variables

Variables are **boxes** that hold values.

\`\`\`javascript
const pet = "cat";
let score = 0;
score = score + 1;
\`\`\`
`,
      },
      {
        title: '3. If/Else and Loops',
        slug: 'logic-loops',
        content: `# If/Else and Loops

## If/Else
\`\`\`javascript
const score = 12;
if (score >= 10) {
  console.log("Level up!");
} else {
  console.log("Try again!");
}
\`\`\`

## Loops
\`\`\`javascript
for (let i = 1; i <= 3; i++) {
  console.log("Round " + i);
}
\`\`\`
`,
      },
    ],
  },
  {
    name: 'Python',
    slug: 'python',
    description: 'A friendly language that reads like English.',
    topics: [
      {
        title: '1. Python Style and Indentation',
        slug: 'syntax',
        content: `# Python Style and Indentation

Python uses **spaces** to show blocks of code.

\`\`\`python
if 5 > 2:
    print("Five is bigger!")
\`\`\`
`,
      },
      {
        title: '2. Variables and Types',
        slug: 'variables',
        content: `# Variables

Variables are labels for values.

\`\`\`python
name = "Mia"
age = 10
\`\`\`
`,
      },
      {
        title: '3. Loops (Repeat Steps)',
        slug: 'loops',
        content: `# Loops

\`\`\`python
for i in range(1, 4):
    print("Round", i)
\`\`\`
`,
      },
    ],
  },
  {
    name: 'Scratch',
    slug: 'scratch',
    description: 'Build games with colorful blocks. No typing needed!',
    topics: [
      {
        title: '1. Welcome to Scratch',
        slug: 'intro',
        content: `# Welcome to Scratch

Scratch uses **blocks** you snap together like LEGO.

1. Pick a sprite.
2. Drag **when green flag clicked**.
3. Add **say Hello! for 2 seconds**.
`,
      },
      {
        title: '2. Motion Blocks',
        slug: 'motion',
        content: `# Motion Blocks

Move your sprite around the screen.

- move 10 steps
- turn 15 degrees
`,
      },
    ],
  },
  {
    name: 'C++',
    slug: 'cpp',
    description: 'A strong language for building fast games and apps.',
    topics: [
      {
        title: '1. C++ Basics',
        slug: 'basics',
        content: `# C++ Basics

\`\`\`cpp
#include <iostream>
using namespace std;

int main() {
  cout << "Hello, C++!";
  return 0;
}
\`\`\`
`,
      },
      {
        title: '2. If/Else and Loops',
        slug: 'logic-loops',
        content: `# If/Else and Loops

\`\`\`cpp
int score = 7;
if (score >= 10) {
  cout << "Level up!";
} else {
  cout << "Try again!";
}
\`\`\`
`,
      },
    ],
  },
];

export const getFallbackLanguage = (slug: string) =>
  fallbackLanguages.find((lang) => lang.slug === slug);

export const getFallbackTopic = (langSlug: string, topicSlug: string) =>
  getFallbackLanguage(langSlug)?.topics.find((topic) => topic.slug === topicSlug);
