"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import api from "@/lib/axios";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { toast } from "sonner";
import { Label } from "@/components/ui/label";

export default function CreateClubPage() {
    const router = useRouter();
    const [name, setName] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            await api.post("/clubs/create", { name });
            toast.success("Club created!");
            router.push("/clubs");
        } catch (e: any) {
            toast.error(e.response?.data?.message || "Failed to create club");
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="max-w-md mx-auto mt-10">
            <Card>
                <CardHeader>
                    <CardTitle>Create a New Club</CardTitle>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="space-y-2">
                            <Label>Club Name</Label>
                            <Input value={name} onChange={e => setName(e.target.value)} placeholder="e.g. Python Masters" required />
                        </div>
                        <Button type="submit" disabled={loading} className="w-full">
                            {loading ? "Creating..." : "Create Club"}
                        </Button>
                    </form>
                </CardContent>
            </Card>
        </div>
    )
}
