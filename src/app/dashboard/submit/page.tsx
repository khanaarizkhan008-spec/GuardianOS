"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { MapPin, Info, CheckCircle, ArrowRight, ShieldAlert } from "lucide-react";
import { DashboardLayout } from "@/components/dashboard-layout";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { GoogleMap } from "@/components/ui/google-map";
import { api, Location } from "@/lib/api";

const CATEGORIES = ["Infrastructure", "Utilities", "Environment", "Safety", "Traffic"];
const SEVERITIES = ["Low", "Medium", "High", "Critical"] as const;

export default function SubmitComplaint() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [severity, setSeverity] = useState<typeof SEVERITIES[number]>("Medium");
  const [location, setLocation] = useState<Location>({ lat: 37.7749, lng: -122.4194 });
  const [address, setAddress] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [generatedId, setGeneratedId] = useState("");

  const handleLocationSelect = (loc: Location, addr: string) => {
    setLocation(loc);
    setAddress(addr);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const activeUser = api.getCurrentUser();
      const payload = {
        title,
        description,
        category,
        severity,
        location,
        address: address || "SF Public Coordinates, San Francisco, CA",
        citizenName: activeUser.name,
        department: getAssignedDepartment(category),
      };

      const result = await api.createComplaint(payload);
      setGeneratedId(result.id);
      setIsSubmitted(true);
    } catch (error) {
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const getAssignedDepartment = (cat: string) => {
    if (cat === "Infrastructure") return "Public Works";
    if (cat === "Utilities") return "Water & Power Service";
    if (cat === "Environment") return "Environmental Protection Agency";
    if (cat === "Safety") return "Emergency Dispatch Services";
    return "Municipal Traffic Authority";
  };

  return (
    <DashboardLayout>
      <div className="max-w-5xl mx-auto space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white">File Incident Report</h1>
          <p className="text-zinc-400 text-sm mt-1 font-light">
            Pin the exact coordinates on the map, describe the issue, and route directly to crews.
          </p>
        </div>

        {isSubmitted ? (
          <Card outerClassName="max-w-xl mx-auto border-emerald-500/20" innerClassName="p-8 text-center flex flex-col items-center">
            <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center mb-4">
              <CheckCircle className="text-emerald-400" size={32} />
            </div>
            <h2 className="text-xl font-bold text-white mb-2">Complaint Submitted Successfully</h2>
            <p className="text-sm text-zinc-400 mb-6 max-w-sm">
              Your incident ticket has been registered in the GuardianOS core database under ID:
              <span className="block text-indigo-400 font-mono font-semibold text-base mt-1.5">{generatedId}</span>
            </p>
            <div className="flex gap-4 w-full">
              <Button
                variant="secondary"
                className="flex-1"
                onClick={() => {
                  setIsSubmitted(false);
                  setTitle("");
                  setDescription("");
                  setAddress("");
                }}
              >
                File Another
              </Button>
              <Button
                variant="primary"
                className="flex-1"
                icon={<ArrowRight size={14} />}
                onClick={() => router.push(`/dashboard/track?id=${generatedId}`)}
              >
                Track Ticket
              </Button>
            </div>
          </Card>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Input Form (7 cols) */}
            <div className="lg:col-span-7">
              <form onSubmit={handleSubmit} className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Issue Metadata</CardTitle>
                    <CardDescription>Enter details about the municipal issue</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {/* Title */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-zinc-400">Issue Title</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Cracked sidewalk hazard outside post office"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="w-full bg-zinc-950 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                      />
                    </div>

                    {/* Category & Severity Row */}
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-medium text-zinc-400">Incident Category</label>
                        <select
                          value={category}
                          onChange={(e) => setCategory(e.target.value)}
                          className="w-full bg-zinc-950 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-indigo-500"
                        >
                          {CATEGORIES.map((cat) => (
                            <option key={cat} value={cat}>
                              {cat}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-medium text-zinc-400">Estimated Severity</label>
                        <select
                          value={severity}
                          onChange={(e) => setSeverity(e.target.value as any)}
                          className="w-full bg-zinc-950 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-indigo-500"
                        >
                          {SEVERITIES.map((sev) => (
                            <option key={sev} value={sev}>
                              {sev}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Description */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-zinc-400">Description</label>
                      <textarea
                        required
                        rows={4}
                        placeholder="Please supply a descriptive outline of the issue. Mention specific blockages, safety hazards or urgent factors."
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        className="w-full bg-zinc-950 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-indigo-500 resize-none"
                      />
                    </div>

                    {/* Address Display */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between items-center">
                        <label className="text-xs font-medium text-zinc-400">Geographic Address</label>
                        <span className="text-[10px] text-zinc-500 font-mono">
                          lat: {location.lat.toFixed(4)}, lng: {location.lng.toFixed(4)}
                        </span>
                      </div>
                      <input
                        type="text"
                        placeholder="Click the Map on the right to auto-populate address"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        className="w-full bg-zinc-950 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-indigo-500"
                      />
                    </div>
                  </CardContent>
                  <CardFooter className="flex-col gap-3">
                    <Button type="submit" variant="primary" className="w-full" disabled={isSubmitting}>
                      {isSubmitting ? "Broadcasting Ticket..." : "Broadcast Incident Ticket"}
                    </Button>
                    <div className="flex items-start gap-2 text-[10px] text-zinc-500 leading-normal max-w-md">
                      <Info size={14} className="text-indigo-400 shrink-0 mt-0.5" />
                      <span>
                        Filing false reports is subject to local penalties. Incident submissions are signed with your current profile signature.
                      </span>
                    </div>
                  </CardFooter>
                </Card>
              </form>
            </div>

            {/* Google Map Pinpoint (5 cols) */}
            <div className="lg:col-span-5 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-white uppercase tracking-wider block font-mono">
                  Pinpoint Incident Spot
                </span>
                <span className="text-[10px] text-indigo-400">Interactive Selector</span>
              </div>
              <GoogleMap
                interactive={true}
                onLocationSelect={handleLocationSelect}
                className="h-[430px]"
              />
              {severity === "Critical" && (
                <div className="p-3.5 rounded-2xl bg-red-500/10 border border-red-500/20 flex gap-3 text-red-400 text-xs">
                  <ShieldAlert size={18} className="shrink-0" />
                  <div>
                    <span className="font-semibold block">Critical Severity Selected</span>
                    This forces immediate escalation to department heads and sets an active response SLA target.
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
