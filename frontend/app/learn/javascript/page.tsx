"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

const JS_FULL_NOTES = [
  {
    category: "The Basics",
    topics: [
      {
        title: "Variables (Storage)",
        info: "Think of variables as boxes with labels. 'const' is a locked box (can't change), 'let' is an open box (can change).",
        code: "const name = 'Avishkar';\nlet speed = 0;\nspeed = 100; // Allowed"
      },
      {
        title: "Data Types",
        info: "JavaScript handles different types of data: String (text), Number (digits), Boolean (true/false), and Objects.",
        code: "let isReady = true;\nlet score = 9.5;"
      }
    ]
  },
  {
    category: "Decision Making",
    topics: [
      {
        title: "If/Else Statements",
        info: "This allows your code to take different paths based on conditions.",
        code: "if (score > 10) {\n  console.log('Win!');\n} else {\n  console.log('Try again');\n}"
      },
      {
        title: "Loops",
        info: "Loops repeat an action until a condition is met. Great for lists!",
        code: "for (let i = 0; i < 5; i++) {\n  console.log('Iteration: ' + i);\n}"
      }
    ]
  },
  {
    category: "Functions & Logic",
    topics: [
      {
        title: "Arrow Functions",
        info: "Short, modern way to write logic. They 'point' to what they do.",
        code: "const greet = (user) => `Hello ${user}`;\nconsole.log(greet('Coder'));"
      },
      {
        title: "Scope",
        info: "Scope defines where a variable can be seen. Variables inside a function usually can't be seen outside.",
        code: "// Global vs Local\nconst x = 10;\nfunction show() { let y = 5; }"
      }
    ]
  },
  {
    category: "Modern JS (ES6+)",
    topics: [
      {
        title: "Destructuring",
        info: "A fast way to unpack values from arrays or objects into distinct variables.",
        code: "const user = { id: 1, tag: 'Hyperloop' };\nconst { tag } = user; // tag = 'Hyperloop'"
      },
      {
        title: "Spread Operator (...)",
        info: "Used to copy or combine arrays and objects easily.",
        code: "const arr1 = [1, 2];\nconst arr2 = [...arr1, 3, 4]; // [1,2,3,4]"
      }
    ]
  },
  {
    category: "Asynchronous JS",
    topics: [
      {
        title: "Promises & Async/Await",
        info: "Used when code needs to wait for something (like fetching data from a database).",
        code: "async function fetchData() {\n  const data = await fetch('url');\n  return data.json();\n}"
      }
    ]
  }
];

export default function JavaScriptLearnPage() {
  return (
    <div className="container mx-auto py-12 px-6 max-w-5xl space-y-12">
      <header className="space-y-4">
        <div className="flex items-center gap-2">
          <Badge className="bg-yellow-400 text-black hover:bg-yellow-500">JS Quest</Badge>
          <span className="text-sm font-medium text-muted-foreground">Module 101</span>
        </div>
        <h1 className="text-5xl font-extrabold tracking-tighter">JavaScript Master Notes</h1>
        <p className="text-xl text-muted-foreground max-w-2xl">
          Everything you need to go from zero to building complex web applications. 
          Explained in plain English.
        </p>
      </header>

      <Separator className="my-8" />

      {JS_FULL_NOTES.map((section, index) => (
        <section key={index} className="space-y-6">
          <h2 className="text-2xl font-bold border-l-4 border-yellow-400 pl-4">
            {section.category}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {section.topics.map((item, tIndex) => (
              <Card key={tIndex} className="bg-card/50 backdrop-blur shadow-sm">
                <CardHeader>
                  <CardTitle className="text-lg">{item.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.info}
                  </p>
                  <div className="relative group">
                    <div className="absolute -inset-1 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-lg blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
                    <pre className="relative p-4 rounded-lg bg-zinc-950 text-yellow-100 text-xs font-mono overflow-x-auto">
                      <code>{item.code}</code>
                    </pre>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      ))}

      <footer className="pt-20 text-center">
        <p className="text-muted-foreground italic">
          "The best way to learn is by doing. Copy these snippets and try them in your browser console!"
        </p>
      </footer>
    </div>
  );
}