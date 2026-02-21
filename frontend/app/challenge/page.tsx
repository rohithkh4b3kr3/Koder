"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { challenges } from "@/lib/challenges";
import { ArrowRight, Clock, Sparkles, Star } from "lucide-react";

const difficultyColor: Record<string, string> = {
  Easy: "bg-emerald-500/15 text-emerald-600 border-emerald-500/30",
  Medium: "bg-amber-500/15 text-amber-600 border-amber-500/30",
  Hard: "bg-rose-500/15 text-rose-600 border-rose-500/30"
};

export default function ChallengeHubPage() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.08 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 16 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.45 } }
  };

  return (
    <motion.div
      className="space-y-8 container mx-auto px-4 py-8"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.div className="text-center space-y-4" variants={itemVariants}>
        <div className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium">
          <Sparkles className="h-3 w-3 text-primary" />
          New quests every week
        </div>
        <h1 className="text-4xl font-bold tracking-tight">Challenge Hub</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Pick a quest, earn stars, and level up. Each challenge includes hints, tests, and a
          personalized IDE.
        </p>
      </motion.div>

      <motion.div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3" variants={itemVariants}>
        {challenges.map((challenge) => (
          <Card key={challenge.id} className="h-full border-2">
            <CardHeader className="space-y-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-2">
                  <Star className="h-4 w-4 text-primary" />
                  <span className="text-xs font-medium">Quest {challenge.id}</span>
                </div>
                <Badge
                  variant="outline"
                  className={difficultyColor[challenge.difficulty] || "text-muted-foreground"}
                >
                  {challenge.difficulty}
                </Badge>
              </div>
              <CardTitle className="text-xl">{challenge.title}</CardTitle>
              <CardDescription>{challenge.description}</CardDescription>
              <div className="flex flex-wrap items-center gap-2">
                {challenge.tags.map((tag) => (
                  <Badge key={tag} variant="secondary">
                    {tag}
                  </Badge>
                ))}
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Clock className="h-3 w-3" />
                {Math.round(challenge.timeLimitSec / 60)} min quest time
              </div>
              <Button asChild className="w-full">
                <Link href={`/challenge/${challenge.id}`} className="flex items-center justify-center gap-2">
                  Start Challenge
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </motion.div>
    </motion.div>
  );
}
