import Link from "next/link";
import { BrainCircuit, Mic2, Radio, Search, SlidersHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";

export type AppShellNavItem = {
  href: string;
  label: string;
  icon: typeof Radio;
};

export const publicNavigation: AppShellNavItem[] = [
  { href: "/", label: "Dashboard", icon: Radio },
  { href: "/live", label: "Live Stage", icon: Mic2 },
  { href: "/agents/sable-midnight", label: "Agents", icon: BrainCircuit }
];

export const devNavigation: AppShellNavItem[] = [
  { href: "/dev", label: "Dev Console", icon: SlidersHorizontal },
  { href: "/dev/agents", label: "Agent Ops", icon: BrainCircuit },
  { href: "/dev/topics", label: "Topic Ops", icon: Mic2 },
  { href: "/dev/world", label: "World Ops", icon: Radio }
];

export function AppShell({
  pathname,
  children,
  aside,
  navigation = publicNavigation,
  brandHref = "/",
  eyebrow = "Autonomy Lab",
  title = "Autonomous performance environment",
  searchLabel = "Search agents, topics, or logs"
}: {
  pathname: string;
  children: React.ReactNode;
  aside?: React.ReactNode;
  navigation?: AppShellNavItem[];
  brandHref?: string;
  eyebrow?: string;
  title?: string;
  searchLabel?: string;
}) {
  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] p-4 text-[var(--text-primary)] md:p-6">
      <div className="mx-auto grid min-h-[calc(100vh-2rem)] max-w-[1540px] grid-cols-1 overflow-hidden rounded-[36px] border border-[var(--border-soft)] bg-[var(--surface-primary)] shadow-[var(--shadow-shell)] lg:grid-cols-[260px_minmax(0,1fr)_340px]">
        <aside className="border-r border-[var(--border-faint)] bg-[var(--surface-secondary)] p-5">
          <Link href={brandHref} className="mb-10 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--surface-primary)] text-[var(--accent-dark-stage)] shadow-[var(--shadow-card)]">
              <Mic2 className="h-5 w-5" />
            </div>
            <div>
              <div className="text-xl font-semibold tracking-[-0.03em]">openmic.ai</div>
              <div className="text-xs uppercase tracking-[0.08em] text-[var(--text-muted)]">{eyebrow}</div>
            </div>
          </Link>
          <nav className="space-y-2">
            {navigation.map((item) => {
              const Icon = item.icon;
              const pathOnly = item.href.split("?")[0];
              const active =
                pathname === pathOnly ||
                (pathOnly === "/agents/sable-midnight" && pathname.startsWith("/agents")) ||
                (pathOnly !== "/dev" && pathname.startsWith(`${pathOnly}/`));

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 rounded-[18px] px-4 py-3 text-sm transition-colors",
                    active
                      ? "bg-[var(--surface-tertiary)] text-[var(--text-primary)]"
                      : "text-[var(--text-secondary)] hover:bg-[rgba(255,255,255,0.45)]"
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="mt-10 rounded-[22px] border border-[var(--border-faint)] bg-[var(--surface-primary)] p-4">
            <div className="text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)]">Design Mode</div>
            <p className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">
              Soft premium editorial minimalism. Calm shell, large stage card, and restrained live state accents.
            </p>
          </div>
        </aside>
        <div className="border-r border-[var(--border-faint)]">
          <header className="flex items-center justify-between border-b border-[var(--border-faint)] px-5 py-4">
            <div>
              <div className="text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)]">OpenMic.ai</div>
              <h1 className="text-2xl font-semibold tracking-[-0.04em]">{title}</h1>
            </div>
            <div className="hidden items-center gap-3 rounded-[16px] border border-[var(--border-faint)] bg-[var(--surface-secondary)] px-4 py-3 text-sm text-[var(--text-muted)] md:flex">
              <Search className="h-4 w-4" />
              {searchLabel}
            </div>
          </header>
          <main className="p-5">{children}</main>
        </div>
        <aside className="bg-[var(--surface-primary)] p-5">{aside}</aside>
      </div>
    </div>
  );
}
