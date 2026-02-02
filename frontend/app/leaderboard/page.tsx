"use client";

import { useEffect, useMemo, useState } from "react";
import api from "@/lib/axios";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Trophy } from "lucide-react";
import { cn } from "@/lib/utils";

type Me = {
  id: string;
  username: string;
};

type Entry = {
  userId: string;
  username: string;
  level: number;
  totalXP: number;
};

export default function LeaderboardPage() {
  const [me, setMe] = useState<Me | null>(null);
  const [leaderboard, setLeaderboard] = useState<Entry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const [meRes, lbRes] = await Promise.all([api.get("/users/me"), api.get("/levels/leaderboard")]);
        setMe(meRes.data);
        setLeaderboard(lbRes.data.leaderboard ?? []);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const myIndex = useMemo(() => {
    if (!me) return -1;
    return leaderboard.findIndex((e) => e.userId === me.id);
  }, [leaderboard, me]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-black tracking-tight flex items-center gap-2">
          <Trophy className="h-6 w-6 text-yellow-500" /> Weekly Leaderboard
        </h1>
        <p className="text-foreground/60">Climb ranks by earning XP.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Global Ranking</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {loading ? (
            <div className="p-6 text-sm text-foreground/60">Loading leaderboard...</div>
          ) : leaderboard.length === 0 ? (
            <div className="p-6 text-sm text-foreground/60">No leaderboard data yet.</div>
          ) : (
            <div className="divide-y divide-gray-100 dark:divide-gray-800">
              {leaderboard.slice(0, 50).map((row, idx) => {
                const isMe = me && row.userId === me.id;
                return (
                  <div
                    key={row.userId}
                    className={cn(
                      "flex items-center justify-between gap-4 px-4 py-3",
                      isMe && "bg-gray-50 dark:bg-gray-900"
                    )}
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <div className={cn("w-10 text-center font-black", idx < 3 ? "text-yellow-500" : "text-foreground/50")}>
                        #{idx + 1}
                      </div>
                      <div className="min-w-0">
                        <div className="font-semibold truncate">
                          {row.username}
                          {isMe ? " (You)" : ""}
                        </div>
                        <div className="text-xs text-foreground/60">Lvl {row.level}</div>
                      </div>
                    </div>
                    <div className="text-sm font-bold">{row.totalXP} XP</div>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>

      {myIndex >= 0 && (
        <div className="text-sm text-foreground/60">
          Your rank: <span className="font-semibold text-foreground">#{myIndex + 1}</span>
        </div>
      )}
    </div>
  );
}
