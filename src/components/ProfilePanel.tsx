import { useGame } from "../context/GameContext";

export default function ProfilePanel() {
  const { character, achievements, habits, shopItems, logout, resetAllGame } = useGame();

  if (!character) return null;

  // Find active gear names
  const weapon = shopItems.find(i => i.id === character.equippedWeaponId);
  const shield = shopItems.find(i => i.id === character.equippedShieldId);
  const armor = shopItems.find(i => i.id === character.equippedArmorId);
  const cape = shopItems.find(i => i.id === character.equippedCapeId);

  // Stats calculation
  const getGearContribution = (statName: "strength" | "focus" | "intel" | "talent") => {
    let gearsSum = 0;
    [weapon, shield, armor, cape].forEach(gear => {
      if (gear && gear.statType === statName) {
        gearsSum += gear.statValue;
      }
    });
    return gearsSum;
  };

  const winRatio = character.totalFights 
    ? Math.round((character.wonFights / character.totalFights) * 100) 
    : 0;

  const totalQuestMilestone = habits.length;

  return (
    <div className="space-y-8 pb-12 animate-fade-in w-full max-w-lg lg:max-w-4xl mx-auto">
      {/* Scroll Header */}
      <section className="text-center space-y-2">
        <h2 className="font-serif text-3xl text-secondary-gold tracking-widest uppercase">Chronicle of Legend</h2>
        <p className="font-sans text-xs text-on-surface-variant max-w-sm mx-auto leading-relaxed">
          The records of your bravery are carved upon the celestial steles of Luciana.
        </p>
      </section>

      {/* Hero card plate */}
      <div className="glass-panel p-6 rounded-2xl relative overflow-hidden flex flex-col items-center border border-secondary-gold/20 bg-[#16121f]">
        <div className="absolute top-2 right-2 flex items-center gap-1 text-[8px] font-rune tracking-widest border border-secondary-gold/20 px-2 py-0.5 rounded-full text-secondary-gold bg-secondary-gold/5">
          LVL {character.level}
        </div>

        <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-secondary-gold p-0.5 shadow-[0_0_15px_rgba(236,192,119,0.3)] bg-surface mb-3">
          <img 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuC6uSVt38chedY2BBIbStTzLAl_u9CxwdmMZffmxHxduXAjnXKcz1OMvj-ktPA-fwarnFUWaHF3L5n1vIZNOzlHfTrqP0m7yxwyyO-Dw-LIZX0YYEuBxw3pa38Y6av0EG1Jskfkct3Bn1Zk35waSfreayh4sIt9Mh_8FFyv0AfTk-G5d2hMewHVXPX90bxhCJDNf6loFT1K_DbmswY9u4x0N5URMDAVRvCDmVq9t2DvWxWoIId64qwX-NUH2F4WOgvjUC3Cs-cUFgTN" 
            alt="Lucien Gladiator Avatar" 
            className="w-full h-full object-cover rounded-full"
            referrerPolicy="no-referrer"
          />
        </div>

        <h3 className="font-serif text-2xl font-bold text-on-surface">{character.name}</h3>
        <p className="font-rune text-[10px] text-secondary-gold/80 uppercase tracking-widest mt-1">Warrior Prince of Luciana</p>

        {/* Dynamic Gear Items list */}
        <div className="grid grid-cols-2 gap-3 w-full mt-6 border-t border-outline-variant/10 pt-4">
          <div className="p-3 bg-surface/40 rounded-xl border border-outline-variant/15 flex items-center gap-2">
            <span className="material-symbols-outlined text-secondary-gold">swords</span>
            <div>
              <span className="font-rune text-[8px] text-on-surface-variant/55 uppercase block">Weapon Slot</span>
              <span className="font-sans text-xs font-semibold text-on-surface truncate-text">{weapon ? weapon.name : "Bare Hands"}</span>
            </div>
          </div>

          <div className="p-3 bg-surface/40 rounded-xl border border-outline-variant/15 flex items-center gap-2">
            <span className="material-symbols-outlined text-secondary-gold">shield</span>
            <div>
              <span className="font-rune text-[8px] text-on-surface-variant/55 uppercase block">Shield Slot</span>
              <span className="font-sans text-xs font-semibold text-on-surface truncate-text">{shield ? shield.name : "None equipped"}</span>
            </div>
          </div>

          <div className="p-3 bg-surface/40 rounded-xl border border-outline-variant/15 flex items-center gap-2">
            <span className="material-symbols-outlined text-secondary-gold">shield_person</span>
            <div>
              <span className="font-rune text-[8px] text-on-surface-variant/55 uppercase block">Armor Slot</span>
              <span className="font-sans text-xs font-semibold text-on-surface truncate-text">{armor ? armor.name : "Royal Linens"}</span>
            </div>
          </div>

          <div className="p-3 bg-surface/40 rounded-xl border border-outline-variant/15 flex items-center gap-2">
            <span className="material-symbols-outlined text-secondary-gold">potted_plant</span>
            <div>
              <span className="font-rune text-[8px] text-on-surface-variant/55 uppercase block">Cape Slot</span>
              <span className="font-sans text-xs font-semibold text-on-surface truncate-text">{cape ? cape.name : "None equipped"}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Breakdown Ledger */}
      <section className="glass-panel rounded-2xl p-6 space-y-4">
        <h4 className="font-serif text-lg font-bold text-on-surface flex items-center gap-2 border-b border-outline-variant/10 pb-2">
          <span className="material-symbols-outlined text-secondary-gold font-bold">radar</span> Attributes Grid Sheets
        </h4>
        
        <div className="space-y-3 font-rune text-xs">
          
          {/* Strength */}
          <div className="flex justify-between items-center bg-red-500/5 p-3.5 rounded-xl border border-red-500/10">
            <span className="flex items-center gap-2 text-red-400 font-bold uppercase"><span className="material-symbols-outlined text-sm">favorite</span> Strength</span>
            <span className="text-on-surface">Base {character.stats.strength} (+{getGearContribution("strength")} gear buff) = <strong>{character.stats.strength + getGearContribution("strength")}</strong></span>
          </div>

          {/* Focus */}
          <div className="flex justify-between items-center bg-purple-500/5 p-3.5 rounded-xl border border-purple-500/10">
            <span className="flex items-center gap-2 text-purple-400 font-bold uppercase"><span className="material-symbols-outlined text-sm">psychology</span> Focus</span>
            <span className="text-on-surface">Base {character.stats.focus} (+{getGearContribution("focus")} gear buff) = <strong>{character.stats.focus + getGearContribution("focus")}</strong></span>
          </div>

          {/* Intel */}
          <div className="flex justify-between items-center bg-amber-500/5 p-3.5 rounded-xl border border-amber-500/10">
            <span className="flex items-center gap-2 text-amber-400 font-bold uppercase"><span className="material-symbols-outlined text-sm">menu_book</span> Intelligence</span>
            <span className="text-on-surface">Base {character.stats.intel} (+{getGearContribution("intel")} gear buff) = <strong>{character.stats.intel + getGearContribution("intel")}</strong></span>
          </div>

          {/* Talent */}
          <div className="flex justify-between items-center bg-emerald-500/5 p-3.5 rounded-xl border border-emerald-500/10">
            <span className="flex items-center gap-2 text-emerald-400 font-bold uppercase"><span className="material-symbols-outlined text-sm">swords</span> Talent</span>
            <span className="text-on-surface">Base {character.stats.talent} (+{getGearContribution("talent")} gear buff) = <strong>{character.stats.talent + getGearContribution("talent")}</strong></span>
          </div>

        </div>
      </section>

      {/* Campaigns Historical Figures */}
      <section className="glass-panel rounded-2xl p-6 grid grid-cols-3 gap-2 text-center">
        <div className="p-3 bg-surface/30 rounded-xl border border-outline-variant/10">
          <span className="font-rune text-[8px] text-on-surface-variant/60 block uppercase mb-1">Quest Log Completions</span>
          <span className="font-serif text-2xl font-bold text-secondary-gold">{character.completedTaskCount}</span>
        </div>
        <div className="p-3 bg-surface/30 rounded-xl border border-outline-variant/10">
          <span className="font-rune text-[8px] text-on-surface-variant/60 block uppercase mb-1">Total Arena Struggles</span>
          <span className="font-serif text-2xl font-bold text-secondary-gold">{character.totalFights}</span>
        </div>
        <div className="p-3 bg-surface/30 rounded-xl border border-outline-variant/10">
          <span className="font-rune text-[8px] text-on-surface-variant/60 block uppercase mb-1">Arena Victory Indices</span>
          <span className="font-serif text-2xl font-bold text-emerald-glow">{winRatio}%</span>
        </div>
      </section>

      {/* Achievements badges collection */}
      <section className="glass-panel p-6 rounded-2xl space-y-4">
        <h4 className="font-serif text-lg font-bold text-on-surface border-b border-outline-variant/10 pb-2 flex items-center gap-2">
          <span className="material-symbols-outlined text-secondary-gold font-bold">workspace_premium</span> Legendary Medallions Unlocked
        </h4>

        <div className="grid grid-cols-2 gap-4">
          {achievements.map((ach) => {
            const isEarned = character.achievements.includes(ach.id);
            return (
              <div 
                key={ach.id}
                className={`p-4 rounded-xl border flex flex-col items-center text-center space-y-2 relative transition-all ${
                  isEarned 
                    ? `bg-gradient-to-b ${ach.badgeColor}/10 border-${ach.category === 'health' ? 'red' : 'indigo'}-500/20` 
                    : "border-outline-variant/15 opacity-40 bg-surface/20"
                }`}
              >
                <div className={`w-14 h-14 rounded-full flex items-center justify-center border shadow-inner ${
                  isEarned 
                    ? "bg-secondary-gold/10 border-secondary-gold/40 text-secondary-gold shadow-[0_0_10px_rgba(236,192,119,0.3)] animate-pulse" 
                    : "bg-surface border-outline-variant/20 text-on-surface-variant/30"
                }`}>
                  <span className="material-symbols-outlined text-2xl">{ach.iconName}</span>
                </div>
                
                <div>
                  <h5 className="font-serif text-sm font-bold text-on-surface">{ach.title}</h5>
                  <p className="font-sans text-[11px] text-on-surface-variant/80 mt-1 leading-snug">{ach.description}</p>
                </div>

                {!isEarned && (
                  <span className="absolute bottom-2 font-rune text-[7px] text-on-surface-variant/40 tracking-wider">LOCKED</span>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Reset Operations control panel */}
      <section className="glass-panel rounded-2xl p-6 space-y-4 border border-health-red/20 bg-red-500/5">
        <h5 className="font-serif text-lg font-bold text-health-red flex items-center gap-1.5 whitespace-pre">
          <span className="material-symbols-outlined font-bold">warning</span> Risk Zone
        </h5>
        <p className="font-sans text-xs text-on-surface-variant leading-relaxed">
          Tear down the castle mirrors and completely erase the narrative progress of Prince Lucien. This operation will purge your local crystal storage.
        </p>

        <div className="grid grid-cols-2 gap-4">
          <button 
            onClick={logout}
            className="h-11 border border-outline-variant/25 rounded-xl font-rune text-xs text-on-surface-variant uppercase hover:bg-surface/35 active:scale-95 transition-all"
          >
            Leave Realm (Exit)
          </button>
          
          <button 
            onClick={() => {
              if (confirm("Are you absolutely sure you want to reset all game state? Your record will be permanently lost!")) {
                resetAllGame();
              }
            }}
            className="h-11 rounded-xl bg-health-red hover:bg-red-700 text-on-surface font-rune text-xs font-bold uppercase tracking-wider active:scale-95 transition-all"
          >
            Reset Narrative
          </button>
        </div>
      </section>
    </div>
  );
}
