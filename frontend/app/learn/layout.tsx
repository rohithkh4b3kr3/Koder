import { GameShell } from "@/components/layout/game-shell";

export default function LearnLayout({ children }: { children: React.ReactNode }) {
  return <GameShell>{children}</GameShell>;
}
