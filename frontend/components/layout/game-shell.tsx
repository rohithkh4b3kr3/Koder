"use client";

import { useEffect, useState } from "react";
import api from "@/lib/axios";
import { GameSidebar } from "@/components/layout/game-sidebar";
import { GameTopbar } from "@/components/layout/game-topbar";
import { motion, AnimatePresence } from "framer-motion";
import { Loader2 } from "lucide-react";

type UserMe = {
    id: string;
    name: string;
    username: string;
    email: string;
    level: number;
    totalXP: number;
    badges: string[];
    role?: "student" | "admin";
};

type UserProgress = {
    level: number;
    totalXP: number;
    weeklyXP: number;
    nextLevelXP: number;
};

export function GameShell({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<UserMe | null>(null);
    const [progress, setProgress] = useState<UserProgress | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let mounted = true;

        const load = async () => {
            try {
                const [userRes, progressRes] = await Promise.all([api.get("/users/me"), api.get("/users/progress")]);
                if (!mounted) return;
                setUser(userRes.data);
                setProgress(progressRes.data);
            } catch {
            } finally {
                if (!mounted) return;
                setLoading(false);
            }
        };

        load();
        return () => {
            mounted = false;
        };
    }, []);

    return (
        <div className="min-h-screen bg-background text-foreground">
            <div className="mx-auto flex min-h-screen max-w-7xl">
                <GameSidebar role={user?.role ?? "student"} />
                <div className="flex min-w-0 flex-1 flex-col">
                    <GameTopbar user={user} progress={progress} />
                    <main className="flex-1 px-6 py-8">
                        <AnimatePresence mode="wait">
                            {loading ? (
                                <motion.div 
                                    key="loading"
                                    className="flex flex-col items-center justify-center h-64 gap-4"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                >
                                    <motion.div
                                        animate={{ rotate: 360 }}
                                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                                    >
                                        <Loader2 className="h-8 w-8 text-muted-foreground" />
                                    </motion.div>
                                    <p className="text-sm text-muted-foreground tracking-wide">Loading</p>
                                </motion.div>
                            ) : (
                                <motion.div
                                    key="content"
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -20 }}
                                    transition={{ duration: 0.4, ease: [0.32, 0.72, 0, 1] }}
                                >
                                    {children}
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </main>
                </div>
            </div>
        </div>
    );
}
