"use client";

import React, { useEffect, useMemo, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import {
  AlertTriangle,
  ArrowRight,
  Building,
  Calendar,
  CheckCircle2,
  Clock,
  MapPin,
  Search,
  User,
} from "lucide-react";
import { DashboardLayout } from "@/components/dashboard-layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { GoogleMap } from "@/components/ui/google-map";
import { api, Complaint } from "@/lib/api";

function TrackingContent() {
  const searchParams = useSearchParams();
  const initialId = searchParams.get("id")?.trim() ?? "";

  const [searchId, setSearchId] = useState(initialId);
  const [complaintsList, setComplaintsList] = useState<Complaint[]>([]);
  const [activeComplaint, setActiveComplaint] = useState<Complaint | null>(null);
  const [searched, setSearched] = useState(Boolean(initialId));

  useEffect(() => {
    let mounted = true;

    async function loadData() {
      const data = await api.getComplaints();
      if (!mounted) return;

      setComplaintsList(data);

      if (initialId) {
        const found = data.find((c) => c.id.toLowerCase() === initialId.toLowerCase());
        setActiveComplaint(found ?? null);
        setSearched(true);
      } else if (data.length > 0) {
        setActiveComplaint(data[0]);
      }
    }

    loadData();

    return () => {
      mounted = false;
    };
  }, [initialId]);

  const stats = useMemo(() => {
    return {
      total: complaintsList.length,
      open: complaintsList.filter((item) => item.status === "Submitted" || item.status === "Assigned").length,
      progress: complaintsList.filter((item) => item.status === "In Progress").length,
      resolved: complaintsList.filter((item) => item.status === "Resolved").length,
    };
  }, [complaintsList]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const query = searchId.trim().toLowerCase();
    setSearched(true);
    const found = complaintsList.find((item) => item.id.toLowerCase() === query);
    setActiveComplaint(found ?? null);
  };

  const selectComplaint = (item: Complaint) => {
    setActiveComplaint(item);
    setSearchId(item.id);
    setSearched(true);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-2">
          <p className="text-[10px] uppercase tracking-[0.24em] text-sky-300">tracking</p>
          <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">Complaint tracking registry</h1>
          <p className="max-w-2xl text-sm leading-6 text-zinc-400">
            Search by ticket ID, open a record from the directory, and inspect the full audit trail from submission to resolution.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            ["total", stats.total.toString()],
            ["open", stats.open.toString()],
            ["in progress", stats.progress.toString()],
            ["resolved", stats.resolved.toString()],
          ].map(([label, value]) => (
            <Card key={label} className="border-white/10 bg-white/[0.03]">
              <CardContent className="p-4">
                <p className="text-[10px] uppercase tracking-[0.24em] text-zinc-500">{label}</p>
                <p className="mt-2 text-2xl font-semibold text-white">{value}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <div className="grid gap-8 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-6">
          <form onSubmit={handleSearch} className="flex flex-col gap-3 rounded-3xl border border-white/10 bg-white/[0.03] p-4 sm:flex-row">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
              <input
                type="text"
                placeholder="Enter complaint ticket ID, for example COMP-2026-001"
                value={searchId}
                onChange={(e) => setSearchId(e.target.value)}
                className="w-full rounded-2xl border border-white/10 bg-zinc-950/80 py-3 pl-10 pr-4 text-sm text-white outline-none transition focus:border-sky-400"
              />
            </div>
            <Button type="submit" size="lg">
              Track ticket
              <ArrowRight className="h-4 w-4" />
            </Button>
          </form>

          {searched && !activeComplaint && (
            <Card className="border-red-500/20 bg-red-500/5">
              <CardContent className="flex flex-col items-center gap-3 p-8 text-center">
                <AlertTriangle className="h-8 w-8 text-red-300" />
                <div className="space-y-1">
                  <h2 className="text-lg font-medium text-white">Ticket not found</h2>
                  <p className="max-w-md text-sm leading-6 text-zinc-400">
                    Double-check the ID format or open a ticket from the directory on the right.
                  </p>
                </div>
              </CardContent>
            </Card>
          )}

          {activeComplaint ? (
            <div className="space-y-6">
              <Card className="border-white/10 bg-white/[0.03]" innerClassName="p-6">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                  <div className="space-y-2">
                    <p className="text-[10px] uppercase tracking-[0.24em] text-zinc-500">incident ticket number</p>
                    <h2 className="text-2xl font-semibold tracking-tight text-white">{activeComplaint.id}</h2>
                    <p className="max-w-2xl text-sm leading-6 text-zinc-400">{activeComplaint.title}</p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <Badge variant="outline">{activeComplaint.category}</Badge>
                    <Badge
                      variant={
                        activeComplaint.severity === "Critical"
                          ? "destructive"
                          : activeComplaint.severity === "High"
                          ? "warning"
                          : "secondary"
                      }
                    >
                      {activeComplaint.severity} severity
                    </Badge>
                    <Badge
                      variant={
                        activeComplaint.status === "Resolved"
                          ? "success"
                          : activeComplaint.status === "In Progress"
                          ? "info"
                          : activeComplaint.status === "Assigned"
                          ? "warning"
                          : "default"
                      }
                    >
                      {activeComplaint.status}
                    </Badge>
                  </div>
                </div>

                <div className="mt-6 grid gap-4 border-t border-white/5 pt-5 sm:grid-cols-2 lg:grid-cols-4">
                  <div className="space-y-1">
                    <p className="text-[10px] uppercase tracking-[0.24em] text-zinc-500">assigned unit</p>
                    <p className="flex items-center gap-1.5 text-sm text-zinc-200">
                      <Building className="h-4 w-4 text-sky-300" />
                      {activeComplaint.department}
                    </p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] uppercase tracking-[0.24em] text-zinc-500">date filed</p>
                    <p className="flex items-center gap-1.5 text-sm text-zinc-200">
                      <Calendar className="h-4 w-4 text-zinc-400" />
                      {new Date(activeComplaint.date).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] uppercase tracking-[0.24em] text-zinc-500">reporter</p>
                    <p className="flex items-center gap-1.5 text-sm text-zinc-200">
                      <User className="h-4 w-4 text-zinc-400" />
                      {activeComplaint.citizenName}
                    </p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] uppercase tracking-[0.24em] text-zinc-500">last active</p>
                    <p className="flex items-center gap-1.5 text-sm text-zinc-200">
                      <Clock className="h-4 w-4 text-zinc-400" />
                      {new Date(activeComplaint.updates[activeComplaint.updates.length - 1].date).toLocaleString()}
                    </p>
                  </div>
                </div>
              </Card>

              <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
                <Card className="border-white/10 bg-white/[0.03]">
                  <CardContent className="space-y-4 p-6">
                    <div className="space-y-2">
                      <p className="text-[10px] uppercase tracking-[0.24em] text-zinc-500">incident description</p>
                      <p className="text-sm leading-6 text-zinc-300">{activeComplaint.description}</p>
                    </div>

                    <div className="space-y-1.5 border-t border-white/5 pt-4">
                      <p className="text-[10px] uppercase tracking-[0.24em] text-zinc-500">incident address</p>
                      <p className="flex items-start gap-2 text-sm leading-6 text-zinc-200">
                        <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-red-300" />
                        {activeComplaint.address}
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <div className="space-y-2">
                  <p className="text-[10px] uppercase tracking-[0.24em] text-zinc-500">audit location coordinates</p>
                  <GoogleMap center={activeComplaint.location} markers={[activeComplaint]} zoom={14} className="h-[320px]" />
                </div>
              </div>

              <Card className="border-white/10 bg-white/[0.03]" innerClassName="p-6">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.24em] text-zinc-500">timeline</p>
                    <h3 className="mt-2 text-xl font-medium text-white">Municipal dispatch history</h3>
                  </div>
                  <CheckCircle2 className="h-5 w-5 text-emerald-300" />
                </div>

                <div className="mt-6 space-y-5 border-l border-white/10 pl-6">
                  {activeComplaint.updates.map((update, index) => {
                    const isLatest = index === activeComplaint.updates.length - 1;

                    return (
                      <div key={`${update.date}-${index}`} className="relative">
                        <div className={`absolute -left-[31px] top-0 flex h-4 w-4 items-center justify-center rounded-full border ${isLatest ? "border-sky-300 bg-sky-300 shadow-[0_0_14px_rgba(125,211,252,0.45)]" : "border-white/20 bg-zinc-950"}`}>
                          <div className={`h-1.5 w-1.5 rounded-full ${isLatest ? "bg-zinc-950" : "bg-zinc-500"}`} />
                        </div>

                        <div className="space-y-1.5">
                          <div className="flex flex-wrap items-center gap-2">
                            <p className="text-sm font-medium text-white">{update.status}</p>
                            <span className="text-[10px] font-mono uppercase tracking-[0.24em] text-zinc-500">
                              {new Date(update.date).toLocaleString()}
                            </span>
                          </div>
                          <p className="max-w-3xl text-sm leading-6 text-zinc-400">{update.message}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </Card>
            </div>
          ) : (
            <Card className="border-white/10 bg-white/[0.03]">
              <CardContent className="flex flex-col items-center gap-3 p-10 text-center">
                <Search className="h-10 w-10 text-zinc-500" />
                <div className="space-y-1">
                  <h2 className="text-lg font-medium text-white">Select a ticket</h2>
                  <p className="max-w-md text-sm leading-6 text-zinc-400">
                    Open a ticket from the directory to inspect its route, department assignment, and latest status updates.
                  </p>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        <aside className="space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-[10px] uppercase tracking-[0.24em] text-zinc-500">municipal directory</p>
            <p className="text-[10px] font-mono text-zinc-500">{complaintsList.length} items</p>
          </div>

          <div className="space-y-3 max-h-[900px] overflow-y-auto pr-1">
            {complaintsList.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => selectComplaint(item)}
                className={`w-full rounded-2xl border p-4 text-left transition ${activeComplaint?.id === item.id ? "border-sky-400 bg-sky-400/5 text-white" : "border-white/10 bg-white/[0.03] text-zinc-300 hover:border-white/20 hover:bg-white/[0.05]"}`}
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="text-[10px] font-mono tracking-[0.24em] text-zinc-500">{item.id}</p>
                  <Badge variant={item.status === "Resolved" ? "success" : item.status === "In Progress" ? "info" : "outline"}>
                    {item.status}
                  </Badge>
                </div>

                <p className="mt-2 line-clamp-1 text-sm font-medium text-white">{item.title}</p>
                <p className="mt-1 line-clamp-2 text-sm leading-6 text-zinc-400">{item.description}</p>

                <div className="mt-4 flex items-center justify-between border-t border-white/5 pt-3 text-[10px] text-zinc-500">
                  <span>{item.category}</span>
                  <span className="font-mono">{new Date(item.date).toLocaleDateString()}</span>
                </div>
              </button>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}

export default function ComplaintTracking() {
  return (
    <DashboardLayout>
      <Suspense fallback={<div className="p-6 text-sm text-zinc-400">Loading tracker...</div>}>
        <TrackingContent />
      </Suspense>
    </DashboardLayout>
  );
}
