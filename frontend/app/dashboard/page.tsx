"use client";

import { useEffect, useState } from "react";
import api from "@/lib/axios";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import Link from "next/link";
import { Trophy, Code2, Users, PlusCircle, Star, Zap, Flame, Target, ArrowRight } from "lucide-react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

export default function DashboardPage() {
    const router = useRouter();
    const [user, setUser] = useState<any>(null);
    const [progress, setProgress] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [userRes, progressRes] = await Promise.all([
                    api.get("/users/me"),
                    api.get("/users/progress")
                ]);
                setUser(userRes.data);
                setProgress(progressRes.data);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    if (loading) return null;

    const currentLevel = user?.level || 1;
    const totalXP = progress?.totalXP || 0;
    const levelProgressXP = totalXP % 100;
    const xpPercentage = levelProgressXP;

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
            {/* Welcome Header */}
            <motion.div 
                className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4"
                variants={itemVariants}
            >
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">
                        Welcome back, {user?.username}
                    </h1>
                    <p className="text-muted-foreground mt-1">Ready to continue your journey?</p>
                </div>
                <Button asChild className="group">
                    <Link href="/challenge/1" className="flex items-center gap-2">
                        <Code2 className="h-4 w-4" />
                        Solve Challenge
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                </Button>
            </motion.div>

            {/* Stats Grid */}
            <motion.div 
                className="grid gap-4 md:grid-cols-2 lg:grid-cols-4"
                variants={itemVariants}
            >
                {/* Level Card */}
                <Card variant="elevated">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Current Level</CardTitle>
                        <Trophy className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <motion.div 
                            className="text-4xl font-bold tracking-tight"
                            initial={{ scale: 0.5, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                        >
                            {currentLevel}
                        </motion.div>
                        <p className="text-xs text-muted-foreground mt-1">Keep climbing</p>
                    </CardContent>
                </Card>

                {/* XP Progress Card */}
                <Card variant="elevated" className="col-span-2">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">XP Progress</CardTitle>
                        <span className="text-xs text-muted-foreground">{levelProgressXP} / 100 XP</span>
                    </CardHeader>
                    <CardContent>
                        <Progress value={xpPercentage} size="lg" className="mt-2" />
                        <div className="flex items-center justify-between mt-3">
                            <p className="text-xs text-muted-foreground">
                                {100 - xpPercentage} XP to Level {currentLevel + 1}
                            </p>
                            <div className="flex items-center gap-1">
                                <Target className="h-3 w-3 text-muted-foreground" />
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Weekly XP Card */}
                <Card variant="elevated">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Weekly XP</CardTitle>
                        <Flame className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <motion.div 
                            className="text-4xl font-bold tracking-tight"
                            initial={{ scale: 0.5, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
                        >
                            {progress?.weeklyXP || 0}
                        </motion.div>
                        <p className="text-xs text-muted-foreground mt-1">This week</p>
                    </CardContent>
                </Card>
            </motion.div>

            {/* Quick Actions */}
            <motion.div 
                className="grid gap-4 md:grid-cols-2"
                variants={itemVariants}
            >
                <Link href="/clubs" className="block group">
                    <Card className="h-full transition-all duration-300 hover:border-foreground/20 hover:shadow-elevated">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-3 text-base">
                                <div className="h-10 w-10 rounded-lg bg-muted flex items-center justify-center">
                                    <Users className="h-5 w-5" />
                                </div>
                                Join a Club
                                <ArrowRight className="h-4 w-4 ml-auto opacity-0 -translate-x-2 transition-all group-hover:opacity-100 group-hover:translate-x-0" />
                            </CardTitle>
                            <CardDescription>
                                Collaborate and compete with others.
                            </CardDescription>
                        </CardHeader>
                    </Card>
                </Link>

                <div 
                    onClick={() => {
                        if (currentLevel < 10) toast.error("You need Level 10 to create a club.");
                        else router.push('/clubs/create');
                    }} 
                    className="block group cursor-pointer"
                >
                    <Card 
                        className={cn(
                            "h-full transition-all duration-300",
                            currentLevel >= 10 
                                ? "hover:border-foreground/20 hover:shadow-elevated" 
                                : "opacity-60 cursor-not-allowed"
                        )}
                    >
                        <CardHeader>
                            <CardTitle className="flex items-center gap-3 text-base">
                                <div className={cn(
                                    "h-10 w-10 rounded-lg flex items-center justify-center",
                                    currentLevel >= 10 ? "bg-muted" : "bg-muted/50"
                                )}>
                                    <PlusCircle className="h-5 w-5" />
                                </div>
                                Create Club
                                {currentLevel < 10 && (
                                    <span className="text-xs font-normal text-muted-foreground ml-auto">
                                        Requires Level 10
                                    </span>
                                )}
                            </CardTitle>
                            <CardDescription>
                                {currentLevel >= 10 
                                    ? "Start your own coding club." 
                                    : `${10 - currentLevel} more levels to unlock.`
                                }
                            </CardDescription>
                        </CardHeader>
                    </Card>
                </div>
            </motion.div>

            {/* Badges Section */}
            <motion.div variants={itemVariants}>
                <div className="flex items-center gap-2 mb-4">
                    <Star className="h-5 w-5 text-muted-foreground" />
                    <h3 className="text-lg font-semibold tracking-tight">Your Badges</h3>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
                    {user?.badges && user.badges.length > 0 ? user.badges.map((badge: string, i: number) => (
                        <motion.div 
                            key={i}
                            initial={{ scale: 0, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ delay: i * 0.1, type: "spring", stiffness: 200 }}
                        >
                            <Card className="text-center">
                                <CardContent className="pt-6 pb-4">
                                    <div className="h-12 w-12 rounded-lg bg-muted flex items-center justify-center mx-auto mb-3">
                                        <Star className="h-6 w-6" />
                                    </div>
                                    <span className="text-xs font-medium uppercase tracking-wider">
                                        {badge}
                                    </span>
                                </CardContent>
                            </Card>
                        </motion.div>
                    )) : (
                        <Card className="col-span-full">
                            <CardContent className="py-12 text-center">
                                <div className="h-16 w-16 rounded-xl bg-muted flex items-center justify-center mx-auto mb-4">
                                    <Target className="h-8 w-8 text-muted-foreground" />
                                </div>
                                <p className="text-muted-foreground text-sm">
                                    No badges yet. Complete challenges to earn them.
                                </p>
                                <Button asChild variant="outline" className="mt-4">
                                    <Link href="/challenge/1">Start Your First Challenge</Link>
                                </Button>
                            </CardContent>
                        </Card>
                    )}
                </div>
            </motion.div>
        </motion.div>
    );
}
