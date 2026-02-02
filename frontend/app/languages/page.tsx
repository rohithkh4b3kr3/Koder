"use client";

import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Code2, Blocks, Sparkles, ArrowRight, Star } from "lucide-react";
import { motion } from "framer-motion";

type LanguageCard = {
    id: "scratch" | "python" | "javascript";
    title: string;
    difficulty: string;
    icon: React.ComponentType<{ className?: string }>;
    progress: number;
    href: string;
    description: string;
};

export default function LanguagesPage() {
    const languages: LanguageCard[] = [
        {
            id: "scratch",
            title: "Scratch",
            difficulty: "Beginner",
            icon: Blocks,
            progress: 0,
            href: "/learn/scratch",
            description: "Visual programming with drag-and-drop blocks"
        },
        {
            id: "python",
            title: "Python",
            difficulty: "Beginner to Intermediate",
            icon: Code2,
            progress: 35,
            href: "/learn/python",
            description: "The most beginner-friendly programming language"
        },
        {
            id: "javascript",
            title: "JavaScript",
            difficulty: "Intermediate",
            icon: Sparkles,
            progress: 0,
            href: "/learn/javascript",
            description: "Build interactive web applications"
        },
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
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
                <h1 className="text-3xl font-bold tracking-tight">Choose Your Path</h1>
                <p className="text-muted-foreground mt-1">Select a language and begin your journey.</p>
            </motion.div>

            {/* Language Cards */}
            <motion.div 
                className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
                variants={itemVariants}
            >
                {languages.map((lang, index) => {
                    const Icon = lang.icon;
                    const isStarted = lang.progress > 0;
                    
                    return (
                        <motion.div
                            key={lang.id}
                            variants={itemVariants}
                            whileHover={{ y: -4 }}
                            transition={{ type: "spring", stiffness: 300 }}
                        >
                            <Card variant="elevated" className="h-full overflow-hidden group">
                                <CardHeader className="pb-4">
                                    <div className="flex items-start justify-between">
                                        <motion.div 
                                            className="h-14 w-14 rounded-xl bg-muted flex items-center justify-center"
                                            whileHover={{ scale: 1.05 }}
                                            transition={{ type: "spring", stiffness: 400 }}
                                        >
                                            <Icon className="h-7 w-7" />
                                        </motion.div>
                                        {isStarted && (
                                            <div className="flex items-center gap-1">
                                                <Star className="h-4 w-4 fill-foreground" />
                                            </div>
                                        )}
                                    </div>
                                    <CardTitle className="text-xl mt-4 flex items-center gap-2">
                                        {lang.title}
                                    </CardTitle>
                                    <CardDescription className="text-sm">
                                        {lang.description}
                                    </CardDescription>
                                    <span className="text-xs text-muted-foreground mt-2 inline-block">
                                        {lang.difficulty}
                                    </span>
                                </CardHeader>
                                
                                <CardContent className="space-y-4">
                                    {/* Progress Section */}
                                    <div className="space-y-2">
                                        <div className="flex items-center justify-between text-xs">
                                            <span className="text-muted-foreground">Progress</span>
                                            <span className="font-medium">{lang.progress}%</span>
                                        </div>
                                        <Progress value={lang.progress} size="sm" />
                                    </div>

                                    {/* CTA Button */}
                                    <Button asChild className="w-full group/btn">
                                        <Link href={lang.href} className="flex items-center justify-center gap-2">
                                            {isStarted ? "Continue" : "Start Learning"}
                                            <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                                        </Link>
                                    </Button>
                                </CardContent>
                            </Card>
                        </motion.div>
                    );
                })}
            </motion.div>

            {/* Coming Soon */}
            <motion.div 
                variants={itemVariants}
                className="text-center"
            >
                <p className="text-sm text-muted-foreground">
                    More languages coming soon
                </p>
            </motion.div>
        </motion.div>
    );
}
