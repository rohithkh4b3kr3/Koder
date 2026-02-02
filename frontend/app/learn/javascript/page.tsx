"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function JavaScriptLearnPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-black tracking-tight">JavaScript Quest</h1>
        <p className="text-foreground/60">Coming soon in MVP — start Python for now.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Demo</CardTitle>
        </CardHeader>
        <CardContent>
          <Button asChild>
            <Link href="/learn/python">Go to Python</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
