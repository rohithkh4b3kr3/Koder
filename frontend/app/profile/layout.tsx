import { GameShell } from "@/components/layout/game-shell";

export default function ProfileLayout({ children }: { children: React.ReactNode }) {
  return <GameShell>{children}</GameShell>;
}
