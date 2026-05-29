import { useGame } from "../context/GameContext";
import { HabitCategory } from "../types";

export default function HomeDashboard() {
  const { 
    character, 
    habits, 
    setActiveTab, 
    shopItems,
    activeEnemy,
    skipToLevel
  } = useGame();

  if (!character) return null;

  // Safe equipped item calculations
  const getEquippedItem = (slot: "weapon" | "shield" | "armor" | "cape") => {
    let itemId = null;
    if (slot === "weapon") itemId = character.equippedWeaponId;
    else if (slot === "shield") itemId = character.equippedShieldId;
    else if (slot === "armor") itemId = character.equippedArmorId;
    else if (slot === "cape") itemId = character.equippedCapeId;

    return shopItems.find(i => i.id === itemId);
  };

  // Get active stats (including gear buffs)
  const getEffectiveStat = (stat: "strength" | "focus" | "intel" | "talent") => {
    let base = character.stats[stat];
    ["weapon", "shield", "armor", "cape"].forEach((slot) => {
      const item = getEquippedItem(slot as any);
      if (item && item.statType === stat) {
        base += item.statValue;
      }
    });
    return base;
  };

  // Get completion analytics per category
  const getCategoryStats = (cat: HabitCategory) => {
    const catHabits = habits.filter(h => h.category === cat);
    if (!catHabits.length) return { count: 0, streak: 0, progress: 0 };
    
    const completed = catHabits.filter(h => h.isCompletedToday).length;
    const maxStreak = Math.max(...catHabits.map(h => h.streak), 0);
    const progress = Math.round((completed / catHabits.length) * 100);

    return { count: catHabits.length, streak: maxStreak, progress };
  };

  // Calculate global streak multiplier
  const activeStreak = habits.length ? Math.max(...habits.map(h => h.streak), 0) : 0;
  let globalMultiplier = 1.0;
  if (activeStreak >= 7) globalMultiplier = 1.5;
  else if (activeStreak >= 5) globalMultiplier = 1.4;
  else if (activeStreak >= 3) globalMultiplier = 1.2;

  // Antagonist Trio status definitions based on active category completions
  const healthStats = getCategoryStats("health");
  const mindStats = getCategoryStats("mind");
  const schoolStats = getCategoryStats("school");
  const skillsStats = getCategoryStats("skills");

  const bosses = [
    {
      id: "enemy-wraith",
      name: "Procrastination Wraith",
      baneCategory: "school" as HabitCategory,
      stats: schoolStats,
      avatarUrl: "https://images.unsplash.com/photo-1509248961158-e54f6934749c?auto=format&fit=crop&w=200&q=80",
      role: "Knowledge Sap Spellcaster",
      debuff: "-15% XP Gain Rate",
      color: "border-amber-500/20 text-amber-400 bg-amber-500/5 shadow-[0_0_15px_rgba(234,179,8,0.1)]"
    },
    {
      id: "enemy-glutton",
      name: "The Glutton Beast",
      baneCategory: "health" as HabitCategory,
      stats: healthStats,
      avatarUrl: "https://images.unsplash.com/photo-1605721911519-3dfeb3be25e7?auto=format&fit=crop&w=200&q=80",
      role: "Energy Leech Brute",
      debuff: "Cuts Combat Health Pool by -10 HP",
      color: "border-red-500/20 text-red-400 bg-red-500/5 shadow-[0_0_15px_rgba(239,68,68,0.1)]"
    },
    {
      id: "enemy-sorcerer",
      name: "Blue Light Sorcerer",
      baneCategory: "mind" as HabitCategory,
      stats: mindStats,
      avatarUrl: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=200&q=80",
      role: "Sleepless Aura Sorcerer",
      debuff: "Negates Mana Recovery Bonus",
      color: "border-purple-500/20 text-purple-400 bg-purple-500/5 shadow-[0_0_15px_rgba(147,51,234,0.1)]"
    }
  ];

  return (
    <div className="space-y-6 pb-14 animate-fade-in text-slate-100 w-full max-w-md lg:max-w-4xl mx-auto">
      
      {/* 🏰 LANDSCAPE SPIRIT BANNER TO DEVELOP THE MOOD */}
      <div className="relative h-32 rounded-2xl overflow-hidden border border-white/10 shadow-lg group">
        <img 
          src="https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=800&auto=format&fit=crop" 
          alt="Sanctuary Castle of Luciana" 
          className="w-full h-full object-cover brightness-[0.7] group-hover:scale-105 transition-transform duration-[4000ms]"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent"></div>
        <div className="absolute bottom-3.5 left-4 text-left">
          <span className="font-rune text-[8px] text-secondary-gold tracking-widest uppercase block animate-pulse">Sovereign Keep of Luciana</span>
          <h2 className="font-serif italic text-lg font-black text-white leading-none">The Lunar Haven</h2>
        </div>
      </div>

      {/* 👑 HERO MODULE: PRINCE LUCIEN'S STATS LEDGER */}
      <section className="glass-panel p-5 rounded-2xl relative overflow-hidden border border-white/5 bg-gradient-to-br from-[#120e21] via-[#0b0816] to-[#0d091a]">
        {/* Magic spark background */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none"></div>

        <div className="flex items-center gap-4 relative z-10">
          <div className="shrink-0 relative">
            <div className="w-16 h-16 rounded-full border-2 border-secondary-gold p-0.5 shadow-[0_0_12px_rgba(236,192,119,0.4)]">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuC6uSVt38chedY2BBIbStTzLAl_u9CxwdmMZffmxHxduXAjnXKcz1OMvj-ktPA-fwarnFUWaHF3L5n1vIZNOzlHfTrqP0m7yxwyyO-Dw-LIZX0YYEuBxw3pa38Y6av0EG1Jskfkct3Bn1Zk35waSfreayh4sIt9Mh_8FFyv0AfTk-G5d2hMewHVXPX90bxhCJDNf6loFT1K_DbmswY9u4x0N5URMDAVRvCDmVq9t2DvWxWoIId64qwX-NUH2F4WOgvjUC3Cs-cUFgTN" 
                alt="Prince Lucien Castle Avatar" 
                className="w-full h-full object-cover rounded-full"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-1 -right-1 bg-yellow-500 text-slate-950 font-rune font-black text-[9px] w-5 h-5 rounded-full flex items-center justify-center border border-slate-950 shadow-md">
              L{character.level}
            </div>
          </div>

          <div className="text-left space-y-1">
            <span className="font-rune text-[8px] text-yellow-500 tracking-wider font-extrabold uppercase bg-yellow-500/10 px-2 py-0.5 rounded-full border border-yellow-500/25 inline-block">
              Warrior Prince of Luciana
            </span>
            <h2 className="font-serif italic text-2xl font-black text-white tracking-wide">
              {character.name}
            </h2>
          </div>
        </div>

        {/* Dynamic motivation scroll line */}
        <div className="mt-4 border-l-2 border-secondary-gold/20 pl-3 py-1 italic font-sans text-xs text-slate-300">
          {character.hp < 40 ? (
            <span>"Your astral armor is cracked, My Prince. Purify your routine to replenish Lucien's strength."</span>
          ) : globalMultiplier > 1.0 ? (
            <span>"The heavens burn with your consecutive streak power! Thy multiplier has reached {globalMultiplier}x!"</span>
          ) : (
            <span>"Fulfill thy daily vows, young Warrior. The bosses grow stronger unless you complete your quests."</span>
          )}
        </div>
      </section>

      {/* 🌪️ STREAK MULTIPLIER CEL-SHADED SIGIL */}
      <section className="glass-panel p-4 rounded-2xl border border-[#cca9ef]/20 bg-gradient-to-r from-purple-950/20 via-[#18112a]/50 to-indigo-950/20 flex items-center justify-between shadow-md relative overflow-hidden">
        <div className="absolute -left-10 w-24 h-24 rounded-full bg-indigo-500/10 blur-xl pointer-events-none"></div>
        <div className="flex items-center gap-3">
          {/* Glowing particle ring */}
          <div className="w-10 h-10 rounded-full border border-secondary-gold/45 bg-amber-500/10 flex items-center justify-center shadow-[0_0_10px_rgba(236,192,119,0.3)] animate-pulse shrink-0">
            <span className="material-symbols-outlined text-yellow-500 text-lg font-black animate-spin-slow">local_fire_department</span>
          </div>
          <div>
            <h4 className="font-serif text-sm font-bold text-[#cca9ef] flex items-center gap-1.5">
              Streak Multiplier Sigil
            </h4>
            <p className="font-sans text-[10px] text-slate-400">
              Highest Current Streak: <strong className="text-yellow-500">{activeStreak} Days</strong>. Keep studying!
            </p>
          </div>
        </div>
        <div className="text-right shrink-0 bg-yellow-500/10 border border-yellow-500/25 px-3 py-1 rounded-xl">
          <span className="font-rune text-[8px] text-slate-400 block uppercase">XP & COIN RATES</span>
          <span className="font-mono text-lg font-black text-yellow-500">{globalMultiplier}x</span>
        </div>
      </section>
 
      {/* 🚀 LEVEL BYPASS ASCENSION ALTAR */}
      <section className="glass-panel p-5 rounded-2xl border border-yellow-500/20 bg-gradient-to-br from-[#1b1509]/40 via-[#0b0816]/70 to-[#120a1c] relative overflow-hidden shadow-[0_0_20px_rgba(234,179,8,0.08)]">
        <div className="absolute top-0 right-0 w-24 h-24 bg-yellow-500/5 rounded-full blur-xl pointer-events-none"></div>
        <div className="flex flex-col gap-3 relative z-10 text-left">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-yellow-500/20 border border-yellow-500/40 flex items-center justify-center">
              <span className="material-symbols-outlined text-yellow-500 text-sm">flight_takeoff</span>
            </div>
            <div>
              <h3 className="font-serif italic text-base font-black text-white leading-tight">Sanctuary Level Bypass Altar</h3>
              <p className="font-sans text-[10px] text-slate-400">Instantly transcend training boundaries to bypass lower realm levels</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-1">
            <button 
              onClick={() => skipToLevel(2)}
              className={`flex flex-col items-center justify-center p-3.5 rounded-xl border transition-all duration-300 relative group overflow-hidden ${
                character.level === 2 
                  ? "bg-yellow-500/20 border-yellow-500 text-yellow-300 font-extrabold shadow-[0_0_15px_rgba(234,179,8,0.25)]"
                  : "bg-[#181223]/80 border-white/5 text-yellow-400/90 hover:border-yellow-500/40 hover:bg-yellow-500/[0.03] hover:shadow-[0_0_12px_rgba(234,179,8,0.15)] active:scale-98 cursor-pointer"
              }`}
            >
              <div className="absolute top-1 right-2.5 flex items-center gap-1">
                {character.level === 2 && <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>}
                <span className="text-[7px] font-rune text-[#cca9ef] uppercase">{character.level === 2 ? "ACTIVE" : "BYPASS"}</span>
              </div>
              <span className="font-rune text-[8px] text-slate-500 uppercase tracking-wider">Level Skip</span>
              <span className="font-serif text-sm font-black mt-0.5 group-hover:scale-105 transition-transform">SKIP TO LEVEL 2 ⚡</span>
              <span className="text-[9px] font-sans text-slate-400 mt-1 text-center">Unlocks Area 2 Ruins & raises attributes</span>
            </button>

            <button 
              onClick={() => skipToLevel(3)}
              className={`flex flex-col items-center justify-center p-3.5 rounded-xl border transition-all duration-300 relative group overflow-hidden ${
                character.level === 3 
                  ? "bg-yellow-500/20 border-yellow-500 text-yellow-300 font-extrabold shadow-[0_0_15px_rgba(234,179,8,0.25)]"
                  : "bg-[#181223]/80 border-white/5 text-yellow-300 hover:border-yellow-500/40 hover:bg-yellow-500/[0.03] hover:shadow-[0_0_12px_rgba(234,179,8,0.15)] active:scale-98 cursor-pointer"
              }`}
            >
              <div className="absolute top-1 right-2.5 flex items-center gap-1">
                {character.level === 3 && <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>}
                <span className="text-[7px] font-rune text-[#cca9ef] uppercase">{character.level === 3 ? "ACTIVE" : "BYPASS"}</span>
              </div>
              <span className="font-rune text-[8px] text-slate-500 uppercase tracking-wider">Level Skip</span>
              <span className="font-serif text-sm font-black mt-0.5 group-hover:scale-105 transition-transform">SKIP TO LEVEL 3 🔥</span>
              <span className="text-[9px] font-sans text-slate-300 mt-1 text-center">Unlocks Area 3 Castle & legendary powers</span>
            </button>
          </div>

          <div className="flex justify-between items-center text-[9px] text-slate-400 border-t border-white/[0.05] pt-2 mt-1">
            <span>Current: <strong className="text-secondary-gold font-rune">Level {character.level}</strong></span>
            {character.level > 1 && (
              <button 
                onClick={() => {
                  if (confirm("Reset Prince Lucien back to Level 1?")) {
                    skipToLevel(1);
                  }
                }}
                className="text-pink-400 hover:text-pink-300 hover:underline active:scale-95 transition-all flex items-center gap-0.5 cursor-pointer"
              >
                <span className="material-symbols-outlined text-[10px]">restart_alt</span> Reset back to Level 1
              </button>
            )}
          </div>
        </div>
      </section>

      {/* 💀 THE ANTAGONIST TRIO DECK */}
      <section className="space-y-3">
        <div className="flex justify-between items-baseline">
          <h3 className="font-serif italic text-lg font-black text-yellow-500 tracking-wide flex items-center gap-1.5">
            <span className="material-symbols-outlined text-lg">skull</span> Antagonist Threat Board
          </h3>
          <span className="font-rune text-[8px] text-slate-400 uppercase tracking-widest">Active Hostilities</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {bosses.map((boss) => {
            const hasCompletedSomething = boss.stats.progress > 0;
            const isStunned = boss.stats.progress === 100;
            
            return (
              <div 
                key={boss.id}
                className={`glass-panel p-3.5 rounded-xl border flex flex-col gap-2 transition-all cursor-pointer relative overflow-hidden ${
                  isStunned 
                    ? "bg-emerald-950/20 border-emerald-500/30 text-emerald-400" 
                    : "bg-[#140e1f] border-white/5"
                }`}
                onClick={() => setActiveTab("habits")}
              >
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-2.5">
                    <div className="w-10 h-10 rounded-full overflow-hidden border border-white/20 shrink-0 shadow-md">
                      <img 
                        src={boss.avatarUrl} 
                        alt={boss.name} 
                        className={`w-full h-full object-cover transition-all ${isStunned ? "grayscale opacity-40" : ""}`}
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="text-left">
                      <h4 className={`font-serif text-sm font-black ${isStunned ? "text-emerald-300 line-through" : "text-slate-100"}`}>
                        {boss.name}
                      </h4>
                      <p className="font-sans text-[10px] text-slate-400">{boss.role}</p>
                    </div>
                  </div>

                  <span className={`font-rune text-[8px] font-bold px-2 py-0.5 rounded-full border ${
                    isStunned 
                      ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" 
                      : hasCompletedSomething
                        ? "bg-amber-500/10 text-amber-400 border-amber-500/20 animate-pulse"
                        : "bg-red-500/10 text-red-400 border-red-500/20 animate-pulse"
                  }`}>
                    {isStunned ? "✨ STUNNED / WEAKENED" : hasCompletedSomething ? "💥 INJURED (50%)" : "🔥 UNCHECKED / AGGRESSIVE"}
                  </span>
                </div>

                {/* Progress bar weakening status */}
                <div className="space-y-1 mt-0.5">
                  <div className="flex justify-between items-center text-[8px] font-rune text-slate-500">
                    <span>Task dispel barrier</span>
                    <span>{boss.stats.progress}% dispelled</span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-950 rounded-full overflow-hidden p-0.5 border border-white/5">
                    <div 
                      className={`h-full rounded-full transition-all duration-500 ${
                        isStunned ? "bg-emerald-500" : "bg-gradient-to-r from-red-600 to-amber-500"
                      }`}
                      style={{ width: `${boss.stats.progress}%` }}
                    ></div>
                  </div>
                </div>

                <div className="flex justify-between items-center text-[8px] font-rune text-slate-500 uppercase border-t border-white/[0.03] pt-1.5">
                  <span>Debuff penalty: <strong className="text-pink-400">{boss.debuff}</strong></span>
                  <span className="text-slate-400 flex items-center gap-0.5">Attack Boss ⚔️</span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 🔮 THE ANALYTICS STAR CONSTELATION */}
      <section className="glass-panel p-4 rounded-2xl border border-white/5 bg-[#0e0c16] space-y-4">
        <h4 className="font-serif text-sm font-black text-yellow-500 flex items-center gap-1.5 border-b border-white/[0.05] pb-2">
          <span className="material-symbols-outlined text-lg">auto_awesome_motion</span> Chronicle Analytics Chamber
        </h4>

        {/* Custom interactive visual representation using SVGs */}
        <div className="flex justify-center items-center py-1">
          <svg viewBox="0 0 160 160" className="w-36 h-36 relative drop-shadow-[0_0_15px_rgba(234,179,8,0.25)]">
            <circle cx="80" cy="80" r="70" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
            <circle cx="80" cy="80" r="50" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="0.8" />
            <circle cx="80" cy="80" r="30" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="0.8" />
            
            {/* Draw custom celestial coordinates constellation */}
            {/* Health, Mind, School, Skills */}
            {/* Coordinates: (80, 10), (150, 80), (80, 150), (10, 80) if 100% */}
            {(() => {
              const hpVal = Math.max(10, healthStats.progress) / 100 * 70;
              const mindVal = Math.max(10, mindStats.progress) / 100 * 70;
              const schVal = Math.max(10, schoolStats.progress) / 100 * 70;
              const skillVal = Math.max(10, skillsStats.progress) / 100 * 70;

              // coordinates
              const p1 = { x: 80, y: 80 - hpVal };
              const p2 = { x: 80 + mindVal, y: 80 };
              const p3 = { x: 80, y: 80 + schVal };
              const p4 = { x: 80 - skillVal, y: 80 };

              const polyPoints = `${p1.x},${p1.y} ${p2.x},${p2.y} ${p3.x},${p3.y} ${p4.x},${p4.y}`;

              return (
                <>
                  <polygon 
                    points={polyPoints} 
                    fill="rgba(234,179,8,0.15)" 
                    stroke="rgba(234,179,8,0.7)" 
                    strokeWidth="1.5" 
                    className="animate-pulse"
                  />
                  {/* Glowing vertices points */}
                  <circle cx={p1.x} cy={p1.y} r="3" fill="#f87171" className="shadow-[0_0_5px_#f87171]" />
                  <circle cx={p2.x} cy={p2.y} r="3" fill="#818cf8" className="shadow-[0_0_5px_#818cf8]" />
                  <circle cx={p3.x} cy={p3.y} r="3" fill="#eab308" className="shadow-[0_0_5px_#eab308]" />
                  <circle cx={p4.x} cy={p4.y} r="3" fill="#10b981" className="shadow-[0_0_5px_#10b981]" />
                </>
              );
            })()}

            {/* Micro typography indices */}
            <text x="80" y="22" fill="#f87171" fontSize="6" fontFamily="sans-serif" textAnchor="middle" fontWeight="bold">HEALTH</text>
            <text x="145" y="82" fill="#818cf8" fontSize="6" fontFamily="sans-serif" textAnchor="start" fontWeight="bold">MIND</text>
            <text x="80" y="146" fill="#eab308" fontSize="6" fontFamily="sans-serif" textAnchor="middle" fontWeight="bold">SCHOOL</text>
            <text x="15" y="82" fill="#10b981" fontSize="6" fontFamily="sans-serif" textAnchor="end" fontWeight="bold">SKILLS</text>
          </svg>
        </div>

        {/* Categories breakdown indices list */}
        <div className="space-y-2">
          {/* Health */}
          <div className="flex justify-between items-center bg-red-500/5 px-3 py-2 rounded-xl border border-red-500/10 text-xs">
            <span className="flex items-center gap-1.5 text-red-400 font-bold font-rune uppercase"><span className="material-symbols-outlined text-xs">favorite</span> Fortitude Studies</span>
            <span className="font-mono text-slate-300">{healthStats.progress}%</span>
          </div>

          {/* Mind */}
          <div className="flex justify-between items-center bg-indigo-500/5 px-3 py-2 rounded-xl border border-indigo-500/10 text-xs">
            <span className="flex items-center gap-1.5 text-indigo-400 font-bold font-rune uppercase"><span className="material-symbols-outlined text-xs">psychology</span> Astral Mindfulness</span>
            <span className="font-mono text-slate-300">{mindStats.progress}%</span>
          </div>

          {/* School */}
          <div className="flex justify-between items-center bg-amber-500/5 px-3 py-2 rounded-xl border border-amber-500/10 text-xs">
            <span className="flex items-center gap-1.5 text-amber-400 font-bold font-rune uppercase"><span className="material-symbols-outlined text-xs">menu_book</span> Academic Intellect</span>
            <span className="font-mono text-slate-300">{schoolStats.progress}%</span>
          </div>

          {/* Skills */}
          <div className="flex justify-between items-center bg-emerald-500/5 px-3 py-2 rounded-xl border border-emerald-500/10 text-xs">
            <span className="flex items-center gap-1.5 text-emerald-400 font-bold font-rune uppercase"><span className="material-symbols-outlined text-xs">swords</span> Sovereign Talents</span>
            <span className="font-mono text-slate-300">{skillsStats.progress}%</span>
          </div>
        </div>
      </section>

      {/* 📜 CHRONICLE TROPHY PREVIEW CARD */}
      <section className="glass-panel p-4 rounded-2xl border border-white/5 bg-[#0c0916] flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-yellow-500/15 flex items-center justify-center text-yellow-500 shrink-0 border border-yellow-500/20">
            <span className="material-symbols-outlined font-bold">workspace_premium</span>
          </div>
          <div className="text-left">
            <h4 className="font-serif text-sm font-bold text-white">Chronicle of Legend</h4>
            <p className="font-sans text-[10px] text-slate-400">Review your unlocked medallions & reset options.</p>
          </div>
        </div>

        <button 
          onClick={() => setActiveTab("profile")}
          className="px-4 py-2 border border-secondary-gold/20 hover:bg-secondary-gold/10 text-secondary-gold rounded-xl font-rune text-[10px] uppercase tracking-wider font-bold transition-all cursor-pointer"
        >
          OPEN HALL
        </button>
      </section>

    </div>
  );
}
