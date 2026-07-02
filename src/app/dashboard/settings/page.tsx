"use client";

import React, { useState, useEffect } from "react";
import { Settings, User, Bell, Shield, Cloud, Save, Sparkles } from "lucide-react";
import { DashboardLayout } from "@/components/dashboard-layout";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { api } from "@/lib/api";

export default function SettingsPage() {
  const [currentUser, setCurrentUser] = useState({ name: "Aariz Khan", role: "citizen" });
  const [email, setEmail] = useState("aariz.khan@sfgov.org");
  const [phone, setPhone] = useState("+1 (555) 321-4321");
  const [notifSms, setNotifSms] = useState(true);
  const [notifEmail, setNotifEmail] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setCurrentUser(api.getCurrentUser());
  }, []);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    }, 1000);
  };

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white flex items-center gap-2">
            <Settings className="text-indigo-400" size={28} /> Account & Console Settings
          </h1>
          <p className="text-zinc-400 text-sm mt-1 font-light">
            Configure system configurations, incident dispatch notification feeds, and credential profiles.
          </p>
        </div>

        <form onSubmit={handleSave} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
            {/* Nav Cards */}
            <div className="space-y-3">
              <Card innerClassName="p-2 space-y-1 bg-[#09090b]/40">
                <button
                  type="button"
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-white bg-white/5 text-left"
                >
                  <User size={14} className="text-indigo-400" /> Profile Details
                </button>
                <button
                  type="button"
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-zinc-500 hover:text-zinc-300 hover:bg-white/[0.02] text-left"
                >
                  <Bell size={14} /> Alerts & Feeds
                </button>
                <button
                  type="button"
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-zinc-500 hover:text-zinc-300 hover:bg-white/[0.02] text-left"
                >
                  <Shield size={14} /> Security Clearence
                </button>
              </Card>
            </div>

            {/* Content inputs (2 cols) */}
            <div className="md:col-span-2 space-y-6">
              {/* Profile Config */}
              <Card>
                <CardHeader>
                  <CardTitle>Security Identity signature</CardTitle>
                  <CardDescription>Configure user profile metadata signature logs</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-zinc-400">Profile Name</label>
                      <input
                        type="text"
                        disabled
                        value={currentUser.name}
                        className="w-full bg-zinc-950/60 border border-white/5 opacity-60 rounded-xl px-4 py-2.5 text-xs text-white cursor-not-allowed"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-zinc-400">Security Group Clearance</label>
                      <input
                        type="text"
                        disabled
                        value={currentUser.role}
                        className="w-full bg-zinc-950/60 border border-white/5 opacity-60 rounded-xl px-4 py-2.5 text-xs text-white capitalize cursor-not-allowed"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-zinc-400">Primary Contact Email</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-zinc-950 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-indigo-500"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-zinc-400">Emergency Phone Line</label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-zinc-950 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Notification Config */}
              <Card>
                <CardHeader>
                  <CardTitle>Incident Dispatch Notifications</CardTitle>
                  <CardDescription>Configure state change alerts for submitted reports</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-white/[0.01] border border-white/5 rounded-xl">
                    <div>
                      <span className="text-xs font-semibold text-white block">Email Dispatch Reports</span>
                      <span className="text-[10px] text-zinc-500 block mt-0.5">Sends detailed audit logs when crew updates status.</span>
                    </div>
                    <input
                      type="checkbox"
                      checked={notifEmail}
                      onChange={(e) => setNotifEmail(e.target.checked)}
                      className="w-4 h-4 rounded bg-zinc-950 border-white/10 text-indigo-600 focus:ring-indigo-500"
                    />
                  </div>

                  <div className="flex items-center justify-between p-3 bg-white/[0.01] border border-white/5 rounded-xl">
                    <div>
                      <span className="text-xs font-semibold text-white block">SMS Mobilization Alerts</span>
                      <span className="text-[10px] text-zinc-500 block mt-0.5">Instantly texts when crews accept a critical dispatch.</span>
                    </div>
                    <input
                      type="checkbox"
                      checked={notifSms}
                      onChange={(e) => setNotifSms(e.target.checked)}
                      className="w-4 h-4 rounded bg-zinc-950 border-white/10 text-indigo-600 focus:ring-indigo-500"
                    />
                  </div>
                </CardContent>
                <CardFooter className="justify-between items-center">
                  <div className="flex items-center gap-1.5 text-[10px] text-zinc-500 font-mono">
                    <Cloud size={12} className="text-indigo-400" /> Configs synched with cloud vault.
                  </div>
                  <Button type="submit" variant="primary" disabled={isSaving}>
                    {isSaving ? "Saving Configs..." : saved ? "Configs Saved!" : "Save Settings"}
                  </Button>
                </CardFooter>
              </Card>
            </div>
          </div>
        </form>
      </div>
    </DashboardLayout>
  );
}
