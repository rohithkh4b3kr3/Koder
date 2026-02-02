"use client";
import { useState, useRef, useEffect, use } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Send } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function ClubChatPage({ params }: { params: Promise<{ clubId: string }> }) {
    const { clubId } = use(params);
    const [messages, setMessages] = useState<any[]>([
        { id: 1, user: "System", text: "Welcome to club chat!", timestamp: new Date().toISOString() }
    ]);
    const [input, setInput] = useState("");
    const listRef = useRef<HTMLDivElement>(null);

    const handleSend = () => {
        if (!input.trim()) return;
        const newMsg = {
            id: Date.now(),
            user: "You",
            text: input,
            timestamp: new Date().toISOString()
        };
        setMessages(prev => [...prev, newMsg]);
        setInput("");
    };

    useEffect(() => {
        if (listRef.current) {
            listRef.current.scrollTop = listRef.current.scrollHeight;
        }
    }, [messages]);

    return (
        <div className="h-[calc(100vh-140px)] flex flex-col max-w-3xl mx-auto">
            <div className="border-b border-gray-200 dark:border-gray-800 pb-4 mb-4">
                <h1 className="text-xl font-bold">Club Chat</h1>
            </div>

            <Card className="flex-1 flex flex-col overflow-hidden bg-gray-50 dark:bg-zinc-900 border shadow-sm">
                <div className="flex-1 overflow-y-auto p-4 space-y-4" ref={listRef}>
                    <AnimatePresence initial={false}>
                        {messages.map((msg) => (
                            <motion.div
                                key={msg.id}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                className={`flex flex-col ${msg.user === 'You' ? 'items-end' : 'items-start'}`}
                            >
                                <div className={`max-w-[80%] p-3 rounded-2xl text-sm shadow-sm ${msg.user === 'You'
                                        ? 'bg-black text-white dark:bg-white dark:text-black rounded-tr-none'
                                        : 'bg-white dark:bg-black border border-gray-200 dark:border-gray-800 rounded-tl-none'
                                    }`}>
                                    <p>{msg.text}</p>
                                </div>
                                <span className="text-[10px] text-gray-400 mt-1 px-1">
                                    {msg.user} • {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                </span>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
                <div className="p-4 bg-background border-t border-gray-200 dark:border-gray-800">
                    <form onSubmit={(e) => { e.preventDefault(); handleSend(); }} className="flex gap-2">
                        <Input
                            value={input}
                            onChange={e => setInput(e.target.value)}
                            placeholder="Type a message..."
                            className="flex-1 rounded-full"
                        />
                        <Button type="submit" size="icon" className="rounded-full">
                            <Send className="h-4 w-4" />
                        </Button>
                    </form>
                </div>
            </Card>
        </div>
    )
}
