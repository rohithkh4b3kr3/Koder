"use client";

import { useMemo, useState, use } from "react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

type Question = {
  id: string;
  text: string;
  choices: { id: string; text: string; correct: boolean }[];
};

export default function QuizPage({ params }: { params: Promise<{ phase: string }> }) {
  const { phase } = use(params);

  const q: Question = useMemo(
    () => ({
      id: "q1",
      text: "Which line prints the word Hello?",
      choices: [
        { id: "a", text: "echo('Hello')", correct: false },
        { id: "b", text: "print('Hello')", correct: true },
        { id: "c", text: "console.log('Hello')", correct: false },
        { id: "d", text: "say Hello", correct: false },
      ],
    }),
    []
  );

  const [picked, setPicked] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const correct = q.choices.find((c) => c.correct)?.id;
  const isCorrect = submitted && picked === correct;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-black tracking-tight">Quiz</h1>
        <p className="text-foreground/60">{phase.replace("-", " ").toUpperCase()} • Python</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Quick Check</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="text-sm font-semibold">{q.text}</div>

          <div className="grid gap-2">
            {q.choices.map((c) => {
              const selected = picked === c.id;
              const state = submitted ? (c.correct ? "border-emerald-500" : selected ? "border-red-500" : "") : "";

              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => !submitted && setPicked(c.id)}
                  className={`text-left rounded-2xl border border-gray-200 dark:border-gray-800 bg-card px-4 py-3 transition-colors hover:bg-gray-50 dark:hover:bg-gray-900 ${state}`}
                >
                  <div className="font-mono text-xs text-foreground/60">{c.id.toUpperCase()}</div>
                  <div className={selected ? "font-semibold" : ""}>{c.text}</div>
                </button>
              );
            })}
          </div>

          {!submitted ? (
            <Button className="w-full" disabled={!picked} onClick={() => setSubmitted(true)}>
              Submit
            </Button>
          ) : (
            <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-card p-4 text-sm">
              <div className="font-semibold">Result</div>
              <div className={isCorrect ? "text-emerald-600" : "text-red-600"}>
                {isCorrect ? "Correct! +40 XP (demo)" : "Not correct. Try again tomorrow for bonus XP!"}
              </div>
            </div>
          )}

          <div className="flex gap-3">
            <Button asChild variant="outline">
              <Link href={`/learn/python/${phase}/practice`}>Back</Link>
            </Button>
            <Button asChild className="ml-auto">
              <Link href="/languages">Finish</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
