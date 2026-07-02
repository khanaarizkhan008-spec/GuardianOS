"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Bell,
  Building2,
  CheckCircle,
  CircuitBoard,
  MapPinned,
  MessageSquareText,
  Search,
  Shield,
  Sparkles,
  TriangleAlert,
} from "lucide-react";
import { motion } from "framer-motion";
import { AI_Prompt } from "@/components/ui/animated-ai-input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { api } from "@/lib/api";

const workflowSteps = [
  {
    title: "Capture the issue",
    description:
      "A resident types the problem or uploads a photo. The assistant extracts the location, category, and urgency before the ticket is created.",
    icon: Search,
  },
  {
    title: "Route to the right team",
    description:
      "GuardianOS assigns the complaint to the proper department, adds a status trail, and keeps the record visible to staff and citizens.",
    icon: Building2,
  },
  {
    title: "Track until it closes",
    description:
      "Every status change is recorded in one place, so everyone sees received, assigned, in progress, and resolved updates without calling around.",
    icon: CheckCircle,
  },
];

const audienceCards = [
  {
    title: "Apartment societies",
    description: "Report elevator faults, waste pickup, security issues, and maintenance requests from one place.",
  },
  {
    title: "Colleges and universities",
    description: "Students can log projector failures, hostel repairs, Wi-Fi outages, or emergency requests.",
  },
  {
    title: "Municipal teams",
    description: "Departments see only what belongs to them and can keep the complaint history attached to each case.",
  },
  {
    title: "Hospitals and campuses",
    description: "Critical requests surface faster and stay traceable while the AI keeps the message clear and structured.",
  },
];

const operations = [
  { label: "Open requests", value: "128", tone: "text-amber-300" },
  { label: "Average first response", value: "14 min", tone: "text-sky-300" },
  { label: "Resolved this week", value: "87", tone: "text-emerald-300" },
  { label: "Departments connected", value: "11", tone: "text-zinc-200" },
];

