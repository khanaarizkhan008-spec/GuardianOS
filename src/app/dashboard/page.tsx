"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  FileText,
  AlertTriangle,
  Clock,
  CheckCircle,
  Plus,
  ArrowRight,
  TrendingUp,
  MapPin,
  Bot
} from "lucide-react";
import { DashboardLayout } from "@/components/dashboard-layout";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { GoogleMap } from "@/components/ui/google-map";
import { api, Complaint } from "@/lib/api";

export default function CitizenDashboard() {
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [stats, setStats] = useState({ total: 0, pending: 0, resolved: 0, inProgress: 0 });

  useEffect(() => {
    async function loadData() {
      const data = await api.getComplaints();
      setComplaints(data);

      const total = data.length;
      const pending = data.filter(c => c.status === "Submitted" || c.status === "Assigned").length;
      const inProgress = data.filter(c => c.status === "In Progress").length;
      const resolved = data.filter(c => c.status === "Resolved").length;

      setStats({ total, pending, resolved, inProgress });
    }
    loadData();
  }, []);

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Welcome Section */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-white">Citizen Command Center</h1>
            <p className="text-zinc-400 text-sm mt-1 font-light">
              Submit issues, trace dispatch progress, and coordinate with municipal crews.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/dashboard/chat">
              <Button variant="secondary" icon={<Bot size={16} />}>
                Ask Assistant
              </Button>
            </Link>
            <Link href="/dashboard/submit">
              <Button variant="primary" icon={<Plus size={16} />}>
                File Complaint
              </Button>
            </Link>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-6 flex items-center justify-between">
              <div>
                <span className="text-xs text-zinc-500 uppercase tracking-wider block font-mono">Total Logged</span>
                <span className="text-3xl font-bold text-white mt-1 block">{stats.total}</span>
              </div>
              <div className="w-10 h-10 rounded-xl bg-white/[0.03] border border-white/5 flex items-center justify-center">
                <FileText size={18} className="text-zinc-400" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 flex items-center justify-between">
              <div>
                <span className="text-xs text-zinc-500 uppercase tracking-wider block font-mono">Awaiting Action</span>
                <span className="text-3xl font-bold text-amber-400 mt-1 block">{stats.pending}</span>
              </div>
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center">
                <Clock size={18} className="text-amber-400" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 flex items-center justify-between">
              <div>
                <span className="text-xs text-zinc-500 uppercase tracking-wider block font-mono">In Investigation</span>
                <span className="text-3xl font-bold text-blue-400 mt-1 block">{stats.inProgress}</span>
              </div>
              <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
                <TrendingUp size={18} className="text-blue-400" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 flex items-center justify-between">
              <div>
                <span className="text-xs text-zinc-500 uppercase tracking-wider block font-mono">Fully Resolved</span>
                <span className="text-3xl font-bold text-emerald-400 mt-1 block">{stats.resolved}</span>
              </div>
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                <CheckCircle size={18} className="text-emerald-400" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Asymmetrical layout: Live Map Left, Recent Complaints Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Map Left */}
          <div className="lg:col-span-8 space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <MapPin size={18} className="text-indigo-400" /> Live Complaint Distribution Map
              </h2>
              <span className="text-xs text-zinc-500 font-mono">San Francisco GIS Engine</span>
            </div>
            <GoogleMap markers={complaints} zoom={12} className="h-[450px]" />
          </div>

          {/* Activity Right */}
          <div className="lg:col-span-4 space-y-4">
            <h2 className="text-lg font-bold text-white">Your Logged Activity</h2>
            <div className="space-y-4 max-h-[450px] overflow-y-auto pr-2">
              {complaints.length === 0 ? (
                <Card>
                  <CardContent className="p-6 text-center text-zinc-500 text-xs font-light">
                    No active complaint tickets recorded.
                  </CardContent>
                </Card>
              ) : (
                complaints.map(c => (
                  <Card key={c.id} outerClassName="hover:border-white/10" innerClassName="p-4">
                    <div className="flex justify-between items-start gap-2 mb-2">
                      <span className="text-[10px] text-zinc-500 font-mono tracking-wider">{c.id}</span>
                      <Badge
                        variant={
                          c.status === "Resolved"
                            ? "success"
                            : c.status === "In Progress"
                            ? "info"
                            : c.status === "Assigned"
                            ? "warning"
                            : "secondary"
                        }
                      >
                        {c.status}
                      </Badge>
                    </div>
                    <h4 className="text-xs font-semibold text-white/90 line-clamp-1">{c.title}</h4>
                    <p className="text-[11px] text-zinc-400 line-clamp-2 mt-1 mb-3">{c.description}</p>
                    <div className="flex justify-between items-center text-[10px] text-zinc-500 border-t border-white/5 pt-2 font-mono">
                      <span>{new Date(c.date).toLocaleDateString()}</span>
                      <Link href={`/dashboard/track?id=${c.id}`} className="text-indigo-400 hover:text-white flex items-center gap-0.5 transition-colors">
                        Track Ticket <ArrowRight size={10} />
                      </Link>
                    </div>
                  </Card>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
