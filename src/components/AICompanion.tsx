import { useState, useRef, useEffect } from "react";
import { useGame } from "../context/GameContext";

export default function AICompanion() {
  const { spiritMessages, speakToSpirit, isAiLoading } = useGame();
  const [inputText, setInputText] = useState("");
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll to latest dialog notes
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [spiritMessages]);

  const handleSend = () => {
    if (inputText.trim() === "" || isAiLoading) return;
    speakToSpirit(inputText);
    setInputText("");
  };

  const presetQueries = [
    { label: "📜 Suggest Quests", text: "Suggest 3 fantasy RPG daily quests tailored to physical health and code studies today!" },
    { label: "⚔️ Combat Tactics", text: "My Prince wants combat advice! How should I prepare my Strength and Intelligence to defeat the Shadow King?" },
    { label: "🔮 Motivate Streak", text: "I missed my Zen focus exercises yesterday. Encourage Prince Lucien to restart his mindfulness routine." }
  ];

  return (
    <div className="space-y-6 pb-12 animate-fade-in max-w-lg mx-auto flex flex-col h-[calc(100vh-180px)]">
      
      {/* Orb Presence Animation Header */}
      <section className="flex flex-col items-center py-2 shrink-0">
        <div className="relative w-28 h-28 flex items-center justify-center">
          {/* Pulsing Aura Orb */}
          <div className="absolute w-24 h-24 rounded-full bg-mana-blue/20 animate-pulse-slow blur-xl"></div>
          <div className="absolute w-16 h-16 rounded-full bg-gradient-to-r from-mana-blue via-[#b010ff] to-secondary-gold animate-spin-slow opacity-80 blur-md"></div>
          <div className="w-10 h-10 rounded-full bg-surface border-2 border-secondary-gold flex items-center justify-center relative z-10 shadow-[0_0_15px_rgba(236,192,119,0.5)]">
            <span className="material-symbols-outlined text-middle text-xl text-secondary-gold font-bold">auto_awesome</span>
          </div>
        </div>
        <h3 className="font-serif text-xl font-bold text-center text-secondary-gold mt-2">Astra the Celestial Spirit</h3>
        <p className="font-rune text-[9px] text-[#cca9ef] uppercase tracking-widest">Active Spiritual Guide</p>
      </section>

      {/* Conversations Stream Panel */}
      <div className="flex-1 glass-panel rounded-2xl p-5 overflow-y-auto space-y-4 border border-outline-variant/15 flex flex-col justify-between">
        
        <div className="space-y-4 max-h-[380px] overflow-y-auto pr-1">
          {spiritMessages.slice().reverse().map((msg) => {
            const isSpirit = msg.sender === "spirit";
            return (
              <div 
                key={msg.id}
                className={`flex gap-3 max-w-[85%] ${isSpirit ? 'mr-auto items-start' : 'ml-auto flex-row-reverse items-end'}`}
              >
                {/* Micro avatar */}
                <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 border ${
                  isSpirit 
                    ? 'border-secondary-gold bg-secondary-gold/10' 
                    : 'border-mana-blue bg-mana-blue/10'
                }`}>
                  <span className="material-symbols-outlined text-sm">
                    {isSpirit ? 'auto_awesome' : 'person_outline'}
                  </span>
                </div>

                {/* Speech Bubble */}
                <div className={`p-4 rounded-2xl leading-relaxed text-sm ${
                  isSpirit 
                    ? 'bg-[#181522] border border-outline-variant/10 text-on-surface rounded-tl-none' 
                    : 'bg-secondary-gold/10 border border-secondary-gold/20 text-on-surface rounded-br-none'
                }`}>
                  <p className={isSpirit ? "font-serif italic text-on-surface/95" : "font-sans text-on-surface/90"}>
                    {msg.text}
                  </p>
                  <span className="text-[8px] font-rune tracking-tighter text-on-surface-variant/40 block mt-2 text-right uppercase">
                    {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              </div>
            );
          })}

          {isAiLoading && (
            <div className="flex gap-3 max-w-[85%] mr-auto items-start animate-pulse">
              <div className="w-8 h-8 rounded-full flex items-center justify-center border border-secondary-gold/35 bg-secondary-gold/10">
                <span className="material-symbols-outlined text-sm font-bold text-secondary-gold">auto_awesome</span>
              </div>
              <div className="bg-[#181522] p-3 rounded-2xl rounded-tl-none border border-outline-variant/20">
                <div className="flex gap-1.5 items-center py-1">
                  <span className="w-2 h-2 rounded-full bg-secondary-gold animate-bounce"></span>
                  <span className="w-2 h-2 rounded-full bg-secondary-gold animate-bounce" style={{ animationDelay: "0.2s" }}></span>
                  <span className="w-2 h-2 rounded-full bg-secondary-gold animate-bounce" style={{ animationDelay: "0.4s" }}></span>
                </div>
              </div>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>

        {/* Preset prompts chips */}
        <div className="border-t border-outline-variant/10 pt-4 space-y-2 mt-4 shrink-0">
          <p className="font-rune text-[8px] text-on-surface-variant/40 uppercase tracking-widest">Whisper a pre-aligned command:</p>
          <div className="flex flex-wrap gap-2">
            {presetQueries.map((prev, idx) => (
              <button
                key={idx}
                onClick={() => speakToSpirit(prev.text)}
                disabled={isAiLoading}
                className="px-2.5 py-1.5 rounded-lg border border-[#c0c1ff]/15 hover:border-secondary-gold/50 bg-[#16131f] text-on-surface-variant hover:text-secondary-gold font-rune text-[10px] uppercase transition-all duration-300 disabled:opacity-40"
              >
                {prev.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Footer Text entry block */}
      <section className="flex gap-2 p-2 glass-panel rounded-2xl border border-secondary-gold/25 bg-[#14121c] shrink-0 z-10">
        <input 
          type="text" 
          placeholder="Speak to Astra, wise Prince Lucien..."
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
          className="flex-1 bg-transparent text-sm text-on-surface placeholder:text-on-surface-variant/40 outline-none border-none focus:ring-0 px-2"
        />

        <button 
          onClick={handleSend}
          disabled={isAiLoading || inputText.trim() === ""}
          className="w-10 h-10 rounded-xl bg-gradient-to-br from-secondary-gold to-dark-gold text-surface flex items-center justify-center hover:scale-105 active:scale-95 transition-all disabled:opacity-40 shadow-[0_0_12px_rgba(236,192,119,0.3)] shrink-0"
        >
          <span className="material-symbols-outlined font-bold">send</span>
        </button>
      </section>
    </div>
  );
}
