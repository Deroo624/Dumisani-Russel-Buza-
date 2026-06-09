import React, { useState, useRef, useEffect } from "react";
import { Send, RefreshCw, Radio, AlertTriangle, ShieldCheck, CornerDownLeft, HelpCircle } from "lucide-react";

interface Message {
  role: "user" | "assistant";
  text: string;
  timestamp: string;
}

export default function ChatTab() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      text: "Greetings! I'm Field Assistant Dumisani Russel Buza, transmitted live from the Lusulu Tsetse Control Station in Binga, Matabeleland North.\n\nWe manage vast grids of deltamethrin-treated blue-black target lines out here to prevent Trypanosomiasis (Nagana) and protect rural cattle lines. What can I help you understand today about Glossina biology, vector control traps, or Zimbabwe's scientific heritage?",
      timestamp: "16:16"
    }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll messages
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const presetQuestions = [
    { text: "Why are tsetse targets royal blue and jet black?", label: "Blue/Black Targets" },
    { text: "Explain how Adenotrophic Viviparity works.", label: "Viviparity Reproduction" },
    { text: "What is the history of Rekomitjie Research Station?", label: "Rekomitjie History" },
    { text: "How exactly do Epsilon traps work?", label: "Epsilon Trap Mech" }
  ];

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || loading) return;

    const currentTimeString = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    const userMessage: Message = {
      role: "user",
      text: textToSend,
      timestamp: currentTimeString
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: textToSend,
          history: messages.map((m) => ({ role: m.role, text: m.text }))
        })
      });

      if (!response.ok) {
        throw new Error(`HTTP status error: ${response.status}`);
      }

      const data = await response.json();
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: data.text,
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
        }
      ]);
    } catch (err: any) {
      console.error("Error connecting to Gemini API chat proxy:", err);
      // Fallback response handled gracefully by backend or locally if backend is down
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: `[Transmission Interrupted - Local Station Backup Protocol active]
Hello, I am Field Assistant Dumisani. It seems local satellite reception is slightly hazy at the moment, but here is my local field briefing regarding your interest:

We track Savannah Ranger (Glossina morsitans) and Thicket Lurker (G. pallidipes) vectors diligently. If you asked about traps or targets:
- Biconical and Epsilon arrays collect flies live for dissection.
- Deltamethrin-infused blue/black panels lure and eliminate hunt bands.
- Rekomitjie research shows climate shifts are driving heat vector reductions in low catch areas.

Standby while we recalibrate the radio transceivers. Let me know what else I should check!`,
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8" id="tk-field-chat">
      {/* Page Header */}
      <div className="pb-4 border-b border-gray-200">
        <span className="text-xs font-mono font-bold tracking-widest text-[#0057B8] uppercase">VHF Field Radio Link</span>
        <h2 className="text-2xl font-display font-bold text-gray-950 mt-1">Talk to Field Assistant Dumisani</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Radio signal metrics & presets (4 Cols) */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-slate-950 rounded-xl p-5 border border-slate-800 text-slate-300 space-y-5 shadow-2xl">
            {/* Radio bezel screen */}
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs tracking-wider uppercase animate-pulse">
                <Radio className="w-4 h-4 text-emerald-400" />
                <span>Lusulu-VHF Carrier Active</span>
              </div>
              <span className="inline-block w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-[0_0_8px_#10b981]"></span>
            </div>

            {/* Diagnostic stats */}
            <div className="space-y-3 font-mono text-[11px] leading-relaxed">
              <div className="flex justify-between border-b border-slate-900 pb-1">
                <span className="text-slate-500">Call Sign:</span>
                <span className="text-slate-200">FIELD-CORPS-046</span>
              </div>
              <div className="flex justify-between border-b border-slate-900 pb-1">
                <span className="text-slate-500">Main frequency:</span>
                <span className="text-emerald-400">146.520 MHz</span>
              </div>
              <div className="flex justify-between border-b border-slate-900 pb-1">
                <span className="text-slate-500">Transmitter Duty:</span>
                <span className="text-slate-200">Lusulu Headquarters</span>
              </div>
              <div className="flex justify-between border-b border-slate-900 pb-1">
                <span className="text-slate-500">Squelch Parameter:</span>
                <span className="text-slate-200">Level 4 Co-Calibrated</span>
              </div>
              <div className="flex justify-between pb-1">
                <span className="text-slate-500">Power Node Status:</span>
                <span className="text-emerald-400 font-bold flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> Secure Server-side
                </span>
              </div>
            </div>

            {/* Signal wave vector indicator representation */}
            <div className="h-10 bg-slate-900 rounded-lg flex items-center justify-around overflow-hidden px-2 border border-slate-800/50">
              <div className="h-4 w-1 bg-emerald-500 rounded animate-bounce"></div>
              <div className="h-6 w-1 bg-emerald-500 rounded animate-bounce [animation-delay:0.2s]"></div>
              <div className="h-8 w-1 bg-emerald-400 rounded animate-bounce [animation-delay:0.4s]"></div>
              <div className="h-5 w-1 bg-emerald-500 rounded animate-bounce [animation-delay:0.1s]"></div>
              <div className="h-7 w-1 bg-emerald-500 rounded animate-bounce [animation-delay:0.3s]"></div>
              <div className="h-4 w-1 bg-emerald-600 rounded animate-bounce [animation-delay:0.5s]"></div>
            </div>
          </div>

          {/* Quick Preset Queries */}
          <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm space-y-4">
            <h4 className="text-xs font-mono font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1.5">
              <HelpCircle className="w-4 h-4 text-[#0088CC]" /> Instant Diagnostic Queries
            </h4>
            <div className="flex flex-col gap-2">
              {presetQuestions.map((q, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(q.text)}
                  className="p-2.5 rounded-lg border border-gray-100 hover:border-[#0088CC]/50 text-left text-xs bg-slate-50 hover:bg-slate-50/20 text-gray-700 font-medium transition-all"
                >
                  {q.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Chat layout (8 Cols) */}
        <div className="lg:col-span-8 flex flex-col h-[520px] bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
          {/* Active head banner */}
          <div className="bg-slate-50 border-b border-gray-100 px-5 py-3 flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[#0057B8] text-white font-display font-medium text-xs flex items-center justify-center border border-[#0088CC]/30 shadow-sm">
              DRB
            </div>
            <div>
              <h4 className="text-xs sm:text-sm font-display font-bold text-gray-950">Dumisani Russel Buza</h4>
              <p className="text-[10px] text-gray-400 font-mono">Field Assistant • Lusulu Control Station</p>
            </div>
          </div>

          {/* Messages body */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-slate-50/50">
            {messages.map((m, idx) => {
              const isAssistant = m.role === "assistant";
              return (
                <div
                  key={idx}
                  className={`flex ${isAssistant ? "justify-start" : "justify-end"} items-start gap-2 max-w-full`}
                >
                  {isAssistant && (
                    <div className="w-6.5 h-6.5 rounded-full bg-blue-100 text-[#0057B8] text-[9px] font-mono font-bold flex items-center justify-center flex-shrink-0 mt-1 uppercase">
                      zb
                    </div>
                  )}
                  <div className="max-w-[85%] sm:max-w-[75%]">
                    <div
                      className={`p-3.5 rounded-2xl text-xs leading-relaxed whitespace-pre-wrap shadow-sm border ${
                        isAssistant
                          ? "bg-white text-gray-800 border-gray-150 rounded-tl-none"
                          : "bg-[#0057B8] text-white border-[#0057B8] rounded-tr-none"
                      }`}
                    >
                      {m.text}
                    </div>
                    <span className={`text-[9px] font-mono text-gray-400 block mt-1 ${!isAssistant && "text-right"}`}>
                      {m.timestamp}
                    </span>
                  </div>
                </div>
              );
            })}

            {loading && (
              <div className="flex justify-start items-center gap-2">
                <div className="w-6.5 h-6.5 rounded-full bg-blue-100 text-[#0057B8] text-[9px] font-mono font-bold flex items-center justify-center flex-shrink-0 uppercase">
                  zb
                </div>
                <div className="bg-white p-3 rounded-2xl border border-gray-150 rounded-tl-none flex items-center gap-2">
                  <RefreshCw className="w-3.5 h-3.5 text-[#0088CC] animate-spin" />
                  <span className="text-[10px] font-mono text-gray-400">Receiving Signal...</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Chat text input box */}
          <div className="p-4 border-t border-gray-100 bg-white">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage(input);
              }}
              className="flex gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask Field Assistant Dumisani about vector methods or Glossina..."
                className="flex-1 border border-gray-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-[#0057B8]"
                disabled={loading}
              />
              <button
                type="submit"
                disabled={!input.trim() || loading}
                className="px-4 py-2 bg-[#0057B8] hover:bg-[#004799] disabled:bg-gray-200 text-white disabled:text-gray-400 rounded-lg transition text-xs font-mono font-bold flex items-center gap-1.5"
              >
                <Send className="w-3.5 h-3.5" /> <span className="hidden sm:inline">Send</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
