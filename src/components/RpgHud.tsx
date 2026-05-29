import { useGame } from "../context/GameContext";

export default function RpgHud() {
  const { character, habits, activeEnemy, activeTab } = useGame();

  if (!character) return null;

  // Avatar Evolution logic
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

  const getEvolutionHalo = (lvl: number) => {
    if (lvl >= 10) return "border-purple-500 shadow-[0_0_20px_rgba(168,85,247,0.7)] animate-pulse";
    if (lvl >= 5) return "border-cyan-500 shadow-[0_0_15px_rgba(14,165,233,0.5)] animate-pulse";
    if (lvl === 3) return "border-red-500 shadow-[0_0_15px_rgba(239,68,68,0.5)] animate-pulse";
    if (lvl === 2) return "border-amber-500 shadow-[0_0_12px_rgba(245,158,11,0.5)] animate-pulse";
    return "border-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.3)]";
  };

  const getActiveAreaTitle = (areaId: number) => {
    if (areaId === 1) return "Enchanted Forest (Tier 1)";
    if (areaId === 2) return "Ancient Ruins (Tier 2)";
    if (areaId === 3) return "Shadow Castle (Tier 3)";
    return "Demon King's Tower (Tier 4)";
  };

  // Check unchecked habit categories today for the Antagonist Trio warning banner
  const hasUncheckedHealth = habits.some(h => h.category === "health" && !h.isCompletedToday);
  const hasUncheckedMind = habits.some(h => h.category === "mind" && !h.isCompletedToday);
  const hasUncheckedSchool = habits.some(h => h.category === "school" && !h.isCompletedToday);

  const xpPercentage = Math.min(100, Math.round((character.xp / character.xpToNextLevel) * 100));
  const hpPercentage = Math.min(100, Math.round((character.hp / character.maxHp) * 100));
  const mpPercentage = Math.min(100, Math.round((character.mana / character.maxMana) * 100));

  return (
    <header id="fixed-rpg-hud" className="w-full bg-[#0a0712]/95 border-b border-white/10 p-3 flex flex-col gap-2 shadow-lg relative z-30 select-none shrink-0">
      
      {/* HUD Column 1: Profile and Coins info */}
      <div className="flex justify-between items-center px-1">
        <div className="flex items-center gap-2">
          {/* Animated Avatar Circle based on evolution level */}
          <div className="relative shrink-0">
            <div className={`w-11 h-11 rounded-full overflow-hidden border-2 p-0.5 bg-black ${getEvolutionHalo(character.level)} transition-all duration-700`}>
              <img 
                src={getEvolutionAvatar(character.level)} 
                alt="Prince Lucien Headshot" 
                className="w-full h-full object-contain rounded-full bg-[#120a1c]"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Round Level bubble in corner */}
            <div className="absolute -bottom-1 -right-1 bg-gradient-to-r from-amber-500 to-yellow-500 text-slate-950 font-black text-[9px] font-rune w-5 h-5 rounded-full border border-slate-950 flex items-center justify-center">
              L{character.level}
            </div>
          </div>

          <div className="text-left">
            <div className="flex items-center gap-1.5">
              <span className="font-serif text-[13px] font-extrabold text-white tracking-wide">{character.name}</span>
              <span className="font-rune text-[8px] bg-white/5 border border-white/10 text-secondary-gold px-1.5 py-0.2 rounded-md font-bold uppercase shrink-0">
                {getEvolutionTitle(character.level)}
              </span>
            </div>
            <p className="font-rune text-[8px] tracking-widest text-[#cca9ef] uppercase leading-none mt-0.5">
              👑 REIGN AREA: {getActiveAreaTitle(character.currentAreaId)}
            </p>
          </div>
        </div>

        {/* Global Coin Purse counter */}
        <div id="hud-coins" className="flex items-center gap-1.5 bg-yellow-500/10 border border-yellow-500/25 px-2.5 py-1 rounded-full shadow-inner">
          <span className="material-symbols-outlined text-[13px] text-yellow-500 font-bold animate-spin-slow">monetization_on</span>
          <span className="font-mono text-[11px] font-black text-yellow-500">{character.coins}g</span>
        </div>
      </div>

      {/* HUD Column 2: Health, Spell Mana & XP bars stacked compactly */}
      <div className="grid grid-cols-3 gap-2 px-1">
        {/* HP Bar */}
        <div className="space-y-0.5">
          <div className="flex justify-between items-center text-[8px] font-rune text-slate-400">
            <span className="flex items-center gap-0.5 font-bold"><span className="material-symbols-outlined text-[9px] text-red-500">favorite</span> Health</span>
            <span className="text-red-400 font-mono font-semibold">{character.hp}/{character.maxHp}</span>
          </div>
          <div className="h-2 w-full bg-slate-950 rounded-full p-0.5 border border-white/5 overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-red-600 to-red-400 rounded-full transition-all duration-300"
              style={{ width: `${hpPercentage}%` }}
            ></div>
          </div>
        </div>

        {/* Mana Bar */}
        <div className="space-y-0.5">
          <div className="flex justify-between items-center text-[8px] font-rune text-slate-400">
            <span className="flex items-center gap-0.5 font-bold"><span className="material-symbols-outlined text-[9px] text-sky-400">electric_bolt</span> MP Limit</span>
            <span className="text-sky-400 font-mono font-semibold">{character.mana}/{character.maxMana}</span>
          </div>
          <div className="h-2 w-full bg-slate-950 rounded-full p-0.5 border border-white/5 overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-sky-600 to-sky-400 rounded-full transition-all duration-300"
              style={{ width: `${mpPercentage}%` }}
            ></div>
          </div>
        </div>

        {/* XP Bar */}
        <div className="space-y-0.5">
          <div className="flex justify-between items-center text-[8px] font-rune text-slate-400">
            <span className="font-bold flex items-center gap-0.5"><span className="material-symbols-outlined text-[9px] text-amber-500 font-bold">star</span> XP</span>
            <span className="text-amber-500 font-semibold">{xpPercentage}%</span>
          </div>
          <div className="h-2 w-full bg-slate-950 rounded-full p-0.5 border border-white/5 overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-amber-500 to-yellow-300 rounded-full transition-all duration-300"
              style={{ width: `${xpPercentage}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Threat Omen Alerts Panel (Antagonist Trio System Warning display) */}
      {(hasUncheckedHealth || hasUncheckedMind || hasUncheckedSchool) ? (
        <div id="boss-alert-banner" className="bg-red-950/20 border border-red-500/20 rounded-xl px-2.5 py-1.5 flex items-center gap-2 animate-pulse mt-0.5">
          <span className="material-symbols-outlined text-[15px] text-health-red font-bold">report_problem</span>
          <p className="font-sans text-[9px] text-slate-300 leading-tight">
            {hasUncheckedHealth && "⚠️ The Gluttonous Beast is active! Strength is cursed until you clear physical goals. "}
            {hasUncheckedMind && "⚠️ Blue Light Sorcerer is casting insomnia spells, lowering spellburst focus index! "}
            {hasUncheckedSchool && "⚠️ Procrastination Wraith sapping Intelligence progression multipliers! "}
            <span className="text-secondary-gold font-bold font-rune uppercase block mt-0.5">Dispel the warning through task completions!</span>
          </p>
        </div>
      ) : (
        <div id="peaceful-hues-hud" className="bg-emerald-950/20 border border-emerald-500/20 rounded-xl px-2.5 py-1 flex items-center gap-1.5 mt-0.5 text-emerald-400">
          <span className="material-symbols-outlined text-[11px] font-bold">verified</span>
          <span className="font-rune text-[8px] uppercase tracking-wider font-semibold">Covenants Sealed: Area Bosses are stunned! Deals +25% Spellburst bonus</span>
        </div>
      )}

    </header>
  );
}
