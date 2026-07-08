"use client";

import React, { useState, useEffect, useRef } from "react";
import { Send, Bot, User, Trash2, Shield, Sparkles } from "lucide-react";
import { DashboardLayout } from "@/components/dashboard-layout";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AIAnalysis, type AIAnalysisProps } from "@/components/ai-analysis";
import { api, ChatMessage } from "@/lib/api";

const DEMO_ANALYSIS: AIAnalysisProps = {
  priority: "Critical",
  category: "Medical Emergency",
  department: "Disaster Management",
  eta: "8 Minutes",
  resources: ["Ambulance", "Volunteer", "Medical Kit"],
  reasoning: [
    "Flood detected",
    "Elderly diabetic patient",
    "Immediate medical assistance required",
    "Safe route identified",
  ],
  recommendedActions: ["Dispatch Ambulance", "Notify Hospital", "Assign Volunteer"],
};

function analyzeEmergency(message: string): AIAnalysisProps {
  const text = message.toLowerCase();

  try {
    if (/(flood|water|rain)/.test(text)) {
      return {
        priority: "Critical",
        category: "Flood Emergency",
        department: "Disaster Management",
        eta: "8 Minutes",
        resources: ["Rescue Boat", "Ambulance", "Volunteer Team"],
        reasoning: ["Flood detected", "Unsafe road conditions", "Immediate evacuation required"],
        recommendedActions: ["Dispatch rescue boat", "Alert nearby shelters", "Coordinate evacuation"],
      };
    }

    if (/(fire|smoke)/.test(text)) {
      return {
        priority: "Critical",
        category: "Fire Emergency",
        department: "Fire & Rescue",
        eta: "6 Minutes",
        resources: ["Fire Truck", "Ambulance"],
        reasoning: ["Fire or smoke detected", "Potential structural danger", "Immediate response required"],
        recommendedActions: ["Dispatch fire truck", "Evacuate nearby occupants", "Notify fire control"],
      };
    }

    if (/(accident|injured)/.test(text)) {
      return {
        priority: "High",
        category: "Road Accident",
        department: "Emergency Medical Services",
        eta: "12 Minutes",
        resources: ["Ambulance", "Volunteer Team"],
        reasoning: ["Accident reported", "Possible injuries detected", "Medical support needed"],
        recommendedActions: ["Dispatch ambulance", "Secure the scene", "Provide first aid"],
      };
    }

    if (/(garbage|waste)/.test(text)) {
      return {
        priority: "Medium",
        category: "Sanitation",
        department: "Municipal Corporation",
        eta: "1 Day",
        resources: ["Sanitation Truck", "Cleanup Crew"],
        reasoning: ["Waste issue detected", "Public hygiene concern", "Routine municipal cleanup required"],
        recommendedActions: ["Schedule sanitation crew", "Inspect area", "Clear waste collection route"],
      };
    }

    return {
      priority: "Low",
      category: "General Complaint",
      department: "Citizen Services",
      eta: "24 Hours",
      resources: ["Case Review", "Citizen Support"],
      reasoning: ["No emergency keywords detected", "Routine complaint handling", "Route to citizen services"],
      recommendedActions: ["Log complaint", "Assign to citizen services", "Follow up if escalated"],
    };
  } catch {
    return DEMO_ANALYSIS;
  }
}

