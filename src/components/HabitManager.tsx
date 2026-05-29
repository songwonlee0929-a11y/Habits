import React, { useState, useRef } from "react";
import { useGame } from "../context/GameContext";
import { HabitCategory, HabitTask } from "../types";

export default function HabitManager() {
  const { habits, addHabit, completeHabit, deleteHabit, speakToSpirit, isAiLoading, spiritMessages } = useGame();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState<HabitCategory>("health");
  const [activeFilter, setActiveFilter] = useState<"all" | HabitCategory>("all");
  const [showAddForm, setShowAddForm] = useState(false);

  // AI Verification Portal states
  const [verifyingHabit, setVerifyingHabit] = useState<HabitTask | null>(null);
  const [verificationMode, setVerificationMode] = useState<"camera" | "voice" | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [isCapturing, setIsCapturing] = useState(false);
  const [capturedPhoto, setCapturedPhoto] = useState<string | null>(null);
  const [processingStage, setProcessingStage] = useState<string | null>(null);
  const [voiceText, setVoiceText] = useState("");
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    addHabit(title, description, category);
    setTitle("");
    setDescription("");
    setShowAddForm(false);
  };

  const filteredHabits = habits.filter(h => {
    if (activeFilter === "all") return true;
    return h.category === activeFilter;
  });

  const categoryMetas = {
    health: { label: "Strength / Health", color: "text-red-400 border-red-500 bg-red-500/10", icon: "favorite" },
    mind: { label: "Focus / Meditation", color: "text-purple-400 border-purple-500 bg-purple-500/10", icon: "psychology" },
    school: { label: "Intelligence / Studies", color: "text-amber-400 border-amber-500 bg-amber-500/10", icon: "menu_book" },
    skills: { label: "Talent / Crafts", color: "text-emerald-400 border-emerald-500 bg-emerald-500/10", icon: "swords" }
  };

  const totalCompletedToday = habits.filter(h => h.isCompletedToday).length;

  // Camera Simulation Helper
  const handleCaptureSnapshot = () => {
    setIsCapturing(true);
    setProcessingStage("Calibrating optical lens matrix...");
    setTimeout(() => {
      setProcessingStage("Decoding lightwave spectrum contours...");
      setTimeout(() => {
        setIsCapturing(false);
        // Photorealistic fantasy blue-hued wireframe mock photo
        setCapturedPhoto("https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=400&auto=format&fit=crop");
        setProcessingStage(null);
      }, 1000);
    }, 1000);
  };

  // Drag & drop handlers
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setCapturedPhoto(URL.createObjectURL(e.dataTransfer.files[0]));
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setCapturedPhoto(URL.createObjectURL(e.target.files[0]));
    }
  };

  // Voice Simulation Helper
  const handleToggleVoiceRecord = () => {
    if (isRecording) {
      setIsRecording(false);
      setProcessingStage("Demultiplexing phoneme frequencies...");
      setTimeout(() => {
        setProcessingStage("Extracting semantic intent...");
        setTimeout(() => {
          setVoiceText(`"I have successfully completed my daily quest to ${verifyingHabit?.title}. I study with high focus!"`);
          setProcessingStage(null);
        }, 1000);
      }, 1000);
    } else {
      setIsRecording(true);
      setVoiceText("");
    }
  };

  // Submit Verification to Astra the Celestial Spirit
  const handleVerifySubmission = async () => {
    if (!verifyingHabit) return;

    setProcessingStage("Summoning celestial evaluation...");
    
    // Call Astra via context chat endpoint for real validation text
    const questDesc = verifyingHabit.title + " - " + verifyingHabit.description;
    const voiceSpoke = voiceText ? `My verbal testimony: ${voiceText}.` : "I provided photographic evidence.";
    const queryStr = `I have completed the quest "${questDesc}". ${voiceSpoke} Verify this task and grant your blessing.`;
    
    try {
      await speakToSpirit(queryStr);
    } catch (e) {
      console.warn("AI Speak endpoint error, using localized spirit response");
    }

    setProcessingStage("Fusing verified karma with Prince's core stats...");
    setTimeout(() => {
      // Mark habit completed in game context
      completeHabit(verifyingHabit.id);
      
      // Cleanup States
      setProcessingStage(null);
      setVerifyingHabit(null);
      setCapturedPhoto(null);
      setVoiceText("");
      setVerificationMode(null);
    }, 1500);
  };

  return (
    <div className="space-y-6 pb-12 animate-fade-in w-full max-w-lg lg:max-w-4xl mx-auto">
      
      {/* 🔮 INTERACTIVE DYNAMIC VERIFICATION OVERLAY SCREEN */}
      {verifyingHabit && (
        <div id="ai-verification-portal" className="fixed inset-0 z-50 bg-[#090712]/95 flex flex-col justify-center items-center p-4 overflow-y-auto backdrop-blur-md animate-fade-in">
          <div className="w-full max-w-sm glass-panel rounded-2xl p-6 border border-secondary-gold/30 space-y-5 bg-[#120e23] shadow-2xl relative text-center">
            
            <button 
              onClick={() => {
                setVerifyingHabit(null);
                setCapturedPhoto(null);
                setVoiceText("");
                setVerificationMode(null);
                setProcessingStage(null);
              }}
              className="absolute top-4 right-4 text-slate-400 hover:text-secondary-gold cursor-pointer"
            >
              <span className="material-symbols-outlined text-xl">close</span>
            </button>

            <div className="space-y-1">
              <span className="font-rune text-[8px] text-yellow-500 tracking-widest uppercase font-extrabold bg-yellow-500/10 px-3 py-1 rounded-full border border-yellow-500/25 inline-block">
                ASTRA VERIFICATION SYSTEM
              </span>
              <h3 className="font-serif italic text-xl font-bold text-white mt-2">Aura Verification Portal</h3>
              <p className="font-sans text-xs text-slate-400">
                Provide proof of completion for the daily quest:
              </p>
              <div className="bg-black/35 rounded-xl p-3 border border-white/5 mt-1 text-left">
                <h4 className="font-serif text-sm font-bold text-secondary-gold">{verifyingHabit.title}</h4>
                <p className="font-sans text-[11px] text-slate-400 mt-0.5 leading-snug">{verifyingHabit.description}</p>
              </div>
            </div>

            {/* Stage Selector if no mode selected */}
            {!verificationMode && !processingStage && (
              <div className="grid grid-cols-2 gap-4 pt-3">
                <button
                  type="button"
                  onClick={() => setVerificationMode("camera")}
                  className="flex flex-col items-center justify-center p-4 rounded-xl border border-secondary-gold/20 hover:border-secondary-gold bg-[#191530] hover:bg-yellow-500/5 active:scale-95 transition-all text-slate-200 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-3xl text-secondary-gold mb-2">photo_camera</span>
                  <span className="font-rune text-[10px] font-bold uppercase tracking-wider">Camera Aura snapshot</span>
                </button>

                <button
                  type="button"
                  onClick={() => setVerificationMode("voice")}
                  className="flex flex-col items-center justify-center p-4 rounded-xl border border-[#818cf8]/20 hover:border-[#818cf8] bg-[#191530] hover:bg-indigo-500/5 active:scale-95 transition-all text-slate-200 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-3xl text-[#818cf8] mb-2">mic</span>
                  <span className="font-rune text-[10px] font-bold uppercase tracking-wider">Astral Voice spell</span>
                </button>
              </div>
            )}

            {/* CAMERA SNAPSHOT PANEL */}
            {verificationMode === "camera" && !processingStage && (
              <div className="space-y-4 pt-2">
                <div 
                  className={`w-full h-44 rounded-xl border border-dashed relative overflow-hidden flex flex-col items-center justify-center bg-black/45 ${
                    dragActive ? "border-secondary-gold bg-yellow-500/5" : "border-white/10"
                  }`}
                  onDragEnter={handleDrag}
                  onDragOver={handleDrag}
                  onDragLeave={handleDrag}
                  onDrop={handleDrop}
                >
                  {capturedPhoto ? (
                    <img src={capturedPhoto} alt="Snapshot Aura spectrum output" className="w-full h-full object-cover rounded-xl" />
                  ) : isCapturing ? (
                    <div className="flex flex-col items-center gap-3 animate-pulse">
                      <span className="material-symbols-outlined text-4xl text-secondary-gold animate-spin">concentric_circles</span>
                      <span className="font-rune text-[9px] uppercase text-secondary-gold">{processingStage || "Aligning focus..."}</span>
                    </div>
                  ) : (
                    <div className="text-center p-4 space-y-2">
                      <span className="material-symbols-outlined text-3xl text-slate-500 animate-pulse">camera_enhance</span>
                      <p className="font-sans text-[11px] text-slate-400">Align camera sensor or drag proof image here</p>
                      <button 
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="px-3 py-1 bg-white/5 border border-white/10 text-slate-300 rounded-lg text-[9px] font-rune uppercase hover:border-secondary-gold transition-colors cursor-pointer"
                      >
                        Browse File
                      </button>
                    </div>
                  )}

                  <input 
                    type="file" 
                    ref={fileInputRef} 
                    className="hidden" 
                    accept="image/*" 
                    onChange={handleFileSelect} 
                  />
                </div>

                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setVerificationMode(null);
                      setCapturedPhoto(null);
                    }}
                    className="flex-1 h-10 border border-white/10 rounded-xl font-rune text-[10px] uppercase text-slate-400 cursor-pointer hover:border-white/20"
                  >
                    Back
                  </button>
                  <button
                    type="button"
                    onClick={handleCaptureSnapshot}
                    disabled={isCapturing}
                    className="flex-1 h-10 bg-slate-800 hover:bg-slate-700 text-white rounded-xl font-rune text-[10px] uppercase font-bold tracking-wider cursor-pointer"
                  >
                    {capturedPhoto ? "Retake" : "Take Snapshot"}
                  </button>
                </div>
              </div>
            )}

            {/* VOICE VERIFICATION PANEL */}
            {verificationMode === "voice" && !processingStage && (
              <div className="space-y-4 pt-2">
                <div className="w-full h-32 rounded-xl bg-black/45 flex flex-col justify-center items-center p-4 relative border border-white/5 overflow-hidden">
                  {isRecording ? (
                    <div className="space-y-2 flex flex-col items-center">
                      {/* Flowing animated custom equalizer lines */}
                      <div className="flex gap-1 items-end h-8">
                        <span className="w-1 bg-[#818cf8] rounded-full animate-bounce h-5" style={{ animationDelay: "0.1s" }}></span>
                        <span className="w-1 bg-purple-500 rounded-full animate-bounce h-8" style={{ animationDelay: "0.3s" }}></span>
                        <span className="w-1 bg-pink-500 rounded-full animate-bounce h-3" style={{ animationDelay: "0.2s" }}></span>
                        <span className="w-1 bg-[#818cf8] rounded-full animate-bounce h-7" style={{ animationDelay: "0.4s" }}></span>
                        <span className="w-1 bg-purple-500 rounded-full animate-bounce h-4" style={{ animationDelay: "0.15s" }}></span>
                      </div>
                      <span className="font-rune text-[8px] text-[#818cf8] uppercase tracking-widest animate-pulse font-bold">RESONATING VOICE AURAS... Click to halt</span>
                    </div>
                  ) : voiceText ? (
                    <div className="text-left w-full h-full overflow-y-auto text-slate-300 font-serif italic text-xs leading-relaxed p-1">
                      {voiceText}
                    </div>
                  ) : (
                    <div className="text-center p-3">
                      <span className="material-symbols-outlined text-3xl text-slate-500 mb-1">hearing</span>
                      <p className="font-sans text-[10px] text-slate-400">Rune recorders prefilled. Recount your success details aloud.</p>
                    </div>
                  )}
                </div>

                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setVerificationMode(null);
                      setVoiceText("");
                    }}
                    className="flex-1 h-10 border border-white/10 rounded-xl font-rune text-[10px] uppercase text-slate-400 cursor-pointer text-center"
                  >
                    Back
                  </button>
                  <button
                    type="button"
                    onClick={handleToggleVoiceRecord}
                    className={`flex-1 h-10 rounded-xl font-rune text-[10px] uppercase font-bold tracking-wider cursor-pointer ${
                      isRecording ? "bg-red-600 hover:bg-red-500 text-white" : "bg-indigo-600 hover:bg-indigo-500 text-slate-100"
                    }`}
                  >
                    {isRecording ? "🔴 STOP RECORD" : voiceText ? "RE-RECORD" : "🎤 RECORD VERDICT"}
                  </button>
                </div>
              </div>
            )}

            {/* PROCESSING & EVALUATING LOADER OVERLAY */}
            {processingStage && (
              <div className="flex flex-col items-center py-6 space-y-4 animate-fade-in">
                <div className="relative w-14 h-14 flex items-center justify-center">
                  <div className="absolute w-full h-full rounded-full border-2 border-t-secondary-gold border-r-transparent border-b-transparent border-l-transparent animate-spin"></div>
                  <span className="material-symbols-outlined text-2xl text-secondary-gold font-bold animate-pulse">auto_awesome</span>
                </div>
                <div className="space-y-1">
                  <p className="font-rune text-[10px] uppercase text-secondary-gold tracking-widest leading-loose font-bold">{processingStage}</p>
                  <p className="font-sans text-[9px] text-slate-500 italic">Reading deep mana layers on high network servers...</p>
                </div>
              </div>
            )}

            {/* SUBMIT FINAL SYSTEM VERDICT */}
            {(capturedPhoto || voiceText) && !processingStage && (
              <div className="pt-2">
                <button
                  type="button"
                  onClick={handleVerifySubmission}
                  className="w-full h-11 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-rune text-xs font-black uppercase tracking-widest rounded-xl shadow-[0_0_15px_rgba(16,185,129,0.3)] cursor-pointer"
                >
                  🔮 SUBMIT TO CELESTIAL SPIRIT (ASTRA)
                </button>
              </div>
            )}

          </div>
        </div>
      )}

      {/* Sanctum Study / Archive Ambient Banner */}
      <div className="relative h-32 rounded-2xl overflow-hidden border border-white/10 shadow-lg group">
        <img 
          src="https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&w=800&q=80" 
          alt="Sanctum Study Academy Archive Room" 
          className="w-full h-full object-cover brightness-[0.7] group-hover:scale-105 transition-transform duration-[4000ms]"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent"></div>
        <div className="absolute bottom-3.5 left-4 text-left">
          <span className="font-rune text-[8px] text-secondary-gold tracking-widest uppercase block animate-pulse">SACRED QUEST SCROLLS</span>
          <h2 className="font-serif italic text-lg font-black text-white leading-none">The Great Archival Sanctum</h2>
        </div>
      </div>

      {/* Scroll Title Header */}
      <section className="text-center space-y-2 mb-2">
        <h2 className="font-serif text-2xl text-secondary-gold tracking-widest uppercase">Chronicle of Habitudes</h2>
        <p className="font-sans text-[10px] text-slate-400 max-w-sm mx-auto leading-relaxed">
          Commitments declared in the scroll become magical attributes. Complete them under Astra's absolute surveillance!
        </p>
      </section>

      {/* Completion Scoreboard */}
      <div className="glass-panel rounded-2xl p-4 border border-secondary-gold/10 flex justify-between items-center bg-gradient-to-r from-slate-950 to-[#221c38]/25 shadow-inner">
        <div>
          <span className="font-rune text-[8px] text-slate-500 uppercase">Daily Manifest Progress</span>
          <div className="text-xl font-serif text-secondary-gold font-black">{totalCompletedToday} / {habits.length} Completed</div>
        </div>
        <div className="text-right">
          <span className="font-rune text-[8px] text-slate-500 uppercase">Daily Victory Rate</span>
          <div className="text-xl font-serif text-emerald-glow font-black">
            {habits.length ? Math.round((totalCompletedToday / habits.length) * 100) : 0}%
          </div>
        </div>
      </div>

      {/* Adding Quest Toggle */}
      {!showAddForm ? (
        <button 
          onClick={() => setShowAddForm(true)}
          className="w-full h-11 rounded-xl bg-gradient-to-r from-secondary-gold to-dark-gold text-surface font-rune text-[10px] font-bold tracking-widest uppercase shadow-[0_4px_15px_rgba(236,192,119,0.25)] active:scale-95 transition-transform flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <span className="material-symbols-outlined text-sm font-bold">add</span> Declares New Quest
        </button>
      ) : (
        <form onSubmit={handleSubmit} className="glass-panel rounded-xl p-5 border border-secondary-gold/20 space-y-3 bg-[#130f25] shadow-lg">
          <h3 className="font-serif text-base font-bold text-secondary-gold border-b border-white/5 pb-1.5 flex justify-between items-center">
            <span>Write New Quest Script</span>
            <button type="button" onClick={() => setShowAddForm(false)} className="text-slate-400 hover:text-white">
              <span className="material-symbols-outlined text-sm">close</span>
            </button>
          </h3>
          
          <div className="space-y-1 text-left">
            <label className="font-rune text-[8px] text-slate-400 block uppercase tracking-wider">Quest Heading / Title</label>
            <input 
              type="text" 
              placeholder="e.g. Code study 45 min" 
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              className="w-full bg-[#1b1732] border border-white/5 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-secondary-gold"
            />
          </div>

          <div className="space-y-1 text-left">
            <label className="font-rune text-[8px] text-slate-400 block uppercase tracking-wider">Scroll / Quest Description</label>
            <textarea 
              placeholder="Fulfill thy daily vows to complete this quest..." 
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full bg-[#1b1732] border border-white/5 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-secondary-gold h-16 resize-none"
            />
          </div>

          <div className="space-y-1 text-left">
            <label className="font-rune text-[8px] text-slate-400 block uppercase tracking-wider">Stat Alignment Realm</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as HabitCategory)}
              className="w-full bg-[#1b1732] border border-white/5 rounded-lg p-2 text-xs text-white focus:outline-none focus:border-secondary-gold"
            >
              <option value="health">⚔️ Health (Improves Strength Attribute)</option>
              <option value="mind">🛡️ Mind (Improves Focus Attribute)</option>
              <option value="school">☄️ School (Improves Intelligence Attribute)</option>
              <option value="skills">👑 Skills (Improves Talent Attribute)</option>
            </select>
          </div>

          <div className="flex gap-3 pt-1">
            <button 
              type="button" 
              onClick={() => setShowAddForm(false)}
              className="flex-1 h-9 border border-white/5 rounded-lg font-rune text-[9px] text-slate-400 uppercase hover:border-slate-500 cursor-pointer"
            >
              Cancel
            </button>
            <button 
              type="submit" 
              className="flex-1 h-9 bg-secondary-gold hover:bg-dark-gold text-surface font-rune font-bold text-center uppercase tracking-widest rounded-lg cursor-pointer"
            >
              Engrave Quest
            </button>
          </div>
        </form>
      )}

      {/* Filter Tabs Row */}
      <div className="flex gap-1 overflow-x-auto pb-1.5 no-scrollbar border-b border-white/5 select-none w-full">
        {(["all", "health", "mind", "school", "skills"] as const).map((tab) => {
          const isActive = activeFilter === tab;
          return (
            <button
              key={tab}
              onClick={() => setActiveFilter(tab)}
              className={`px-3 py-1 rounded-full font-rune text-[9px] uppercase tracking-wider transition-all border shrink-0 cursor-pointer ${
                isActive 
                  ? "bg-secondary-gold border-secondary-gold text-surface font-bold shadow-[0_2px_8px_rgba(236,192,119,0.3)]" 
                  : "bg-[#0e0c18] border-white/5 text-slate-400 hover:border-white/10"
              }`}
            >
              {tab === "all" ? "All" : tab}
            </button>
          );
        })}
      </div>

      {/* Habits List Container */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
        {filteredHabits.map((habit) => {
          const meta = categoryMetas[habit.category];
          return (
            <div 
              key={habit.id}
              className={`glass-panel rounded-xl p-4 border-l-4 transition-all relative ${
                habit.isCompletedToday 
                  ? "opacity-50 bg-[#0b0814]/40 border-l-secondary-gold/50" 
                  : "bg-[#110e21] hover:bg-[#141028] border-l-secondary-gold/20"
              }`}
            >
              {/* Category tag */}
              <div className="flex justify-between items-center mb-2">
                <span className={`flex items-center gap-1 font-rune text-[8px] tracking-wider uppercase border border-current px-1.5 py-0.2 rounded-md ${meta.color}`}>
                  <span className="material-symbols-outlined text-[10px]">{meta.icon}</span>
                  {meta.label}
                </span>

                <div className="flex items-center gap-1.5">
                  <span className="font-rune text-[8px] text-emerald-glow bg-emerald-glow/5 border border-emerald-glow/10 px-1.5 py-0.2 rounded-full flex items-center gap-0.5">
                    <span className="material-symbols-outlined text-[9px]" style={{ fontVariationSettings: "'FILL' 1" }}>local_fire_department</span>
                    Streak: {habit.streak}
                  </span>
                  
                  <button 
                    onClick={() => deleteHabit(habit.id)}
                    className="p-1 text-slate-500 hover:text-health-red transition-colors cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-sm">delete</span>
                  </button>
                </div>
              </div>

              {/* Habit Info Content */}
              <div className="text-left">
                <h4 className={`font-serif text-[15px] font-black text-white leading-tight ${habit.isCompletedToday ? "line-through text-slate-500" : ""}`}>
                  {habit.title}
                </h4>
                <p className="font-sans text-[11px] text-slate-400 mt-0.5 mb-3 leading-snug">
                  {habit.description}
                </p>
              </div>

              {/* Bottom Rewards & Logging Action */}
              <div className="flex justify-between items-center pt-2 border-t border-white/[0.03]">
                <div className="flex gap-2.5 font-rune text-[8px] text-secondary-gold/60 uppercase font-bold">
                  <span>+{habit.xpReward} XP</span>
                  <span>+{habit.coinsReward} Gold</span>
                </div>

                <button
                  onClick={() => setVerifyingHabit(habit)}
                  disabled={habit.isCompletedToday}
                  className={`px-3.5 py-1.5 rounded-lg font-rune text-[9px] font-bold uppercase tracking-wider transition-all flex items-center gap-0.5 cursor-pointer bg-[#1b1732] border ${
                    habit.isCompletedToday 
                      ? "border-secondary-gold/20 text-secondary-gold" 
                      : "border-white/5 hover:border-secondary-gold/40 hover:text-secondary-gold active:scale-95"
                  }`}
                >
                  <span className="material-symbols-outlined text-xs">
                    {habit.isCompletedToday ? "check" : "bolt"}
                  </span>
                  {habit.isCompletedToday ? "ARCHIVED" : "COMPLETE"}
                </button>
              </div>
            </div>
          );
        })}

        {filteredHabits.length === 0 && (
          <div className="text-center py-10 glass-panel rounded-xl border-dashed border-white/5 bg-slate-950/20 space-y-1.5">
            <span className="material-symbols-outlined text-3xl text-slate-600">task_alt</span>
            <p className="font-sans text-xs text-slate-500 italic">Clear skies! No active quests matching the selection filter.</p>
          </div>
        )}
      </div>
    </div>
  );
}
