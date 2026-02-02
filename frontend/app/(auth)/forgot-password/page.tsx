"use client";
import { useState } from "react";
import api from "@/lib/axios";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { toast } from "sonner";
import Link from "next/link";

export default function ForgotPasswordPage() {
    const [email, setEmail] = useState("");
    const [sent, setSent] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await api.post("/users/forgot-password", { email });
            setSent(true);
            toast.success("Reset link sent!");
        } catch (e: any) {
            toast.error(e.response?.data?.message || "Failed to send link");
        }
    }

    return (
        <div className="flex justify-center items-center min-h-screen p-4">
            <Card className="w-full max-w-sm">
                <CardHeader>
                    <CardTitle>Forgot Password</CardTitle>
                    <CardDescription>Enter your email to receive a reset token.</CardDescription>
                </CardHeader>
                <CardContent>
                    {sent ? (
                        <div className="text-center">
                            <p className="text-green-600 mb-4">Check your email for instructions.</p>
                            <Button asChild variant="outline" className="w-full"><Link href="/login">Back to Login</Link></Button>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <Input placeholder="name@example.com" type="email" value={email} onChange={e => setEmail(e.target.value)} required />
                            <Button type="submit" className="w-full">Send Reset Link</Button>
                            <Button asChild variant="ghost" className="w-full"><Link href="/login">Back to Login</Link></Button>
                        </form>
                    )}
                </CardContent>
            </Card>
        </div>
    )
}
