"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Shield, ArrowRight, User, Key, Building, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { api } from "@/lib/api";

export default function AuthPage() {
  const router = useRouter();
  const [role, setRole] = useState<"citizen" | "department" | "admin">("citizen");
  const [name, setName] = useState("Aariz Khan");
  const [password, setPassword] = useState("••••••••");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    api.setCurrentUser(role, name);

    // Redirect to correct dashboard homepage for the role
    if (role === "citizen") router.push("/dashboard");
    else if (role === "admin") router.push("/dashboard/admin");
    else if (role === "department") router.push("/dashboard/department");
  };

  return (
    <div className="relative min-h-screen bg-[#050505] text-zinc-100 flex items-center justify-center overflow-hidden px-6 selection:bg-white/20 selection:text-white">
      {/* Background gradients */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.06)_0%,transparent_55%)] z-0" />

      {/* Main card */}
      <div className="w-full max-w-md z-10">
        <div className="text-center mb-8 flex flex-col items-center">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 to-blue-600 flex items-center justify-center shadow-xl shadow-indigo-500/20 mb-3">
            <Shield size={22} className="text-white" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-white">GuardianOS Municipal Portal</h1>
          <p className="text-xs text-zinc-500 mt-1.5 font-light">Secure administrative authentication gateway</p>
        </div>

        <form onSubmit={handleLogin}>
          <Card>
            <CardHeader>
              <CardTitle>Sign In</CardTitle>
              <CardDescription>Select your organizational clearance level below</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Role Select Options */}
              <div className="grid grid-cols-3 gap-2">
                {(["citizen", "department", "admin"] as const).map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => {
                      setRole(r);
                      if (r === "citizen") setName("Aariz Khan");
                      else if (r === "department") setName("Director Vance");
                      else if (r === "admin") setName("Sarah Jenkins");
                    }}
                    className={`p-3 rounded-xl border text-center transition-all flex flex-col items-center gap-1.5 cursor-pointer ${
                      role === r
                        ? "border-indigo-500 bg-indigo-500/10 text-white font-semibold shadow-[0_0_15px_rgba(99,102,241,0.15)]"
                        : "border-white/5 bg-white/[0.02] text-zinc-500 hover:text-zinc-300 hover:border-white/10"
                    }`}
                  >
                    {r === "citizen" && <User size={16} />}
                    {r === "department" && <Building size={16} />}
                    {r === "admin" && <Shield size={16} />}
                    <span className="text-[10px] uppercase font-mono tracking-wider">{r}</span>
                  </button>
                ))}
              </div>

              {/* Username Input */}
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-zinc-400">Full Name / Signature</label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-zinc-950 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                    placeholder="Enter identity label"
                  />
                </div>
              </div>

              {/* Password Input */}
              <div className="space-y-1.5">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-medium text-zinc-400">Secure Pin / Password</label>
                  <span className="text-[10px] text-indigo-400 font-mono cursor-pointer hover:underline">
                    Frictionless Bypass
                  </span>
                </div>
                <div className="relative">
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-zinc-950 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                  />
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex-col gap-3">
              <Button type="submit" variant="primary" className="w-full" icon={<ArrowRight size={14} />}>
                Authorize Session
              </Button>
              <div className="text-[10px] text-zinc-500 text-center font-mono flex items-center gap-1.5">
                <Sparkles size={10} className="text-zinc-600" /> SECURE SHIELD ENCRYPTION ACTIVE
              </div>
            </CardFooter>
          </Card>
        </form>
      </div>
    </div>
  );
}
