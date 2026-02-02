import { GameShell } from "@/components/layout/game-shell";

export default function ProjectsLayout({ children }: { children: React.ReactNode }) {
  return <GameShell>{children}</GameShell>;
}
