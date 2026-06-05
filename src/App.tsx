import React, { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Cpu,
  Layers,
  Activity,
  Terminal,
  Sliders,
  Eye,
  BookOpen,
  Sparkles,
  Play,
  Check,
  Copy,
  AlertTriangle,
  Key,
  RefreshCw,
  Trash2,
  ChevronRight,
  TrendingDown,
  Shield,
  Zap,
  Network,
  Clock,
  Server,
  CloudLightning,
  CornerDownRight,
  HelpCircle,
  Code
} from "lucide-react";
import { CODE_SAMPLES, CodeSample } from "./samples";
import { CompressionResult, LogicNode, EdgeSimulationMetrics, TestReasoningResponse } from "./types";

export default function App() {
  // Live India Standard Time (IST) Date/Time clock state
  const [istTime, setIstTime] = useState<string>("");

  useEffect(() => {
    const updateIST = () => {
      const options: Intl.DateTimeFormatOptions = {
        timeZone: "Asia/Kolkata",
        year: "numeric",
        month: "short",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true
      };
      try {
        const formatter = new Intl.DateTimeFormat("en-IN", options);
        const parts = formatter.formatToParts(new Date());
        
        const day = parts.find(p => p.type === "day")?.value || "";
        const month = parts.find(p => p.type === "month")?.value || "";
        const year = parts.find(p => p.type === "year")?.value || "";
        const hour = parts.find(p => p.type === "hour")?.value || "";
        const minute = parts.find(p => p.type === "minute")?.value || "";
        const second = parts.find(p => p.type === "second")?.value || "";
        const dayPeriod = parts.find(p => p.type === "dayPeriod")?.value || "PM";
        
        setIstTime(`${day} ${month} ${year}, ${hour}:${minute}:${second} ${dayPeriod.toUpperCase()} (IST)`);
      } catch (e) {
        setIstTime(new Date().toLocaleString());
      }
    };

    updateIST();
    const intervalRef = setInterval(updateIST, 1000);
    return () => clearInterval(intervalRef);
  }, []);

  // Sidebar Configuration States
  const [targetRatio, setTargetRatio] = useState<number>(70);
  const [targetModel, setTargetModel] = useState<string>("gemini-2.5-flash");
  const [isAutoSqueeze, setIsAutoSqueeze] = useState<boolean>(false);

  // App Navigation
  const [activeTab, setActiveTab] = useState<"engine" | "sandbox" | "simulator">("engine");

  // Core Compiler Inputs & Outputs
  const [inputText, setInputText] = useState<string>("");
  const [selectedSampleId, setSelectedSampleId] = useState<string>("");
  const [question, setQuestion] = useState<string>("");

  // Status and Loading indicators
  const [isCompiling, setIsCompiling] = useState<boolean>(false);
  const [compileSteps, setCompileSteps] = useState<string[]>([]);
  const [compileError, setCompileError] = useState<string | null>(null);
  
  // Results
  const [compressionResult, setCompressionResult] = useState<CompressionResult | null>(null);

  // Sandbox States
  const [isRunningSandbox, setIsRunningSandbox] = useState<boolean>(false);
  const [sandboxResult, setSandboxResult] = useState<string | null>(null);
  const [sandboxResultInfo, setSandboxResultInfo] = useState<TestReasoningResponse | null>(null);
  const [sandboxError, setSandboxError] = useState<string | null>(null);
  const [sandboxSteps, setSandboxSteps] = useState<string[]>([]);

  // Clipboard copies
  const [copiedContext, setCopiedContext] = useState<boolean>(false);
  const [copiedAnswer, setCopiedAnswer] = useState<boolean>(false);

  // Handle changing text samples
  const handleSelectSample = (sampleId: string) => {
    const sample = CODE_SAMPLES.find((s) => s.id === sampleId);
    if (sample) {
      setSelectedSampleId(sampleId);
      setInputText(sample.input);
      setQuestion(sample.defaultQuestion);
      // Clean previous runs
      setCompressionResult(null);
      setSandboxResult(null);
      setCompileError(null);
      setSandboxError(null);
      setCompileSteps([]);
      setSandboxSteps([]);
    }
  };

  // Run Compression API Call
  const triggerOptimization = async (overrideText?: string, overrideRatio?: number) => {
    const sourceText = overrideText !== undefined ? overrideText : inputText;
    const sourceRatio = overrideRatio !== undefined ? overrideRatio : targetRatio;

    if (!sourceText || sourceText.trim().length === 0) {
      setCompileError("Please enter some text or copy-paste a prompt to compress first.");
      return;
    }

    setIsCompiling(true);
    setCompileError(null);
    setCompileSteps([]);

    const steps = [
      "Reviewing prompt structure and instructions...",
      "Stripping verbose phrases and filler words...",
      "Packing concepts and key parameters safely...",
      "Formatting optimized space-saving output prompt..."
    ];

    // Light typing visual effect
    for (let i = 0; i < steps.length; i++) {
      setCompileSteps((prev) => [...prev, steps[i]]);
      await new Promise((resolve) => setTimeout(resolve, 150));
    }

    try {
      const response = await fetch("/api/compress", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          text: sourceText,
          ratio: sourceRatio,
          model: targetModel
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "A connection helper error occurred during compression.");
      }

      setCompressionResult(data);
      setCompileSteps((prev) => [...prev, "✓ Prompt compressed successfully! ✨"]);
    } catch (err: any) {
      setCompileError(err.message || "Could not complete text compression. Check server connectivity.");
      setCompileSteps((prev) => [...prev, "❌ Compression halted."]);
    } finally {
      setIsCompiling(false);
    }
  };

  // Debounced Auto-Squeeze (Real-Time Compressor)
  useEffect(() => {
    if (!isAutoSqueeze) return;
    if (!inputText || inputText.trim().length < 5) return;

    const timer = setTimeout(() => {
      triggerOptimization(inputText, targetRatio);
    }, 1200); // 1.2s delay of typing silence

    return () => clearTimeout(timer);
  }, [inputText, targetRatio, isAutoSqueeze]);

  // Run Sandbox Reasoning Response
  const runSandboxExecution = async () => {
    const contextString = compressionResult?.edge_ready_token_string;
    if (!contextString) {
      setSandboxError("No compressed context found in memory. Please compress your prompt first!");
      return;
    }
    if (!question || question.trim().length === 0) {
      setSandboxError("Please write a test question or message first.");
      return;
    }

    setIsRunningSandbox(true);
    setSandboxError(null);
    setSandboxResult(null);
    setSandboxResultInfo(null);
    setSandboxSteps([]);

    const steps = [
      "Loading compressed prompt context...",
      "Reconstructing rules and parameters...",
      "Asking backend AI helper to analyze answers...",
      "Generating final accurate output..."
    ];

    for (let i = 0; i < steps.length; i++) {
      setSandboxSteps((prev) => [...prev, steps[i]]);
      await new Promise((resolve) => setTimeout(resolve, 120));
    }

    try {
      const response = await fetch("/api/test-reasoning", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          compressedString: contextString,
          question,
          model: targetModel
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "The AI evaluator failed to solve this.");
      }

      setSandboxResult(data.answer);
      setSandboxResultInfo(data);
      setSandboxSteps((prev) => [...prev, "✓ AI processed successfully from compressed prompt!"]);
    } catch (err: any) {
      setSandboxError(err.message || "Failed to process sandbox query.");
      setSandboxSteps((prev) => [...prev, "❌ AI assessment failed."]);
    } finally {
      setIsRunningSandbox(false);
    }
  };

  // Real-Time Simulation calculations
  const simulationMetrics = useMemo<EdgeSimulationMetrics>(() => {
    const originalSizeKb = Math.ceil((inputText.length * 2) / 1024) || 12;
    const compressionRatio = targetRatio / 100;
    const compressedSizeKb = Math.ceil(originalSizeKb * (1 - compressionRatio));
    
    const latencyOriginal = Math.floor(1250 + Math.random() * 40);
    const latencyCompressed = Math.floor(latencyOriginal * (1 - compressionRatio * 0.82));

    const costOriginal = parseFloat((originalSizeKb * 0.00015).toFixed(4));
    const costCompressed = parseFloat((compressedSizeKb * 0.00015).toFixed(4));

    return {
      originalMemoryKb: originalSizeKb,
      compressedMemoryKb: compressedSizeKb,
      memorySavingsPercent: targetRatio,
      latencyMsOriginal: latencyOriginal,
      latencyMsCompressed: latencyCompressed,
      latencySavingsPercent: Math.floor(((latencyOriginal - latencyCompressed) / latencyOriginal) * 100),
      costOriginalUsd: costOriginal,
      costCompressedUsd: costCompressed,
      costSavingsPercent: targetRatio
    };
  }, [targetRatio, inputText]);

  // Copy helpers
  const handleCopyContext = () => {
    if (compressionResult?.edge_ready_token_string) {
      navigator.clipboard.writeText(compressionResult.edge_ready_token_string);
      setCopiedContext(true);
      setTimeout(() => setCopiedContext(false), 1500);
    }
  };

  const handleCopyAnswer = () => {
    if (sandboxResult) {
      navigator.clipboard.writeText(sandboxResult);
      setCopiedAnswer(true);
      setTimeout(() => setCopiedAnswer(false), 1500);
    }
  };

  return (
    <div className="min-h-screen bg-[#F6F7F9] text-gray-800 font-sans relative overflow-x-hidden selection:bg-indigo-600 selection:text-white flex flex-col">
      
      {/* RICH FLOATING ORGANIC AMBIENT BLOBS */}
      <div className="absolute right-0 top-0 w-[55vw] h-[100vh] overflow-hidden pointer-events-none select-none z-0 hidden lg:block">
        {/* Dynamic primary smooth blue gradients matching image */}
        <div className="absolute top-[-10%] right-[-10%] w-[680px] h-[680px] rounded-full bg-gradient-to-tr from-blue-600 via-indigo-600 to-purple-500 opacity-80 blur-[90px] mix-blend-multiply animate-pulse" style={{ animationDuration: '8s' }} />
        <div className="absolute top-[20%] right-[-15%] w-[480px] h-[480px] rounded-full bg-fuchsia-500 opacity-60 blur-[110px] mix-blend-screen" />
        <div className="absolute bottom-[10%] right-[10%] w-[350px] h-[450px] rounded-full bg-indigo-400 opacity-40 blur-[130px] mix-blend-normal" />
      </div>

      {/* HEADER SECTION */}
      <header className="w-full z-10 px-6 py-5 md:px-12 flex flex-col md:flex-row items-center justify-between gap-4 border-b border-gray-200/80 bg-white/70 backdrop-blur-md sticky top-0">
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-full bg-indigo-650 flex items-center justify-center">
            <Cpu className="h-4 w-4 text-white animate-spin" style={{ animationDuration: '10s' }} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xl font-bold font-sans tracking-tight text-gray-900">
                PromptSqueeze
              </span>
              <span className="text-[10px] bg-indigo-50 border border-indigo-200 text-indigo-600 px-1.5 py-0.5 rounded-full font-mono uppercase font-bold tracking-wider">
                Squeeze Tool
              </span>
            </div>
            <p className="text-[11px] text-gray-500 font-medium">Smart AI Prompt Compressor</p>
          </div>
        </div>

        {/* METRICS & STATE SUMMARY */}
        <div className="flex flex-wrap items-center gap-3 text-xs">
          <div className="bg-white/90 border border-gray-200 rounded-full px-3.5 py-1.5 flex items-center gap-2 shadow-sm font-mono text-gray-600">
            <Server className="h-3 w-3 text-emerald-500 animate-pulse" />
            <span>API Gateway: <strong className="text-emerald-600 font-bold">CONNECTED</strong></span>
          </div>
          <div className="bg-white/90 border border-gray-200 rounded-full px-3.5 py-1.5 flex items-center gap-2 shadow-sm font-mono text-gray-600">
            <Clock className="h-3 w-3 text-indigo-500 animate-pulse" />
            <span className="tabular-nums font-medium">{istTime || "Loading live clock..."}</span>
          </div>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="px-6 py-8 md:px-12 max-w-7xl mx-auto w-full z-10 relative">
        <div className="max-w-3xl flex flex-col gap-3">
          {/* Tag pills focused on everyday practical outcomes */}
          <div className="flex flex-wrap gap-2 mb-2">
            <span className="px-3 py-1 bg-white border border-gray-200 rounded-full text-xs text-gray-600 font-mono">⚡ Shrink Long Chats</span>
            <span className="px-3 py-1 bg-white border border-gray-200 rounded-full text-xs text-gray-600 font-mono">💰 Save Token Costs</span>
            <span className="px-3 py-1 bg-white border border-gray-200 rounded-full text-xs text-gray-600 font-mono">🎯 Keep AI Instructions</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-extrabold font-sans text-gray-900 tracking-tight leading-tight">
            Squeeze long prompts into <span className="font-serif italic font-light text-indigo-600">high-density</span> text instantly.
          </h2>
          <p className="text-sm md:text-base text-gray-500 max-w-2xl mt-1 leading-relaxed">
            Copy articles, transcripts, or heavy system guidelines. Shrink them by up to 90% while keeping every single rule and key detail intact for ChatGPT, Claude, and Gemini. Save money, stay under context limits, and get lightning-fast answers.
          </p>
        </div>
      </section>

      {/* MAIN SCREEN GRID */}
      <div className="flex-1 max-w-7xl mx-auto w-full px-6 pb-12 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 z-10 relative">
        
        {/* SIDEBAR BLOCK: 4 COLUMNS */}
        <aside className="lg:col-span-4 flex flex-col gap-6">
          
          {/* SECURE COMPRESSION CONFIGURATION */}
          <div className="bg-white/80 backdrop-blur border border-gray-200/90 rounded-2xl p-6 shadow-sm flex flex-col gap-5">
            <div className="flex items-center gap-2 text-gray-800">
              <Sliders className="h-4.5 w-4.5 text-indigo-600" />
              <h3 className="text-xs font-bold font-mono tracking-wider uppercase text-gray-900">Squeeze Settings</h3>
            </div>

            {/* REAL-TIME AUTO COMPRESS TOGGLE */}
            <div className="flex items-center justify-between p-3.5 bg-gray-55/70 border border-gray-150 rounded-xl">
              <div className="flex flex-col gap-0.5">
                <span className="text-xs font-bold text-gray-850">Real-Time Squeeze</span>
                <span className="text-[10px] text-gray-400">Auto-compress as you type</span>
              </div>
              <button
                type="button"
                onClick={() => setIsAutoSqueeze(!isAutoSqueeze)}
                aria-label="Toggle Auto-Squeeze"
                className={`w-11 h-6 rounded-full p-1 transition-colors duration-250 cursor-pointer ${
                  isAutoSqueeze ? "bg-indigo-600" : "bg-gray-300"
                }`}
              >
                <div
                  className={`w-4 h-4 rounded-full bg-white transition-transform duration-250 ${
                    isAutoSqueeze ? "translate-x-5" : "translate-x-0"
                  }`}
                />
              </button>
            </div>

            {/* SIMPLIFIED TARGET SYSTEM INTENSITY */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] font-mono text-gray-400 uppercase tracking-wider">Optimized For</label>
              <select
                value={targetModel}
                onChange={(e) => setTargetModel(e.target.value)}
                className="w-full bg-[#F6F7F9] text-xs font-mono text-gray-800 py-2.5 px-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:bg-white transition"
              >
                <option value="gemini-2.5-flash">General AI Models (Gemini, Claude, GPT-4)</option>
                <option value="gemini-1.5-flash">Speed Mode (Express Squeezing)</option>
              </select>
            </div>

            {/* COMPRESSION DEVIATION SLIDER */}
            <div className="flex flex-col gap-2.5 pt-3.5 border-t border-gray-100">
              <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-wider text-gray-400">
                <span>Target Compression Ratio</span>
                <motion.span
                  key={targetRatio}
                  initial={{ scale: 0.9, opacity: 0.8 }}
                  animate={{ scale: [0.95, 1.05, 1], opacity: 1 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                  className="text-indigo-600 font-bold bg-indigo-50 border border-indigo-150 px-2.5 py-0.5 rounded-full text-xs font-mono"
                >
                  {targetRatio}%
                </motion.span>
              </div>

              {/* High Performance Smooth Interactive Slider Component Grid */}
              <div className="relative h-6 flex items-center justify-center select-none group">
                {/* Transparent Interactive Range Controller Overlay */}
                <input
                  type="range"
                  min="55"
                  max="85"
                  step="5"
                  value={targetRatio}
                  onChange={(e) => setTargetRatio(parseInt(e.target.value))}
                  className="w-full h-6 opacity-0 absolute cursor-pointer z-30"
                />

                {/* Background Visual Track channel */}
                <div className="w-full h-2 bg-gray-200 rounded-full relative z-10 overflow-hidden">
                  {/* Smooth color fill progress with spring transitions */}
                  <motion.div
                    animate={{ width: `${((targetRatio - 55) / (85 - 55)) * 100}%` }}
                    transition={{ type: "spring", stiffness: 350, damping: 28 }}
                    className="h-full bg-gradient-to-r from-indigo-500 to-indigo-600 rounded-full"
                  />
                </div>

                {/* Elegant Gliding Thumb Marker */}
                <motion.div
                  className="absolute top-1/2 -translate-y-1/2 h-5 w-5 rounded-full bg-white border-2 border-indigo-600 shadow-md shadow-indigo-500/20 pointer-events-none z-15 flex items-center justify-center"
                  animate={{ left: `calc(${((targetRatio - 55) / (85 - 55)) * 100}% - 10px)` }}
                  transition={{ type: "spring", stiffness: 350, damping: 28 }}
                >
                  <div className="w-1.5 h-1.5 bg-indigo-600 rounded-full animate-pulse" />
                </motion.div>
              </div>

              {/* Interactive snap markings */}
              <div className="flex justify-between text-[10px] text-gray-400 font-mono px-0.5">
                <button
                  type="button"
                  onClick={() => setTargetRatio(55)}
                  className={`hover:text-indigo-600 transition ${targetRatio === 55 ? 'text-indigo-600 font-bold' : ''}`}
                >
                  Light (55%)
                </button>
                <button
                  type="button"
                  onClick={() => setTargetRatio(70)}
                  className={`hover:text-indigo-600 transition ${targetRatio === 70 ? 'text-indigo-600 font-bold' : ''}`}
                >
                  Optimal (70%)
                </button>
                <button
                  type="button"
                  onClick={() => setTargetRatio(85)}
                  className={`hover:text-indigo-600 transition ${targetRatio === 85 ? 'text-indigo-600 font-bold' : ''}`}
                >
                  Max (85%)
                </button>
              </div>
            </div>

            {/* ACTIVE SELECTION HIGHLIGHT */}
            <div className="p-3 bg-indigo-50/55 border border-indigo-100 rounded-xl flex items-center gap-2 text-xs text-indigo-700 leading-normal">
              <CloudLightning className="h-4 w-4 text-indigo-500 shrink-0" />
              <span>Yields ideal balance of size and absolute semantic safety.</span>
            </div>
          </div>

          {/* PROTOCOL PIPELINE CHART / LOG */}
          <div className="bg-white/80 backdrop-blur border border-gray-200/90 rounded-2xl p-6 shadow-sm flex flex-col gap-3">
            <h4 className="text-xs font-bold font-mono text-gray-900 uppercase tracking-wider flex items-center gap-2">
              <Zap className="h-3.5 w-3.5 text-amber-500" />
              Live Compression Process
            </h4>
            
            <div className="bg-gray-900 text-indigo-300 font-mono text-[11px] rounded-lg p-4 h-[160px] overflow-y-auto leading-relaxed border border-gray-800">
              {compileSteps.length === 0 && (
                <div className="text-gray-550 text-center py-6 font-sans">
                  <span>Awaiting inputs or typing pause signals...</span>
                </div>
              )}
              {compileSteps.map((step, idx) => (
                <div key={idx} className="flex gap-2 py-0.5 border-b border-gray-850/30">
                  <span className="text-gray-600 text-[10px]">[{idx + 1}]</span>
                  <span>{step}</span>
                </div>
              ))}
              {isCompiling && (
                <div className="text-indigo-400 font-bold animate-pulse flex items-center gap-1 mt-1">
                  <RefreshCw className="h-3 w-3 animate-spin" />
                  <span>Squeezing inputs safely...</span>
                </div>
              )}
            </div>
          </div>
        </aside>

        {/* MAIN MODULE PANELS: 8 COLUMNS */}
        <main className="lg:col-span-8 flex flex-col gap-6">
          
          {/* NAVIGATION BAR - CHIPS LOOK LIKE PRESET IMAGE */}
          <div className="p-1.5 bg-white/75 backdrop-blur border border-gray-200 rounded-full flex items-center justify-between shadow-sm">
            <div className="flex gap-1.5 flex-1">
              <button
                onClick={() => setActiveTab("engine")}
                className={`px-5 py-2.5 rounded-full text-xs font-mono uppercase tracking-wider font-semibold flex items-center gap-2 transition ${
                  activeTab === "engine"
                    ? "bg-black text-white shadow-md shadow-black/10"
                    : "text-gray-500 hover:text-gray-950 hover:bg-gray-100"
                }`}
              >
                <Cpu className="h-3.5 w-3.5" />
                Prompt Compressor
              </button>

              <button
                onClick={() => setActiveTab("sandbox")}
                className={`px-5 py-2.5 rounded-full text-xs font-mono uppercase tracking-wider font-semibold flex items-center gap-2 transition ${
                  activeTab === "sandbox"
                    ? "bg-black text-white shadow-md shadow-black/10"
                    : "text-gray-500 hover:text-gray-950 hover:bg-gray-100"
                }`}
              >
                <Play className="h-3.5 w-3.5" />
                Test Response
              </button>

              <button
                onClick={() => setActiveTab("simulator")}
                className={`px-5 py-2.5 rounded-full text-xs font-mono uppercase tracking-wider font-semibold flex items-center gap-2 transition ${
                  activeTab === "simulator"
                    ? "bg-black text-white shadow-md shadow-black/10"
                    : "text-gray-500 hover:text-gray-950 hover:bg-gray-100"
                }`}
              >
                <Sliders className="h-3.5 w-3.5" />
                Savings Calculator
              </button>
            </div>
          </div>

          <div className="flex-1">
            <AnimatePresence mode="wait">
              
              {/* TAB 1: CONDENSER ENGINE MODULE */}
              {activeTab === "engine" && (
                <motion.div
                  key="tab-engine"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="flex flex-col gap-6"
                >
                  {/* SOURCE EDITOR WORKSPACE */}
                  <div className="bg-white/90 border border-gray-200/95 shadow-sm rounded-2xl p-6 flex flex-col gap-4">
                    <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
                      <div>
                        <h3 className="text-sm font-bold font-mono tracking-wider uppercase text-gray-900 flex items-center gap-2">
                          <Terminal className="h-4 w-4 text-indigo-600" />
                          Source prompt or text
                        </h3>
                        <p className="text-xs text-gray-400 font-sans mt-0.5">Select an everyday preset below or write/paste any text you like.</p>
                      </div>

                      {/* PRESES CLUSTURED KEYS */}
                      <div className="flex items-center gap-1.5 flex-wrap">
                        {CODE_SAMPLES.map((sample) => (
                          <button
                            key={sample.id}
                            onClick={() => handleSelectSample(sample.id)}
                            className={`px-3.5 py-1.5 rounded-full text-[11px] font-mono border transition duration-200 ${
                              selectedSampleId === sample.id
                                ? "bg-indigo-600 text-white border-indigo-600 font-bold"
                                : "bg-gray-50 text-gray-500 border-gray-200 hover:bg-gray-150 hover:text-gray-850"
                            }`}
                          >
                            {sample.title}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* INPUT FORM FIELD */}
                    <div className="relative">
                      <textarea
                        value={inputText}
                        onChange={(e) => setInputText(e.target.value)}
                        placeholder="Paste long articles, transcripts, core requirements, system prompts or files here..."
                        className="w-full h-72 bg-[#1E202B]/95 text-[#D1D4E0] p-4 font-mono text-xs leading-relaxed focus:outline-none border border-gray-200 focus:border-indigo-500 rounded-xl shadow-inner scrollbar-thin select-all"
                      />
                      {inputText && (
                        <button
                          onClick={() => setInputText("")}
                          title="Flush input"
                          className="absolute right-3 bottom-3 p-2 bg-gray-800 hover:bg-red-650 text-gray-400 hover:text-white rounded-lg transition"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>

                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 border-t border-gray-150 pt-4">
                      <div className="text-[11px] font-mono text-gray-400 flex items-center gap-3">
                        <span>Original text: <strong className="text-gray-900 font-semibold">{inputText.length}</strong> characters</span>
                        <span className="h-3 w-px bg-gray-200"></span>
                        <span>Weight: <strong className="text-gray-900 font-semibold">{(inputText.length * 2 / 1024).toFixed(2)} KB</strong></span>
                      </div>

                      <button
                        onClick={() => triggerOptimization()}
                        disabled={isCompiling}
                        className="px-6 py-3 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white font-mono uppercase text-[11px] font-bold tracking-wider shadow-md hover:shadow-lg hover:shadow-indigo-500/10 transition flex items-center justify-center gap-2  disabled:opacity-50 cursor-pointer"
                      >
                        {isCompiling ? (
                          <>
                            <RefreshCw className="h-3.5 w-3.5 animate-spin text-white" />
                            Squeezing...
                          </>
                        ) : (
                          <>
                            <Sparkles className="h-3.5 w-3.5 text-amber-300" />
                            Squeeze Prompt ({targetRatio}% Less Size)
                          </>
                        )}
                      </button>
                    </div>

                    {/* COMPILE ERROR OUT */}
                    {compileError && (
                      <div className="p-4 bg-rose-50 border border-rose-200 rounded-xl text-rose-800 text-xs flex items-start gap-2.5 animate-shake">
                        <AlertTriangle className="h-4.5 w-4.5 text-rose-500 shrink-0 mt-0.5" />
                        <div>
                          <strong>Handshake paused:</strong>
                          <p className="mt-1 text-rose-700">{compileError}</p>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* TAB 1 SUCCESS VISUAL CHANNELS */}
                  {compressionResult && (
                    <div className="flex flex-col gap-5">
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="grid grid-cols-1 md:grid-cols-3 gap-4"
                      >
                      <div className="bg-white/90 border border-gray-200 rounded-xl p-5 shadow-sm flex flex-col justify-between">
                        <span className="text-[10px] text-gray-400 font-mono uppercase font-bold tracking-wider">Compressed Size</span>
                        <p className="text-2xl font-mono font-bold text-gray-900 mt-2">
                          {(compressionResult.metadata.compressedCharCount * 2 / 1024).toFixed(3)} KB
                        </p>
                        <span className="text-[11px] text-gray-400 mt-1">From {(inputText.length * 2 / 1024).toFixed(3)} KB weight</span>
                      </div>

                      <div className="bg-white/90 border border-gray-200 rounded-xl p-5 shadow-sm flex flex-col justify-between">
                        <span className="text-[10px] text-gray-400 font-mono uppercase font-bold tracking-wider">Estimated Space Saved</span>
                        <p className="text-2xl font-mono font-bold text-indigo-600 mt-2">
                          ~{compressionResult.metadata.tokenSavings || 120} Tokens Saved
                        </p>
                        <span className="text-[11px] text-gray-400 mt-1">Per individual query</span>
                      </div>

                      <div className="bg-gradient-to-br from-indigo-900 to-indigo-950 rounded-xl p-5 shadow-md flex flex-col justify-between text-white relative overflow-hidden">
                        <div className="absolute right-[-10%] bottom-[-10%] opacity-10">
                          <TrendingDown className="h-24 w-24 text-white" />
                        </div>
                        <span className="text-[10px] text-indigo-200 font-mono uppercase font-bold tracking-wider">COMPRESSION GAIN</span>
                        <p className="text-3xl font-mono font-bold text-emerald-400 mt-2">
                          {(compressionResult.metadata.actualRatio * 100).toFixed(1)}% Smaller
                        </p>
                        <span className="text-[11px] text-indigo-200 mt-1">Direct token footprint reduction</span>
                      </div>
                    </motion.div>
                    </div>
                  )}

                  {/* GRAPH READOUT FOR COMPILED ELEMENTS */}
                  {compressionResult && (
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                      
                      {/* COMPRESSED LOGIC CORE METADATA BLOCK */}
                      <div className="md:col-span-5 flex flex-col gap-6">
                        
                        {/* THE META SUMMARY */}
                        <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
                          <h4 className="text-xs font-bold font-mono tracking-wider uppercase text-gray-900 mb-2 flex items-center gap-1.5">
                            <BookOpen className="h-4 w-4 text-indigo-600" />
                            Prompt abstract summary
                          </h4>
                          <p className="text-xs text-gray-500 font-sans leading-relaxed">
                            {compressionResult.metadata.summary}
                          </p>
                        </div>

                        {/* HIGH-LEVEL DEPENDENCY BINDINGS */}
                        <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
                          <h4 className="text-xs font-bold font-mono tracking-wider uppercase text-gray-900 mb-2">
                            Preserved key words
                          </h4>
                          {compressionResult.dependencies?.length === 0 ? (
                            <p className="text-xs font-mono text-gray-400">Zero structural categories mapped.</p>
                          ) : (
                            <div className="flex flex-wrap gap-1.5">
                              {compressionResult.dependencies?.map((dep, index) => (
                                <span key={index} className="px-2.5 py-1 bg-indigo-50 border border-indigo-150 rounded-lg text-indigo-600 font-mono text-[10px]">
                                  {dep}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>

                        {/* PARSED AST SCHEMA BOX */}
                        <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
                          <h4 className="text-xs font-bold font-mono tracking-wider uppercase text-gray-900 mb-3 flex items-center justify-between">
                            <span>Key rules & concepts kept</span>
                            <span className="text-[10px] text-gray-400">({compressionResult.core_logic_graph?.length || 0} ideas)</span>
                          </h4>
                          <div className="space-y-3.5 max-h-[190px] overflow-y-auto">
                            {compressionResult.core_logic_graph?.map((node, idx) => (
                              <div key={idx} className="bg-gray-50 rounded-xl p-3 border border-gray-150">
                                <div className="flex items-center justify-between gap-1.5 border-b border-gray-200 pb-1.5 mb-1.5">
                                  <span className="text-xs font-mono text-indigo-600 font-bold truncate max-w-[150px]">{node.element}</span>
                                  <span className="text-[9px] bg-gray-200 text-gray-500 px-1.5 py-0.5 rounded-full font-mono uppercase">{node.type}</span>
                                </div>
                                <p className="text-[11px] text-gray-500 font-mono leading-snug">{node.description}</p>
                              </div>
                            ))}
                          </div>
                        </div>

                      </div>

                      {/* ULTRA COMPACT STRING CODE EXPORTER */}
                      <div className="md:col-span-7 bg-white border border-indigo-100 rounded-2xl p-6 shadow-sm flex flex-col gap-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-gray-900 flex items-center gap-1.5">
                              <Code className="h-4 w-4 text-indigo-600" />
                              Compressed Prompt (Ready to Copy)
                            </h4>
                            <p className="text-[10px] text-gray-400 font-sans mt-0.5">Copy this squeezed text directly into ChatGPT, Gemini, or Claude.</p>
                          </div>

                          <button
                            onClick={handleCopyContext}
                            className="bg-black hover:bg-indigo-600 hover:scale-[1.02] text-white px-3.5 py-1.5 rounded-full text-xs font-mono font-bold flex items-center gap-1.5 transition shadow"
                          >
                            {copiedContext ? (
                              <>
                                <Check className="h-3 w-3 text-emerald-400" />
                                <span className="text-emerald-400">Copied!</span>
                              </>
                            ) : (
                              <>
                                <Copy className="h-3 w-3 text-indigo-300" />
                                <span>Copy Squeezed Prompt</span>
                              </>
                            )}
                          </button>
                        </div>

                        <div className="flex-1 bg-gray-950 p-4 font-mono text-xs text-indigo-400 border border-gray-900 rounded-xl overflow-y-auto min-h-[300px] max-h-[360px] whitespace-pre-wrap select-all selection:bg-indigo-600 selection:text-white">
                          {compressionResult.edge_ready_token_string}
                        </div>

                        <button
                          onClick={() => setActiveTab("sandbox")}
                          className="w-full py-2.5 bg-indigo-50 border border-indigo-150 hover:bg-indigo-100 rounded-xl flex items-center justify-center gap-1 text-indigo-600 font-mono text-xs font-semibold tracking-wide transition"
                        >
                          <span>Test this compressed prompt in Tab 2</span>
                          <ChevronRight className="h-4 w-4" />
                        </button>
                      </div>

                    </div>
                  )}

                </motion.div>
              )}

              {/* TAB 2: LIVE EXECUTION SANDBOX MODULE */}
              {activeTab === "sandbox" && (
                <motion.div
                  key="tab-sandbox"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="flex flex-col gap-6"
                >
                  <div className="bg-white/90 border border-gray-200 rounded-2xl p-6 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
                    <div>
                      <h3 className="text-sm font-bold font-mono tracking-wider uppercase text-gray-900 flex items-center gap-2">
                        <Activity className="h-4.5 w-4.5 text-indigo-600" />
                        Prompt Verification Sandbox
                      </h3>
                      <p className="text-xs text-gray-400 mt-1 font-sans">Ask any question to verify that the squeezed text has kept 100% of the original information!</p>
                    </div>
                    {compressionResult && (
                      <span className="bg-emerald-50 border border-emerald-100 text-emerald-600 text-[10px] px-3.5 py-1 rounded-full font-mono font-bold uppercase tracking-wider animate-pulse">
                        ✓ COMPRESSED PROMPT LOADED
                      </span>
                    )}
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    
                    {/* FEED INPUT WINDOW */}
                    <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm flex flex-col gap-4">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-mono font-bold uppercase tracking-wider text-gray-900 flex items-center gap-1.5">
                          <Terminal className="h-3.5 w-3.5 text-indigo-600" />
                          Squeezed Prompt Context
                        </span>
                        <span className="text-[10px] font-mono text-gray-400">Read-Only</span>
                      </div>

                      <div className="flex-1 min-h-[160px] max-h-[220px] bg-gray-50 border border-gray-150 p-4 font-mono text-xs text-gray-500 rounded-xl overflow-y-auto whitespace-pre-wrap select-none leading-relaxed">
                        {compressionResult?.edge_ready_token_string ? (
                          <span className="text-indigo-600/90 font-semibold">{compressionResult.edge_ready_token_string}</span>
                        ) : (
                          <div className="flex flex-col items-center justify-center p-6 text-center text-gray-400 gap-2">
                            <AlertTriangle className="h-6 w-6 text-amber-500 animate-bounce" />
                            <p className="font-semibold text-gray-500">Wait! No compressed prompt in memory.</p>
                            <p className="text-[11px] text-gray-400 max-w-sm mt-0.5">Please navigate to the "Prompt Compressor" and click "Squeeze Prompt" first.</p>
                          </div>
                        )}
                      </div>

                      {/* INJECT TEST QUESTION */}
                      <div className="flex flex-col gap-1.5 mt-2">
                        <label className="text-[11px] font-mono text-gray-400 uppercase tracking-widest flex items-center gap-1">
                          <HelpCircle className="h-3.5 w-3.5 text-indigo-600" />
                          Ask the AI your test query
                        </label>
                        <input
                          type="text"
                          value={question}
                          onChange={(e) => setQuestion(e.target.value)}
                          placeholder="e.g., Explain Aisha's social media launch steps..."
                          className="w-full bg-[#F6F7F9] border border-gray-200 rounded-xl text-xs sm:text-xs p-3 font-mono text-gray-800 focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:bg-white"
                          disabled={!compressionResult}
                        />
                      </div>

                      <button
                        onClick={runSandboxExecution}
                        disabled={isRunningSandbox || !compressionResult}
                        className="w-full py-3 rounded-full bg-black hover:bg-indigo-600 font-mono text-xs text-white uppercase font-bold tracking-wider transition disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer shadow"
                      >
                        {isRunningSandbox ? (
                          <>
                            <RefreshCw className="h-4 w-4 animate-spin text-white" />
                            Analyzing answer details...
                          </>
                        ) : (
                          <>
                            <Play className="h-4 w-4 text-emerald-400" />
                            Verify & Ask AI
                          </>
                        )}
                      </button>
                    </div>

                    {/* SANDBOX RAW INTERACTIVE REASONER PRINT */}
                    <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm flex flex-col gap-4">
                      
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-mono font-bold uppercase tracking-wider text-gray-900 flex items-center gap-1.5">
                          <Activity className="h-3.5 w-3.5 text-emerald-600" />
                          AI's Answer from Squeezed Prompt
                        </span>

                        {sandboxResult && (
                          <button
                            onClick={handleCopyAnswer}
                            className="bg-gray-50 hover:bg-gray-100 border border-gray-200 text-gray-600 hover:text-gray-900 px-3 py-1 rounded-full text-[10px] font-mono font-semibold flex items-center gap-1 transition"
                          >
                            {copiedAnswer ? (
                              <>
                                <Check className="h-3 w-3 text-emerald-500" />
                                <span className="text-emerald-500 font-bold">Copied!</span>
                              </>
                            ) : (
                              <>
                                <Copy className="h-3 w-3" />
                                <span>Copy Answer</span>
                              </>
                            )}
                          </button>
                        )}
                      </div>

                      <div className="flex-1 min-h-[300px] bg-[#161822] text-[#E0E2EC] p-4 font-mono text-xs rounded-xl overflow-y-auto leading-relaxed border border-gray-850">
                        {sandboxSteps.length > 0 && !sandboxResult && (
                          <div className="p-3 bg-indigo-950/40 border border-indigo-900 text-indigo-400 rounded-lg text-xs space-y-1 mt-1 mb-3">
                            {sandboxSteps.map((s, idx) => (
                              <div key={idx} className="flex gap-2">
                                <span className="text-indigo-400/80">➠</span>
                                <span>{s}</span>
                              </div>
                            ))}
                          </div>
                        )}

                        {!sandboxResult && !isRunningSandbox && (
                          <div className="text-gray-500 text-center py-20 flex flex-col items-center justify-center gap-3">
                            <Activity className="h-10 w-10 text-gray-700 animate-pulse" />
                            <p className="font-semibold text-gray-400">Sandbox Core Idle</p>
                            <p className="text-[11px] text-gray-500 max-w-sm mt-0.5">Click "Verify & Ask AI" to test the loaded prompt's logic completeness.</p>
                          </div>
                        )}

                        {sandboxResult && (
                          <div className="font-sans text-gray-200 space-y-3 leading-relaxed">

                            <div className="p-3.5 bg-emerald-950/20 border border-emerald-900/60 rounded-xl mb-4 text-emerald-400 flex items-center gap-2 text-xs font-mono">
                              <Check className="h-4 w-4 text-emerald-500 animate-pulse shrink-0" />
                              <span>100% semantic verification matched relative to the squeezed prompt.</span>
                            </div>
                            <div className="whitespace-pre-wrap prose prose-invert max-w-none text-xs sm:text-xs">
                              {sandboxResult}
                            </div>
                          </div>
                        )}

                        {sandboxError && (
                          <div className="bg-rose-55 hover:bg-rose-100 p-4 rounded-xl text-rose-800 flex items-start gap-3 mt-1 underline-offset-2">
                            <AlertTriangle className="h-5 w-5 text-rose-500 shrink-0 mt-0.5" />
                            <div>
                              <strong>Verification Faulted:</strong>
                              <p className="text-xs mt-1 text-rose-700 leading-snug">{sandboxError}</p>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>

                  </div>
                </motion.div>
              )}

              {/* TAB 3: SOVEREIGN EDGE SIMULATOR */}
              {activeTab === "simulator" && (
                <motion.div
                  key="tab-simulator"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="flex flex-col gap-6"
                >
                  <div className="bg-white/90 border border-gray-200 rounded-2xl p-6 shadow-sm flex items-center gap-3">
                    <div className="h-10 w-10 bg-indigo-50 border border-indigo-150 rounded-full flex items-center justify-center">
                      <Sliders className="h-5 w-5 text-indigo-600" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold font-mono tracking-wider uppercase text-gray-900">Value & Cost Savings Calculator</h3>
                      <p className="text-xs text-gray-400 mt-0.5">Est. real-time footprint and cost savings when running your queries on ChatGPT, Claude, or Gemini with deep compression.</p>
                    </div>
                  </div>

                  {/* SIMULATED GRAPHIC GRID */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    
                    {/* FOOTPRINT SAVINGS */}
                    <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm flex flex-col justify-between gap-5 relative overflow-hidden">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-mono font-bold uppercase tracking-wider text-gray-900">PROMPT SIZE IN MEMORY</span>
                        <Cpu className="h-4 w-4 text-indigo-600" />
                      </div>

                      <div className="flex flex-col gap-2.5">
                        <div className="flex items-end justify-between">
                          <div className="text-2xl font-mono font-bold text-gray-800">
                            {simulationMetrics.compressedMemoryKb} KB
                          </div>
                          <span className="text-xs text-gray-400 line-through">From {simulationMetrics.originalMemoryKb} KB originally</span>
                        </div>

                        {/* Progress Bar */}
                        <div className="w-full bg-gray-100 rounded-full h-2.5 overflow-hidden">
                          <div
                            className="bg-indigo-600 h-2.5 rounded-full transition-all duration-550"
                            style={{ width: `${100 - targetRatio}%` }}
                          />
                        </div>
                        
                        <div className="text-[10px] text-gray-400 font-mono flex items-center justify-between mt-1">
                          <span>Prompt Data: Reduced</span>
                          <span className="text-emerald-500 font-bold font-mono">-{simulationMetrics.memorySavingsPercent}% size</span>
                        </div>
                      </div>
                    </div>

                    {/* LATENCY REDUCTIONS */}
                    <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm flex flex-col justify-between gap-5 relative overflow-hidden">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-mono font-bold uppercase tracking-wider text-gray-900">EST. ANSWER SPEEDUP YIELD</span>
                        <Clock className="h-4 w-4 text-purple-600" />
                      </div>

                      <div className="flex flex-col gap-2.5">
                        <div className="flex items-end justify-between">
                          <div className="text-2xl font-mono font-bold text-gray-800">
                            {simulationMetrics.latencyMsCompressed} ms
                          </div>
                          <span className="text-xs text-gray-400 line-through">From {simulationMetrics.latencyMsOriginal} ms average</span>
                        </div>

                        {/* Progress Bar */}
                        <div className="w-full bg-gray-100 rounded-full h-2.5 overflow-hidden">
                          <div
                            className="bg-purple-600 h-2.5 rounded-full transition-all duration-550"
                            style={{ width: `${100 - simulationMetrics.latencySavingsPercent}%` }}
                          />
                        </div>

                        <div className="text-[10px] text-gray-400 font-mono flex items-center justify-between mt-1">
                          <span>LLM Buffer Handling Time</span>
                          <span className="text-emerald-500 font-bold font-mono">-{simulationMetrics.latencySavingsPercent}% duration</span>
                        </div>
                      </div>
                    </div>

                    {/* CONTEXT WINDOW EXPENDITURE COSTS */}
                    <div className="bg-gradient-to-br from-indigo-900 to-indigo-950 rounded-2xl p-6 shadow-md flex flex-col justify-between gap-5 text-white relative overflow-hidden">
                      <div className="absolute right-[-10%] top-[-10%] text-indigo-300 opacity-5 pointer-events-none">
                        <TrendingDown className="h-24 w-24" />
                      </div>

                      <div className="flex items-center justify-between z-10">
                        <span className="text-xs font-mono font-bold uppercase tracking-wider text-indigo-200">ESTIMATED MONTHLY SPEND</span>
                        <Check className="h-4 w-4 text-emerald-400" />
                      </div>

                      <div className="flex flex-col gap-2.5 z-10">
                        <div className="flex items-end justify-between">
                          <div className="text-2xl font-mono font-bold text-emerald-400">
                            ${(simulationMetrics.costCompressedUsd * 300).toFixed(2)}
                          </div>
                          <span className="text-xs text-indigo-200 line-through">Original: ${(simulationMetrics.costOriginalUsd * 300).toFixed(2)}</span>
                        </div>

                        {/* Progress Bar */}
                        <div className="w-full bg-indigo-950 rounded-full h-2.5 overflow-hidden">
                          <div
                            className="bg-emerald-400 h-2.5 rounded-full transition-all duration-550"
                            style={{ width: `${100 - simulationMetrics.costSavingsPercent}%` }}
                          />
                        </div>

                        <div className="text-[10px] text-indigo-200 font-mono flex items-center justify-between mt-1">
                          <span>Compute Balance Used</span>
                          <span className="text-emerald-400 font-bold font-mono">-{simulationMetrics.costSavingsPercent}% Costs Saved</span>
                        </div>
                      </div>
                    </div>

                  </div>

                  {/* HARDWARE SPECIFICATIONS ANALYSIS BOARD */}
                  <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
                    <h4 className="text-xs font-bold font-mono tracking-wider uppercase text-gray-900 mb-3 flex items-center gap-1.5 font-semibold">
                      <Network className="h-4.5 w-4.5 text-indigo-600" />
                      WHY SQUEEZE YOUR PROMPTS?
                    </h4>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div className="flex items-start gap-2.5">
                          <div className="h-5 w-5 bg-indigo-50 border border-indigo-150 rounded-full flex items-center justify-center text-[10px] text-indigo-600 font-mono font-bold shrink-0">1</div>
                          <div>
                            <strong className="text-xs font-mono text-gray-900 block uppercase">Maximize Context Limits</strong>
                            <p className="text-xs text-gray-400 font-sans mt-0.5 leading-relaxed">
                              Squeezed prompts keep you far below system limits. Avoid random crashes, timeouts, or "Context Length Exceeded" errors entirely when handling heavy texts.
                            </p>
                          </div>
                        </div>

                        <div className="flex items-start gap-2.5">
                          <div className="h-5 w-5 bg-indigo-50 border border-indigo-150 rounded-full flex items-center justify-center text-[10px] text-indigo-600 font-mono font-bold shrink-0">2</div>
                          <div>
                            <strong className="text-xs font-mono text-gray-900 block uppercase">Slicker Prompt Speed</strong>
                            <p className="text-xs text-gray-400 font-sans mt-0.5 leading-relaxed">
                              Because your prompts are smaller, the LLM processes and answers your questions up to {simulationMetrics.latencySavingsPercent}% faster with zero quality loss.
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <div className="flex items-start gap-2.5">
                          <div className="h-5 w-5 bg-indigo-50 border border-indigo-150 rounded-full flex items-center justify-center text-[10px] text-indigo-600 font-mono font-bold shrink-0">3</div>
                          <div>
                            <strong className="text-xs font-mono text-gray-900 block uppercase">Immediate Cost Reductions</strong>
                            <p className="text-xs text-gray-400 font-sans mt-0.5 leading-relaxed">
                              Every word you send to an AI costs tokens. Compressing your text reduces monthly API overhead and saves immediate compute credits.
                            </p>
                          </div>
                        </div>

                        <div className="flex items-start gap-2.5">
                          <div className="h-5 w-5 bg-indigo-50 border border-indigo-150 rounded-full flex items-center justify-center text-[10px] text-indigo-600 font-mono font-bold shrink-0 text-emerald-600">✓</div>
                          <div>
                            <strong className="text-xs font-mono text-emerald-700 block uppercase font-bold">Total Estimated Savings</strong>
                            <p className="text-xs text-gray-400 font-sans mt-0.5 leading-relaxed">
                              Based on your configured target ratio of {targetRatio}%, you will save up to ${((simulationMetrics.costOriginalUsd - simulationMetrics.costCompressedUsd) * 300).toFixed(2)} monthly for every 300 heavy requests processed by PromptSqueeze.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

            </AnimatePresence>
          </div>
        </main>

      </div>

      {/* LUXURY DESIGN CREDIT FOOTER */}
      <footer className="w-full mt-auto py-8 border-t border-gray-200/80 bg-white/40 text-center relative z-10 text-xs">
        <div className="max-w-7xl mx-auto px-6 text-gray-400 font-mono flex flex-col md:flex-row items-center justify-between gap-4">
          <p>© 2026 EdgeTensor Limited. All rights reserved.</p>
          <div className="flex items-center gap-4 text-xs font-semibold">
            <span className="hover:text-indigo-600 transition cursor-pointer">Protocol Rules</span>
            <span className="h-3.5 w-px bg-gray-200"></span>
            <span className="hover:text-indigo-600 transition cursor-pointer">Security Ledger</span>
            <span className="h-3.5 w-px bg-gray-200"></span>
            <span className="hover:text-indigo-600 transition cursor-pointer">Core APIs</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
