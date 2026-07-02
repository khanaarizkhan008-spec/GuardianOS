"use client";

import React, { useState, useEffect, useRef } from "react";
import { Send, Bot, User, Trash2, Shield, Sparkles } from "lucide-react";
import { DashboardLayout } from "@/components/dashboard-layout";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { api, ChatMessage } from "@/lib/api";

export default function AIAssistantChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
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

    // Save user message immediately and await AI reply (handled in service)
    const updatedMsgs = await api.sendChatMessage(userText);
    setMessages(updatedMsgs);
    setIsTyping(false);
  };

  const handleClear = () => {
    const cleared = api.clearChat();
    setMessages(cleared);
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
                <div
                  key={msg.id}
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
