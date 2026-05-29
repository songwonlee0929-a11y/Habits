import { useGame } from "../context/GameContext";

export default function ShopInventory() {
  const { character, shopItems, buyShopItem, equipItem } = useGame();

  if (!character) return null;

  // Filter items into Categories
  const weapons = shopItems.filter(i => ["weapon", "shield"].includes(i.type));
  const armors = shopItems.filter(i => ["armor", "cape"].includes(i.type));
  const consumables = shopItems.filter(i => ["potion", "crystal"].includes(i.type));

  const rarityMetas = {
    common: "border-on-surface-variant/25 text-on-surface-variant bg-surface/20",
    rare: "border-blue-500/30 text-blue-400 bg-blue-500/5 shadow-[0_0_10px_rgba(59,130,246,0.15)]",
    epic: "border-purple-500/30 text-purple-400 bg-purple-500/5 shadow-[0_0_10px_rgba(168,85,247,0.15)]",
    legendary: "border-secondary-gold/45 text-secondary-gold bg-secondary-gold/5 shadow-[0_0_15px_rgba(236,192,119,0.3)] animate-pulse-slow"
  };

  const isEquipped = (itemId: string) => {
    return (
      character.equippedWeaponId === itemId ||
      character.equippedShieldId === itemId ||
      character.equippedArmorId === itemId ||
      character.equippedCapeId === itemId
    );
  };

  const getSlotEquippedId = (type: string) => {
    if (type === "weapon") return character.equippedWeaponId;
    if (type === "shield") return character.equippedShieldId;
    if (type === "armor") return character.equippedArmorId;
    if (type === "cape") return character.equippedCapeId;
    return null;
  };

  const renderItemCard = (item: any) => {
    const isOwned = getSlotEquippedId(item.type) === item.id || isEquipped(item.id);
    const rarityStyle = rarityMetas[item.rarity as keyof typeof rarityMetas];
    
    // Determine modifier label
    let modifierText = "";
    if (item.statType === "strength") modifierText = `+${item.statValue} Strength`;
    else if (item.statType === "focus") modifierText = `+${item.statValue} Focus`;
    else if (item.statType === "intel") modifierText = `+${item.statValue} Intelligence`;
    else if (item.statType === "talent") modifierText = `+${item.statValue} Talent`;
    else if (item.statType === "hp") modifierText = `+${item.statValue} Max Health`;
    else if (item.statType === "mana") modifierText = `+${item.statValue} Max Spell`;
    else if (item.statType === "instant_xp") modifierText = `+${item.statValue} Instant XP`;
    else if (item.statType === "instant_potion") modifierText = `+${item.statValue} Instant Health Heal`;

    return (
      <div 
        key={item.id}
        className={`glass-panel p-5 rounded-2xl border flex flex-col justify-between hover:translate-y-[-4px] transition-all relative ${rarityStyle}`}
      >
        {/* Rarity absolute indicator */}
        <span className="absolute top-3 right-3 font-rune text-[8px] tracking-widest uppercase opacity-70">
          {item.rarity}
        </span>

        <div>
          {/* Item graphic */}
          <div className="w-12 h-12 rounded-xl bg-surface flex items-center justify-center border border-secondary-gold/25 mb-3 group-hover:scale-105 transition-transform">
            <span className="material-symbols-outlined text-2xl text-secondary-gold">{item.iconName}</span>
          </div>

          <h4 className="font-serif text-lg font-bold text-on-surface tracking-wide">{item.name}</h4>
          <p className="font-sans text-xs text-on-surface-variant/80 mt-1 mb-4 min-h-[40px] leading-relaxed">
            {item.description}
          </p>
        </div>

        <div className="space-y-3 pt-3 border-t border-outline-variant/10">
          <div className="flex justify-between items-center">
            <span className="font-rune text-[10px] text-on-surface-variant uppercase">BENEFIT:</span>
            <strong className="font-rune text-xs text-secondary-gold uppercase">{modifierText}</strong>
          </div>

          {["weapon", "shield", "armor", "cape"].includes(item.type) ? (
            isEquipped(item.id) ? (
              <span className="w-full py-2.5 rounded-xl border border-secondary-gold text-secondary-gold text-xs font-rune font-bold text-center uppercase tracking-wider block bg-secondary-gold/5">
                🛡️ EQUIPPED ACTIVE
              </span>
            ) : (
              <button
                onClick={() => buyShopItem(item.id)}
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-secondary-gold to-dark-gold text-surface hover:scale-105 active:scale-95 transition-all font-rune text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-[0_0_10px_rgba(236,192,119,0.3)]"
              >
                <span className="material-symbols-outlined text-sm font-bold">payments</span>
                CLAIM / {item.cost}g
              </button>
            )
          ) : (
            <button
              onClick={() => buyShopItem(item.id)}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-secondary-gold to-dark-gold text-surface hover:scale-105 active:scale-95 transition-all font-rune text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-[0_0_10px_rgba(236,192,119,0.3)]"
            >
              <span className="material-symbols-outlined text-sm font-bold">payments</span>
              GULP / {item.cost}g
            </button>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-8 pb-12 animate-fade-in w-full max-w-lg lg:max-w-4xl mx-auto">
      
      {/* Blacksmith / Armoury Ambient Banner */}
      <div className="relative h-32 rounded-2xl overflow-hidden border border-white/10 shadow-lg group">
        <img 
          src="https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=800&q=80" 
          alt="Royal Armoury Blacksmith Workshop" 
          className="w-full h-full object-cover brightness-[0.7] group-hover:scale-105 transition-transform duration-[4000ms]"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent"></div>
        <div className="absolute bottom-3.5 left-4 text-left">
          <span className="font-rune text-[8px] text-secondary-gold tracking-widest uppercase block animate-pulse">LEGENDARY ARMAMENTS</span>
          <h2 className="font-serif italic text-lg font-black text-white leading-none">The Sovereign Forge</h2>
        </div>
      </div>

      {/* Scroll Header */}
      <section className="text-center space-y-2">
        <h2 className="font-serif text-3xl text-secondary-gold tracking-widest uppercase">The Royal Armoury</h2>
        <p className="font-sans text-xs text-on-surface-variant max-w-sm mx-auto leading-relaxed">
          Exchange your gathered Guild Coins to procure legendary obsidian armours and mystical starlight staffs, which amplify Prince Lucien's baseline combat values in turn battles.
        </p>
      </section>

      {/* Coins Ledger Board */}
      <div className="glass-panel p-5 rounded-2xl flex justify-between items-center border border-secondary-gold/30 bg-gradient-to-r from-[#1c1724] to-surface">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-secondary-gold/15 border border-secondary-gold/30 flex items-center justify-center">
            <span className="material-symbols-outlined text-secondary-gold text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>circle_notifications</span>
          </div>
          <div>
            <span className="font-rune text-[10px] text-on-surface-variant uppercase tracking-wider block">Thy Coins Balance</span>
            <span className="font-serif text-2xl font-bold text-secondary-gold">{character.coins} Gold Grains</span>
          </div>
        </div>
        <span className="font-rune text-[10px] text-[#cca9ef] bg-purple-500/10 border border-purple-500/30 px-3 py-1 rounded-full uppercase">Royal treasury</span>
      </div>

      {/* Armoury Categories */}
      <div className="space-y-8">
        
        {/* WEAPONS & SHIELDS */}
        <section className="space-y-4">
          <h3 className="font-serif text-xl font-semibold text-secondary-gold flex items-center gap-2 border-b border-outline-variant/15 pb-1">
            <span className="material-symbols-outlined text-secondary-gold">swords</span> Offensive & Defensive Armaments
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {weapons.map(item => renderItemCard(item))}
          </div>
        </section>

        {/* SUITS & CAPES */}
        <section className="space-y-4">
          <h3 className="font-serif text-xl font-semibold text-secondary-gold flex items-center gap-2 border-b border-outline-variant/15 pb-1">
            <span className="material-symbols-outlined text-secondary-gold">shield_person</span> Magical Robes & Capes
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {armors.map(item => renderItemCard(item))}
          </div>
        </section>

        {/* CONSUMABLES: POTIONS & CRYSTALS */}
        <section className="space-y-4">
          <h3 className="font-serif text-xl font-semibold text-secondary-gold flex items-center gap-2 border-b border-outline-variant/15 pb-1">
            <span className="material-symbols-outlined text-secondary-gold">science</span> Elixirs & Magic Crystals
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {consumables.map(item => renderItemCard(item))}
          </div>
        </section>

      </div>
    </div>
  );
}
