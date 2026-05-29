import { useState } from "react";
import { GameProvider, useGame } from "./context/GameContext";
import AuthScreen from "./components/AuthScreen";
import BottomNavBar from "./components/BottomNavBar";
import HomeDashboard from "./components/HomeDashboard";
import HabitManager from "./components/HabitManager";
import JourneyMap from "./components/JourneyMap";
import BattleArena from "./components/BattleArena";
import ShopInventory from "./components/ShopInventory";
import ProfilePanel from "./components/ProfilePanel";
import AICompanion from "./components/AICompanion";
import RpgHud from "./components/RpgHud";

function AppContent() {
  const { character, activeTab, setActiveTab, isFirebaseLoading, activeEnemy } = useGame();
  const [showSpiritGuide, setShowSpiritGuide] = useState(false);

  if (isFirebaseLoading) {
    return (
      <div className="min-h-screen bg-[#08070F] flex flex-col items-center justify-center space-y-4">
        <div className="relative w-16 h-16 flex items-center justify-center">
          <div className="absolute w-full h-full rounded-full border-4 border-t-secondary-gold border-r-transparent border-b-transparent border-l-transparent animate-spin"></div>
          <span className="material-symbols-outlined text-middle text-2xl text-secondary-gold font-bold animate-pulse">auto_awesome</span>
        </div>
        <p className="font-rune text-xs tracking-widest text-[#cca9ef] uppercase">Establishing Sanctuary Connection...</p>
      </div>
    );
  }

  // Authorize Guard
  if (!character) {
    return <AuthScreen />;
  }

  // Render active screen
  const renderActiveTab = () => {
    switch (activeTab) {
      case "home":
        return <HomeDashboard />;
      case "habits":
        return <HabitManager />;
      case "journey":
        return <JourneyMap />;
      case "battle":
        return <BattleArena />;
      case "shop":
        return <ShopInventory />;
      case "profile":
        return <ProfilePanel />;
      default:
        return <HomeDashboard />;
    }
  };

  // Dynamic Backgrounds based on Level (Dynamic World Backgrounds)
  const getWorldBackground = (lvl: number) => {
    if (lvl >= 10) {
      return "from-[#080312] via-[#0b0514] to-[#120524]"; // Cosmic Citadel (indigo/violet cosmos)
    }
    if (lvl >= 5) {
      return "from-[#140b07] via-[#0c0913] to-[#1a0808]"; // Ancient Fortress ruins (ash & charcoal orange)
    }
    return "from-[#030d08] via-[#070b14] to-[#041210]"; // Enchanted Forest (deep moss green/navy)
  };

  // Dynamic Background Sparkles/Fireflies/Constellations
  const renderBackgroundParticles = (lvl: number) => {
    if (lvl >= 10) {
      return (
        <div className="absolute inset-0 pointer-events-none opacity-40 mix-blend-screen overflow-hidden z-0">
          <div className="absolute top-[20%] left-[30%] w-1.5 h-1.5 bg-cyan-400 rounded-full animate-pulse shadow-[0_0_8px_#22d3ee]"></div>
          <div className="absolute top-[45%] right-[20%] w-1 h-1 bg-purple-400 rounded-full animate-ping"></div>
          <div className="absolute bottom-[25%] left-[15%] w-2 h-2 bg-indigo-400 rounded-full animate-pulse shadow-[0_0_10px_#818cf8]"></div>
        </div>
      );
    }
    if (lvl >= 5) {
      return (
        <div className="absolute inset-0 pointer-events-none opacity-30 mix-blend-screen overflow-hidden z-0">
          <div className="absolute top-[15%] right-[25%] w-2 h-2 bg-orange-600 rounded-full animate-bounce shadow-[0_0_8px_#ea580c]"></div>
          <div className="absolute top-[50%] left-[10%] w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse"></div>
          <div className="absolute bottom-[30%] right-[15%] w-1 h-1 bg-amber-500 rounded-full animate-ping"></div>
        </div>
      );
    }
    return (
      <div className="absolute inset-0 pointer-events-none opacity-45 mix-blend-screen overflow-hidden z-0">
        <div className="absolute top-[30%] left-[20%] w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse shadow-[0_0_6px_#34d399]"></div>
        <div className="absolute top-[60%] right-[30%] w-2 h-2 bg-teal-300 rounded-full animate-bounce"></div>
        <div className="absolute bottom-[20%] left-[45%] w-1 h-1 bg-green-400 rounded-full animate-pulse"></div>
      </div>
    );
  };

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

  const menuItems = [
    { id: "home", label: "Home", icon: "castle" },
    { id: "habits", label: "Habits", icon: "task_alt" },
    { id: "journey", label: "Journey", icon: "map" },
    { id: "battle", label: "Battle", icon: "swords" },
    { id: "shop", label: "Shop", icon: "storefront" },
    { id: "profile", label: "Profile", icon: "person" }
  ];

  const xpPercentage = Math.min(100, Math.round((character.xp / character.xpToNextLevel) * 100));
  const hpPercentage = Math.min(100, Math.round((character.hp / character.maxHp) * 100));
  const mpPercentage = Math.min(100, Math.round((character.mana / character.maxMana) * 100));

  return (
    <div className="min-h-screen bg-[#07060d] text-slate-100 flex justify-center items-center py-4 lg:py-6 overflow-y-auto select-none relative w-full px-2 lg:px-4">
      {/* Background starlight core */}
      <div className={`fixed inset-0 pointer-events-none bg-gradient-to-b ${getWorldBackground(character.level)} transition-all duration-1000 w-full h-full z-0`}></div>

      {/* Dynamic environmental particles layer */}
      {renderBackgroundParticles(character.level)}

      {/* MOBILE CONTAINER (visible on < lg screens) */}
      <div className="lg:hidden w-full max-w-[480px] h-[100dvh] bg-[#0c0919] relative flex flex-col overflow-hidden shadow-[0_0_80px_rgba(0,0,0,0.95)] border border-white/5 z-10">
        
        {/* 1. PERSISTENT RPG HUD AREA */}
        <RpgHud />

        {/* Oracle summon activation node */}
        <div className="absolute top-[210px] right-3.5 z-20">
          <button 
            onClick={() => setShowSpiritGuide(!showSpiritGuide)}
            className={`w-9 h-9 rounded-full flex items-center justify-center border transition-all cursor-pointer shadow-md ${
              showSpiritGuide 
                ? "bg-secondary-gold text-slate-950 border-secondary-gold shadow-[0_0_12px_rgba(234,179,8,0.5)] animate-pulse" 
                : "bg-[#140e25]/95 border-secondary-gold/20 text-secondary-gold hover:border-secondary-gold"
            }`}
            title="Assemble Celestial Spirit guide"
          >
            <span className="material-symbols-outlined text-md font-bold">auto_awesome</span>
          </button>
        </div>

        {/* 2. MIDDLE VIEWPORT SCROLLABLE BODY */}
        <main className="flex-1 overflow-y-auto no-scrollbar pt-2 pb-24 px-4 relative z-10 w-full">
          {showSpiritGuide ? (
            <div className="animate-fade-in py-2">
              <div className="flex justify-between items-center mb-4 border-b border-white/5 pb-2">
                <h3 className="font-serif italic text-base font-black text-secondary-gold">The Celestial Chamber</h3>
                <button 
                  onClick={() => setShowSpiritGuide(false)}
                  className="font-rune text-[9px] uppercase hover:text-secondary-gold flex items-center gap-0.5 cursor-pointer text-slate-400"
                >
                  <span className="material-symbols-outlined text-xs">close</span> Exit Chamber
                </button>
              </div>
              <AICompanion />
            </div>
          ) : (
            <div className="animate-fade-in">
              {renderActiveTab()}
            </div>
          )}
        </main>

        {/* 3. NESTED ABSOLUTE BOTTOM NAVIGATION */}
        <BottomNavBar />
      </div>

      {/* WIDESCREEN DESKTOP/LAPTOP CONTAINER (visible on lg and above screens) */}
      <div className="hidden lg:grid grid-cols-12 gap-6 w-full max-w-[1240px] h-[90vh] bg-[#0c0919]/95 rounded-[28px] border border-white/10 shadow-[0_0_80px_rgba(0,0,0,0.95)] text-slate-100 relative overflow-hidden z-10 p-5">
        
        {/* LEFT COLUMN: Sidebar Character Sheet + Vertical Navigation */}
        <aside className="col-span-3 flex flex-col h-full overflow-hidden border-r border-white/10 pr-4 justify-between">
          <div className="space-y-4">
            {/* Redesigned Vertical Character HUD */}
            <div className="bg-[#120a1c]/60 p-4 rounded-2xl border border-secondary-gold/15 space-y-3">
              <div className="flex items-center gap-3">
                <div className="relative shrink-0">
                  <div className={`w-14 h-14 rounded-full overflow-hidden border-2 p-0.5 bg-black transition-all duration-700 ${getEvolutionHalo(character.level)}`}>
                    <img 
                      src={getEvolutionAvatar(character.level)} 
                      alt="Prince Lucien Headshot" 
                      className="w-full h-full object-contain rounded-full bg-[#120a1c]"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="absolute -bottom-1 -right-1 bg-gradient-to-r from-amber-500 to-yellow-500 text-slate-950 font-black text-[9px] font-rune w-5.5 h-5.5 rounded-full border border-slate-950 flex items-center justify-center shadow-md">
                    L{character.level}
                  </div>
                </div>

                <div className="text-left space-y-0.5 min-w-0">
                  <h3 className="font-serif text-[15px] font-black text-white truncate">{character.name}</h3>
                  <span className="font-rune text-[8px] bg-white/5 border border-white/10 text-secondary-gold px-1.5 py-0.2 rounded-md font-bold uppercase truncate block w-max">
                    {getEvolutionTitle(character.level)}
                  </span>
                </div>
              </div>

              {/* Coins display */}
              <div className="flex justify-between items-center bg-yellow-500/5 border border-yellow-500/10 px-3 py-1.5 rounded-xl">
                <span className="font-rune text-[9px] text-[#cca9ef] uppercase flex items-center gap-1">
                  <span className="material-symbols-outlined text-[12px] text-yellow-500">monetization_on</span> Coin Purse
                </span>
                <span className="font-mono text-xs font-bold text-yellow-500">{character.coins}g</span>
              </div>

              {/* Compact Level / XP Bar */}
              <div className="space-y-1">
                <div className="flex justify-between text-[9px] font-rune text-slate-400">
                  <span>Experience Points</span>
                  <span className="font-mono">{xpPercentage}%</span>
                </div>
                <div className="h-2 w-full bg-slate-950 rounded-full p-0.5 border border-white/5">
                  <div className="h-full bg-gradient-to-r from-amber-500 to-yellow-300 rounded-full transition-all duration-500" style={{ width: `${xpPercentage}%` }}></div>
                </div>
              </div>

              {/* Health and Mana Bars */}
              <div className="grid grid-cols-2 gap-2 pt-1">
                <div className="space-y-0.5">
                  <span className="font-rune text-[8px] text-slate-400 flex items-center gap-0.5"><span className="material-symbols-outlined text-[8px] text-red-500">favorite</span> HP</span>
                  <div className="h-1.5 bg-slate-950 rounded-full overflow-hidden p-0.5 border border-white/5">
                    <div className="h-full bg-gradient-to-r from-red-600 to-red-400 rounded-full" style={{ width: `${hpPercentage}%` }}></div>
                  </div>
                </div>
                <div className="space-y-0.5">
                  <span className="font-rune text-[8px] text-slate-400 flex items-center gap-0.5"><span className="material-symbols-outlined text-[8px] text-sky-400">electric_bolt</span> MP Limit</span>
                  <div className="h-1.5 bg-slate-950 rounded-full overflow-hidden p-0.5 border border-white/5">
                    <div className="h-full bg-gradient-to-r from-sky-600 to-sky-400 rounded-full" style={{ width: `${mpPercentage}%` }}></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Vertical Gaming Navigation Menu */}
            <div className="space-y-1.5">
              <span className="font-rune text-[8px] text-slate-500 tracking-widest uppercase block pl-1">MENU MATRIX</span>
              {menuItems.map((item) => {
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveTab(item.id);
                      setShowSpiritGuide(false);
                    }}
                    className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl border text-left transition-all duration-200 cursor-pointer ${
                      isActive
                        ? "bg-secondary-gold/10 border-secondary-gold text-secondary-gold font-bold shadow-[0_0_15px_rgba(234,179,8,0.1)] scale-[1.02]"
                        : "bg-[#110d21]/60 border-white/5 text-slate-400 hover:text-white hover:border-white/15 hover:bg-[#110d21]"
                    }`}
                  >
                    <span className="material-symbols-outlined text-[20px]">{item.icon}</span>
                    <span className="font-rune text-[11px] uppercase tracking-widest leading-none mt-0.5">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quick Oracle Action & Logout Area */}
          <div className="space-y-2 pt-4 border-t border-white/[0.04]">
            <button
              onClick={() => setShowSpiritGuide(!showSpiritGuide)}
              className={`w-full h-10 rounded-xl flex items-center justify-center gap-2 border font-rune text-[10px] uppercase font-bold tracking-widest transition-all cursor-pointer ${
                showSpiritGuide
                  ? "bg-secondary-gold text-slate-950 border-secondary-gold shadow-[0_0_15px_rgba(234,179,8,0.4)]"
                  : "bg-indigo-950/20 text-[#cca9ef] border-secondary-gold/20 hover:border-secondary-gold"
              }`}
            >
              <span className="material-symbols-outlined text-sm font-bold">auto_awesome</span>
              {showSpiritGuide ? "EXITS ORACLE CHAMBER" : "SUMMONS SPIRIT GUIDE"}
            </button>
          </div>
        </aside>

        {/* FULL INTEGRATED VIEWPORT COLUMN (Undivided, spacious panel) */}
        <main className="col-span-9 flex flex-col h-full overflow-hidden px-4">
          {/* Active Work Panel view */}
          <div className="flex-1 overflow-y-auto no-scrollbar pr-1 pb-4">
            {showSpiritGuide ? (
              <div className="animate-fade-in py-2 max-w-lg mx-auto">
                <div className="flex justify-between items-center mb-4 border-b border-white/5 pb-2">
                  <h3 className="font-serif italic text-base font-black text-secondary-gold">The Celestial Chamber</h3>
                  <button onClick={() => setShowSpiritGuide(false)} className="font-rune text-[9px] uppercase text-slate-400 hover:text-secondary-gold flex items-center gap-0.5 cursor-pointer">
                    <span className="material-symbols-outlined text-xs">close</span> Exit Chamber
                  </button>
                </div>
                <AICompanion />
              </div>
            ) : (
              <div className="animate-fade-in h-full">
                {renderActiveTab()}
              </div>
            )}
          </div>
        </main>

      </div>
    </div>
  );
}

export default function App() {
  return (
    <GameProvider>
      <AppContent />
    </GameProvider>
  );
}
