"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import api from "@/lib/axios";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { ChevronRight, FileText } from "lucide-react";

type Phase = {
  id: "phase-1" | "phase-2" | "phase-3";
  title: string;
  description: string;
  progress: number;
  locked: boolean;
};

export default function PythonLearnHome() {
  const [topicsData, setTopicsData] = useState<any>(null);
  const [topicsLoading, setTopicsLoading] = useState(true);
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

  useEffect(() => {
    api.get("/learn/python/topics")
      .then((res) => setTopicsData(res.data))
      .catch((err) => console.error(err))
      .finally(() => setTopicsLoading(false));
  }, []);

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

      <div className="space-y-3 pt-6">
        <h2 className="text-2xl font-bold tracking-tight">Topic Library</h2>
        <p className="text-sm text-muted-foreground">
          Short lessons with simple examples. Pick any topic to learn fast.
        </p>
      </div>

      {topicsLoading ? (
        <div className="text-center text-sm text-muted-foreground">Loading topics...</div>
      ) : topicsData ? (
        <div className="grid gap-3 max-w-3xl">
          {topicsData.topics.map((topic: any, idx: number) => (
            <Link key={topic.id} href={`/learn/python/${topic.slug}`}>
              <Card className="p-4 hover:bg-gray-50 dark:hover:bg-zinc-900 transition-colors flex items-center justify-between group cursor-pointer">
                <div className="flex items-center gap-4">
                  <div className="h-8 w-8 rounded-full bg-gray-100 dark:bg-zinc-800 flex items-center justify-center text-xs font-mono">
                    {idx + 1}
                  </div>
                  <div className="font-medium flex items-center gap-2">
                    <FileText className="h-4 w-4 text-gray-400" />
                    {topic.title}
                  </div>
                </div>
                <ChevronRight className="h-4 w-4 text-gray-400 group-hover:translate-x-1 transition-transform" />
              </Card>
            </Link>
          ))}
        </div>
      ) : (
        <div className="text-center text-sm text-muted-foreground">Topics not found.</div>
      )}
    </div>
  );
}
