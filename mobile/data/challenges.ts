export type Challenge = {
  id: string;
  title: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  description: string;
  prompt: string;
  exampleInput: string;
  exampleOutput: string;
  starterCode: string;
  hints: string[];
  tests: { input: string; output: string; explanation: string }[];
  tags: string[];
  timeLimitSec: number;
};

export const challenges: Challenge[] = [
  {
    id: '1',
    title: 'Reverse String',
    difficulty: 'Easy',
    description: 'Flip a word backward.',
    prompt: 'Write a function solve(input) that takes a string and returns it reversed.',
    exampleInput: '"hello"',
    exampleOutput: '"olleh"',
    starterCode:
      "// Reverse the input string\nfunction solve(input) {\n  return input.split('').reverse().join('');\n}",
    hints: [
      "Strings can be turned into arrays with split('')",
      'Arrays can be reversed with reverse()',
      "Join the characters back using join('')",
    ],
    tests: [
      { input: '"abc"', output: '"cba"', explanation: 'Three letters reversed.' },
      { input: '"racecar"', output: '"racecar"', explanation: 'Palindromes stay the same.' },
    ],
    tags: ['strings', 'arrays'],
    timeLimitSec: 180,
  },
  {
    id: '2',
    title: 'Sum of Numbers',
    difficulty: 'Easy',
    description: 'Add up the numbers.',
    prompt: 'Write solve(input) that receives numbers separated by spaces and returns their sum.',
    exampleInput: '"3 4 10"',
    exampleOutput: '"17"',
    starterCode:
      "// Sum all numbers in the input\nfunction solve(input) {\n  const nums = input.trim().split(/\\s+/).map(Number);\n  let total = 0;\n  for (const n of nums) total += n;\n  return String(total);\n}",
    hints: [
      'Use split to separate by spaces',
      'Convert each piece to a Number',
      'Keep a running total',
    ],
    tests: [
      { input: '"5 5 5"', output: '"15"', explanation: 'Three fives add to 15.' },
      { input: '"1 2 3 4"', output: '"10"', explanation: '1+2+3+4 = 10.' },
    ],
    tags: ['loops', 'numbers'],
    timeLimitSec: 180,
  },
  {
    id: '3',
    title: 'Find the Biggest',
    difficulty: 'Easy',
    description: 'Pick the largest number.',
    prompt: 'Write solve(input) that finds the largest number in a list.',
    exampleInput: '"7 2 9 4"',
    exampleOutput: '"9"',
    starterCode:
      "// Find the largest number\nfunction solve(input) {\n  const nums = input.trim().split(/\\s+/).map(Number);\n  let max = nums[0];\n  for (const n of nums) if (n > max) max = n;\n  return String(max);\n}",
    hints: [
      'Start with the first number as max',
      'Compare each number to max',
      'Update max when you see a bigger value',
    ],
    tests: [
      { input: '"10 0 -5"', output: '"10"', explanation: '10 is the largest.' },
      { input: '"8 8 8"', output: '"8"', explanation: 'All same, return 8.' },
    ],
    tags: ['arrays', 'loops'],
    timeLimitSec: 180,
  },
  {
    id: '4',
    title: 'Fizz Buzz',
    difficulty: 'Medium',
    description: 'Say Fizz, Buzz, or the number.',
    prompt:
      'Write solve(input) that prints numbers 1..N. For multiples of 3 output Fizz, for 5 output Buzz, and for both output FizzBuzz. Return a space-separated string.',
    exampleInput: '"8"',
    exampleOutput: '"1 2 Fizz 4 Buzz Fizz 7 8"',
    starterCode:
      "// FizzBuzz from 1 to N\nfunction solve(input) {\n  const n = Number(input.trim());\n  const out = [];\n  for (let i = 1; i <= n; i++) {\n    if (i % 15 === 0) out.push('FizzBuzz');\n    else if (i % 3 === 0) out.push('Fizz');\n    else if (i % 5 === 0) out.push('Buzz');\n    else out.push(String(i));\n  }\n  return out.join(' ');\n}",
    hints: [
      'Check 15 first so FizzBuzz wins',
      'Use an array and join at the end',
      'Loop from 1 to N',
    ],
    tests: [
      { input: '"3"', output: '"1 2 Fizz"', explanation: '3 is Fizz.' },
      { input: '"5"', output: '"1 2 Fizz 4 Buzz"', explanation: '5 is Buzz.' },
    ],
    tags: ['loops', 'conditionals'],
    timeLimitSec: 240,
  },
  {
    id: '5',
    title: 'Count the Vowels',
    difficulty: 'Medium',
    description: 'How many vowels are inside?',
    prompt: 'Write solve(input) that counts a, e, i, o, u in the input string.',
    exampleInput: '"coding"',
    exampleOutput: '"2"',
    starterCode:
      "// Count vowels in the input\nfunction solve(input) {\n  const text = input.toLowerCase();\n  const vowels = new Set(['a', 'e', 'i', 'o', 'u']);\n  let count = 0;\n  for (const ch of text) if (vowels.has(ch)) count++;\n  return String(count);\n}",
    hints: [
      'Lowercase the input so you match A and a',
      'Use a set to check vowels fast',
      'Loop through each character',
    ],
    tests: [
      { input: '"AEIOU"', output: '"5"', explanation: 'All vowels.' },
      { input: '"rhythm"', output: '"0"', explanation: 'No vowels.' },
    ],
    tags: ['strings', 'sets'],
    timeLimitSec: 240,
  },
  {
    id: '6',
    title: 'Mirror Words',
    difficulty: 'Hard',
    description: 'Detect if a word reads the same.',
    prompt: 'Write solve(input) that returns YES if the string is a palindrome, else NO.',
    exampleInput: '"level"',
    exampleOutput: '"YES"',
    starterCode:
      "// Check for palindrome\nfunction solve(input) {\n  const text = input.trim();\n  const reversed = text.split('').reverse().join('');\n  return text === reversed ? 'YES' : 'NO';\n}",
    hints: [
      'Reverse the string and compare',
      'Trim extra spaces first',
      'Return YES or NO as uppercase strings',
    ],
    tests: [
      { input: '"noon"', output: '"YES"', explanation: 'Reads the same.' },
      { input: '"robot"', output: '"NO"', explanation: 'Not the same backward.' },
    ],
    tags: ['strings', 'logic'],
    timeLimitSec: 240,
  },
];

export const getChallengeById = (id: string) =>
  challenges.find((challenge) => challenge.id === id);
