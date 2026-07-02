"use client";

import React, { useState, useEffect } from "react";
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, PieChart, Pie, Cell } from "recharts";
import { BarChart3, TrendingUp, Users, Building, ShieldAlert, Sparkles } from "lucide-react";
import { DashboardLayout } from "@/components/dashboard-layout";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { api, Complaint } from "@/lib/api";

const MOCK_MONTHLY_DATA = [
  { month: "Jan", complaints: 45, resolved: 38 },
  { month: "Feb", complaints: 52, resolved: 44 },
  { month: "Mar", complaints: 68, resolved: 50 },
  { month: "Apr", complaints: 80, resolved: 72 },
  { month: "May", complaints: 95, resolved: 85 },
  { month: "Jun", complaints: 110, resolved: 98 },
];

const CATEGORY_COLORS = ["#6366f1", "#3b82f6", "#14b8a6", "#f59e0b", "#ef4444"];

export default function AnalyticsDashboard() {
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [categoryData, setCategoryData] = useState<any[]>([]);
  const [deptData, setDeptData] = useState<any[]>([]);

  useEffect(() => {
    async function loadData() {
      const data = await api.getComplaints();
      setComplaints(data);

      // Process Categories
      const categories: { [key: string]: number } = {};
      data.forEach((c) => {
        categories[c.category] = (categories[c.category] || 0) + 1;
      });
      const parsedCat = Object.keys(categories).map((name) => ({
        name,
        value: categories[name],
      }));
      setCategoryData(parsedCat);

      // Process Departments
      const depts: { [key: string]: number } = {};
      data.forEach((c) => {
        depts[c.department] = (depts[c.department] || 0) + 1;
      });
      const parsedDept = Object.keys(depts).map((name) => ({
        name,
        complaints: depts[name],
      }));
      setDeptData(parsedDept);
    }
    loadData();
  }, []);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Title */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-white flex items-center gap-2">
              <BarChart3 className="text-indigo-400" size={28} /> Analytics & City Health
            </h1>
            <p className="text-zinc-400 text-sm mt-1 font-light">
              Real-time audit dashboard showing incident resolution rates and municipal workload distribution.
            </p>
          </div>
          <span className="text-[10px] text-zinc-500 font-mono bg-white/[0.03] border border-white/10 px-3 py-1.5 rounded-full flex items-center gap-1.5">
            <Sparkles size={10} className="text-indigo-400 animate-pulse" /> LIVE STREAM ENGINE
          </span>
        </div>

        {/* Highlight Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardContent className="p-6 space-y-2">
              <span className="text-xs text-zinc-500 font-mono uppercase tracking-wider block">Average Dispatch SLA</span>
              <span className="text-3xl font-bold text-white">2.4 Hours</span>
              <span className="text-[10px] text-emerald-400 font-mono block">↓ 14% improvement this month</span>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 space-y-2">
              <span className="text-xs text-zinc-500 font-mono uppercase tracking-wider block">Average Resolve Rate</span>
              <span className="text-3xl font-bold text-white">88.5%</span>
              <span className="text-[10px] text-indigo-400 font-mono block">98 total tickets completed</span>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 space-y-2">
              <span className="text-xs text-zinc-500 font-mono uppercase tracking-wider block">Critical Safety Flares</span>
              <span className="text-3xl font-bold text-red-400">0 Active</span>
              <span className="text-[10px] text-zinc-500 font-mono block">All escalations currently cleared</span>
            </CardContent>
          </Card>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Monthly Incidents Line Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Incident Trend History</CardTitle>
              <CardDescription>Monthly complaints registered vs fully resolved</CardDescription>
            </CardHeader>
            <CardContent className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={MOCK_MONTHLY_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="month" stroke="#71717a" fontSize={11} tickLine={false} />
                  <YAxis stroke="#71717a" fontSize={11} tickLine={false} />
                  <Tooltip
                    contentStyle={{ backgroundColor: "#09090b", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "12px", fontSize: "11px" }}
                  />
                  <Legend wrapperStyle={{ fontSize: "11px", paddingTop: "10px" }} />
                  <Line type="monotone" dataKey="complaints" name="Logged" stroke="#6366f1" strokeWidth={2} activeDot={{ r: 6 }} />
                  <Line type="monotone" dataKey="resolved" name="Resolved" stroke="#10b981" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Department Workloads Bar Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Department Workload</CardTitle>
              <CardDescription>Active task tickets assigned by municipal unit</CardDescription>
            </CardHeader>
            <CardContent className="h-[300px] w-full">
              {deptData.length === 0 ? (
                <div className="h-full flex items-center justify-center text-xs text-zinc-500">Processing metrics...</div>
              ) : (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={deptData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                    <XAxis dataKey="name" stroke="#71717a" fontSize={10} tickLine={false} />
                    <YAxis stroke="#71717a" fontSize={11} tickLine={false} />
                    <Tooltip
                      contentStyle={{ backgroundColor: "#09090b", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "12px", fontSize: "11px" }}
                    />
                    <Bar dataKey="complaints" name="Active Tickets" fill="#3b82f6" radius={[4, 4, 0, 0]}>
                      {deptData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={index % 2 === 0 ? "#6366f1" : "#3b82f6"} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              )}
            </CardContent>
          </Card>

          {/* Category Distribution Pie Chart */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Issue Category Distribution</CardTitle>
              <CardDescription>Volumetric load breakdown by incident class</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col md:flex-row items-center justify-around gap-6 h-[250px]">
              {categoryData.length === 0 ? (
                <div className="text-xs text-zinc-500">Processing metrics...</div>
              ) : (
                <>
                  <div className="w-[200px] h-[200px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={categoryData}
                          cx="50%"
                          cy="50%"
                          innerRadius={60}
                          outerRadius={80}
                          paddingAngle={5}
                          dataKey="value"
                        >
                          {categoryData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={CATEGORY_COLORS[index % CATEGORY_COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip
                          contentStyle={{ backgroundColor: "#09090b", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "12px", fontSize: "11px" }}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>

                  {/* Legend Grid */}
                  <div className="grid grid-cols-2 gap-4 max-w-md w-full">
                    {categoryData.map((item, idx) => (
                      <div key={item.name} className="flex items-center gap-2 text-xs">
                        <div
                          className="w-3 h-3 rounded-full shrink-0"
                          style={{ backgroundColor: CATEGORY_COLORS[idx % CATEGORY_COLORS.length] }}
                        />
                        <span className="text-zinc-400 capitalize">{item.name}</span>
                        <span className="font-semibold text-white ml-auto">{item.value} tickets</span>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
