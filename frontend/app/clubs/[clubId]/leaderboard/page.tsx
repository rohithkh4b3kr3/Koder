"use client";
import { useEffect, useState, use } from "react";
import api from "@/lib/axios";
import { Card, CardContent } from "@/components/ui/card";
import { Trophy } from "lucide-react";
import { motion } from "framer-motion";

export default function ClubLeaderboardPage({ params }: { params: Promise<{ clubId: string }> }) {
    const { clubId } = use(params);
    const [leaderboard, setLeaderboard] = useState<any[]>([]);

    useEffect(() => {
        api.get(`/clubs/${clubId}/leaderboard`).then(res => {
            setLeaderboard(res.data.leaderboard);
        }).catch(e => console.error(e));
    }, [clubId]);

    return (
        <div className="max-w-2xl mx-auto space-y-6">
            <h1 className="text-2xl font-bold flex items-center gap-2">
                <Trophy className="h-6 w-6 text-yellow-500" /> Club Leaderboard
            </h1>
            <Card>
                <CardContent className="p-0">
                    {leaderboard.map((entry, index) => (
                        <motion.div
                            key={entry.userId}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.05 }}
                            className="flex items-center justify-between p-4 border-b border-gray-100 dark:border-gray-800 last:border-0 hover:bg-gray-50 dark:hover:bg-zinc-900 transition-colors"
                        >
                            <div className="flex items-center gap-4">
                                <span className={`font-bold w-6 text-center ${index < 3 ? 'text-yellow-500' : 'text-gray-400'}`}>#{index + 1}</span>
                                <div>
                                    <p className="font-medium">User {entry.userId.slice(0, 5)}</p>
                                    <p className="text-xs text-gray-500">Member</p>
                                </div>
                            </div>
                            <div className="font-bold text-lg">
                                Lvl {entry.level}
                            </div>
                        </motion.div>
                    ))}
                    {leaderboard.length === 0 && <div className="p-8 text-center text-gray-500">No data available</div>}
                </CardContent>
            </Card>
        </div>
    )
}