export default function AIAssistantChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [analysisMessageId, setAnalysisMessageId] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<AIAnalysisProps | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    async function loadChat() {
      const data = await api.getChatMessages();
      setMessages(data);
    }
    loadChat();
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isTyping]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const userText = inputText;
    setInputText("");
    setIsTyping(true);
    setAnalysisMessageId(null);
    setAnalysis(null);

    // Save user message immediately and await AI reply (handled in service)
    const updatedMsgs = await api.sendChatMessage(userText);
    setMessages(updatedMsgs);
    const latestAiMessage = [...updatedMsgs].reverse().find((msg) => msg.sender === "ai");
    setAnalysis(analyzeEmergency(userText));
    setAnalysisMessageId(latestAiMessage?.id ?? null);
    setIsTyping(false);
  };

  const handleClear = () => {
    const cleared = api.clearChat();
    setMessages(cleared);
    setAnalysisMessageId(null);
    setAnalysis(null);
  };

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-white">AI Assistant Chat</h1>
            <p className="text-zinc-400 text-sm mt-1 font-light">
              Chat with our automated dispatcher to draft complaints or audit city codes.
            </p>
          </div>
          <button
            onClick={handleClear}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500/20 transition-all text-xs cursor-pointer"
          >
            <Trash2 size={13} />
            <span>Clear Chat</span>
          </button>
        </div>

        {/* Chat Card */}
        <Card className="h-[600px] flex flex-col justify-between" innerClassName="p-0 flex flex-col h-full bg-[#0a0a0c]/90">
          {/* Header */}
          <div className="p-4 border-b border-white/5 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
                <Bot size={16} />
              </div>
              <div>
                <span className="font-semibold text-xs text-white block">GuardianOS Dispatch AI</span>
                <span className="text-[10px] text-emerald-400 block font-mono">STANDBY / ACTIVE</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] text-zinc-500 font-mono bg-white/[0.03] border border-white/10 px-2 py-0.5 rounded-md">
                LLM HYBRID v1.2
              </span>
            </div>
          </div>

          {/* Messages Body */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((msg) => {
              const isAi = msg.sender === "ai";
              return (
                <React.Fragment key={msg.id}>
                  <div
                    className={`flex gap-3 max-w-[85%] ${isAi ? "mr-auto" : "ml-auto flex-row-reverse"}`}
                  >
                    {/* Icon */}
                    <div
                      className={`w-7 h-7 rounded-lg shrink-0 flex items-center justify-center border ${
                        isAi
                          ? "bg-indigo-500/10 border-indigo-500/20 text-indigo-400"
                          : "bg-white/[0.03] border-white/10 text-white"
                      }`}
                    >
                      {isAi ? <Bot size={14} /> : <User size={14} />}
                    </div>

                    {/* Bubble */}
                    <div
                      className={`p-3.5 rounded-2xl text-xs leading-relaxed ${
                        isAi
                          ? "bg-white/[0.02] border border-white/5 text-zinc-300"
                          : "bg-white text-zinc-950 font-medium"
                      }`}
                    >
                      <p className="whitespace-pre-line">{msg.text}</p>
                      <span className="block text-[9px] mt-1.5 opacity-55 text-right font-mono">
                        {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  </div>

                  {isAi && msg.id === analysisMessageId && (
                    <div className="ml-auto max-w-[85%]">
                      {analysis && <AIAnalysis {...analysis} />}
                    </div>
                  )}
                </React.Fragment>
              );
            })}

            {isTyping && (
              <div className="flex gap-3 max-w-[85%] mr-auto">
                <div className="w-7 h-7 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center">
                  <Bot size={14} />
                </div>
                <div className="bg-white/[0.02] border border-white/5 p-3.5 rounded-2xl text-xs text-zinc-500 flex items-center gap-1.5 font-mono">
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-bounce" />
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-bounce delay-100" />
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-bounce delay-200" />
                </div>
              </div>
            )}

            <div ref={scrollRef} />
          </div>

          {/* Footer Input */}
          <div className="p-4 border-t border-white/5 bg-[#08080a]/50">
            <form onSubmit={handleSend} className="flex gap-2">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Ask about building codes, status of COMP-2026-001, or report street issues..."
                className="flex-1 bg-zinc-950 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-indigo-500"
              />
              <button
                type="submit"
                disabled={!inputText.trim()}
                className="w-10 h-10 rounded-xl bg-white text-zinc-950 flex items-center justify-center hover:bg-zinc-100 active:scale-95 disabled:opacity-50 transition-all cursor-pointer"
              >
                <Send size={15} />
              </button>
            </form>
            <div className="mt-3 flex items-center gap-1.5 text-[9px] text-zinc-500 justify-center">
              <Shield size={10} className="text-zinc-600" /> Responses are generated by AI. To formally submit reports, please use the Incident Form page.
            </div>
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
}
