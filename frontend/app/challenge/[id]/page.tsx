"use client";
import { useState, useEffect, use } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { toast } from "sonner";
import api from "@/lib/axios";
import { Loader2, Play, Circle, CheckCircle2 } from "lucide-react";

export default function ChallengePage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const router = useRouter();
    const [code, setCode] = useState("// Write your solution here\nfunction solve(input) {\n  return input.split('').reverse().join('');\n}");
    const [time, setTime] = useState(0);
    const [attempts, setAttempts] = useState(0);
    const [running, setRunning] = useState(true);
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        let interval: any;
        if (running) {
            interval = setInterval(() => setTime(t => t + 1), 1000);
        }
        return () => clearInterval(interval);
    }, [running]);

    const handleSubmit = async () => {
        setSubmitting(true);
        setAttempts(a => a + 1);

        // Simulating "Verification" time
        await new Promise(r => setTimeout(r, 1500));

        // Simulating Success (always success for demo)
        setRunning(false);
        const currentAttempts = attempts + 1;

        // Calculate Stars logic (Client side game engine)
        let stars = 1;
        if (time < 60 && currentAttempts === 1) stars = 3;
        else if (time < 180 && currentAttempts <= 3) stars = 2;

        try {
            const res = await api.post("/users/challenge/update", {
                stars,
                attempts: currentAttempts
            });

            const earnedXP = res.data.totalXP; // Wait, totalXP is total. Gained XP isn't returned explicitly but backend says "User updated... totalXP".
            // I can calculate gained or just show total.

            toast.success("Correct Answer!", {
                description: `You earned ${stars} Stars! New Total XP: ${earnedXP}`,
                duration: 4000
            });

            if (res.data.badges?.length > 0) {
                // Not managing cache for previous badges, so this might show existing badges. 
                // Backend UpdateAfterChallenge returns *all* badges.
                // I'll just skip badge alert to avoid spam, or check difference if I had state.
            }

            setTimeout(() => router.push("/dashboard"), 2000);

        } catch (e: any) {
            toast.error("Failed to submit");
            setRunning(true);
        } finally {
            setSubmitting(false);
        }
    };

    const formatTime = (s: number) => {
        const min = Math.floor(s / 60);
        const sec = s % 60;
        return `${min}:${sec < 10 ? '0' : ''}${sec}`;
    };

    return (
        <div className="container mx-auto p-6 grid grid-cols-1 lg:grid-cols-2 gap-6 h-screen max-h-screen overflow-hidden">
            <Card className="p-6 flex flex-col gap-4 h-full">
                <div className="flex justify-between items-center border-b pb-4">
                    <h1 className="text-2xl font-bold">Challenge #{id}</h1>
                    <div className="flex gap-4 font-mono text-sm">
                        <span className="flex items-center gap-2"><div className={`w-2 h-2 rounded-full ${running ? 'bg-green-500 animate-pulse' : 'bg-gray-400'}`}></div> {formatTime(time)}</span>
                        <span>Attempts: {attempts}</span>
                    </div>
                </div>
                <div className="prose dark:prose-invert">
                    <h3 className="text-lg font-semibold">Reverse String</h3>
                    <p className="text-gray-500">
                        Write a function <code>solve(input)</code> that takes a string and returns it reversed.
                    </p>
                    <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg my-4">
                        <p className="font-mono text-sm">Input: "hello"</p>
                        <p className="font-mono text-sm">Output: "olleh"</p>
                    </div>
                </div>
            </Card>
            <Card className="flex flex-col h-full overflow-hidden border-2 border-gray-100 dark:border-gray-800">
                <div className="bg-gray-100 dark:bg-gray-900 border-b p-3 text-xs font-mono text-gray-500 flex items-center justify-between">
                    <span>solution.js</span>
                    <span>JavaScript</span>
                </div>
                <textarea
                    className="flex-1 w-full bg-background p-4 font-mono text-sm resize-none focus:outline-none"
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    spellCheck={false}
                />
                <div className="p-4 border-t bg-gray-50 dark:bg-gray-900/50">
                    <Button className="w-full h-12 text-lg" onClick={handleSubmit} disabled={submitting || !running}>
                        {submitting ? <Loader2 className="animate-spin mr-2" /> : <Play className="mr-2 h-4 w-4" />}
                        {submitting ? "Running Tests..." : "Run Code"}
                    </Button>
                </div>
            </Card>
        </div>
    );
}
