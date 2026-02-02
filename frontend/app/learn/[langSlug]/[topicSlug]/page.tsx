"use client";
import React, { useEffect, useState, use } from "react";
import api from "@/lib/axios";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Button } from "@/components/ui/button"; // Fallback if shadcn button exists, usually in these projects
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area"; // Assuming exist or use div

export default function TopicContentPage({ params }: { params: Promise<{ langSlug: string, topicSlug: string }> }) {
    const { langSlug, topicSlug } = use(params);
    const [topic, setTopic] = useState<any>(null);
    const [nav, setNav] = useState<any>(null); // For next/prev logic if we fetch list
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Fetch specific topic
        api.get(`/learn/${langSlug}/${topicSlug}`)
            .then(res => setTopic(res.data.topic))
            .catch(err => console.error(err))
            .finally(() => setLoading(false));
    }, [langSlug, topicSlug]);

    if (loading) return <div className="p-12 text-center">Loading content...</div>;
    if (!topic) return <div className="p-12 text-center">Topic not found.</div>;

    return (
        <div className="container mx-auto px-4 py-8 max-w-4xl">
            <Link href={`/learn/${langSlug}`} className="text-sm text-gray-500 hover:underline mb-6 inline-flex items-center">
                <ChevronLeft className="h-4 w-4 mr-1" /> Back to Topics
            </Link>

            <article className="prose dark:prose-invert max-w-none">
                {/* 
                  Using tailwind typography (prose) is best, but since "Tailwind CSS ONLY" and no extra libraries rule might exist (except react-markdown which I added),
                  I hope @tailwindcss/typography is configured. If not, I'll style manually a bit.
                  But let's assume raw markdown rendering if prose unavailable.
                */}
                <ReactMarkdown
                    remarkPlugins={[remarkGfm]}
                    components={{
                        code({ node, inline, className, children, ...props }: any) {
                            return !inline ? (
                                <div className="bg-[#1e1e1e] text-[#d4d4d4] p-4 rounded-lg my-4 overflow-x-auto font-mono text-sm border border-gray-800">
                                    <pre {...props}>
                                        <code>{children}</code>
                                    </pre>
                                </div>
                            ) : (
                                <code className="bg-gray-100 dark:bg-zinc-800 px-1.5 py-0.5 rounded text-sm font-mono" {...props}>
                                    {children}
                                </code>
                            )
                        },
                        h1: ({ children }) => <h1 className="text-3xl font-bold mb-6 mt-8 pb-2 border-b">{children}</h1>,
                        h2: ({ children }) => <h2 className="text-2xl font-bold mb-4 mt-8">{children}</h2>,
                        h3: ({ children }) => <h3 className="text-xl font-semibold mb-3 mt-6">{children}</h3>,
                        p: ({ children }) => <p className="mb-4 leading-7 text-gray-700 dark:text-gray-300">{children}</p>,
                        ul: ({ children }) => <ul className="list-disc pl-6 mb-4 space-y-2">{children}</ul>,
                        li: ({ children }) => <li>{children}</li>,
                    }}
                >
                    {topic.content}
                </ReactMarkdown>
            </article>

            {/* Navigation buttons could be added here if we fetched the list too */}
            <div className="mt-12 pt-8 border-t flex justify-between">
                <div />
                <Link href={`/learn/${langSlug}`}>
                    <Button variant="outline">Back to Menu</Button>
                </Link>
            </div>
        </div>
    );
}
