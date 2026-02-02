"use client";
import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import api from "@/lib/axios";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { toast } from "sonner";

function ResetPasswordForm() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const tokenFromUrl = searchParams.get("token") || "";

    // Logic: If token is in URL, autofill. If not, user might pasting it (if flow is copy token).
    // Usually link is /reset-password?token=...

    const [token, setToken] = useState(tokenFromUrl);
    const [password, setPassword] = useState("");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await api.post("/users/reset-password", { token, newPassword: password });
            toast.success("Password reset! Please login.");
            router.push("/login");
        } catch (e: any) {
            toast.error(e.response?.data?.message || "Failed to reset");
        }
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
                <label className="text-sm font-medium">Reset Token</label>
                <Input value={token} onChange={e => setToken(e.target.value)} placeholder="Paste token if not autofilled" required />
            </div>
            <div className="space-y-2">
                <label className="text-sm font-medium">New Password</label>
                <Input type="password" value={password} onChange={e => setPassword(e.target.value)} required placeholder="New secure password" />
            </div>
            <Button type="submit" className="w-full">Reset Password</Button>
        </form>
    );
}

export default function ResetPasswordPage() {
    return (
        <div className="flex justify-center items-center min-h-screen p-4">
            <Card className="w-full max-w-sm">
                <CardHeader>
                    <CardTitle>Reset Password</CardTitle>
                    <CardDescription>Enter your new password below.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Suspense fallback={<div>Loading form...</div>}>
                        <ResetPasswordForm />
                    </Suspense>
                </CardContent>
            </Card>
        </div>
    )
}
