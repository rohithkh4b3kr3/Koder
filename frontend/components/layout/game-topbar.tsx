"use client";

import { Button } from "@/components/ui/button";
import api from "@/lib/axios";
import { Trophy, Zap, LogOut, Flame } from "lucide-react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

type TopbarUser = {
    username?: string;
    level?: number;
    totalXP?: number;
};

type TopbarProgress = {
    weeklyXP?: number;
};

export function GameTopbar({ user, progress }: { user: TopbarUser | null; progress: TopbarProgress | null }) {
    const router = useRouter();

    const handleLogout = async () => {
        try {
            await api.post("/users/logout");
        } finally {
            router.push("/login");
        }
    };

    return (
        <header className="sticky top-0 z-20 border-b border-border bg-background/80 backdrop-blur-md">
            <div className="mx-auto flex h-14 items-center justify-between gap-4 px-4">
                {/* Mobile Logo */}
                <div className="flex items-center gap-2 md:hidden">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-foreground">
                        <Zap className="h-4 w-4 text-background" />
                    </div>
                    <span className="text-lg font-bold tracking-tight">Koder</span>
                </div>

                {/* Stats Bar */}
                <div className="flex flex-1 items-center justify-end gap-2">
                    {/* Level Badge */}
                    <motion.div 
                        className="hidden md:flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-1.5"
                        whileHover={{ scale: 1.02 }}
                        transition={{ type: "spring", stiffness: 400 }}
                    >
                        <Trophy className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm font-medium">Level {user?.level ?? 1}</span>
                    </motion.div>

                    {/* XP Counter */}
                    <motion.div 
                        className="flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-1.5"
                        whileHover={{ scale: 1.02 }}
                        transition={{ type: "spring", stiffness: 400 }}
                    >
                        <Zap className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm font-medium">{user?.totalXP ?? 0} XP</span>
                    </motion.div>

                    {/* Weekly XP */}
                    <motion.div 
                        className="hidden sm:flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-1.5"
                        whileHover={{ scale: 1.02 }}
                        transition={{ type: "spring", stiffness: 400 }}
                    >
                        <Flame className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm font-medium">+{progress?.weeklyXP ?? 0}</span>
                        <span className="text-xs text-muted-foreground">this week</span>
                    </motion.div>

                    {/* User Avatar */}
                    <motion.div 
                        className="hidden sm:flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-1.5"
                        whileHover={{ scale: 1.02 }}
                    >
                        <div className="h-6 w-6 rounded-md bg-foreground text-background flex items-center justify-center text-xs font-bold">
                            {(user?.username?.[0] ?? "U").toUpperCase()}
                        </div>
                        <span className="text-sm font-medium">{user?.username ?? "Player"}</span>
                    </motion.div>

                    {/* Logout Button */}
                    <Button variant="ghost" size="icon" onClick={handleLogout} className="text-muted-foreground hover:text-foreground">
                        <LogOut className="h-4 w-4" />
                    </Button>
                </div>
            </div>
        </header>
    );
}
