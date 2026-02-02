"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Lock, Play, CheckCircle, Star, ArrowRight, Folder } from "lucide-react";

type Project = {
    id: string;
    name: string;
    difficulty: "Easy" | "Medium" | "Hard";
    description: string;
    status: "Locked" | "In Progress" | "Completed";
    xpReward: number;
};

export default function ProjectsPage() {
    const projects: Project[] = [
        {
            id: "py-mini-1",
            name: "Number Guessing Game",
            difficulty: "Easy",
            description: "Build a game with loops and conditionals.",
            status: "In Progress",
            xpReward: 50
        },
        {
            id: "py-mini-2",
            name: "Quiz Application",
            difficulty: "Medium",
            description: "Create a quiz that tracks scores and shows results.",
            status: "Locked",
            xpReward: 100
        },
        {
            id: "capstone-1",
            name: "Habit Tracker",
            difficulty: "Hard",
            description: "Track habits, streaks, and earn XP rewards.",
            status: "Locked",
            xpReward: 200
        },
    ];

    const statusIcons = {
        "Locked": Lock,
        "In Progress": Play,
        "Completed": CheckCircle
    };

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
            transition: { duration: 0.5, ease: [0.32, 0.72, 0, 1] }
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
                <h1 className="text-3xl font-bold tracking-tight">Projects</h1>
                <p className="text-muted-foreground mt-1">Build real applications to earn XP.</p>
            </motion.div>

            {/* Projects Grid */}
            <motion.div 
                className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
                variants={itemVariants}
            >
                {projects.map((project, index) => {
                    const StatusIcon = statusIcons[project.status];
                    const isLocked = project.status === "Locked";
                    const isCompleted = project.status === "Completed";
                    const isInProgress = project.status === "In Progress";

                    return (
                        <motion.div
                            key={project.id}
                            variants={itemVariants}
                            whileHover={!isLocked ? { y: -4 } : {}}
                            transition={{ type: "spring", stiffness: 300 }}
                        >
                            <Card 
                                variant={isLocked ? "outlined" : "elevated"}
                                className={`h-full ${isLocked ? "opacity-60" : ""}`}
                            >
                                <CardHeader className="pb-4">
                                    <div className="flex items-start justify-between">
                                        <div className={`h-12 w-12 rounded-xl flex items-center justify-center ${isLocked ? "bg-muted/50" : "bg-muted"}`}>
                                            <Folder className="h-6 w-6" />
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Star className="h-4 w-4 text-muted-foreground" />
                                            <span className="text-sm font-medium">{project.xpReward} XP</span>
                                        </div>
                                    </div>
                                    
                                    <CardTitle className="text-lg mt-4">
                                        {project.name}
                                    </CardTitle>
                                    <CardDescription>
                                        {project.description}
                                    </CardDescription>
                                    <div className="flex items-center gap-2 mt-2">
                                        <span className="text-xs text-muted-foreground">{project.difficulty}</span>
                                        <span className="text-muted-foreground">·</span>
                                        <span className={`text-xs ${isInProgress ? "text-foreground" : "text-muted-foreground"}`}>
                                            {project.status}
                                        </span>
                                    </div>
                                </CardHeader>
                                
                                <CardContent>
                                    <Button 
                                        className="w-full"
                                        variant={isLocked ? "outline" : "default"}
                                        disabled={isLocked}
                                    >
                                        {isLocked ? (
                                            <span className="flex items-center gap-2">
                                                <Lock className="h-4 w-4" />
                                                Locked
                                            </span>
                                        ) : isCompleted ? (
                                            <span className="flex items-center gap-2">
                                                <CheckCircle className="h-4 w-4" />
                                                View Submission
                                            </span>
                                        ) : (
                                            <span className="flex items-center gap-2">
                                                Continue
                                                <ArrowRight className="h-4 w-4" />
                                            </span>
                                        )}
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
                    More projects coming soon
                </p>
            </motion.div>
        </motion.div>
    );
}
