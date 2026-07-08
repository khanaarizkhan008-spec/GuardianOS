import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  CheckCircle2,
  CircleDot,
  Clock3,
  Compass,
  Package,
  ShieldAlert,
  Sparkles,
  Siren,
  Route,
} from "lucide-react";

export interface EmergencyTimelineProps {
  currentStep: number;
}

type TimelineStatus = "completed" | "current" | "future";

type TimelineStep = {
  title: string;
  time: string;
  icon: typeof ShieldAlert;
};

const steps: TimelineStep[] = [
  { title: "Incident Reported", time: "00:00", icon: Siren },
  { title: "Guardian Core Analysis", time: "00:01", icon: Sparkles },
  { title: "Department Assigned", time: "00:02", icon: ShieldAlert },
  { title: "Resources Allocated", time: "00:04", icon: Package },
  { title: "Route Generated", time: "00:05", icon: Route },
  { title: "Resolution", time: "00:08", icon: Compass },
];

function getStatus(stepIndex: number, currentStep: number): TimelineStatus {
  if (stepIndex < currentStep - 1) return "completed";
  if (stepIndex === currentStep - 1) return "current";
  return "future";
}

function getStatusLabel(status: TimelineStatus) {
  if (status === "completed") return "Completed";
  if (status === "current") return "In Progress";
  return "Pending";
}

function getStatusStyles(status: TimelineStatus) {
  if (status === "completed") {
    return {
      dot: "border-emerald-400 bg-emerald-400 text-emerald-950 shadow-[0_0_24px_rgba(52,211,153,0.25)]",
      line: "bg-emerald-400/70",
      card: "border-emerald-400/15 bg-emerald-500/[0.04]",
      title: "text-emerald-100",
      meta: "text-emerald-300/90",
      status: "bg-emerald-500/10 text-emerald-300 border-emerald-500/20",
      icon: "text-emerald-300",
    };
  }

  if (status === "current") {
    return {
      dot: "border-sky-400 bg-sky-400 text-sky-950 shadow-[0_0_24px_rgba(56,189,248,0.28)]",
      line: "bg-sky-400/70",
      card: "border-sky-400/20 bg-sky-500/[0.06]",
      title: "text-white",
      meta: "text-sky-300/90",
      status: "bg-sky-500/10 text-sky-300 border-sky-500/20",
      icon: "text-sky-300",
    };
  }

  return {
    dot: "border-white/15 bg-zinc-950 text-zinc-500",
    line: "bg-white/10",
    card: "border-white/8 bg-white/[0.03]",
    title: "text-zinc-200",
    meta: "text-zinc-500",
    status: "bg-white/[0.04] text-zinc-500 border-white/10",
    icon: "text-zinc-500",
  };
}

export function EmergencyTimeline({ currentStep }: EmergencyTimelineProps) {
  const normalizedStep = Math.min(Math.max(currentStep, 1), steps.length);

  return (
    <Card
      outerClassName="mx-auto max-w-2xl border-white/10 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.06),transparent_38%),linear-gradient(180deg,rgba(13,13,18,0.96),rgba(7,7,10,0.98))] shadow-[0_30px_80px_rgba(0,0,0,0.5)]"
      innerClassName="relative overflow-hidden border-white/[0.08] bg-[#09090b]/90"
    >
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.06)_0%,transparent_24%,transparent_76%,rgba(255,255,255,0.03)_100%)]" />
      <div className="pointer-events-none absolute -top-20 right-0 h-56 w-56 rounded-full bg-sky-500/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 left-0 h-56 w-56 rounded-full bg-emerald-500/10 blur-3xl" />

      <CardHeader className="relative gap-2 border-b border-white/5 pb-5">
        <CardTitle className="text-2xl tracking-tight text-white">Emergency Timeline</CardTitle>
        <CardDescription className="max-w-xl text-sm text-zinc-400">
          Live progression of the emergency response pipeline from initial report to resolution.
        </CardDescription>
      </CardHeader>

      <CardContent className="relative py-6">
        <div className="relative">
          <div className="absolute left-[1.1rem] top-3 bottom-3 w-px bg-gradient-to-b from-white/10 via-white/10 to-white/5" />

          <div className="space-y-4">
            {steps.map((step, index) => {
              const status = getStatus(index, normalizedStep);
              const styles = getStatusStyles(status);
              const Icon = step.icon;

              return (
                <div
                  key={step.title}
                  className={`relative flex gap-4 rounded-3xl border p-4 transition-all duration-300 ${styles.card}`}
                >
                  <div className={`relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border ${styles.dot}`}>
                    {status === "completed" ? (
                      <CheckCircle2 className="h-4.5 w-4.5" />
                    ) : status === "current" ? (
                      <CircleDot className="h-4.5 w-4.5" />
                    ) : (
                      <Icon className={`h-4.5 w-4.5 ${styles.icon}`} />
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h3 className={`text-sm font-semibold ${styles.title}`}>{step.title}</h3>
                        <div className={`mt-1 flex items-center gap-1.5 text-xs ${styles.meta}`}>
                          <Clock3 className="h-3.5 w-3.5" />
                          <span>{step.time}</span>
                        </div>
                      </div>

                      <span
                        className={`inline-flex items-center rounded-full border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] ${styles.status}`}
                      >
                        {getStatusLabel(status)}
                      </span>
                    </div>

                    {status === "current" && (
                      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/5">
                        <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-sky-400 to-cyan-300 shadow-[0_0_18px_rgba(56,189,248,0.35)]" />
                      </div>
                    )}
                  </div>

                  {index < normalizedStep - 1 && (
                    <div className={`absolute left-[1.1rem] top-12 h-[calc(100%-3rem)] w-px ${styles.line}`} />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
