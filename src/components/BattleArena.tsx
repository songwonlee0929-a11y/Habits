import { useGame } from "../context/GameContext";

export default function BattleArena() {
  const { 
    character, 
    activeEnemy, 
    battleState, 
    executePlayerAction, 
    setActiveTab,
    exitBattle,
    revivePlayer
  } = useGame();

  if (!character) return null;

  // Handle case where no conflict is active
  if (!activeEnemy) {
    return (
      <div className="max-w-md mx-auto py-12 px-4 text-center space-y-6 animate-fade-in">
        <div className="inline-flex items-center justify-center w-24 h-24 rounded-full border border-dashed border-secondary-gold/30 bg-[#161223]/80 shadow-[0_0_20px_rgba(234,179,8,0.05)]">
          <span className="material-symbols-outlined text-5xl text-yellow-500 animate-pulse-slow">swords</span>
        </div>
        
        <h3 className="font-serif text-2xl text-secondary-gold font-bold uppercase tracking-widest">Arena Gates Locked</h3>
        <p className="font-sans text-xs text-slate-400 max-w-sm mx-auto leading-relaxed">
          Prince Lucien is currently resting in his celestial chambers. Steer into the **Journey Map** to explore and challenge aggressive guardians, or completed tasks in the **Chronicle** to summon enemies!
        </p>

        <button 
          onClick={() => setActiveTab("journey")}
          className="px-6 py-3 rounded-xl bg-gradient-to-r from-yellow-500 to-amber-600 text-slate-950 font-rune text-xs font-black uppercase tracking-widest hover:brightness-110 shadow-[0_0_15px_rgba(234,179,8,0.25)] active:scale-95 transition-all cursor-pointer"
        >
          Open Journey Map 🗺️
        </button>
      </div>
    );
  }

  // Calculate battle status percentages
  const enemyHpPercentage = Math.max(0, Math.round((activeEnemy.hp / activeEnemy.maxHp) * 100));
  const playerHpPercentage = Math.max(0, Math.round((battleState.playerHp / battleState.playerMaxHp) * 100));
  const playerManaPercentage = Math.max(0, Math.round((battleState.playerMana / battleState.playerMaxMana) * 100));

  // Determine Knight title and avatar based on Level
  const getEvolutionTitle = (lvl: number) => {
    if (lvl >= 10) return "Master Shadow Knight";
    if (lvl >= 5) return "Warrior Knight Prince";
    if (lvl === 3) return "Obsidian Crusader";
    if (lvl === 2) return "Desert Pathfinder";
    return "Enchanted Novice";
  };

  const getEvolutionAvatar = (lvl: number) => {
    if (lvl >= 10) {
      return "https://lh3.googleusercontent.com/aida-public/AB6AXuC6uSVt38chedY2BBIbStTzLAl_u9CxwdmMZffmxHxduXAjnXKcz1OMvj-ktPA-fwarnFUWaHF3L5n1vIZNOzlHfTrqP0m7yxwyyO-Dw-LIZX0YYEuBxw3pa38Y6av0EG1Jskfkct3Bn1Zk35waSfreayh4sIt9Mh_8FFyv0AfTk-G5d2hMewHVXPX90bxhCJDNf6loFT1K_DbmswY9u4x0N5URMDAVRvCDmVq9t2DvWxWoIId64qwX-NUH2F4WOgvjUC3Cs-cUFgTN";
    }
    if (lvl >= 5) {
      return "https://lh3.googleusercontent.com/aida-public/AB6AXuAP3iXMN6bN4nriQrOkz2kiLlw9CbQHBMie3DwtpBA9DkFNykimXfA2pQm4FXkxjsvk59bl3-mTVmQHuFr3vHn7Uh78uqIYV9Km77UEEXZAzeQdEz3taivxzrDyIL-J9NSxlsnZufMrMcmYMTRhDQ6_tISAbxcZp7WlxDQI05-cB4C9MQEsyHeDIYrVo41oPzwFU-dXxl5j6A81t9Xtw_8NiUP6WE-rnr5reOmSCzicRqavEi0EnUhBbMcUfyzvBBLYk4Qz8gbxUTre";
    }
    if (lvl === 3) {
      return "https://images.unsplash.com/photo-1620121692029-d088224ddc74?auto=format&fit=crop&w=300&q=80"; // Fiery deep core glowing armor
    }
    if (lvl === 2) {
      return "https://images.unsplash.com/photo-1605462863863-10d9e47e15ee?auto=format&fit=crop&w=300&q=80"; // Desert/ruins golden noble
    }
    return "https://res-console.cloudinary.com/dxfevpvfh/thumbnails/transform/v1/image/upload/Y19maWxsLGhfMjAwLHdfMjAw/v1/U2NyZWVuc2hvdF8yMDI2LTA1LTIyX2F0XzEuMDEuNDNfUE1fbmRhMGlv/template_primary";
  };

  const getLevelColorGlow = (lvl: number) => {
    if (lvl >= 10) return "border-purple-500 shadow-[0_0_20px_rgba(168,85,247,0.4)]";
    if (lvl >= 5) return "border-sky-500 shadow-[0_0_15px_rgba(14,165,233,0.3)]";
    if (lvl === 3) return "border-red-500 shadow-[0_0_15px_rgba(239,68,68,0.3)]";
    if (lvl === 2) return "border-amber-500 shadow-[0_0_12px_rgba(245,158,11,0.25)]";
    return "border-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.2)]";
  };

  const isPlayerDead = battleState.playerHp <= 0 || battleState.phase === "defeat";
  const isEnemyDead = activeEnemy.hp <= 0 || battleState.phase === "victory";

  return (
    <div id="battle-view-container" className="space-y-6 pb-12 animate-fade-in w-full max-w-lg lg:max-w-4xl mx-auto text-slate-200">
      
      {/* 🏰 LANDSCAPE MAP ARENA HEADPAPER PANEL */}
      <div className="relative h-28 rounded-2xl overflow-hidden border border-white/10 shadow-lg group shrink-0">
        <img 
          src="https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=800&auto=format&fit=crop" 
          alt="Ancient Coliseum Realm of Combat" 
          className="w-full h-full object-cover brightness-[0.45] group-hover:scale-105 transition-transform duration-[5000ms]"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent"></div>
        <div className="absolute bottom-3 left-4 text-left">
          <span className="font-rune text-[8px] text-red-500 tracking-widest uppercase block animate-pulse">Dangerous Domain of Strife</span>
          <h2 className="font-serif italic text-lg font-black text-white leading-none">The Coliseum of Sanctum</h2>
        </div>
        <div className="absolute top-3 right-4 bg-red-950/40 border border-red-500/35 px-2 py-0.5 rounded-md">
          <span className="font-rune text-[8px] uppercase tracking-widest text-red-400">ACTIVE combat</span>
        </div>
      </div>

      {/* ⚔️ VISUAL FACE-OFF CONTAINER */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        
        {/* PLAYER CARD */}
        <div className={`glass-panel p-4 rounded-2xl border transition-all duration-300 relative overflow-hidden flex flex-col items-center text-center ${
          isPlayerDead ? "bg-red-950/10 border-red-900/40 opacity-70 scale-98" : "bg-gradient-to-b from-[#110c22] to-[#0a0715] border-white/10"
        }`}>
          {isPlayerDead && (
            <div className="absolute inset-0 bg-red-950/20 mix-blend-color z-10 pointer-events-none"></div>
          )}
          <div className="absolute top-2 left-3 font-rune text-[8px] text-slate-500">CHAMPION OF THE REALM</div>
          
          {/* Champion Avatar Frame */}
          <div className="mt-4 relative">
            <div className={`w-24 h-24 rounded-full overflow-hidden border-2 p-1 bg-slate-950 transition-all duration-500 ${getLevelColorGlow(character.level)} ${isPlayerDead ? "grayscale rotate-12 bg-red-950/30 border-red-700/50" : ""}`}>
              <img 
                src={getEvolutionAvatar(character.level)} 
                alt={character.name} 
                className="w-full h-full object-cover rounded-full bg-[#120a1c]"
                referrerPolicy="no-referrer"
              />
            </div>
            {isPlayerDead && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/60 rounded-full animate-pulse">
                <span className="material-symbols-outlined text-4xl text-red-500">skull</span>
              </div>
            )}
            <div className="absolute -bottom-1 right-1 bg-yellow-500 text-slate-950 font-black text-[10px] font-rune w-6 h-6 rounded-full border border-slate-950 flex items-center justify-center">
              L{character.level}
            </div>
          </div>

          <div className="mt-3 space-y-1">
            <h4 className="font-serif text-lg font-black text-white">{character.name}</h4>
            <span className="font-rune text-[9px] bg-yellow-500/10 border border-yellow-500/25 text-yellow-500 px-2 py-0.5 rounded-md font-bold uppercase block w-max mx-auto">
              {getEvolutionTitle(character.level)}
            </span>
          </div>

          {/* Player HP and MP Indicators */}
          <div className="w-full mt-4 space-y-2.5">
            <div className="space-y-1">
              <div className="flex justify-between items-center text-[10px] font-rune px-1">
                <span className="text-slate-400 flex items-center gap-1"><span className="material-symbols-outlined text-[11px] text-red-500">heart_broken</span> HEALTH POOL</span>
                <span className="text-red-400 font-bold font-mono">{battleState.playerHp} / {battleState.playerMaxHp}</span>
              </div>
              <div className="h-2.5 w-full bg-black/60 rounded-full p-0.5 border border-white/5 overflow-hidden">
                <div 
                  className={`h-full rounded-full transition-all duration-300 ${
                    playerHpPercentage < 30 
                      ? "bg-red-500 animate-pulse shadow-[0_0_8px_rgba(239,68,68,0.6)]" 
                      : "bg-gradient-to-r from-red-600 to-red-400"
                  }`}
                  style={{ width: `${playerHpPercentage}%` }}
                ></div>
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between items-center text-[10px] font-rune px-1">
                <span className="text-slate-400 flex items-center gap-1"><span className="material-symbols-outlined text-[11px] text-sky-400">electric_bolt</span> SPELL ENERGY (MANA)</span>
                <span className="text-sky-400 font-bold font-mono">{battleState.playerMana} / {battleState.playerMaxMana}</span>
              </div>
              <div className="h-2.5 w-full bg-black/60 rounded-full p-0.5 border border-white/5 overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-sky-600 to-sky-400 rounded-full transition-all duration-300 shadow-[0_0_6px_rgba(56,189,248,0.2)]"
                  style={{ width: `${playerManaPercentage}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>

        {/* ENEMY CARD */}
        <div className={`glass-panel p-4 rounded-2xl border transition-all duration-300 relative overflow-hidden flex flex-col items-center text-center ${
          isEnemyDead ? "bg-emerald-950/10 border-emerald-900/40 opacity-70 scale-98" : "bg-gradient-to-b from-[#1a0f12] to-[#0d0709] border-red-500/10"
        }`}>
          {isEnemyDead && (
            <div className="absolute inset-0 bg-emerald-950/20 mix-blend-color z-10 pointer-events-none"></div>
          )}
          <div className="absolute top-2 right-3 font-rune text-[8px] text-red-400">HOSTILE THREAT TARGET</div>

          {/* Enemy Avatar Frame */}
          <div className="mt-4 relative animate-fade-in">
            <div className={`w-24 h-24 rounded-full overflow-hidden border-2 p-1 bg-slate-950 transition-all duration-500 border-red-500/40 shadow-[0_0_15px_rgba(239,68,68,0.2)] ${isEnemyDead ? "grayscale grayscale border-emerald-500/50 shadow-none scale-95" : "animate-pulse"}`}>
              <img 
                src={activeEnemy.imageUrl} 
                alt={activeEnemy.name} 
                className="w-full h-full object-cover rounded-full bg-[#120a1c]"
                referrerPolicy="no-referrer"
              />
            </div>
            {isEnemyDead && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/60 rounded-full">
                <span className="material-symbols-outlined text-4xl text-emerald-400 border border-emerald-400 rounded-full p-1 animate-ping">check</span>
              </div>
            )}
            <div className="absolute -bottom-1 left-1 bg-red-600 text-white font-black text-[8px] font-rune px-1.5 py-0.5 rounded-full border border-slate-950 flex items-center justify-center">
              BOSS
            </div>
          </div>

          <div className="mt-3 space-y-1">
            <h4 className={`font-serif text-lg font-black ${isEnemyDead ? "text-emerald-400 line-through" : "text-white"}`}>{activeEnemy.name}</h4>
            <span className="font-rune text-[9px] bg-red-950/20 border border-red-500/20 text-red-400 px-2 py-0.5 rounded-md font-bold uppercase block w-max mx-auto">
              {isEnemyDead ? "Banished & Cleared" : "Aggressive Adversary"}
            </span>
          </div>

          {/* Enemy HP Progress */}
          <div className="w-full mt-4 space-y-2.5">
            <div className="space-y-1">
              <div className="flex justify-between items-center text-[10px] font-rune px-1">
                <span className="text-slate-400 flex items-center gap-1"><span className="material-symbols-outlined text-[11px] text-red-500">heart_broken</span> ENERGY RESERVE</span>
                <span className="text-red-400 font-bold font-mono">{activeEnemy.hp} / {activeEnemy.maxHp}</span>
              </div>
              <div className="h-2.5 w-full bg-black/60 rounded-full p-0.5 border border-white/5 overflow-hidden">
                <div 
                  className={`h-full rounded-full transition-all duration-300 ${
                    isEnemyDead 
                      ? "bg-slate-700 w-0" 
                      : "bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.5)]"
                  }`}
                  style={{ width: `${enemyHpPercentage}%` }}
                ></div>
              </div>
            </div>

            {/* Combat stats loot detail */}
            <div className="flex items-center justify-center gap-4 text-[9px] font-rune text-slate-400 bg-white/[0.02] border border-white/[0.04] p-1.5 rounded-xl w-full">
              <span>Drops: <strong className="text-yellow-500 font-mono font-bold">{activeEnemy.dropCoins}g</strong></span>
              <span className="text-slate-600">|</span>
              <span>Loot XP: <strong className="text-amber-400 font-mono font-bold">+{activeEnemy.dropXp}xp</strong></span>
            </div>
          </div>
        </div>
      </section>

      {/* 📜 LIVE COMBAT SCROLL LOGS */}
      <section className="glass-panel p-4 rounded-2xl h-36 overflow-y-auto space-y-2.5 border border-white/10 font-rune text-xs relative bg-[#0c0919]/60">
        <div className="absolute top-2.5 right-2 w-max flex items-center gap-1 text-[8px] text-slate-500 uppercase tracking-widest bg-black/35 px-2 py-0.5 rounded-md">
          <span className="w-1 h-1 rounded-full bg-red-500 animate-ping"></span>
          Coliseum Chronicle
        </div>
        
        {battleState.logs.map((log: string, idx: number) => {
          const isLatest = idx === battleState.logs.length - 1;
          return (
            <div 
              key={idx} 
              className={`p-2 rounded-xl text-left border transition-all duration-500 ${
                isLatest 
                  ? 'bg-yellow-500/5 text-yellow-300 border-yellow-500/20 font-bold translate-x-1 animate-fade-in' 
                  : 'text-slate-400 bg-white/[0.01] border-transparent'
              }`}
            >
              {log}
            </div>
          );
        })}
      </section>

      {/* ⚡ COMBAT DECISION ACTION MATRIX (Shown unless Battle is resolved) */}
      {!isPlayerDead && !isEnemyDead && (
        <section className="glass-panel p-5 rounded-2xl border border-secondary-gold/15 bg-gradient-to-b from-[#110c20]/65 to-[#0b0816]/90 space-y-4">
          <h4 className="font-serif text-xs font-black text-center text-[#cca9ef] bg-white/[0.02] py-2 rounded-xl border border-white/5 tracking-widest uppercase">
            {battleState.phase === "player_turn" 
              ? "⚔️ Thy Turn! Order Prince Lucien's Striking Action ⚔️" 
              : "⏳ Directing Counter-spells... Enemy Is Attacking..."
            }
          </h4>

          <div className="grid grid-cols-2 gap-3.5">
            {/* PHYSICAL ATTACK */}
            <button
              onClick={() => executePlayerAction("attack")}
              disabled={battleState.phase !== "player_turn"}
              className="flex flex-col items-center justify-center p-3.5 rounded-xl border border-yellow-500/30 bg-[#1a1429]/90 hover:bg-yellow-500/10 hover:border-yellow-500/60 active:scale-95 transition-all text-yellow-500/90 disabled:opacity-30 disabled:pointer-events-none cursor-pointer group"
            >
              <span className="material-symbols-outlined text-4xl mb-1 group-hover:scale-110 transition-transform">swords</span>
              <span className="font-rune text-[11px] font-black uppercase tracking-wider">Broadsword Slash</span>
              <span className="text-[8px] font-sans text-slate-500 mt-0.5">Physical Strike & Hack</span>
            </button>

            {/* MAGIC SPELL */}
            <button
              onClick={() => executePlayerAction("spell")}
              disabled={battleState.phase !== "player_turn" || battleState.playerMana < 15}
              className="flex flex-col items-center justify-center p-3.5 rounded-xl border border-sky-500/30 bg-[#121731]/90 hover:bg-sky-500/10 hover:border-sky-500/60 active:scale-95 transition-all text-sky-400 disabled:opacity-30 disabled:pointer-events-none cursor-pointer group"
            >
              <span className="material-symbols-outlined text-4xl mb-1 group-hover:scale-110 transition-transform">sparkles</span>
              <span className="font-rune text-[11px] font-black uppercase tracking-wider">Lumin Spellfire</span>
              <span className="text-[8px] font-sans text-slate-500 mt-0.5">Deals Spellburst (15 MP)</span>
            </button>

            {/* BLOCK / RECOVER MANA */}
            <button
              onClick={() => executePlayerAction("defend")}
              disabled={battleState.phase !== "player_turn"}
              className="flex flex-col items-center justify-center p-3.5 rounded-xl border border-emerald-500/30 bg-[#101b23]/90 hover:bg-emerald-500/10 hover:border-emerald-500/60 active:scale-95 transition-all text-emerald-400 disabled:opacity-30 disabled:pointer-events-none cursor-pointer group"
            >
              <span className="material-symbols-outlined text-4xl mb-1 group-hover:scale-110 transition-transform">shield</span>
              <span className="font-rune text-[11px] font-black uppercase tracking-wider">Aegis Meditate</span>
              <span className="text-[8px] font-sans text-slate-500 mt-0.5">Blocks 60% Dmg + 10 MP</span>
            </button>

            {/* POTION INSTANT HEAL */}
            <button
              onClick={() => executePlayerAction("potion")}
              disabled={battleState.phase !== "player_turn" || character.coins < 15}
              className="flex flex-col items-center justify-center p-3.5 rounded-xl border border-red-500/30 bg-[#2b101c]/90 hover:bg-red-500/10 hover:border-red-500/60 active:scale-95 transition-all text-red-400 disabled:opacity-30 disabled:pointer-events-none cursor-pointer group"
            >
              <span className="material-symbols-outlined text-4xl mb-1 group-hover:scale-110 transition-transform">science</span>
              <span className="font-rune text-[11px] font-black uppercase tracking-wider">Vial of Life (-15g)</span>
              <span className="text-[8px] font-sans text-slate-500 mt-0.5">Heals 80+ HP in Combat</span>
            </button>
          </div>

          {/* Escape smoke screen trigger */}
          <button
            onClick={() => executePlayerAction("escape")}
            disabled={battleState.phase !== "player_turn"}
            className="w-full py-2.5 border border-white/5 bg-white/[0.01] hover:bg-white/5 text-slate-400 hover:text-white rounded-xl font-rune text-[10px] tracking-widest text-center uppercase transition-all active:scale-95 cursor-pointer"
          >
            🏃 Cast Smoke Retract (Escape Combat)
          </button>
        </section>
      )}

      {/* 🏆 SPECTACULAR VICTORY SCREEN OVERLAY/MODAL */}
      {isEnemyDead && (
        <section className="glass-panel p-6 rounded-2xl border-2 border-emerald-500/30 bg-gradient-to-b from-[#101c1c] via-[#091515] to-[#040c0c] text-center space-y-6 shadow-[0_0_35px_rgba(16,185,129,0.25)] animate-bounce-slow shrink-0 relative">
          <div className="absolute inset-0 bg-emerald-500/[0.02] pointer-events-none z-0"></div>
          
          <div className="relative z-10 space-y-2">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/40 p-2 text-emerald-400 animate-spin-slow shadow-[0_0_15px_rgba(16,185,129,0.3)]">
              <span className="material-symbols-outlined text-4xl">emoji_events</span>
            </div>
            <p className="font-rune text-[9px] text-[#22c55e] tracking-widest uppercase block animate-pulse">Sovereignty Preserved</p>
            <h3 className="font-serif italic text-3xl font-black text-white leading-tight">VICTORY ACCOMPLISHED!</h3>
          </div>

          <p className="font-sans text-xs text-slate-300 max-w-md mx-auto leading-relaxed relative z-10">
            Thy light of willpower was too mighty! The foul <strong className="text-pink-300 font-serif">{activeEnemy.name}</strong> was completely dissolved of its dark elements and dispersed into non-existence.
          </p>

          <div className="grid grid-cols-2 gap-4 max-w-sm mx-auto relative z-10 bg-black/40 border border-white/5 p-4 rounded-xl">
            <div className="space-y-1">
              <span className="text-[10px] font-rune text-slate-400 uppercase opacity-70">Gold Coins Found</span>
              <div className="text-yellow-500 font-mono text-xl font-black flex items-center justify-center gap-1">
                <span className="material-symbols-outlined text-lg">monetization_on</span>
                +{activeEnemy.dropCoins}g
              </div>
            </div>
            <div className="space-y-1">
              <span className="text-[10px] font-rune text-slate-400 uppercase opacity-70">Experience Earned</span>
              <div className="text-amber-400 font-mono text-xl font-black flex items-center justify-center gap-1">
                <span className="material-symbols-outlined text-lg">star</span>
                +{activeEnemy.dropXp} XP
              </div>
            </div>
          </div>

          {/* Return Home Button */}
          <button
            onClick={() => exitBattle()}
            className="w-full max-w-sm mx-auto block py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 text-slate-950 font-rune text-xs font-black uppercase tracking-widest hover:scale-102 hover:shadow-[0_0_20px_rgba(16,185,129,0.4)] active:scale-98 transition-all cursor-pointer relative z-10"
          >
            CLAIM SPOILS & RETURN TO KEEP 👑
          </button>
        </section>
      )}

      {/* ☠️ IMMERSIVE DEFEAT RESOLUTION SCREEN */}
      {isPlayerDead && (
        <section className="glass-panel p-6 rounded-2xl border-2 border-red-500/30 bg-gradient-to-b from-[#1a0c10] via-[#100609] to-[#0a0305] text-center space-y-6 shadow-[0_0_35px_rgba(239,68,68,0.25)] animate-pulse-slow shrink-0 relative">
          <div className="absolute inset-0 bg-red-500/[0.02] pointer-events-none z-0"></div>
          
          <div className="relative z-10 space-y-2">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-500/10 border border-red-500/40 p-2 text-red-500 shadow-[0_0_15px_rgba(239,68,68,0.3)]">
              <span className="material-symbols-outlined text-4xl">skull</span>
            </div>
            <p className="font-rune text-[9px] text-[#ef4444] tracking-widest uppercase block">Will Force Depleted</p>
            <h3 className="font-serif italic text-3xl font-black text-white leading-none">PRINCE LUCIEN FALLEN!</h3>
          </div>

          <p className="font-sans text-xs text-slate-300 max-w-md mx-auto leading-relaxed relative z-10">
            The violent impact from <strong className="text-red-400 font-serif">{activeEnemy.name}</strong> shattered Lucien's defensive auric layers. Fret not! Complete your chores in the human world to gain back full sovereignty, or use your items and gold coins.
          </p>

          <div className="flex flex-col gap-3 max-w-md mx-auto relative z-10">
            
            {/* Action 1: Pay Gold to Revive (Fully Heals and restores Mana here) */}
            <button
              onClick={() => revivePlayer(true)}
              disabled={character.coins < 15}
              className={`w-full py-3.5 rounded-xl border flex items-center justify-center gap-2 font-rune text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
                character.coins >= 15
                  ? "bg-gradient-to-r from-yellow-500 to-amber-600 border-yellow-400 text-slate-950 hover:shadow-[0_0_15px_rgba(245,158,11,0.3)]"
                  : "bg-black/30 border-white/5 text-slate-600 cursor-not-allowed"
              }`}
            >
              <span className="material-symbols-outlined text-sm font-bold">celebration</span>
              DIVINE PORTRATE RESOLUTION (-15g)
              {character.coins < 15 && <span className="font-sans text-[9px] text-red-400 lowercase italic">(insufficient coins)</span>}
            </button>

            {/* Action 2: Retreat to Sanctuary Home (Free, heals and cleans status) */}
            <button
              onClick={() => revivePlayer(false)}
              className="w-full py-3 border border-white/10 bg-white/[0.02] hover:bg-white/5 text-slate-400 hover:text-white rounded-xl font-rune text-xs font-black tracking-wider uppercase transition-all cursor-pointer"
            >
              🏃 RETREAT AND RESTORE AT SANCTUARY KEEP (FREE)
            </button>
          </div>
        </section>
      )}

    </div>
  );
}
