"use client";

import Link from "next/link";
import { use } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function LessonPage({ params }: { params: Promise<{ phase: string }> }) {
  const { phase } = use(params);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-black tracking-tight">Lesson</h1>
        <p className="text-foreground/60">{phase.replace("-", " ").toUpperCase()} • Python</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Variables + Print</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="text-sm text-foreground/80">
            In Python, you can store a value in a variable and print it.
          </div>

          <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900 p-4 font-mono text-sm">
            <div>x = 5</div>
            <div>name = &quot;Koder&quot;</div>
            <div>print(x)</div>
            <div>print(name)</div>
          </div>

          <div className="flex gap-3">
            <Button asChild variant="outline">
              <Link href="/languages">Back to Languages</Link>
            </Button>
            <Button asChild className="ml-auto">
              <Link href={`/learn/python/${phase}/practice`}>Next: Practice</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
