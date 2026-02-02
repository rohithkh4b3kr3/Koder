"use client";
import { useEffect, useState } from "react";
import api from "@/lib/axios";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import Link from "next/link";
import { ArrowRight, BookOpen, Code, Cpu, Terminal } from "lucide-react";
import { motion } from "framer-motion";

export default function LearnPage() {
    const [languages, setLanguages] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get("/learn/languages")
            .then(res => setLanguages(res.data.languages))
            .catch(err => console.error(err))
            .finally(() => setLoading(false));
    }, []);

    const getIcon = (iconName: string) => {
        // Simple mapping or dynamic import if possible, sticking to simple map for stability
        const map: any = {
            "Javascript": Code,
            "Python": Terminal,
            "Cpu": Cpu
        };
        return map[iconName] || BookOpen;
    };

    return (
        <div className="space-y-8 container mx-auto px-4 py-8">
            <div className="text-center space-y-4">
                <h1 className="text-4xl font-bold tracking-tight">Learning Hub</h1>
                <p className="text-xl text-gray-500 max-w-2xl mx-auto">
                    Master programming languages with our comprehensive documentation and guides.
                </p>
            </div>

            {loading ? (
                <div className="text-center py-12">Loading languages...</div>
            ) : (
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {languages.map((lang, idx) => {
                        const Icon = getIcon(lang.icon);
                        return (
                            <motion.div
                                key={lang.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.1 }}
                            >
                                <Link href={`/learn/${lang.slug}`} className="block h-full cursor-pointer group">
                                    <Card className="h-full hover:shadow-lg transition-all duration-300 border-2 hover:border-black dark:hover:border-white">
                                        <CardHeader>
                                            <div className="h-12 w-12 rounded-lg bg-gray-100 dark:bg-zinc-800 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                                <Icon className="h-6 w-6" />
                                            </div>
                                            <CardTitle className="text-2xl">{lang.name}</CardTitle>
                                            <CardDescription className="line-clamp-2 mt-2">
                                                {lang.description}
                                            </CardDescription>
                                        </CardHeader>
                                        <CardContent>
                                            <div className="flex items-center text-sm font-medium text-primary group-hover:translate-x-1 transition-transform">
                                                Start Learning <ArrowRight className="ml-2 h-4 w-4" />
                                            </div>
                                        </CardContent>
                                    </Card>
                                </Link>
                            </motion.div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}
