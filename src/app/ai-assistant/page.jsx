"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import {
  Sparkles,
  Send,
  AlertTriangle,
  Bot,
  User,
  BadgeCheck,
  Star,
  ArrowRight,
  Stethoscope,
} from "lucide-react";
import { apiRequest } from "@/lib/api";
import { AmbientBackground, FadeInUp } from "@/components/common/MotionPrimitives";

const QUICK_PROMPTS = [
  "I have recurring chest tightness and high blood pressure readings.",
  "I've been getting throbbing headaches and mild dizziness for 3 days.",
  "My 5-year-old child has a mild fever and seasonal cough.",
  "I have persistent acne and dry itchy patches on my skin.",
  "My right knee hurts when climbing stairs after jogging.",
];

export default function AiAssistantPage() {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "Hello! I'm the **CareSync AI Health Assistant**. Describe your symptoms or healthcare question below, and I'll provide initial triage guidance, recommend the right medical department, and suggest verified specialists available to book right now.",
      recommendedDepartment: null,
      urgencyLevel: null,
      suggestedDoctors: [],
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  async function sendMessage(textToSend) {
    const trimmed = (textToSend ?? input).trim();
    if (!trimmed || loading) return;

    const userMsg = { role: "user", content: trimmed };
    const updatedHistory = [...messages, userMsg];
    setMessages(updatedHistory);
    setInput("");
    setLoading(true);

    try {
      const data = await apiRequest("/ai/triage", {
        method: "POST",
        body: {
          message: trimmed,
          history: updatedHistory.map((m) => ({ role: m.role, content: m.content })),
        },
      });

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: data.reply,
          recommendedDepartment: data.recommendedDepartment,
          urgencyLevel: data.urgencyLevel,
          suggestedDoctors: data.suggestedDoctors || [],
        },
      ]);
    } catch (error) {
      toast.error(error.message || "AI Assistant could not respond right now.");
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    sendMessage();
  }

  return (
    <div className="relative overflow-hidden">
      <AmbientBackground variant="page" />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
        {/* Header */}
        <FadeInUp className="text-center space-y-2">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-teal-600/10 border border-teal-600/20 text-teal-600 text-xs font-bold">
            <Sparkles className="w-4 h-4" />
            Powered by Google Gemini AI
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold">CareSync AI Health Assistant</h1>
          <p className="text-sm text-base-content/70 max-w-2xl mx-auto">
            Describe how you&apos;re feeling to receive structured triage guidance, department
            recommendations, and instant links to verified CareSync specialists.
          </p>
        </FadeInUp>

        {/* Medical Safety Disclaimer Banner */}
        <div className="flex items-start gap-3 p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs sm:text-sm shadow-xs">
          <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <p>
            <strong>Important Medical Disclaimer:</strong> AI triage recommendations are for
            informational guidance only and do <strong>not</strong> replace a licensed physician&apos;s
            diagnosis. If you experience severe chest pain, breathing difficulty, or sudden weakness,
            seek emergency medical care immediately.
          </p>
        </div>

        {/* Quick Prompt Chips */}
        <div className="space-y-2">
          <p className="text-xs font-semibold text-base-content/60">Try an example symptom:</p>
          <div className="flex flex-wrap gap-2">
            {QUICK_PROMPTS.map((prompt) => (
              <motion.button
                key={prompt}
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => sendMessage(prompt)}
                disabled={loading}
                className="text-xs px-3 py-1.5 rounded-full glass-surface hover:bg-teal-600/15 hover:text-teal-700 border border-base-300 transition-colors text-left"
              >
                {prompt}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Chat Container */}
        <div className="glass-surface border border-base-300 rounded-3xl shadow-lg overflow-hidden flex flex-col">
          <div className="p-5 space-y-5 max-h-[540px] overflow-y-auto">
            <AnimatePresence initial={false}>
              {messages.map((msg, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 14, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  className={`flex gap-3 ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  {msg.role === "assistant" && (
                    <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-teal-600 to-emerald-600 text-white flex items-center justify-center shrink-0 shadow-sm">
                      <Bot className="w-5 h-5" />
                    </div>
                  )}

                  <div
                    className={`max-w-[85%] space-y-3 ${
                      msg.role === "user" ? "items-end flex flex-col" : ""
                    }`}
                  >
                    <div
                      className={`rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-line shadow-xs ${
                        msg.role === "user"
                          ? "bg-gradient-to-r from-teal-600 to-emerald-600 text-white"
                          : "bg-base-100/90 border border-base-300 text-base-content"
                      }`}
                    >
                      {msg.recommendedDepartment && (
                        <div className="flex flex-wrap items-center gap-2 mb-2.5 pb-2 border-b border-base-300">
                          <span className="badge bg-teal-600 text-white border-none gap-1 font-semibold">
                            <Stethoscope className="w-3 h-3" />
                            Recommended: {msg.recommendedDepartment}
                          </span>
                          {msg.urgencyLevel && (
                            <span
                              className={`badge border-none font-semibold ${
                                msg.urgencyLevel === "Urgent"
                                  ? "bg-rose-600 text-white"
                                  : msg.urgencyLevel === "Soon"
                                    ? "bg-amber-200 text-amber-900"
                                    : "bg-emerald-100 text-emerald-800"
                              }`}
                            >
                              Priority: {msg.urgencyLevel}
                            </span>
                          )}
                        </div>
                      )}
                      {msg.content}
                    </div>

                    {/* Suggested Real Specialists from MongoDB */}
                    {msg.suggestedDoctors?.length > 0 && (
                      <div className="space-y-2">
                        <p className="text-xs font-bold text-teal-600">
                          Recommended {msg.recommendedDepartment} Specialists on CareSync:
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {msg.suggestedDoctors.map((doc) => (
                            <motion.div key={doc._id} whileHover={{ y: -3 }}>
                              <Link
                                href={`/specialists/${doc._id}`}
                                className="flex items-center gap-3 p-3 rounded-2xl bg-base-100 border border-base-300 hover:border-teal-500 transition-all shadow-xs"
                              >
                                <img
                                  src={doc.avatar}
                                  alt={doc.name}
                                  className="w-12 h-12 rounded-xl object-cover shrink-0"
                                />
                                <div className="min-w-0 flex-1">
                                  <p className="font-bold text-xs flex items-center gap-1 truncate">
                                    {doc.name}
                                    {doc.isVerified && (
                                      <BadgeCheck className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                                    )}
                                  </p>
                                  <p className="text-[11px] text-base-content/70 truncate">
                                    {doc.department} • {doc.location}
                                  </p>
                                  <div className="flex items-center justify-between mt-1 text-[11px]">
                                    <span className="font-bold text-teal-600">৳{Number(doc.consultationFee).toLocaleString()}</span>
                                    <span className="inline-flex items-center gap-0.5 text-amber-600 font-semibold">
                                      <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                                      {doc.rating}
                                    </span>
                                  </div>
                                </div>
                                <ArrowRight className="w-4 h-4 text-teal-600 shrink-0" />
                              </Link>
                            </motion.div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {msg.role === "user" && (
                    <div className="w-9 h-9 rounded-xl bg-base-300 text-base-content flex items-center justify-center shrink-0">
                      <User className="w-5 h-5" />
                    </div>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>

            {loading && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex items-center gap-3"
              >
                <div className="w-9 h-9 rounded-xl bg-teal-600 text-white flex items-center justify-center">
                  <Bot className="w-5 h-5" />
                </div>
                <div className="bg-base-200 rounded-2xl px-4 py-3 text-sm flex items-center gap-2">
                  <span className="loading loading-dots loading-sm text-teal-600" />
                  Analyzing symptoms and finding specialists...
                </div>
              </motion.div>
            )}
          </div>

          {/* Message Input */}
          <form
            onSubmit={handleSubmit}
            className="p-4 bg-base-200/70 border-t border-base-300 flex gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Describe your symptoms (e.g., 'persistent migraine for 2 days')..."
              className="input input-bordered flex-1 rounded-xl text-sm bg-base-100"
            />
            <motion.button
              type="submit"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              disabled={loading || !input.trim()}
              className="btn bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white border-none rounded-xl px-5"
            >
              <Send className="w-4 h-4" /> Send
            </motion.button>
          </form>
        </div>
      </div>
    </div>
  );
}
