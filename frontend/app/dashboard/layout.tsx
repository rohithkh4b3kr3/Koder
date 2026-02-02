import { GameShell } from "@/components/layout/game-shell";

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <GameShell>{children}</GameShell>
    );
}
