"use client";
import { useEffect, useState, use } from "react";
import api from "@/lib/axios";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { MessageSquare, Trophy, Copy, LogOut } from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export default function ClubDetailsPage({ params }: { params: Promise<{ clubId: string }> }) {
    const { clubId } = use(params);
    const router = useRouter();
    const [club, setClub] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get("/users/clubs").then(res => {
            const found = res.data.clubs.find((c: any) => c.id === clubId);
            if (found) setClub(found);
        }).finally(() => setLoading(false));
    }, [clubId]);

    const handleCreateInvite = async () => {
        try {
            const res = await api.post("/clubs/invite", { clubId });
            navigator.clipboard.writeText(res.data.inviteCode);
            toast.success("Invite code copied: " + res.data.inviteCode);
        } catch (e: any) {
            toast.error("Failed to generate invite");
        }
    };

    const handleLeave = async () => {
        try {
            await api.post("/clubs/leave", { clubId });
            toast.success("Left club");
            router.push("/clubs");
        } catch (e: any) {
            toast.error(e.response?.data?.message || "Failed to leave");
        }
    }

    if (loading) return <div className="p-8">Loading club...</div>;
    if (!club) return <div className="p-8">Club not found or access denied.</div>;

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold">{club.name}</h1>
                    <p className="text-gray-500 font-mono text-xs">ID: {club.id}</p>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline" onClick={handleCreateInvite}>
                        <Copy className="mr-2 h-4 w-4" /> Invite Code
                    </Button>
                    <Button variant="destructive" onClick={handleLeave}>
                        <LogOut className="mr-2 h-4 w-4" /> Leave
                    </Button>
                </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <MessageSquare className="h-5 w-5" /> Chat
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-gray-500 mb-4 text-sm">Chat with club members.</p>
                        <Button asChild className="w-full">
                            <Link href={`/clubs/${clubId}/chat`}>Open Chat</Link>
                        </Button>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Trophy className="h-5 w-5" /> Leaderboard
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-gray-500 mb-4 text-sm">View member rankings.</p>
                        <Button asChild variant="secondary" className="w-full">
                            <Link href={`/clubs/${clubId}/leaderboard`}>View Leaderboard</Link>
                        </Button>
                    </CardContent>
                </Card>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Members ({club.members?.length || 0})</CardTitle>
                </CardHeader>
                <CardContent>
                    <ul className="space-y-2">
                        {club.members && club.members.map((m: any, i: number) => (
                            <li key={i} className="p-3 border border-gray-100 dark:border-gray-800 rounded-lg flex justify-between bg-background">
                                <span className="font-mono text-sm">{typeof m === 'string' ? `User ${m.slice(0, 5)}...` : m.username}</span>
                            </li>
                        ))}
                    </ul>
                </CardContent>
            </Card>
        </div>
    )
}
