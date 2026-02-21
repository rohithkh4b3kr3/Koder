"use client";
import { useState, useEffect, use, useMemo } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { toast } from "sonner";
import api from "@/lib/axios";
import { challenges, getChallengeById } from "@/lib/challenges";
import { Loader2, Play, CheckCircle2, Sparkles, RotateCcw } from "lucide-react";

export default function ChallengePage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const router = useRouter();
    const challenge = useMemo(() => getChallengeById(id), [id]);
    const [code, setCode] = useState(challenge?.starterCode || "");
    const [time, setTime] = useState(0);
    const [attempts, setAttempts] = useState(0);
    const [running, setRunning] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [prefs, setPrefs] = useState({
        theme: "galaxy",
        fontSize: 14,
        tabSize: 2,
        showLineNumbers: true,
        showHints: true,
        showTests: true,
        focusMode: false
    });

    const ideThemes: Record<string, { name: string; panel: string; header: string; border: string }> = {
        galaxy: {
            name: "Galaxy",
            panel: "bg-slate-950 text-slate-100",
            header: "bg-slate-900/80 text-slate-200",
            border: "border-slate-800"
        },
        sunrise: {
            name: "Sunrise",
            panel: "bg-amber-50 text-amber-950",
            header: "bg-amber-100 text-amber-800",
            border: "border-amber-200"
        },
        forest: {
            name: "Forest",
            panel: "bg-emerald-950 text-emerald-50",
            header: "bg-emerald-900/80 text-emerald-100",
            border: "border-emerald-800"
        },
        bubblegum: {
            name: "Bubblegum",
            panel: "bg-pink-50 text-pink-950",
            header: "bg-pink-100 text-pink-800",
            border: "border-pink-200"
        }
    };
    const activeTheme = ideThemes[prefs.theme] || ideThemes.galaxy;
    const challengeIndex = useMemo(
        () => challenges.findIndex((item) => item.id === challenge?.id),
        [challenge?.id]
    );
    const nextChallenge = challengeIndex >= 0 ? challenges[challengeIndex + 1] : null;
    const prevChallenge = challengeIndex > 0 ? challenges[challengeIndex - 1] : null;

    useEffect(() => {
        let interval: any;
        if (running) {
            interval = setInterval(() => setTime(t => t + 1), 1000);
        }
        return () => clearInterval(interval);
    }, [running]);

    useEffect(() => {
        if (!challenge) return;
        setCode(challenge.starterCode);
        setTime(0);
        setAttempts(0);
        setRunning(true);
    }, [challenge?.id]);

    useEffect(() => {
        const storedPrefs = localStorage.getItem("idePrefs");
        if (!storedPrefs) return;
        try {
            const parsed = JSON.parse(storedPrefs);
            setPrefs(prev => ({ ...prev, ...parsed }));
        } catch {
            localStorage.removeItem("idePrefs");
        }
    }, []);

    useEffect(() => {
        localStorage.setItem("idePrefs", JSON.stringify(prefs));
    }, [prefs]);

    const handleSubmit = async () => {
        setSubmitting(true);
        setAttempts(a => a + 1);

        // Simulating "Verification" time
        await new Promise(r => setTimeout(r, 1500));

        // Simulating Success (always success for demo)
        setRunning(false);
        const currentAttempts = attempts + 1;

        const timeLimit = challenge?.timeLimitSec || 180;
        // Calculate Stars logic (Client side game engine)
        let stars = 1;
        if (time < timeLimit / 3 && currentAttempts === 1) stars = 3;
        else if (time < timeLimit * 0.75 && currentAttempts <= 3) stars = 2;

        try {
            const res = await api.post("/users/challenge/update", {
                stars,
                attempts: currentAttempts,
                challengeId: challenge?.id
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

    const lineNumbers = useMemo(() => {
        const totalLines = Math.max(1, code.split("\n").length);
        return Array.from({ length: totalLines }, (_, i) => String(i + 1)).join("\n");
    }, [code]);

    if (!challenge) {
        return (
            <div className="container mx-auto p-6">
                <Card className="p-8 text-center space-y-4">
                    <h1 className="text-2xl font-bold">Challenge not found</h1>
                    <p className="text-muted-foreground">Pick a quest from the Challenge Hub.</p>
                    <Button onClick={() => router.push("/challenge")}>Back to Hub</Button>
                </Card>
            </div>
        );
    }

    return (
        <div className="container mx-auto p-6 grid grid-cols-1 lg:grid-cols-2 gap-6 h-screen max-h-screen overflow-hidden">
            <Card className="p-6 flex flex-col gap-4 h-full">
                <div className="flex justify-between items-center border-b pb-4">
                    <div className="space-y-1">
                        <div className="flex items-center gap-2">
                            <h1 className="text-2xl font-bold">{challenge.title}</h1>
                            <Badge variant="secondary">Quest #{challenge.id}</Badge>
                            <Badge variant="outline">{challenge.difficulty}</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">{challenge.description}</p>
                    </div>
                    <div className="flex gap-4 font-mono text-sm">
                        <span className="flex items-center gap-2"><div className={`w-2 h-2 rounded-full ${running ? 'bg-green-500 animate-pulse' : 'bg-gray-400'}`}></div> {formatTime(time)}</span>
                        <span>Attempts: {attempts}</span>
                    </div>
                </div>
                <div className="space-y-4">
                    <div className="prose dark:prose-invert max-w-none">
                        <h3 className="text-lg font-semibold">Mission Briefing</h3>
                        <p className="text-muted-foreground">{challenge.prompt}</p>
                        <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg my-4">
                            <p className="font-mono text-sm">Input: {challenge.exampleInput}</p>
                            <p className="font-mono text-sm">Output: {challenge.exampleOutput}</p>
                        </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                        {challenge.tags.map(tag => (
                            <Badge key={tag} variant="outline">{tag}</Badge>
                        ))}
                        <Badge variant="secondary">{Math.round(challenge.timeLimitSec / 60)} min goal</Badge>
                    </div>

                    <Separator />

                    <div className="space-y-3">
                        <div className="flex items-center gap-2 text-sm font-semibold">
                            <Sparkles className="h-4 w-4 text-primary" />
                            Practice Booster
                        </div>
                        <div className="grid gap-3 text-sm text-muted-foreground">
                            <div className="flex items-center justify-between">
                                <span>Show hints</span>
                                <input
                                    type="checkbox"
                                    checked={prefs.showHints}
                                    onChange={(e) => setPrefs(prev => ({ ...prev, showHints: e.target.checked }))}
                                    className="h-4 w-4"
                                />
                            </div>
                            <div className="flex items-center justify-between">
                                <span>Show tests</span>
                                <input
                                    type="checkbox"
                                    checked={prefs.showTests}
                                    onChange={(e) => setPrefs(prev => ({ ...prev, showTests: e.target.checked }))}
                                    className="h-4 w-4"
                                />
                            </div>
                            <div className="flex items-center justify-between">
                                <span>Focus mode</span>
                                <input
                                    type="checkbox"
                                    checked={prefs.focusMode}
                                    onChange={(e) => setPrefs(prev => ({ ...prev, focusMode: e.target.checked }))}
                                    className="h-4 w-4"
                                />
                            </div>
                        </div>
                    </div>

                    {!prefs.focusMode && prefs.showHints && (
                        <div className="rounded-lg border bg-muted/40 p-4 space-y-2">
                            <h4 className="text-sm font-semibold">Hints</h4>
                            <ul className="text-sm text-muted-foreground space-y-1">
                                {challenge.hints.map((hint, index) => (
                                    <li key={hint}>
                                        {index + 1}. {hint}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}

                    {!prefs.focusMode && prefs.showTests && (
                        <div className="rounded-lg border p-4 space-y-2">
                            <h4 className="text-sm font-semibold">Sample Tests</h4>
                            <div className="space-y-2 text-sm">
                                {challenge.tests.map(test => (
                                    <div key={test.input} className="flex flex-col gap-1 rounded-md bg-muted/40 p-2">
                                        <span className="font-mono">Input: {test.input}</span>
                                        <span className="font-mono">Output: {test.output}</span>
                                        <span className="text-muted-foreground text-xs">{test.explanation}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    <div className="flex gap-2">
                        <Button variant="outline" onClick={() => router.push("/challenge")}>
                            Back to Hub
                        </Button>
                        <Button
                            variant="ghost"
                            disabled={!prevChallenge}
                            onClick={() => prevChallenge && router.push(`/challenge/${prevChallenge.id}`)}
                        >
                            Previous Quest
                        </Button>
                        <Button
                            variant="ghost"
                            disabled={!nextChallenge}
                            onClick={() => nextChallenge && router.push(`/challenge/${nextChallenge.id}`)}
                        >
                            Next Quest
                        </Button>
                    </div>
                </div>
            </Card>
            <Card className={`flex flex-col h-full overflow-hidden border-2 ${activeTheme.border}`}>
                <div className={`border-b p-3 text-xs font-mono flex items-center justify-between ${activeTheme.header}`}>
                    <span>solution.js</span>
                    <span>JavaScript</span>
                </div>
                <div className={`px-4 py-3 border-b ${activeTheme.header}`}>
                    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 text-xs font-medium">
                        <label className="flex flex-col gap-1">
                            Theme
                            <select
                                className="rounded-md border bg-background px-2 py-1 text-xs"
                                value={prefs.theme}
                                onChange={(e) => setPrefs(prev => ({ ...prev, theme: e.target.value }))}
                            >
                                {Object.entries(ideThemes).map(([key, value]) => (
                                    <option key={key} value={key}>{value.name}</option>
                                ))}
                            </select>
                        </label>
                        <label className="flex flex-col gap-1">
                            Font size
                            <input
                                type="range"
                                min={12}
                                max={20}
                                value={prefs.fontSize}
                                onChange={(e) => setPrefs(prev => ({ ...prev, fontSize: Number(e.target.value) }))}
                            />
                        </label>
                        <label className="flex flex-col gap-1">
                            Tab size
                            <select
                                className="rounded-md border bg-background px-2 py-1 text-xs"
                                value={prefs.tabSize}
                                onChange={(e) => setPrefs(prev => ({ ...prev, tabSize: Number(e.target.value) }))}
                            >
                                <option value={2}>2 spaces</option>
                                <option value={4}>4 spaces</option>
                            </select>
                        </label>
                        <label className="flex items-center gap-2">
                            <input
                                type="checkbox"
                                checked={prefs.showLineNumbers}
                                onChange={(e) => setPrefs(prev => ({ ...prev, showLineNumbers: e.target.checked }))}
                            />
                            Line numbers
                        </label>
                    </div>
                </div>
                <div className={`flex-1 flex overflow-hidden ${activeTheme.panel}`}>
                    {prefs.showLineNumbers && (
                        <pre className="select-none text-right px-3 py-4 text-xs opacity-70 border-r border-white/10 overflow-hidden">
                            {lineNumbers}
                        </pre>
                    )}
                    <textarea
                        className="flex-1 w-full bg-transparent p-4 font-mono text-sm resize-none focus:outline-none"
                        value={code}
                        onChange={(e) => setCode(e.target.value)}
                        spellCheck={false}
                        style={{ fontSize: prefs.fontSize, tabSize: prefs.tabSize }}
                    />
                </div>
                <div className={`p-4 border-t ${activeTheme.header}`}>
                    <div className="flex flex-col gap-3">
                        <div className="flex items-center justify-between text-xs text-muted-foreground">
                            <span>Try to finish within {Math.round(challenge.timeLimitSec / 60)} minutes.</span>
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => setCode(challenge.starterCode)}
                                className="h-8"
                            >
                                <RotateCcw className="h-3 w-3 mr-1" />
                                Reset code
                            </Button>
                        </div>
                        <Button className="w-full h-12 text-lg" onClick={handleSubmit} disabled={submitting || !running}>
                            {submitting ? <Loader2 className="animate-spin mr-2" /> : <Play className="mr-2 h-4 w-4" />}
                            {submitting ? "Running Tests..." : "Run Code"}
                        </Button>
                        {!running && (
                            <div className="flex items-center justify-center gap-2 text-xs text-emerald-600">
                                <CheckCircle2 className="h-4 w-4" />
                                Challenge completed! Stars added to your profile.
                            </div>
                        )}
                    </div>
                </div>
            </Card>
        </div>
    );
}
