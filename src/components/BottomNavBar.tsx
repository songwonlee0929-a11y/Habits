import { useGame } from "../context/GameContext";

export default function BottomNavBar() {
  const { activeTab, setActiveTab } = useGame();

  const menuItems = [
    { id: "home", label: "Home", icon: "castle" },
    { id: "habits", label: "Habits", icon: "task_alt" },
    { id: "journey", label: "Journey", icon: "map" },
    { id: "battle", label: "Battle", icon: "swords" },
    { id: "shop", label: "Shop", icon: "storefront" },
    { id: "profile", label: "Profile", icon: "person" }
  ];

  return (
    <nav className="absolute bottom-0 left-0 w-full z-40 bg-[#0c0919] border-t border-white/10 shadow-[0_-8px_30px_rgba(0,0,0,0.9)] rounded-t-2xl">
      <div className="w-full flex justify-around items-center px-1.5 py-3 h-18">
        {menuItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center justify-center flex-1 h-full py-1 px-1 rounded-xl transition-all duration-300 relative ${
                isActive 
                  ? "text-secondary-gold bg-white/5 scale-105 shadow-[0_0_15px_rgba(234,179,8,0.1)] font-bold" 
                  : "text-slate-400 hover:text-white"
              }`}
            >
              {/* Active glow dot */}
              {isActive && (
                <span className="absolute -top-1 w-1.5 h-1.5 rounded-full bg-secondary-gold shadow-[0_0_8px_#ebaf08]"></span>
              )}
              
              <span 
                className={`material-symbols-outlined text-2xl transition-all ${isActive ? "text-secondary-gold fill-1" : ""}`}
                style={{ fontVariationSettings: isActive ? "'FILL' 1" : "'FILL' 0" }}
              >
                {item.icon}
              </span>

              <span className={`font-rune text-[9px] tracking-widest uppercase mt-1 ${isActive ? "text-secondary-gold font-bold" : "text-slate-500"}`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