export default function LandingPage() {
  const router = useRouter();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: 0.05 },
    },
  };

  const itemVariants = {
    hidden: { y: 18, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring" as const, stiffness: 110 },
    },
  };

  const handleAskGuardian = async (text: string) => {
    await api.sendChatMessage(text);
    router.push("/dashboard/chat");
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#050505] text-zinc-100 selection:bg-white/20 selection:text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.12),transparent_30%),radial-gradient(circle_at_top_right,rgba(15,118,110,0.08),transparent_28%),radial-gradient(circle_at_bottom,rgba(255,255,255,0.05),transparent_35%)]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />

      <header className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-6">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-white/5 shadow-[0_0_40px_rgba(59,130,246,0.18)]">
            <Shield className="h-4 w-4 text-sky-300" />
          </div>
          <div>
            <span className="block text-sm font-semibold tracking-[0.18em] text-white uppercase">GuardianOS</span>
            <span className="block text-[10px] font-mono tracking-[0.28em] text-zinc-500">community operations ai</span>
          </div>
        </Link>

        <div className="flex items-center gap-2">
          <Button asChild variant="ghost" size="sm">
            <Link href="/auth">Sign in</Link>
          </Button>
          <Button asChild size="sm">
            <Link href="/dashboard">
              Open dashboard
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </header>

      <main className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-16 pt-10 lg:pt-16">
        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <motion.div initial="hidden" animate="visible" variants={containerVariants} className="space-y-8">
            <motion.div variants={itemVariants} className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] uppercase tracking-[0.22em] text-sky-300">
              <Sparkles className="h-3 w-3" />
              one app for reporting, routing, and tracking
            </motion.div>

            <motion.div variants={itemVariants} className="space-y-5">
              <h1 className="max-w-3xl text-balance text-5xl font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl">
                Tell GuardianOS what is wrong.
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-sky-300 via-cyan-200 to-teal-300">
                  It finds the department and follows up.
                </span>
              </h1>
              <p className="max-w-2xl text-pretty text-base leading-7 text-zinc-400 sm:text-lg">
                GuardianOS is an AI-powered platform for campuses, apartments, municipalities, and cities. Residents report a problem once, the system routes it to the right team, and everyone can see the status until it is resolved.
              </p>
            </motion.div>

            <motion.div variants={itemVariants} className="flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link href="/dashboard">
                  Launch citizen hub
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="secondary" size="lg">
                <Link href="/auth">Role-based sign in</Link>
              </Button>
            </motion.div>

            <motion.div variants={itemVariants} className="grid gap-3 sm:grid-cols-3">
              {[
                ["Report", "Streetlights, leaks, garbage, access issues"],
                ["Ask", "Service questions, appointments, emergency guidance"],
                ["Track", "Complaint states, department notes, crew progress"],
              ].map(([title, text]) => (
                <Card key={title} className="border-white/10 bg-white/[0.03]">
                  <CardContent className="p-4">
                    <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-white">
                      <CircuitBoard className="h-4 w-4 text-sky-300" />
                      {title}
                    </div>
                    <p className="text-sm leading-6 text-zinc-400">{text}</p>
                  </CardContent>
                </Card>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <Card className="overflow-hidden border-white/10 bg-white/[0.03]">
              <CardContent className="p-0">
                <div
                  className="relative min-h-[520px] overflow-hidden"
                  style={{
                    backgroundImage:
                      "linear-gradient(to bottom, rgba(5,5,5,0.18), rgba(5,5,5,0.9)), url('https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&w=1400&q=80')",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }}
                >
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.08),transparent_40%)]" />
                  <div className="absolute inset-x-5 top-5 flex items-center justify-between rounded-2xl border border-white/10 bg-black/30 px-4 py-3 backdrop-blur-md">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.24em] text-zinc-400">live operations</p>
                      <p className="mt-1 text-sm font-medium text-white">2 complaints need same-day review</p>
                    </div>
                    <Bell className="h-4 w-4 text-sky-300" />
                  </div>

                  <div className="absolute bottom-5 left-5 right-5 space-y-4 rounded-[1.5rem] border border-white/10 bg-[#09090b]/85 p-4 shadow-2xl backdrop-blur-xl">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.24em] text-zinc-500">assistant search</p>
                        <p className="text-sm text-zinc-300">Ask in plain language and let the system route the request.</p>
                      </div>
                      <TriangleAlert className="h-4 w-4 text-amber-300" />
                    </div>
                    <AI_Prompt onSendMessage={handleAskGuardian} />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        <section className="mt-16 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {operations.map((item) => (
            <Card key={item.label} className="border-white/10 bg-white/[0.03]">
              <CardContent className="p-5">
                <p className="text-[10px] uppercase tracking-[0.24em] text-zinc-500">{item.label}</p>
                <p className={`mt-3 text-3xl font-semibold tracking-tight ${item.tone}`}>{item.value}</p>
              </CardContent>
            </Card>
          ))}
        </section>

        <section className="mt-20 grid gap-6 lg:grid-cols-3">
          <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-120px" }} className="lg:col-span-2 space-y-4">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-[10px] uppercase tracking-[0.24em] text-sky-300">workflow</p>
                <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white">How GuardianOS handles a report</h2>
              </div>
              <p className="max-w-sm text-sm leading-6 text-zinc-500">
                The same flow works for a broken streetlight, a campus leak, a garbage pile, or an urgent safety request.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {workflowSteps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <motion.div key={step.title} variants={itemVariants}>
                    <Card className="h-full border-white/10 bg-white/[0.03]">
                      <CardContent className="flex h-full flex-col gap-4 p-5">
                        <div className="flex items-center justify-between">
                          <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-sky-300">
                            <Icon className="h-5 w-5" />
                          </div>
                          <span className="text-[10px] font-mono uppercase tracking-[0.24em] text-zinc-500">0{index + 1}</span>
                        </div>
                        <div className="space-y-2">
                          <h3 className="text-lg font-medium text-white">{step.title}</h3>
                          <p className="text-sm leading-6 text-zinc-400">{step.description}</p>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          <Card className="border-white/10 bg-white/[0.03]">
            <CardContent className="space-y-4 p-5">
              <div className="flex items-center gap-2 text-sm font-medium text-white">
                <MessageSquareText className="h-4 w-4 text-sky-300" />
                Example prompts
              </div>
              {[
                "A streetlight is out near block C-12",
                "Garbage has been dumped behind the school gate",
                "My grandmother collapsed and we need the nearest hospital",
              ].map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => handleAskGuardian(prompt)}
                  className="w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-left text-sm leading-6 text-zinc-300 transition hover:border-white/20 hover:bg-white/[0.04]"
                >
                  {prompt}
                </button>
              ))}
            </CardContent>
          </Card>
        </section>

        <section className="mt-20 space-y-4">
          <div className="max-w-2xl">
            <p className="text-[10px] uppercase tracking-[0.24em] text-sky-300">who uses it</p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white">Built for communities that need one front door</h2>
            <p className="mt-3 text-sm leading-6 text-zinc-500">
              The same system can serve campus facilities, apartment management, city departments, hospitals, and smart districts without changing the basic workflow.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {audienceCards.map((card) => (
              <Card key={card.title} className="border-white/10 bg-white/[0.03]">
                <CardContent className="flex h-full flex-col gap-3 p-5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-sky-300">
                    <MapPinned className="h-4 w-4" />
                  </div>
                  <h3 className="text-lg font-medium text-white">{card.title}</h3>
                  <p className="text-sm leading-6 text-zinc-400">{card.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-white/5 bg-[#050505]">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-3 px-6 py-8 text-sm text-zinc-500 md:flex-row md:items-center md:justify-between">
          <p>GuardianOS helps communities report issues, ask questions, and track action in one place.</p>
          <div className="flex items-center gap-5 text-[10px] font-mono uppercase tracking-[0.24em] text-zinc-600">
            <span>v0.1.0</span>
            <span>role-based routing</span>
            <span>local fallback ready</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
