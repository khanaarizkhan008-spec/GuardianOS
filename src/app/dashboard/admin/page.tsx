"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Shield, Settings, Trash2, ArrowRight, UserCheck, AlertOctagon, HelpCircle } from "lucide-react";
import { DashboardLayout } from "@/components/dashboard-layout";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AI_Prompt } from "@/components/ui/animated-ai-input";
import { api, Complaint } from "@/lib/api";

export default function AdminDashboard() {
  const router = useRouter();
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [activeTab, setActiveTab] = useState<"all" | "critical" | "resolved">("all");
  const [selectedComplaint, setSelectedComplaint] = useState<Complaint | null>(null);
  const [newStatus, setNewStatus] = useState<Complaint["status"]>("In Progress");
  const [statusMessage, setStatusMessage] = useState("");
  const [isUpdating, setIsUpdating] = useState(false);

  const handleAskGuardian = async (text: string) => {
    await api.sendChatMessage(text);
    router.push("/dashboard/chat");
  };

  useEffect(() => {
    async function loadData() {
      const data = await api.getComplaints();
      setComplaints(data);
    }
    loadData();
  }, []);

  const handleUpdateStatus = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedComplaint) return;
    setIsUpdating(true);

    try {
      const updated = await api.updateComplaintStatus(
        selectedComplaint.id,
        newStatus,
        statusMessage || `Status changed to ${newStatus} by System Administrator.`
      );

      // Refresh list
      const data = await api.getComplaints();
      setComplaints(data);
      setSelectedComplaint(updated);
      setStatusMessage("");
    } catch (err) {
      console.error(err);
    } finally {
      setIsUpdating(false);
    }
  };

  const filtered = complaints.filter((c) => {
    if (activeTab === "critical") return c.severity === "Critical" || c.severity === "High";
    if (activeTab === "resolved") return c.status === "Resolved";
    return true;
  });

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="space-y-4">
          <h1 className="text-3xl font-bold tracking-tight text-white flex items-center gap-2">
            <Shield className="text-indigo-400" size={28} /> Admin Control Center
          </h1>
          <p className="text-zinc-400 text-sm mt-1 font-light">
            System administration console: reassign departments, verify statuses, and oversee city metrics.
          </p>

          <Card>
            <CardHeader>
              <CardTitle>Ask the operations assistant</CardTitle>
              <CardDescription>Summarize a queue, look up a ticket, or ask for a routing recommendation.</CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <AI_Prompt onSendMessage={handleAskGuardian} />
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <p className="text-[10px] uppercase tracking-wider text-zinc-500 font-mono">Total cases</p>
              <p className="mt-2 text-2xl font-semibold text-white">{complaints.length}</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <p className="text-[10px] uppercase tracking-wider text-zinc-500 font-mono">Critical open</p>
              <p className="mt-2 text-2xl font-semibold text-red-300">
                {complaints.filter((c) => c.severity === "Critical" || c.severity === "High").length}
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <p className="text-[10px] uppercase tracking-wider text-zinc-500 font-mono">Resolved</p>
              <p className="mt-2 text-2xl font-semibold text-emerald-300">
                {complaints.filter((c) => c.status === "Resolved").length}
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <p className="text-[10px] uppercase tracking-wider text-zinc-500 font-mono">Needs review</p>
              <p className="mt-2 text-2xl font-semibold text-amber-300">
                {complaints.filter((c) => c.status === "Submitted" || c.status === "Assigned").length}
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Workspace grid: List left, control panel right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Directory lists (7 cols) */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex justify-between items-center bg-zinc-950 border border-white/5 p-1 rounded-full w-max">
              {(["all", "critical", "resolved"] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => {
                    setActiveTab(tab);
                    setSelectedComplaint(null);
                  }}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                    activeTab === tab ? "bg-white text-zinc-950" : "text-zinc-500 hover:text-zinc-300"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            <div className="space-y-3 max-h-[600px] overflow-y-auto pr-1">
              {filtered.map((c) => (
                <button
                  key={c.id}
                  onClick={() => {
                    setSelectedComplaint(c);
                    setNewStatus(c.status);
                  }}
                  className={`w-full text-left p-4 rounded-2xl border transition-all cursor-pointer flex flex-col gap-2.5 ${
                    selectedComplaint?.id === c.id
                      ? "border-indigo-500 bg-indigo-500/5 text-white"
                      : "border-white/5 bg-white/[0.02] text-zinc-400 hover:border-white/10 hover:text-white"
                  }`}
                >
                  <div className="flex justify-between items-center w-full">
                    <span className="text-[10px] font-mono tracking-wider text-zinc-500">{c.id}</span>
                    <div className="flex gap-2">
                      <Badge variant={c.severity === "Critical" ? "destructive" : "outline"}>
                        {c.severity}
                      </Badge>
                      <Badge variant={c.status === "Resolved" ? "success" : "secondary"}>
                        {c.status}
                      </Badge>
                    </div>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white/90">{c.title}</h4>
                    <p className="text-[11px] text-zinc-500 mt-1 line-clamp-1">{c.address}</p>
                  </div>
                  <div className="flex justify-between items-center text-[10px] text-zinc-500 mt-1 border-t border-white/5 pt-2">
                    <span className="font-mono">Owner: {c.citizenName}</span>
                    <span className="font-semibold text-zinc-400">{c.department}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Control Panel (5 cols) */}
          <div className="lg:col-span-5">
            {selectedComplaint ? (
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Resolve Operations</CardTitle>
                    <CardDescription>Adjust status workflows and issue logs for {selectedComplaint.id}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h4 className="text-xs font-semibold text-zinc-500 block mb-1">Incident Title</h4>
                      <p className="text-sm font-semibold text-white/95">{selectedComplaint.title}</p>
                    </div>
                    <div>
                      <h4 className="text-xs font-semibold text-zinc-500 block mb-1">Department Assigned</h4>
                      <p className="text-xs text-zinc-300 font-medium">{selectedComplaint.department}</p>
                    </div>

                    <form onSubmit={handleUpdateStatus} className="space-y-4 pt-4 border-t border-white/5">
                      {/* Status select */}
                      <div className="space-y-1.5">
                        <label className="text-xs font-medium text-zinc-400">Target State Status</label>
                        <select
                          value={newStatus}
                          onChange={(e) => setNewStatus(e.target.value as any)}
                          className="w-full bg-zinc-950 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none"
                        >
                          {(["Submitted", "Assigned", "In Progress", "Resolved", "Rejected"] as const).map((st) => (
                            <option key={st} value={st}>
                              {st}
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* Update Message */}
                      <div className="space-y-1.5">
                        <label className="text-xs font-medium text-zinc-400">Dispatch Audit Message</label>
                        <textarea
                          rows={3}
                          placeholder="e.g. Team dispatched to location. Side streets blocked."
                          value={statusMessage}
                          onChange={(e) => setStatusMessage(e.target.value)}
                          className="w-full bg-zinc-950 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none resize-none"
                        />
                      </div>

                      <Button
                        type="submit"
                        variant="primary"
                        className="w-full"
                        disabled={isUpdating}
                        icon={<UserCheck size={14} />}
                      >
                        {isUpdating ? "Confirming Dispatch..." : "Confirm State Change"}
                      </Button>
                    </form>
                  </CardContent>
                </Card>

                {/* Info Logs */}
                <Card>
                  <CardContent className="p-4 space-y-2">
                    <span className="text-[10px] text-zinc-500 font-mono tracking-wider block">TICKET DISPATCH HISTORY</span>
                    <div className="space-y-2 max-h-36 overflow-y-auto">
                      {selectedComplaint.updates.slice().reverse().map((u, i) => (
                        <div key={i} className="text-[11px] p-2 bg-white/[0.01] border border-white/5 rounded-lg">
                          <div className="flex justify-between font-mono text-[9px] text-zinc-500 mb-0.5">
                            <span>{u.status}</span>
                            <span>{new Date(u.date).toLocaleDateString()}</span>
                          </div>
                          <p className="text-zinc-400">{u.message}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            ) : (
              <Card className="text-center py-20">
                <CardContent className="space-y-2">
                  <HelpCircle className="text-zinc-600 mx-auto" size={36} />
                  <h3 className="text-sm font-semibold text-white">No Ticket Selected</h3>
                  <p className="text-xs text-zinc-500 max-w-xs mx-auto">
                    Select a ticket reference from the directory list on the left to verify active operations or reassign targets.
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
