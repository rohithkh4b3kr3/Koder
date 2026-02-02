"use client";
import { useEffect, useState } from "react";
import api from "@/lib/axios";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import { Plus, UserPlus, Users } from "lucide-react";
import { toast } from "sonner";

export default function ClubsPage() {
    const [clubs, setClubs] = useState<any[]>([]);
    const [inviteCode, setInviteCode] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get("/users/clubs").then(res => {
            setClubs(res.data.clubs);
        }).catch(err => console.error(err))
            .finally(() => setLoading(false));
    }, []);

    const handleJoin = async () => {
        if (!inviteCode) return;
        try {
            await api.post("/clubs/join/invite", { code: inviteCode });
            toast.success("Joined club!");
            const res = await api.get("/users/clubs");
            setClubs(res.data.clubs);
            setInviteCode("");
        } catch (e: any) {
            toast.error(e.response?.data?.message || "Failed to join");
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold tracking-tight">My Clubs</h1>
                <Button asChild>
                    <Link href="/clubs/create">
                        <Plus className="mr-2 h-4 w-4" /> Create Club
                    </Link>
                </Button>
            </div>

            <Card className="p-6 bg-gray-50 dark:bg-zinc-900 border-dashed border-2">
                <div className="flex flex-col md:flex-row gap-4 items-end md:items-center">
                    <div className="flex-1 w-full">
                        <label className="text-sm font-medium mb-1.5 block">Have an invite code?</label>
                        <Input
                            placeholder="Enter Invite Code (e.g. JOIN123)"
                            value={inviteCode}
                            onChange={e => setInviteCode(e.target.value)}
                            className="bg-background"
                        />
                    </div>
                    <Button onClick={handleJoin} variant="secondary" className="w-full md:w-auto">
                        <UserPlus className="mr-2 h-4 w-4" /> Join Club
                    </Button>
                </div>
            </Card>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {clubs.map((club) => (
                    <Link href={`/clubs/${club.id}`} key={club.id}>
                        <Card className="hover:bg-gray-50 dark:hover:bg-zinc-900 transition-colors cursor-pointer h-full border hover:border-gray-400 dark:hover:border-zinc-700">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <Users className="h-5 w-5 text-gray-500" />
                                    {club.name}
                                </CardTitle>
                                <CardDescription>{club.members?.length || 1} Members</CardDescription>
                            </CardHeader>
                        </Card>
                    </Link>
                ))}
                {!loading && clubs.length === 0 && (
                    <div className="col-span-full flex flex-col items-center justify-center py-12 text-center">
                        <Users className="h-12 w-12 text-gray-300 mb-4" />
                        <p className="text-gray-500 font-medium">You haven't joined any clubs yet.</p>
                        <p className="text-sm text-gray-400">Join via code or create your own!</p>
                    </div>
                )}
            </div>
        </div>
    )
}
