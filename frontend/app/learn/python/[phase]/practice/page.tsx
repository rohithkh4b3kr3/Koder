"use client";

import { useMemo, useState, use } from "react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

export default function PracticePage({ params }: { params: Promise<{ phase: string }> }) {
  const { phase } = use(params);
  const [answer, setAnswer] = useState("");

  const normalized = useMemo(() => answer.trim().toLowerCase(), [answer]);
  const correct = normalized === "print(10)" || normalized === "print (10)";

  const check = () => {
    if (correct) toast.success("Correct! +20 XP (demo)");
    else toast.error("Try again. Hint: use print(...) to show a number.");
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-black tracking-tight">Practice</h1>
        <p className="text-foreground/60">{phase.replace("-", " ").toUpperCase()} • Python</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Task: Print the number 10</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="text-sm text-foreground/70">Type the Python line that prints 10:</div>

          <div className="flex gap-2">
            <Input value={answer} onChange={(e) => setAnswer(e.target.value)} placeholder="e.g. print(10)" />
            <Button onClick={check}>Check</Button>
          </div>

          <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-card p-3 text-sm">
            <div className="font-semibold">Instant feedback</div>
            <div className={correct ? "text-emerald-600" : "text-foreground/60"}>
              {answer.length === 0 ? "Type an answer to get feedback." : correct ? "Correct!" : "Not quite."}
            </div>
          </div>

          <div className="flex gap-3">
            <Button asChild variant="outline">
              <Link href={`/learn/python/${phase}/lesson`}>Back</Link>
            </Button>
            <Button asChild className="ml-auto">
              <Link href={`/learn/python/${phase}/quiz`}>Next: Quiz</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
