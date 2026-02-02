"use client";
import { useState, useRef, useEffect, use } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Send } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import api from "@/lib/axios";

export default function ClubChatPage({ params }: { params: Promise<{ clubId: string }> }) {
    const { clubId } = use(params);
    const [messages, setMessages] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [input, setInput] = useState("");
    const listRef = useRef<HTMLDivElement>(null);
    const [currentUser, setCurrentUser] = useState<string>("");

    // Fetch messages
    const fetchMessages = async () => {
        try {
            const res = await api.get(`/chat/${clubId}`);
            // Map backend fields to frontend UI
            const mapped = res.data.messages.map((m: any) => ({
                id: m.id,
                user: m.username,
                text: m.text,
                timestamp: m.createdAt,
            }));
            setMessages(mapped);
        } catch (e) {
            console.error("Failed to fetch chat", e);
        } finally {
            setLoading(false);
        }
    };

    // Initialize
    useEffect(() => {
        api.get("/users/me").then(res => setCurrentUser(res.data.username)).catch(() => { });
        fetchMessages();
        const interval = setInterval(fetchMessages, 5000); // Poll every 5s
        return () => clearInterval(interval);
    }, [clubId]);

    const handleSend = async () => {
        if (!input.trim()) return;
        const textToSend = input;
        setInput(""); // Optimistic clear

        try {
            await api.post("/chat/send", { clubId, text: textToSend });
            fetchMessages(); // Refresh immediately
        } catch (e: any) {
            console.error("Failed to send", e);
            toast.error(e.response?.data?.message || "Failed to send message");
        }
    };

    // Auto-scroll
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
                    {loading && <div className="text-center text-gray-400">Loading chat...</div>}
                    {!loading && messages.length === 0 && <div className="text-center text-gray-400">No messages yet. Say hi!</div>}

                    <AnimatePresence initial={false}>
                        {messages.map((msg) => {
                            const isMe = msg.user === currentUser;
                            return (
                                <motion.div
                                    key={msg.id}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}
                                >
                                    <div className={`max-w-[80%] p-3 rounded-2xl text-sm shadow-sm ${isMe
                                        ? 'bg-black text-white dark:bg-white dark:text-black rounded-tr-none'
                                        : 'bg-white dark:bg-black border border-gray-200 dark:border-gray-800 rounded-tl-none'
                                        }`}>
                                        <p>{msg.text}</p>
                                    </div>
                                    <span className="text-[10px] text-gray-400 mt-1 px-1">
                                        {isMe ? 'You' : msg.user} • {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                    </span>
                                </motion.div>
                            );
                        })}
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
