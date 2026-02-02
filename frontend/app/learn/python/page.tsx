"use client";

import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

type Phase = {
  id: "phase-1" | "phase-2" | "phase-3";
  title: string;
  description: string;
  progress: number;
  locked: boolean;
};

export default function PythonLearnHome() {
  const phases: Phase[] = [
    {
      id: "phase-1",
      title: "Phase 1: Basics",
      description: "Variables, input/output, and simple math.",
      progress: 60,
      locked: false,
    },
    {
      id: "phase-2",
      title: "Phase 2: Logic",
      description: "If/else, loops, and patterns.",
      progress: 0,
      locked: false,
    },
    {
      id: "phase-3",
      title: "Phase 3: Mini Project",
      description: "Build something small and fun.",
      progress: 0,
      locked: true,
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-black tracking-tight">Python Quest</h1>
        <p className="text-foreground/60">Complete phases to unlock projects and earn badges.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Continue Learning</CardTitle>
          <CardDescription>Jump back in where you left off.</CardDescription>
        </CardHeader>
        <CardContent>
          <Button asChild>
            <Link href="/learn/python/phase-1/lesson">Resume Phase 1</Link>
          </Button>
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {phases.map((p) => (
          <Card key={p.id} className="border border-gray-200 dark:border-gray-800">
            <CardHeader>
              <CardTitle className="text-base">{p.title}</CardTitle>
              <CardDescription>{p.description}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs text-foreground/60">
                  <span>Progress</span>
                  <span>{p.progress}%</span>
                </div>
                <Progress value={p.progress} />
              </div>

              <Button asChild className="w-full" disabled={p.locked}>
                <Link href={`/learn/python/${p.id}/lesson`}>{p.locked ? "Locked" : p.progress > 0 ? "Continue" : "Start"}</Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
