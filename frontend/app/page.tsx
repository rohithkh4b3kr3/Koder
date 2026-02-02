"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import { motion } from "framer-motion";
import { Zap, Code2, Trophy, Star, ArrowRight, Terminal, Layers } from "lucide-react";

export default function Home() {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.2
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { 
            opacity: 1, 
            y: 0,
            transition: { duration: 0.6, ease: [0.32, 0.72, 0, 1] }
        }
    };

    const floatingVariants = {
        animate: {
            y: [-10, 10, -10],
            transition: {
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut"
            }
        }
    };

    return (
        <div className="min-h-screen bg-background overflow-hidden relative">
            {/* Subtle Grid Background */}
            <div className="absolute inset-0 -z-10">
                <div 
                    className="absolute inset-0 opacity-[0.02]"
                    style={{
                        backgroundImage: `linear-gradient(var(--foreground) 1px, transparent 1px), linear-gradient(90deg, var(--foreground) 1px, transparent 1px)`,
                        backgroundSize: '60px 60px'
                    }}
                />
                {/* Gradient orbs */}
                <motion.div 
                    className="absolute top-1/4 left-1/4 h-96 w-96 rounded-full bg-foreground/5 blur-3xl"
                    animate={{ 
                        scale: [1, 1.1, 1],
                        opacity: [0.05, 0.08, 0.05]
                    }}
                    transition={{ duration: 8, repeat: Infinity }}
                />
                <motion.div 
                    className="absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full bg-foreground/5 blur-3xl"
                    animate={{ 
                        scale: [1.1, 1, 1.1],
                        opacity: [0.08, 0.05, 0.08]
                    }}
                    transition={{ duration: 8, repeat: Infinity }}
                />
            </div>

            {/* Floating Elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <motion.div
                    className="absolute top-[20%] left-[15%]"
                    variants={floatingVariants}
                    animate="animate"
                >
                    <div className="h-12 w-12 rounded-lg border border-border bg-card flex items-center justify-center">
                        <Terminal className="h-5 w-5 text-muted-foreground" />
                    </div>
                </motion.div>
                <motion.div
                    className="absolute top-[30%] right-[20%]"
                    variants={floatingVariants}
                    animate="animate"
                    transition={{ delay: 1 }}
                >
                    <div className="h-10 w-10 rounded-lg border border-border bg-card flex items-center justify-center">
                        <Code2 className="h-4 w-4 text-muted-foreground" />
                    </div>
                </motion.div>
                <motion.div
                    className="absolute bottom-[30%] left-[20%]"
                    variants={floatingVariants}
                    animate="animate"
                    transition={{ delay: 2 }}
                >
                    <div className="h-10 w-10 rounded-lg border border-border bg-card flex items-center justify-center">
                        <Layers className="h-4 w-4 text-muted-foreground" />
                    </div>
                </motion.div>
                <motion.div
                    className="absolute top-[50%] right-[15%]"
                    variants={floatingVariants}
                    animate="animate"
                    transition={{ delay: 1.5 }}
                >
                    <div className="h-14 w-14 rounded-lg border border-border bg-card flex items-center justify-center">
                        <Trophy className="h-6 w-6 text-muted-foreground" />
                    </div>
                </motion.div>
            </div>

            {/* Main Content */}
            <motion.div 
                className="flex min-h-screen flex-col items-center justify-center px-4 py-12"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
            >
                {/* Logo */}
                <motion.div variants={itemVariants} className="mb-8">
                    <motion.div
                        className="flex h-20 w-20 items-center justify-center rounded-2xl bg-foreground"
                        whileHover={{ scale: 1.05, rotate: 5 }}
                        transition={{ type: "spring", stiffness: 300 }}
                    >
                        <Zap className="h-10 w-10 text-background" />
                    </motion.div>
                </motion.div>

                {/* Title */}
                <motion.h1 
                    className="text-6xl md:text-8xl font-bold tracking-tighter text-center"
                    variants={itemVariants}
                >
                    Koder
                </motion.h1>

                {/* Tagline */}
                <motion.p 
                    className="mt-6 text-xl md:text-2xl text-muted-foreground text-center max-w-md tracking-tight"
                    variants={itemVariants}
                >
                    Master the art of code through challenges
                </motion.p>

                {/* Sub tagline */}
                <motion.p 
                    className="mt-3 text-sm text-muted-foreground/70 text-center max-w-sm"
                    variants={itemVariants}
                >
                    Learn, practice, and level up your programming skills with interactive exercises and real-world projects.
                </motion.p>

                {/* CTA Buttons */}
                <motion.div 
                    className="flex flex-col sm:flex-row gap-3 mt-10"
                    variants={itemVariants}
                >
                    <Button asChild size="xl" className="group">
                        <Link href="/register" className="flex items-center gap-2">
                            Get Started
                            <motion.span
                                className="inline-block"
                                animate={{ x: [0, 4, 0] }}
                                transition={{ duration: 1.5, repeat: Infinity }}
                            >
                                <ArrowRight className="h-4 w-4" />
                            </motion.span>
                        </Link>
                    </Button>
                    <Button asChild size="xl" variant="outline">
                        <Link href="/login" className="flex items-center gap-2">
                            <Zap className="h-4 w-4" />
                            Continue
                        </Link>
                    </Button>
                </motion.div>

                {/* Stats */}
                <motion.div 
                    className="mt-20 flex flex-wrap justify-center gap-12"
                    variants={itemVariants}
                >
                    {[
                        { icon: Code2, label: "Languages", value: "3+" },
                        { icon: Trophy, label: "Challenges", value: "100+" },
                        { icon: Star, label: "Badges", value: "50+" },
                    ].map((stat, i) => (
                        <motion.div 
                            key={stat.label}
                            className="flex flex-col items-center gap-3"
                            whileHover={{ y: -5 }}
                            transition={{ type: "spring", stiffness: 400 }}
                        >
                            <div className="h-12 w-12 rounded-xl border border-border bg-card flex items-center justify-center">
                                <stat.icon className="h-5 w-5 text-muted-foreground" />
                            </div>
                            <div className="text-3xl font-bold tracking-tight">{stat.value}</div>
                            <div className="text-xs text-muted-foreground uppercase tracking-wider">{stat.label}</div>
                        </motion.div>
                    ))}
                </motion.div>
            </motion.div>
        </div>
    );
}
