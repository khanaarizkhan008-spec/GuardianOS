import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  AlertTriangle,
  Ambulance,
  CheckCircle2,
  Clock3,
  HeartPulse,
  ShieldAlert,
  Sparkles,
  Users,
  KitMedical,
} from "lucide-react";

export interface AIAnalysisProps {
  priority: string;
  category: string;
  department: string;
  eta: string;
  resources: string[];
  reasoning: string[];
  recommendedActions: string[];
}

function getPriorityVariant(priority: string) {
  if (priority === "Critical") return "destructive";
  if (priority === "High") return "warning";
  if (priority === "Medium") return "secondary";
  return "outline";
}

export function AIAnalysis({
  priority,
  category,
  department,
  eta,
  resources,
  reasoning,
  recommendedActions,
}: AIAnalysisProps) {
  return (
    <Card
      outerClassName="max-w-2xl mx-auto bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.08),_transparent_34%),linear-gradient(180deg,_rgba(13,13,18,0.96),_rgba(7,7,10,0.98))] border-white/10 shadow-[0_30px_80px_rgba(0,0,0,0.55)]"
      innerClassName="relative overflow-hidden border-white/[0.08] bg-[#09090b]/90"
    >
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.08)_0%,transparent_28%,transparent_72%,rgba(255,255,255,0.04)_100%)]" />
      <div className="pointer-events-none absolute -top-20 right-0 h-56 w-56 rounded-full bg-cyan-500/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 left-0 h-56 w-56 rounded-full bg-rose-500/10 blur-3xl" />

      <CardHeader className="relative gap-4 border-b border-white/5 pb-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-400/10 text-cyan-300 shadow-[0_0_30px_rgba(34,211,238,0.15)]">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <CardTitle className="text-2xl tracking-tight">
                  Guardian Core Analysis
                </CardTitle>
                <CardDescription className="mt-1 text-sm text-zinc-400">
                  AI emergency triage summary for immediate response.
                </CardDescription>
              </div>
            </div>
          </div>

          <Badge
            variant={getPriorityVariant(priority)}
            className="gap-1.5 px-3 py-1.5 text-[11px] uppercase tracking-[0.22em]"
          >
            <AlertTriangle className="h-3.5 w-3.5" />
            Priority {priority}
          </Badge>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-4 backdrop-blur-sm">
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-zinc-500">
              <ShieldAlert className="h-3.5 w-3.5 text-rose-300" />
              Category
            </div>
            <div className="mt-2 text-lg font-semibold text-white">{category}</div>
          </div>

          <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-4 backdrop-blur-sm">
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-zinc-500">
              <Users className="h-3.5 w-3.5 text-cyan-300" />
              Assigned Department
            </div>
            <div className="mt-2 text-lg font-semibold text-white">{department}</div>
          </div>

          <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-4 backdrop-blur-sm">
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-zinc-500">
              <Clock3 className="h-3.5 w-3.5 text-emerald-300" />
              ETA
            </div>
            <div className="mt-2 text-lg font-semibold text-white">{eta}</div>
          </div>
        </div>
      </CardHeader>

      <CardContent className="relative grid gap-6 pt-6 md:grid-cols-[1.05fr_0.95fr]">
        <section className="space-y-4">
          <div className="flex items-center gap-2 text-sm font-medium text-zinc-200">
            <Ambulance className="h-4 w-4 text-rose-300" />
            Required Resources
          </div>

          <div className="grid gap-3">
            {resources.map((resource) => (
              <div
                key={resource}
                className="flex items-center gap-3 rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-3 text-sm text-zinc-200"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/[0.05] text-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.06)]">
                  {resource === "Ambulance" ? (
                    <Ambulance className="h-4 w-4 text-rose-300" />
                  ) : resource === "Volunteer" ? (
                    <Users className="h-4 w-4 text-cyan-300" />
                  ) : (
                    <KitMedical className="h-4 w-4 text-emerald-300" />
                  )}
                </div>
                <span className="font-medium">{resource}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-4 rounded-3xl border border-white/8 bg-white/[0.03] p-5">
          <div className="flex items-center gap-2 text-sm font-medium text-zinc-200">
            <HeartPulse className="h-4 w-4 text-cyan-300" />
            AI Reasoning
          </div>

          <div className="space-y-3">
            {reasoning.map((item) => (
              <div key={item} className="flex items-start gap-3 text-sm text-zinc-300">
                <div className="mt-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-400">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                </div>
                <span>{item}</span>
              </div>
            ))}
          </div>

          <div className="mt-5 rounded-2xl border border-cyan-400/15 bg-cyan-400/5 p-4 text-sm text-cyan-100/90">
            <div className="flex items-center gap-2 font-semibold text-cyan-200">
              <Sparkles className="h-4 w-4" />
              Recommended Actions
            </div>
            <div className="mt-3 space-y-2">
              {recommendedActions.map((action) => (
                <div key={action} className="flex items-start gap-2 text-cyan-100/80">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" />
                  <span>{action}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </CardContent>
    </Card>
  );
}
