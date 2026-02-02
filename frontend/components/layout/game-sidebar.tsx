"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { 
    Code2, 
    LayoutDashboard, 
    FolderKanban, 
    Swords, 
    Trophy, 
    User, 
    Users, 
    Settings,
    Zap
} from "lucide-react";

type NavItem = {
    href: string;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    match?: "startsWith" | "exact";
};

export function GameSidebar({ role = "student" }: { role?: "student" | "admin" }) {
    const pathname = usePathname();

    const items: NavItem[] = [
        { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard, match: "startsWith" },
        { href: "/languages", label: "Languages", icon: Code2, match: "startsWith" },
        { href: "/challenge/1", label: "Challenges", icon: Swords, match: "startsWith" },
        { href: "/projects", label: "Projects", icon: FolderKanban, match: "startsWith" },
        { href: "/leaderboard", label: "Leaderboard", icon: Trophy, match: "startsWith" },
        { href: "/clubs", label: "Clubs", icon: Users, match: "startsWith" },
        { href: "/profile", label: "Profile", icon: User, match: "startsWith" },
    ];

    const adminItems: NavItem[] = [
        { href: "/admin", label: "Admin", icon: Settings, match: "startsWith" },
    ];

    const allItems = role === "admin" ? [...items, ...adminItems] : items;

    const isActive = (item: NavItem) => {
        if (item.match === "exact") return pathname === item.href;
        return pathname === item.href || pathname.startsWith(item.href + "/") || pathname.startsWith(item.href);
    };

    return (
        <aside className="hidden md:flex md:w-64 md:flex-col md:border-r md:border-border md:bg-card/50 md:backdrop-blur-sm">
            {/* Logo Section */}
            <div className="px-6 pt-8 pb-6">
                <Link href="/dashboard" className="flex items-center gap-3 group">
                    <motion.div 
                        className="flex h-10 w-10 items-center justify-center rounded-lg bg-foreground"
                        whileHover={{ scale: 1.05 }}
                        transition={{ type: "spring", stiffness: 400 }}
                    >
                        <Zap className="h-5 w-5 text-background" />
                    </motion.div>
                    <div>
                        <span className="text-xl font-bold tracking-tight">Koder</span>
                    </div>
                </Link>
                <p className="mt-3 text-xs text-muted-foreground tracking-wide uppercase">Master the art of code</p>
            </div>

            {/* Navigation */}
            <nav className="flex-1 px-3 py-2">
                <div className="space-y-1">
                    {allItems.map((item, index) => {
                        const Icon = item.icon;
                        const active = isActive(item);
                        return (
                            <motion.div
                                key={item.href}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.05, duration: 0.3 }}
                            >
                                <Link
                                    href={item.href}
                                    className={cn(
                                        "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200",
                                        active
                                            ? "bg-foreground text-background"
                                            : "text-muted-foreground hover:bg-muted hover:text-foreground"
                                    )}
                                >
                                    <Icon className="h-4 w-4" />
                                    {item.label}
                                </Link>
                            </motion.div>
                        );
                    })}
                </div>
            </nav>

            {/* Bottom Card */}
            <div className="px-4 pb-6">
                <motion.div 
                    className="rounded-lg border border-border bg-muted/50 p-4"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                >
                    <p className="text-xs font-medium text-muted-foreground">
                        Complete today&apos;s challenges to maintain your streak.
                    </p>
                </motion.div>
            </div>
        </aside>
    );
}
