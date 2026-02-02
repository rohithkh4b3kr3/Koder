"use client";

import { useEffect, useState } from "react";
import api from "@/lib/axios";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { motion } from "framer-motion";
import { Trophy, Flame, Star, Target, User } from "lucide-react";

type Me = {
    id: string;
    name: string;
    username: string;
    email: string;
    level: number;
    totalXP: number;
    badges: string[];
};

type Progression = {
    level: number;
    totalXP: number;
    weeklyXP: number;
    nextLevelXP: number;
};

export default function ProfilePage() {
    const [me, setMe] = useState<Me | null>(null);
    const [progress, setProgress] = useState<Progression | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const load = async () => {
            try {
                const [meRes, progRes] = await Promise.all([api.get("/users/me"), api.get("/users/progress")]);
                setMe(meRes.data);
                setProgress(progRes.data);
            } finally {
                setLoading(false);
            }
        };
        load();
    }, []);

    if (loading) return null;

    const level = me?.level ?? 1;
    const totalXP = me?.totalXP ?? 0;
    const nextLevelXP = progress?.nextLevelXP ?? level * 100;
    const currentLevelFloor = (level - 1) * 100;
    const intoLevel = Math.max(0, totalXP - currentLevelFloor);
    const need = Math.max(1, nextLevelXP - currentLevelFloor);
    const pct = Math.min(100, Math.round((intoLevel / need) * 100));

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.08 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { 
            opacity: 1, 
            y: 0,
            transition: { duration: 0.5, ease: "easeOut" }
        }
    };

    return (
        <motion.div 
            className="space-y-8"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
        >
            {/* Header */}
            <motion.div variants={itemVariants}>
                <h1 className="text-3xl font-bold tracking-tight">Profile</h1>
                <p className="text-muted-foreground mt-1">Your stats, badges, and progress.</p>
            </motion.div>

            {/* Player Card & Stats */}
            <motion.div 
                className="grid gap-4 md:grid-cols-3"
                variants={itemVariants}
            >
                {/* Player Card */}
                <Card variant="elevated" className="md:col-span-2">
                    <CardHeader>
                        <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                            <User className="h-4 w-4" />
                            Player Card
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="flex items-center gap-6">
                        <motion.div 
                            className="h-16 w-16 rounded-xl bg-foreground text-background flex items-center justify-center text-2xl font-bold"
                            whileHover={{ scale: 1.05 }}
                            transition={{ type: "spring", stiffness: 300 }}
                        >
                            {(me?.username?.[0] ?? "U").toUpperCase()}
                        </motion.div>
                        <div className="min-w-0 flex-1">
                            <div className="text-xl font-bold truncate">{me?.username ?? "Player"}</div>
                            <div className="text-sm text-muted-foreground truncate">{me?.email ?? ""}</div>
                        </div>
                        <div className="text-right">
                            <div className="text-xs text-muted-foreground uppercase tracking-wider">Level</div>
                            <motion.div 
                                className="text-3xl font-bold"
                                initial={{ scale: 0.5, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                transition={{ delay: 0.2, type: "spring" }}
                            >
                                {level}
                            </motion.div>
                        </div>
                    </CardContent>
                </Card>

                {/* Weekly XP Card */}
                <Card variant="elevated">
                    <CardHeader>
                        <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                            <Flame className="h-4 w-4" />
                            Weekly XP
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <motion.div 
                            className="text-4xl font-bold"
                            initial={{ scale: 0.5, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ delay: 0.3, type: "spring" }}
                        >
                            {progress?.weeklyXP ?? 0}
                        </motion.div>
                        <div className="text-xs text-muted-foreground mt-1">Resets weekly</div>
                    </CardContent>
                </Card>
            </motion.div>

            {/* Level Progress */}
            <motion.div variants={itemVariants}>
                <Card variant="elevated">
                    <CardHeader>
                        <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                            <Target className="h-4 w-4" />
                            Level Progress
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex items-center justify-between text-sm">
                            <span className="font-medium">{intoLevel} / {need} XP</span>
                            <span className="text-muted-foreground">{pct}%</span>
                        </div>
                        <Progress value={pct} size="lg" />
                        <div className="flex items-center justify-between">
                            <p className="text-xs text-muted-foreground">
                                {Math.max(0, need - intoLevel)} XP to next level
                            </p>
                            <div className="flex items-center gap-2">
                                <Trophy className="h-4 w-4 text-muted-foreground" />
                                <span className="text-xs font-medium">Level {level + 1}</span>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </motion.div>

            {/* Badges */}
            <motion.div variants={itemVariants}>
                <Card variant="elevated">
                    <CardHeader>
                        <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                            <Star className="h-4 w-4" />
                            Badges Collection
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        {me?.badges?.length ? (
                            <div className="grid gap-3 grid-cols-2 md:grid-cols-4">
                                {me.badges.map((b, i) => (
                                    <motion.div 
                                        key={b}
                                        initial={{ scale: 0, opacity: 0 }}
                                        animate={{ scale: 1, opacity: 1 }}
                                        transition={{ delay: i * 0.1, type: "spring" }}
                                        whileHover={{ scale: 1.05 }}
                                    >
                                        <div className="rounded-xl border border-border bg-muted/50 px-4 py-6 text-center">
                                            <div className="h-10 w-10 rounded-lg bg-card border border-border flex items-center justify-center mx-auto mb-3">
                                                <Star className="h-5 w-5" />
                                            </div>
                                            <div className="text-xs font-medium uppercase tracking-wider">{b}</div>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-8">
                                <div className="h-16 w-16 rounded-xl bg-muted flex items-center justify-center mx-auto mb-4">
                                    <Target className="h-8 w-8 text-muted-foreground" />
                                </div>
                                <p className="text-muted-foreground text-sm">
                                    No badges yet. Complete challenges to earn them.
                                </p>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </motion.div>
        </motion.div>
    );
}
