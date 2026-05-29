import { useGame } from "../context/GameContext";

export default function JourneyMap() {
  const { character, triggerBattle, enemies } = useGame();

  if (!character) return null;

  const mapNodes = [
    {
      id: 1,
      name: "Enchanted Forest",
      subtitle: "The Whispering Glades",
      reqLevel: 1,
      enemyId: "enemy-forest",
      enemyName: "Forest Gwyllgi",
      desc: "An emerald wilderness where glowing phantom beasts ambush young knights.",
      imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBs9sshugJ7sy6wWQFjDN_O56cgU2NdbrUOrUrNihFwaPXu8pySxH30qYDM_qTinkR_m8NPwgijfNy1vIAn12pN9WhrwWWNei9hDTwu0nODg31GB9KzT1u7tKrjAZfzLDuj-J09QYxK1FisXgbzWHmzCvEi8R_y8xIlCfH5aZYdyUGcl3YDya2KNOT_404mFBruKgrsoctITHD42rvlvmIhPiqGNpHTcyia3Tr8D_R4DD7hCRhmVPgqjQKIL42VpVbtmQUx2eif3kE3",
      glowColor: "glow-emerald text-emerald-400"
    },
    {
      id: 2,
      name: "Ancient Ruins",
      subtitle: "Arches of the Dead",
      reqLevel: 3,
      enemyId: "enemy-ruins",
      enemyName: "Rubble Basilisk",
      desc: "Collapsed columns and stone serpents holding back ancient intelligence scrolls.",
      imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuAP3iXMN6bN4nriQrOkz2kiLlw9CbQHBMie3DwtpBA9DkFNykimXfA2pQm4FXkxjsvk59bl3-mTVmQHuFr3vHn7Uh78uqIYV9Km77UEEXZAzeQdEz3taivxzrDyIL-J9NSxlsnZufMrMcmYMTRhDQ6_tISAbxcZp7WlxDQI05-cB4C9MQEsyHeDIYrVo41oPzwFU-dXxl5j6A81t9Xtw_8NiUP6WE-rnr5reOmSCzicRqavEi0EnUhBbMcUfyzvBBLYk4Qz8gbxUTre",
      glowColor: "glow-gold text-secondary-gold"
    },
    {
      id: 3,
      name: "Shadow Castle",
      subtitle: "Sovereign of Night",
      reqLevel: 6,
      enemyId: "enemy-castle",
      enemyName: "Guardian Shadow-Knight",
      desc: "Cold granite halls patrolled by spectral guards holding Prince Lucien's homeland.",
      imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuC6uSVt38chedY2BBIbStTzLAl_u9CxwdmMZffmxHxduXAjnXKcz1OMvj-ktPA-fwarnFUWaHF3L5n1vIZNOzlHfTrqP0m7yxwyyO-Dw-LIZX0YYEuBxw3pa38Y6av0EG1Jskfkct3Bn1Zk35waSfreayh4sIt9Mh_8FFyv0AfTk-G5d2hMewHVXPX90bxhCJDNf6loFT1K_DbmswY9u4x0N5URMDAVRvCDmVq9t2DvWxWoIId64qwX-NUH2F4WOgvjUC3Cs-cUFgTN",
      glowColor: "glow-purple text-purple-400"
    },
    {
      id: 4,
      name: "Final Tower",
      subtitle: "Abode of the Malice",
      reqLevel: 10,
      enemyId: "enemy-tower",
      enemyName: "The Malicious Shadow King",
      desc: "A sky-piercing shard of obsidian where the Princess lies. Face the ultimate test.",
      imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuATGDrAqa68rB5pZe5tnWIWRB2UuTpRtuBaJ8Uq5iIX7az0QocFO85CDSR2pNV43ZWdtpMQt0FNgfoZKYgfSQvD6yBjbIirwAxjh9rnWGMsqBcFQK2t5hr4QF-62NTOaH223ZSk2O9npHaaavJMi1Mmtp5uRxdjnNNBwoqHVXGCa-xEnQc2RukOJwpmPLuIJ7gs2u8Jf6JcCANo1ZScCfXftrGFBqVpm55TrLce5zkq20-BfsmBnUOred5oBSgB5y1x_jrRMGyBitEV",
      glowColor: "glow-health text-health-red"
    }
  ];

  return (
    <div className="space-y-8 pb-12 animate-fade-in w-full max-w-lg lg:max-w-4xl mx-auto">
      {/* Campaign title description */}
      <section className="text-center space-y-2">
        <h2 className="font-serif text-3xl text-secondary-gold tracking-widest uppercase">The Map of Luciana</h2>
        <p className="font-sans text-xs text-on-surface-variant max-w-sm mx-auto leading-relaxed">
          Four crucial points of interest are holding down the black runes. Ascend Prince Lucien's level through daily tasks to tear down the locked gates!
        </p>
      </section>

      {/* Node Path Trail layout tree */}
      <div className="relative space-y-12">
        
        {/* Connection Trail Line (Vertical) */}
        <div className="absolute top-10 bottom-10 left-6 w-0.5 border-r border-dashed border-secondary-gold/20 z-0"></div>

        {mapNodes.map((node, index) => {
          const isUnlocked = character.level >= node.reqLevel;
          const isActiveArea = character.currentAreaId === node.id || (index === 0 && character.currentAreaId === 1);
          
          return (
            <div 
              key={node.id} 
              className={`flex items-start gap-4 relative z-10 transition-all ${
                isUnlocked ? "opacity-100" : "opacity-60"
              }`}
            >
              
              {/* Map Node Timeline Point */}
              <div 
                className={`w-12 h-12 rounded-full border-2 flex items-center justify-center shrink-0 shadow-lg ${
                  isUnlocked 
                    ? isActiveArea
                      ? "border-secondary-gold bg-secondary-gold/20 shadow-[0_0_15px_rgba(236,192,119,0.5)] scale-110"
                      : "border-secondary-gold bg-surface text-secondary-gold"
                    : "border-outline-variant/35 bg-[#141219] text-on-surface-variant/40"
                }`}
              >
                <span className="material-symbols-outlined text-xl">
                  {isUnlocked ? isActiveArea ? "location_searching" : "check" : "lock"}
                </span>
              </div>

              {/* Node Card Panel body */}
              <div className={`flex-1 glass-panel rounded-2xl overflow-hidden ${isUnlocked ? node.glowColor : "border-outline-variant/10 shadow-none bg-surface/20"}`}>
                
                {/* Visual Landscape Image */}
                <div className="h-32 w-full relative">
                  <img 
                    src={node.imageUrl} 
                    alt={node.name} 
                    className={`w-full h-full object-cover select-none ${isUnlocked ? "brightness-75 contrast-100" : "grayscale opacity-25"}`}
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/30 to-transparent"></div>
                  
                  {/* Status Badges Overlay */}
                  <span className={`absolute top-3 right-3 font-rune text-[9px] font-bold px-2 py-0.5 rounded-full border ${
                    isUnlocked 
                      ? "bg-emerald-glow/10 text-emerald-glow border-emerald-glow/20" 
                      : "bg-health-red/10 text-health-red border-health-red/20"
                  }`}>
                    {isUnlocked ? "GATE OPEN" : `REQS: LEVEL ${node.reqLevel}`}
                  </span>
                </div>

                <div className="p-5 space-y-2">
                  <div className="flex justify-between items-baseline">
                    <h3 className="font-serif text-xl font-bold text-on-surface">{node.name}</h3>
                    <span className="font-rune text-[10px] text-on-surface-variant uppercase tracking-wider">{node.subtitle}</span>
                  </div>

                  <p className="font-sans text-xs text-on-surface-variant/80 leading-relaxed">
                    {node.desc}
                  </p>

                  <div className="pt-3 border-t border-outline-variant/10 flex justify-between items-center bg-surface/5 px-2 py-1 rounded-lg">
                    <span className="font-rune text-[10px] text-on-surface-variant flex items-center gap-1">
                      <span className="material-symbols-outlined text-xs">skull</span> Guardian: <strong className="text-on-surface">{node.enemyName}</strong>
                    </span>

                    {isUnlocked ? (
                      <button 
                        onClick={() => triggerBattle(node.enemyId)}
                        className="flex items-center gap-1.5 px-4.5 py-2 rounded-lg bg-gradient-to-r from-secondary-gold to-dark-gold text-surface font-rune text-[10px] font-bold uppercase tracking-wider shadow-[0_0_10px_rgba(236,192,119,0.3)] hover:scale-105 active:scale-95 transition-transform"
                      >
                        <span className="material-symbols-outlined text-sm font-bold">swords</span> ATTACK
                      </button>
                    ) : (
                      <span className="font-rune text-[10px] text-health-red/60 uppercase">Locked</span>
                    )}
                  </div>
                </div>
              </div>

            </div>
          );
        })}

      </div>
    </div>
  );
}
