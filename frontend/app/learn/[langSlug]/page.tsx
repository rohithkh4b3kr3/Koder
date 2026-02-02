"use client";
import React, { useEffect, useState, use } from "react";
import api from "@/lib/axios";
import Link from "next/link";
import { Card } from "@/components/ui/card";
import { ChevronRight, FileText } from "lucide-react";
import { motion } from "framer-motion";

export default function LanguageTopicsPage({ params }: { params: Promise<{ langSlug: string }> }) {
    const { langSlug } = use(params);
    const [data, setData] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get(`/learn/${langSlug}/topics`)
            .then(res => setData(res.data))
            .catch(err => console.error(err))
            .finally(() => setLoading(false));
    }, [langSlug]);

    if (loading) return <div className="p-8 text-center">Loading topics...</div>;
    if (!data) return <div className="p-8 text-center">Language not found.</div>;

    const { language, topics } = data;

    return (
        <div className="container mx-auto px-4 py-8 space-y-8">
            <div>
                <Link href="/learn" className="text-sm text-gray-500 hover:underline mb-4 inline-block">← Back to Learning Hub</Link>
                <h1 className="text-3xl font-bold tracking-tight mt-2">{language.name} Documentation</h1>
                <p className="text-gray-500 mt-2 text-lg">{language.description}</p>
            </div>

            <div className="grid gap-3 max-w-3xl">
                {topics.map((topic: any, idx: number) => (
                    <motion.div
                        key={topic.id}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.05 }}
                    >
                        <Link href={`/learn/${langSlug}/${topic.slug}`}>
                            <Card className="p-4 hover:bg-gray-50 dark:hover:bg-zinc-900 transition-colors flex items-center justify-between group cursor-pointer">
                                <div className="flex items-center gap-4">
                                    <div className="h-8 w-8 rounded-full bg-gray-100 dark:bg-zinc-800 flex items-center justify-center text-xs font-mono">
                                        {idx + 1}
                                    </div>
                                    <div className="font-medium flex items-center gap-2">
                                        <FileText className="h-4 w-4 text-gray-400" />
                                        {topic.title}
                                    </div>
                                </div>
                                <ChevronRight className="h-4 w-4 text-gray-400 group-hover:translate-x-1 transition-transform" />
                            </Card>
                        </Link>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}
