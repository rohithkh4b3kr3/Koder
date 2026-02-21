"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import api from "@/lib/axios";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ChevronRight, FileText } from "lucide-react";
import { motion } from "framer-motion";

export default function JavaScriptLearnPage() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/learn/javascript/topics")
      .then((res) => setData(res.data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="p-8 text-center">Loading topics...</div>;
  if (!data) return <div className="p-8 text-center">Language not found.</div>;

  const { language, topics } = data;

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <Badge className="bg-yellow-400 text-black hover:bg-yellow-500">JS Quest</Badge>
          <span className="text-sm font-medium text-muted-foreground">Learn with examples</span>
        </div>
        <h1 className="text-3xl font-bold tracking-tight">{language.name} for Kids</h1>
        <p className="text-gray-500 text-lg">{language.description}</p>
      </div>

      <div className="grid gap-3 max-w-3xl">
        {topics.map((topic: any, idx: number) => (
          <motion.div
            key={topic.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.05 }}
          >
            <Link href={`/learn/javascript/${topic.slug}`}>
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