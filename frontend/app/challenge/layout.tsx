import { GameShell } from "@/components/layout/game-shell";

export default function ChallengeLayout({ children }: { children: React.ReactNode }) {
  return <GameShell>{children}</GameShell>;
}
