"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Building, ClipboardList, PenTool, CheckCircle, Clock, AlertTriangle, ArrowRight } from "lucide-react";
import { DashboardLayout } from "@/components/dashboard-layout";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AI_Prompt } from "@/components/ui/animated-ai-input";
import { api, Complaint } from "@/lib/api";

export default function DepartmentDashboard() {
  const router = useRouter();
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [selectedOrder, setSelectedOrder] = useState<Complaint | null>(null);
  const [logMessage, setLogMessage] = useState("");
  const [isUpdating, setIsUpdating] = useState(false);

  const handleAskGuardian = async (text: string) => {
    await api.sendChatMessage(text);
    router.push("/dashboard/chat");
  };

  useEffect(() => {
    async function loadData() {
      // Load all complaints, then filter to the department assigned
      const data = await api.getComplaints();
      // Assume current department user Vance belongs to "Public Works"
      const deptData = data.filter((c) => c.department === "Public Works");
      setComplaints(deptData);
    }
    loadData();
  }, []);

  const handleUpdateLog = async (status: Complaint["status"]) => {
    if (!selectedOrder) return;
    setIsUpdating(true);

    try {
      const msg = logMessage.trim() || `Department dispatch log update: Work marked as ${status}.`;
      const updated = await api.updateComplaintStatus(selectedOrder.id, status, msg);

      // Refresh list
      const data = await api.getComplaints();
      const deptData = data.filter((c) => c.department === "Public Works");
      setComplaints(deptData);
      setSelectedOrder(updated);
      setLogMessage("");
    } catch (err) {
      console.error(err);
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Title */}
        <div className="flex flex-col gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-white flex items-center gap-2">
              <Building className="text-indigo-400" size={28} /> Department Operations Console
            </h1>
            <p className="text-zinc-400 text-sm mt-1 font-light">
              Logged in as: <span className="text-white font-semibold">Public Works Taskforce B</span>. Review assigned work tickets and keep the queue moving.
            </p>
          </div>
          <div className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
            <Card>
              <CardHeader>
                <CardTitle>Ask the department assistant</CardTitle>
                <CardDescription>Summarize work orders, query the queue, or ask what should be escalated next.</CardDescription>
              </CardHeader>
              <CardContent className="pt-0">
                <AI_Prompt onSendMessage={handleAskGuardian} />
              </CardContent>
            </Card>

            <div className="px-4 py-4 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-xs font-mono text-indigo-300 space-y-2">
              <div>DEPT CLEARANCE LEVEL: B-4</div>
              <div className="text-zinc-400 font-sans font-normal normal-case leading-6">
                This queue is filtered to the department assigned in local storage, so staff can review only the tickets they need.
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <p className="text-[10px] uppercase tracking-wider text-zinc-500 font-mono">Active queue</p>
              <p className="mt-2 text-2xl font-semibold text-white">{complaints.length}</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <p className="text-[10px] uppercase tracking-wider text-zinc-500 font-mono">Selected order</p>
              <p className="mt-2 text-2xl font-semibold text-sky-300">{selectedOrder ? "1" : "0"}</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <p className="text-[10px] uppercase tracking-wider text-zinc-500 font-mono">Critical tickets</p>
              <p className="mt-2 text-2xl font-semibold text-red-300">{complaints.filter((c) => c.severity === "Critical").length}</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <p className="text-[10px] uppercase tracking-wider text-zinc-500 font-mono">Resolved</p>
              <p className="mt-2 text-2xl font-semibold text-emerald-300">{complaints.filter((c) => c.status === "Resolved").length}</p>
            </CardContent>
          </Card>
        </div>

        {/* Workspace grid: Queue left, order details right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Work Queue Left (6 cols) */}
          <div className="lg:col-span-6 space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-xs font-semibold text-white uppercase tracking-wider block font-mono">
                Assigned Work Orders
              </span>
              <span className="text-[10px] text-zinc-500 font-mono">{complaints.length} active</span>
            </div>

            <div className="space-y-3 max-h-[600px] overflow-y-auto pr-1">
              {complaints.length === 0 ? (
                <Card>
                  <CardContent className="p-6 text-center text-zinc-500 text-xs font-light">
                    No work tickets assigned to your department queue.
                  </CardContent>
                </Card>
              ) : (
                complaints.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => {
                      setSelectedOrder(c);
                    }}
                    className={`w-full text-left p-4 rounded-2xl border transition-all cursor-pointer flex flex-col gap-2 ${
                      selectedOrder?.id === c.id
                        ? "border-indigo-500 bg-indigo-500/5 text-white"
                        : "border-white/5 bg-white/[0.02] text-zinc-400 hover:border-white/10 hover:text-white"
                    }`}
                  >
                    <div className="flex justify-between items-center w-full">
                      <span className="text-[10px] font-mono text-zinc-500">{c.id}</span>
                      <div className="flex gap-2">
                        <Badge variant={c.severity === "Critical" ? "destructive" : "secondary"}>
                          {c.severity}
                        </Badge>
                        <Badge variant={c.status === "Resolved" ? "success" : "warning"}>
                          {c.status}
                        </Badge>
                      </div>
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white/90">{c.title}</h4>
                      <p className="text-[10px] text-zinc-500 mt-1 truncate">{c.address}</p>
                    </div>
                  </button>
                ))
              )}
            </div>
          </div>

          {/* Details & Actions Right (6 cols) */}
          <div className="lg:col-span-6">
            {selectedOrder ? (
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Work Order Details</CardTitle>
                    <CardDescription>Dispatch logging and state updates</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <span className="text-[10px] text-zinc-500 font-mono tracking-widest block uppercase">
                        WORK TICKET REF
                      </span>
                      <h3 className="text-sm font-bold text-white font-mono">{selectedOrder.id}</h3>
                      <h4 className="text-sm font-semibold text-white/90">{selectedOrder.title}</h4>
                      <p className="text-xs text-zinc-400 leading-relaxed">{selectedOrder.description}</p>
                    </div>

                    <div className="pt-4 border-t border-white/5 space-y-1">
                      <span className="text-[10px] text-zinc-500 font-mono block">INCIDENT LOCATION ADDRESS</span>
                      <span className="text-xs text-zinc-300 block">{selectedOrder.address}</span>
                    </div>

                    {/* Operational Action Form */}
                    <div className="pt-6 border-t border-white/5 space-y-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-medium text-zinc-400">Append Work Log Message</label>
                        <textarea
                          rows={3}
                          placeholder="e.g. Clean crew arrived on scene. Tar patch applied."
                          value={logMessage}
                          onChange={(e) => setLogMessage(e.target.value)}
                          className="w-full bg-zinc-950 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none resize-none"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <Button
                          variant="secondary"
                          onClick={() => handleUpdateLog("In Progress")}
                          disabled={isUpdating}
                          icon={<Clock size={14} />}
                        >
                          Mark Active
                        </Button>
                        <Button
                          variant="primary"
                          onClick={() => handleUpdateLog("Resolved")}
                          disabled={isUpdating}
                          icon={<CheckCircle size={14} />}
                        >
                          Mark Completed
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Audit trail */}
                <Card>
                  <CardContent className="p-4 space-y-2">
                    <span className="text-[10px] text-zinc-500 font-mono tracking-wider block">DISPATCH TIMELINE</span>
                    <div className="space-y-2 max-h-36 overflow-y-auto">
                      {selectedOrder.updates.slice().reverse().map((u, i) => (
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
                  <ClipboardList className="text-zinc-600 mx-auto" size={36} />
                  <h3 className="text-sm font-semibold text-white">No Order Selected</h3>
                  <p className="text-xs text-zinc-500 max-w-xs mx-auto">
                    Select an assigned ticket from your queue list to begin logging work updates or mark task completion.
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
