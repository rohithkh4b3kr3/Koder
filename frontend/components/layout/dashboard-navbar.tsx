"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Button } from "../ui/button";
import { cn } from "@/lib/utils";
import api from "@/lib/axios";

export function DashboardNavbar() {
    const pathname = usePathname();
    const router = useRouter();

    const handleLogout = async () => {
        try {
            await api.post("/users/logout");
            router.push("/login");
        } catch (e) {
            router.push("/login");
        }
    };

    const links = [
        { href: "/dashboard", label: "Dashboard" },
        { href: "/clubs", label: "Clubs" },
        // { href: "/challenges", label: "Challenges" }, // Not explicitly a listing page? "Challenge Page (/challenge/[id])" implies entering directly or from dashboard.
    ];

    return (
        <nav className="border-b border-gray-200 dark:border-gray-800 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container flex h-16 items-center px-4">
                <div className="mr-8 flex">
                    <Link href="/dashboard" className="mr-6 flex items-center space-x-2 text-xl font-bold tracking-tight">
                        Koder.
                    </Link>
                </div>
                <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
                    <nav className="flex items-center space-x-6 text-sm font-medium">
                        {links.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className={cn(
                                    "transition-colors hover:text-foreground/80",
                                    pathname.startsWith(link.href) ? "text-foreground" : "text-foreground/60"
                                )}
                            >
                                {link.label}
                            </Link>
                        ))}
                        <Button variant="ghost" onClick={handleLogout} size="sm">Logout</Button>
                    </nav>
                </div>
            </div>
        </nav>
    );
}
