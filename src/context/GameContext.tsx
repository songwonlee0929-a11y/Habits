import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { 
  UserCharacter, 
  HabitTask, 
  HabitCategory, 
  ShopItem, 
  Enemy, 
  Achievement, 
  SpiritMessage 
} from "../types";
import { auth as firebaseAuth, db as firestoreDb, isFirebaseEnabled } from "../lib/firebase";
import { 
  onAuthStateChanged, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut,
  signInWithPopup, 
  GoogleAuthProvider 
} from "firebase/auth";
import { doc, getDoc, setDoc, updateDoc } from "firebase/firestore";

interface GameContextType {
  user: any; // Firebase user or guest
  character: UserCharacter | null;
  habits: HabitTask[];
  shopItems: ShopItem[];
  enemies: Enemy[];
  activeEnemy: Enemy | null;
  battleState: {
    playerHp: number;
    playerMaxHp: number;
    playerMana: number;
    playerMaxMana: number;
    phase: "inactive" | "player_turn" | "enemy_turn" | "victory" | "defeat";
    logs: string[];
    enemyEffects: string[];
  };
  achievements: Achievement[];
  spiritMessages: SpiritMessage[];
  isAiLoading: boolean;
  isFirebaseLoading: boolean;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  registerUser: (email: string, pass: string, name: string) => Promise<void>;
  loginUser: (email: string, pass: string) => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
  playAsGuest: (name: string) => void;
  addHabit: (title: string, description: string, category: HabitCategory) => void;
  completeHabit: (habitId: string) => void;
  deleteHabit: (habitId: string) => void;
  triggerBattle: (enemyId: string) => void;
  executePlayerAction: (actionType: "attack" | "spell" | "defend" | "potion" | "escape") => void;
  buyShopItem: (itemId: string) => void;
  equipItem: (itemId: string) => void;
  speakToSpirit: (msgText: string) => Promise<void>;
  triggerStatsLevelUp: () => void;
  skipToLevel: (lvl: number) => void;
  exitBattle: () => void;
  revivePlayer: (payCoins: boolean) => void;
  resetAllGame: () => void;
}

const GameContext = createContext<GameContextType | undefined>(undefined);

const SEED_HABITS: HabitTask[] = [
  {
    id: "habit-1",
    title: "Morning Knight Training",
    description: "Engage in 20 minutes of physical fitness or weight lifting to bolster Strength.",
    category: "health",
    streak: 3,
    isCompletedToday: false,
    completedAtList: [],
    xpReward: 30,
    coinsReward: 15,
    createdAt: new Date().toISOString()
  },
  {
    id: "habit-2",
    title: "Crystalline Focus Meditation",
    description: "Sit in silent mindfulness for 10 minutes to charge Focus and magical shields.",
    category: "mind",
    streak: 7,
    isCompletedToday: false,
    completedAtList: [],
    xpReward: 25,
    coinsReward: 12,
    createdAt: new Date().toISOString()
  },
  {
    id: "habit-3",
    title: "Archivist Calculus Studies",
    description: "Study calculus or academic textbooks to level up ancient Intelligence.",
    category: "school",
    streak: 0,
    isCompletedToday: false,
    completedAtList: [],
    xpReward: 40,
    coinsReward: 20,
    createdAt: new Date().toISOString()
  },
  {
    id: "habit-4",
    title: "Chamber Music Rehearsal",
    description: "Spend 15 minutes practicing piano or composing runes to nourish Talent.",
    category: "skills",
    streak: 1,
    isCompletedToday: false,
    completedAtList: [],
    xpReward: 35,
    coinsReward: 18,
    createdAt: new Date().toISOString()
  }
];

const STATIC_SHOP_ITEMS: ShopItem[] = [
  {
    id: "item-sword-1",
    name: "Obsidian Broadsword",
    description: "A dark heavy sword forged in shadow. Adds massive stat boost +15 Strength.",
    cost: 50,
    type: "weapon",
    statType: "strength",
    statValue: 15,
    rarity: "rare",
    iconName: "swords"
  },
  {
    id: "item-staff-1",
    name: "Crystalline Wizard Staff",
    description: "A pulsating glass wand dripping with raw mana. Adds +20 Intelligence.",
    cost: 95,
    type: "weapon",
    statType: "intel",
    statValue: 20,
    rarity: "epic",
    iconName: "hand_sparkler"
  },
  {
    id: "item-shield-1",
    name: "Aegis of Valor",
    description: "An gilded round-shield engraved with holy cross runes. Adds +10 Focus.",
    cost: 40,
    type: "shield",
    statType: "focus",
    statValue: 10,
    rarity: "rare",
    iconName: "shield"
  },
  {
    id: "item-armor-1",
    name: "Aethelgard Plate Armor",
    description: "Gleaming steel chestplate inscribed with protective enchantments. Adds +22 Focus and +40 Max HP.",
    cost: 140,
    type: "armor",
    statType: "hp",
    statValue: 40,
    rarity: "legendary",
    iconName: "shield_person"
  },
  {
    id: "item-cape-1",
    name: "Mist-Weaver Shroud",
    description: "A tattered purple cape that floats as if submerged in dark water. Adds +12 Talent.",
    cost: 55,
    type: "cape",
    statType: "talent",
    statValue: 12,
    rarity: "epic",
    iconName: "potted_plant"
  },
  {
    id: "item-potion-hp",
    name: "Royal Elixir of Life",
    description: "Bubbling red syrup that instantly mends severe cuts. Recovers +120 HP.",
    cost: 15,
    type: "potion",
    statType: "instant_potion",
    statValue: 120,
    rarity: "common",
    iconName: "science"
  },
  {
    id: "item-potion-mp",
    name: "Essence of Arcane Mana",
    description: "Glowing celestial liquid that refills spell limits. Recovers +60 Mana.",
    cost: 15,
    type: "potion",
    statType: "mana",
    statValue: 60,
    rarity: "common",
    iconName: "science"
  },
  {
    id: "item-crystal-xp",
    name: "Shining Starlight Fragment",
    description: "Crushing this glass orb releases pure knowledge, granting +150 XP.",
    cost: 30,
    type: "crystal",
    statType: "instant_xp",
    statValue: 150,
    rarity: "rare",
    iconName: "brightness_high"
  }
];

const STATIC_ENEMIES: Enemy[] = [
  {
    id: "enemy-forest",
    name: "Enchanted Forest Gwyllgi",
    description: "A glowing blue phantom wolf that stalks travelers inside the Enchanted Forest.",
    maxHp: 80,
    hp: 80,
    attack: 8,
    dropCoins: 15,
    dropXp: 40,
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBs9sshugJ7sy6wWQFjDN_O56cgU2NdbrUOrUrNihFwaPXu8pySxH30qYDM_qTinkR_m8NPwgijfNy1vIAn12pN9WhrwWWNei9hDTwu0nODg31GB9KzT1u7tKrjAZfzLDuj-J09QYxK1FisXgbzWHmzCvEi8R_y8xIlCfH5aZYdyUGcl3YDya2KNOT_404mFBruKgrsoctITHD42rvlvmIhPiqGNpHTcyia3Tr8D_R4DD7hCRhmVPgqjQKIL42VpVbtmQUx2eif3kE3"
  },
  {
    id: "enemy-ruins",
    name: "Ancient Rubble Basilisk",
    description: "A stone serpent lurking under collapsed arches, petrifying unwary scholars.",
    maxHp: 160,
    hp: 160,
    attack: 16,
    dropCoins: 30,
    dropXp: 80,
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuAP3iXMN6bN4nriQrOkz2kiLlw9CbQHBMie3DwtpBA9DkFNykimXfA2pQm4FXkxjsvk59bl3-mTVmQHuFr3vHn7Uh78uqIYV9Km77UEEXZAzeQdEz3taivxzrDyIL-J9NSxlsnZufMrMcmYMTRhDQ6_tISAbxcZp7WlxDQI05-cB4C9MQEsyHeDIYrVo41oPzwFU-dXxl5j6A81t9Xtw_8NiUP6WE-rnr5reOmSCzicRqavEi0EnUhBbMcUfyzvBBLYk4Qz8gbxUTre"
  },
  {
    id: "enemy-wraith",
    name: "Procrastination Wraith",
    description: "An ink-colored study-bane ghost. Grows stronger whenever academic duties are neglected.",
    maxHp: 200,
    hp: 200,
    attack: 18,
    dropCoins: 45,
    dropXp: 110,
    imageUrl: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=400&auto=format&fit=crop"
  },
  {
    id: "enemy-glutton",
    name: "The Glutton Beast",
    description: "A bloated dark crimson beast fueled by lethargy. Saps Prince Lucien's physical health.",
    maxHp: 290,
    hp: 290,
    attack: 26,
    dropCoins: 55,
    dropXp: 140,
    imageUrl: "https://images.unsplash.com/photo-1579546929518-9e396f3cc809?q=80&w=400&auto=format&fit=crop"
  },
  {
    id: "enemy-sorcerer",
    name: "Blue Light Sorcerer",
    description: "An ancient cyan spellcaster projecting sleepless electronic rays that drains focus.",
    maxHp: 380,
    hp: 380,
    attack: 34,
    dropCoins: 75,
    dropXp: 200,
    imageUrl: "https://images.unsplash.com/photo-1516156008625-3a9d6067ffd5?q=80&w=400&auto=format&fit=crop"
  },
  {
    id: "enemy-castle",
    name: "Guardian Shadow-Knight",
    description: "A hollow shell of armor held together by dark spells inside the Shadow Castle.",
    maxHp: 280,
    hp: 280,
    attack: 26,
    dropCoins: 60,
    dropXp: 160,
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuC6uSVt38chedY2BBIbStTzLAl_u9CxwdmMZffmxHxduXAjnXKcz1OMvj-ktPA-fwarnFUWaHF3L5n1vIZNOzlHfTrqP0m7yxwyyO-Dw-LIZX0YYEuBxw3pa38Y6av0EG1Jskfkct3Bn1Zk35waSfreayh4sIt9Mh_8FFyv0AfTk-G5d2hMewHVXPX90bxhCJDNf6loFT1K_DbmswY9u4x0N5URMDAVRvCDmVq9t2DvWxWoIId64qwX-NUH2F4WOgvjUC3Cs-cUFgTN"
  },
  {
    id: "enemy-tower",
    name: "The Malicious Shadow King",
    description: "The author of the realm's dark plague. Controls the black sun from the Final Tower.",
    maxHp: 500,
    hp: 500,
    attack: 42,
    dropCoins: 150,
    dropXp: 400,
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuATGDrAqa68rB5pZe5tnWIWRB2UuTpRtuBaJ8Uq5iIX7az0QocFO85CDSR2pNV43ZWdtpMQt0FNgfoZKYgfSQvD6yBjbIirwAxjh9rnWGMsqBcFQK2t5hr4QF-62NTOaH223ZSk2O9npHaaavJMi1Mmtp5uRxdjnNNBwoqHVXGCa-xEnQc2RukOJwpmPLuIJ7gs2u8Jf6JcCANo1ZScCfXftrGFBqVpm55TrLce5zkq20-BfsmBnUOred5oBSgB5y1x_jrRMGyBitEV"
  }
];

const STATIC_ACHIEVEMENTS: Achievement[] = [
  {
    id: "ach-1",
    title: "Forest Guardian",
    description: "Defeat your first beast in the Enchanted Forest.",
    category: "health",
    reqValue: 1,
    iconName: "park",
    badgeColor: "from-emerald-600 to-teal-800"
  },
  {
    id: "ach-2",
    title: "Zen Arcanist",
    description: "Achieve a 5-day streak in physical or mental mindfulness habits.",
    category: "mind",
    reqValue: 5,
    iconName: "psychology",
    badgeColor: "from-purple-600 to-indigo-950"
  },
  {
    id: "ach-3",
    title: "Grand Archivist",
    description: "Gain 30 levels of academic Intelligence.",
    category: "school",
    reqValue: 30,
    iconName: "menu_book",
    badgeColor: "from-amber-600 to-orange-950"
  },
  {
    id: "ach-4",
    title: "Chamber Virtuoso",
    description: "Unlock Epic gear or higher from the Royal Armoury.",
    category: "skills",
    reqValue: 1,
    iconName: "workspace_premium",
    badgeColor: "from-yellow-500 to-amber-900"
  },
  {
    id: "ach-5",
    title: "7-Day Streak Master",
    description: "Maintain a consecutive 7-day streak in your heroic vows.",
    category: "general",
    reqValue: 7,
    iconName: "local_fire_department",
    badgeColor: "from-orange-500 via-red-500 to-yellow-600"
  }
];

const INITIAL_SPIRIT_CHAT: SpiritMessage[] = [
  {
    id: "init-1",
    sender: "spirit",
    text: "Hail, Prince Lucien! I am Astra, your ancient spirit companion. Your kingdom lies in shadows, overrun by the dark magic of the Shadow King. BUT, you are not powerless! Each task you accomplish in your real life—whether studying academe, reinforcing physical health, composing arts, or mastering focus—directly reconstructs your celestial level and awards you legendary weapons. What core habits shall we target first today, My Prince?",
    timestamp: new Date().toISOString()
  }
];

const DEFAULT_CHARACTER = (uid: string, name: string): UserCharacter => ({
  uid,
  name: name || "Prince Lucien",
  level: 1,
  xp: 0,
  xpToNextLevel: 100,
  coins: 30,
  hp: 100,
  maxHp: 100,
  mana: 40,
  maxMana: 40,
  stats: {
    strength: 5,
    focus: 5,
    intel: 5,
    talent: 5
  },
  equippedWeaponId: null,
  equippedArmorId: null,
  equippedShieldId: null,
  equippedCapeId: null,
  currentAreaId: 1,
  unlockedAreas: [1],
  completedTaskCount: 0,
  totalFights: 0,
  wonFights: 0,
  achievements: []
});

export function GameProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<any>(null);
  const [character, setCharacter] = useState<UserCharacter | null>(null);
  const [habits, setHabits] = useState<HabitTask[]>(SEED_HABITS);
  const [shopItems, setShopItems] = useState<ShopItem[]>(STATIC_SHOP_ITEMS);
  const [enemies] = useState<Enemy[]>(STATIC_ENEMIES);
  const [activeEnemy, setActiveEnemy] = useState<Enemy | null>(null);
  const [battleState, setBattleState] = useState<any>({
    playerHp: 100,
    playerMaxHp: 100,
    playerMana: 40,
    playerMaxMana: 40,
    phase: "inactive",
    logs: ["Prepare yourself for the upcoming trials!"],
    enemyEffects: []
  });
  const [spiritMessages, setSpiritMessages] = useState<SpiritMessage[]>(INITIAL_SPIRIT_CHAT);
  
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [isFirebaseLoading, setIsFirebaseLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("home"); // home, habits, journey, battle, shop, profile

  // Monitor Authentication State
  useEffect(() => {
    if (isFirebaseEnabled && firebaseAuth) {
      const unsubscribe = onAuthStateChanged(firebaseAuth, async (firebaseUser) => {
        setIsFirebaseLoading(true);
        if (firebaseUser) {
          setUser(firebaseUser);
          await loadUserRemoteData(firebaseUser.uid, firebaseUser.displayName || firebaseUser.email || "Lucien");
        } else {
          // Fall back to localStorage guest
          const guestUser = localStorage.getItem("lucien_guest_profile");
          if (guestUser) {
            const parsed = JSON.parse(guestUser);
            setUser({ uid: "guest-uid", displayName: parsed.name, email: "guest@lucien.rpg" });
            loadLocalData();
          } else {
            setUser(null);
            setCharacter(null);
          }
        }
        setIsFirebaseLoading(false);
      });
      return () => unsubscribe();
    } else {
      // Offline/Local mode only
      loadLocalData();
      setIsFirebaseLoading(false);
    }
  }, []);

  // Save changes locally whenever state changes
  useEffect(() => {
    if (character) {
      localStorage.setItem("lucien_character", JSON.stringify(character));
      localStorage.setItem("lucien_habits", JSON.stringify(habits));
      localStorage.setItem("lucien_shop", JSON.stringify(shopItems));
      localStorage.setItem("lucien_chat", JSON.stringify(spiritMessages));
      
      // Perform background async sync to firestore if logged in
      if (isFirebaseEnabled && user && user.uid !== "guest-uid") {
        saveUserRemoteData(user.uid);
      }
    }
  }, [character, habits, shopItems, spiritMessages]);

  const loadLocalData = () => {
    const localChar = localStorage.getItem("lucien_character");
    const localHabits = localStorage.getItem("lucien_habits");
    const localShop = localStorage.getItem("lucien_shop");
    const localChat = localStorage.getItem("lucien_chat");

    if (localChar) {
      setCharacter(JSON.parse(localChar));
    } else {
      setCharacter(DEFAULT_CHARACTER("guest-uid", "Prince Lucien"));
    }

    if (localHabits) setHabits(JSON.parse(localHabits));
    if (localShop) setShopItems(JSON.parse(localShop));
    if (localChat) setSpiritMessages(JSON.parse(localChat));
  };

  const loadUserRemoteData = async (uid: string, fallbackName: string) => {
    try {
      if (!firestoreDb) return;
      const docRef = doc(firestoreDb, "profiles", uid);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        const data = docSnap.data();
        if (data.character) setCharacter(data.character);
        if (data.habits) setHabits(data.habits);
        if (data.shopItems) setShopItems(data.shopItems);
        if (data.spiritMessages) setSpiritMessages(data.spiritMessages);
        console.log("🌟 Successfully synchronized remote data from Firestore");
      } else {
        // First login, initialize Firestore doc
        const initChar = DEFAULT_CHARACTER(uid, fallbackName);
        setCharacter(initChar);
        await setDoc(docRef, {
          character: initChar,
          habits: SEED_HABITS,
          shopItems: STATIC_SHOP_ITEMS,
          spiritMessages: INITIAL_SPIRIT_CHAT,
          updatedAt: new Date().toISOString()
        });
        console.log("🌟 Successfully created new remote Firestore outline file for:", fallbackName);
      }
    } catch (err) {
      console.warn("❌ Failed to query firestore. Playing with localized configurations fallback.", err);
      loadLocalData();
    }
  };

  const saveUserRemoteData = async (uid: string) => {
    if (!firestoreDb || !character) return;
    try {
      const docRef = doc(firestoreDb, "profiles", uid);
      await updateDoc(docRef, {
        character,
        habits,
        shopItems,
        spiritMessages,
        updatedAt: new Date().toISOString()
      });
    } catch (err) {
      console.warn("❌ Firestore save silent alert:", err);
    }
  };

  // Authentications
  const registerUser = async (email: string, pass: string, name: string) => {
    if (!isFirebaseEnabled || !firebaseAuth) {
      // Simulate guest registration
      const mockUser = { name, uid: "guest-uid", email };
      localStorage.setItem("lucien_guest_profile", JSON.stringify(mockUser));
      setUser({ uid: "guest-uid", displayName: name, email });
      setCharacter(DEFAULT_CHARACTER("guest-uid", name));
      return;
    }
    const cred = await createUserWithEmailAndPassword(firebaseAuth, email, pass);
    setUser(cred.user);
    const mockChar = DEFAULT_CHARACTER(cred.user.uid, name);
    setCharacter(mockChar);
  };

  const loginUser = async (email: string, pass: string) => {
    if (!isFirebaseEnabled || !firebaseAuth) {
      // Try guest verify
      const cached = localStorage.getItem("lucien_guest_profile");
      if (cached) {
        const parsed = JSON.parse(cached);
        if (parsed.email === email) {
          setUser({ uid: "guest-uid", displayName: parsed.name, email });
          loadLocalData();
          return;
        }
      }
      throw new Error("No offline guest matching credentials. Click Play as Guest instead!");
    }
    const cred = await signInWithEmailAndPassword(firebaseAuth, email, pass);
    setUser(cred.user);
  };

  const loginWithGoogle = async () => {
    if (!isFirebaseEnabled || !firebaseAuth) {
      throw new Error("Google login is unavailable because Firebase is unconfigured.");
    }
    const provider = new GoogleAuthProvider();
    const cred = await signInWithPopup(firebaseAuth, provider);
    setUser(cred.user);
  };

  const logout = async () => {
    if (isFirebaseEnabled && firebaseAuth) {
      await signOut(firebaseAuth);
    }
    localStorage.removeItem("lucien_guest_profile");
    setUser(null);
    setCharacter(null);
    setSpiritMessages(INITIAL_SPIRIT_CHAT);
    setHabits(SEED_HABITS);
    setShopItems(STATIC_SHOP_ITEMS);
    setActiveTab("home");
  };

  const playAsGuest = (name: string) => {
    const cleanNick = name.trim() || "Prince Lucien";
    const guestData = { name: cleanNick, email: "guest@lucien.rpg", uid: "guest-uid" };
    localStorage.setItem("lucien_guest_profile", JSON.stringify(guestData));
    setUser({ uid: "guest-uid", displayName: cleanNick, email: "guest@lucien.rpg" });
    setCharacter(DEFAULT_CHARACTER("guest-uid", cleanNick));
    setHabits(SEED_HABITS);
    setShopItems(STATIC_SHOP_ITEMS);
    setSpiritMessages(INITIAL_SPIRIT_CHAT);
  };

  // Habits Logic
  const addHabit = (title: string, description: string, category: HabitCategory) => {
    const newHabit: HabitTask = {
      id: "habit-" + Date.now(),
      title: title.trim(),
      description: description.trim() || `Nourish your inner strength for the ${category} discipline limit.`,
      category,
      streak: 0,
      isCompletedToday: false,
      completedAtList: [],
      xpReward: Math.floor(Math.random() * 15) + 20, // 20 - 35
      coinsReward: Math.floor(Math.random() * 10) + 10, // 10 - 20
      createdAt: new Date().toISOString()
    };
    setHabits((prev) => [newHabit, ...prev]);
  };

  const completeHabit = (habitId: string) => {
    if (!character) return;

    setHabits((prev) => 
      prev.map((h) => {
        if (h.id === habitId) {
          if (h.isCompletedToday) return h; // already completed today
          
          const nowISO = new Date().toISOString();
          const nextStreak = h.streak + 1;
          
          // Calculate streak multiplier
          let multiplier = 1.0;
          if (nextStreak >= 7) multiplier = 1.5;
          else if (nextStreak >= 5) multiplier = 1.4;
          else if (nextStreak >= 3) multiplier = 1.2;

          // Allocate reward with multiplier applied
          const finalXp = Math.round(h.xpReward * multiplier);
          const finalCoins = Math.round(h.coinsReward * multiplier);
          triggerRewards(finalXp, finalCoins, h.category);

          return {
            ...h,
            streak: nextStreak,
            isCompletedToday: true,
            completedAtList: [nowISO, ...h.completedAtList]
          };
        }
        return h;
      })
    );
  };

  const triggerRewards = (xp: number, coins: number, category: HabitCategory) => {
    if (!character) return;

    setCharacter((prevChar) => {
      if (!prevChar) return null;

      // Increment target category stat points directly!
      const finalStats = { ...prevChar.stats };
      if (category === "health") finalStats.strength += 1;
      else if (category === "mind") finalStats.focus += 1;
      else if (category === "school") finalStats.intel += 1;
      else if (category === "skills") finalStats.talent += 1;

      // Add rewards with dynamic stats modifications
      let newXp = prevChar.xp + xp;
      let newLevel = prevChar.level;
      let newXpToNext = prevChar.xpToNextLevel;

      while (newXp >= newXpToNext) {
        newXp -= newXpToNext;
        newLevel += 1;
        newXpToNext = Math.floor(newXpToNext * 1.4);
        // Level up trigger
        console.log("🎉 Prince Lucien achieved Level up! Current level:", newLevel);
        spiritMessages.unshift({
          id: "lvl-" + Date.now(),
          sender: "spirit",
          text: `🎯 Spectacular achievement, Prince Lucien! You have ascended to Level ${newLevel}! Your stamina, maximum health, and base attributes swell with radiant magical vapor!`,
          timestamp: new Date().toISOString()
        });
      }

      // Check achievements
      const earnedAchievements = [...prevChar.achievements];
      STATIC_ACHIEVEMENTS.forEach((ach) => {
        if (!earnedAchievements.includes(ach.id)) {
          // evaluate conditions
          if (ach.id === "ach-1" && (prevChar.wonFights >= 1 || prevChar.unlockedAreas.includes(2))) {
            earnedAchievements.push(ach.id);
          } else if (ach.id === "ach-2" && (finalStats.strength >= 5 || finalStats.focus >= 5)) {
            earnedAchievements.push(ach.id);
          } else if (ach.id === "ach-3" && finalStats.intel >= 15) {
            earnedAchievements.push(ach.id);
          } else if (ach.id === "ach-4" && (prevChar.equippedWeaponId || prevChar.equippedArmorId || prevChar.equippedShieldId || prevChar.equippedCapeId)) {
            earnedAchievements.push(ach.id);
          } else if (ach.id === "ach-5") {
            const hasSevenStreak = habits.some(h => h.streak >= 7);
            if (hasSevenStreak) {
              earnedAchievements.push(ach.id);
            }
          }
        }
      });

      return {
        ...prevChar,
        level: newLevel,
        xp: newXp,
        xpToNextLevel: newXpToNext,
        coins: prevChar.coins + coins,
        stats: finalStats,
        completedTaskCount: prevChar.completedTaskCount + 1,
        achievements: earnedAchievements,
        hp: prevChar.maxHp, // heal player on leveling / tasking
        mana: prevChar.maxMana
      };
    });
  };

  const deleteHabit = (habitId: string) => {
    setHabits((prev) => prev.filter((h) => h.id !== habitId));
  };

  // Battles Logic
  const triggerBattle = (enemyId: string) => {
    if (!character) return;
    const targetEnemy = enemies.find((e) => e.id === enemyId);
    if (!targetEnemy) return;

    setActiveEnemy({ ...targetEnemy });
    setBattleState({
      playerHp: character.maxHp,
      playerMaxHp: character.maxHp,
      playerMana: character.mana,
      playerMaxMana: character.maxMana,
      phase: "player_turn",
      logs: [`🗡️ Ancient danger! A wild ${targetEnemy.name} emerges directly in your pathway!`, "Choose your combat move! Use Broadsword strikes or cast ancient spells."],
      enemyEffects: []
    });
    setActiveTab("battle");
  };

  const executePlayerAction = (actionType: "attack" | "spell" | "defend" | "potion" | "escape") => {
    if (!character || !activeEnemy || battleState.phase !== "player_turn") return;

    const currentLogs = [...battleState.logs];
    let damageToEnemy = 0;
    let nextPhase: "enemy_turn" | "victory" | "defeat" | "inactive" = "enemy_turn";
    let updatedPlayerHp = battleState.playerHp;
    let updatedPlayerMana = battleState.playerMana;
    let updatedEnemyHp = activeEnemy.hp;

    // Get stats with equipment modifies included
    const getActiveStatValue = (statName: keyof typeof character.stats) => {
      let val = character.stats[statName];
      // Search active attachments
      const weapon = shopItems.find(i => i.id === character.equippedWeaponId);
      const shield = shopItems.find(i => i.id === character.equippedShieldId);
      const armor = shopItems.find(i => i.id === character.equippedArmorId);
      const cape = shopItems.find(i => i.id === character.equippedCapeId);

      [weapon, shield, armor, cape].forEach(item => {
        if (item && item.statType === statName) {
          val += item.statValue;
        }
      });
      return val;
    };

    if (actionType === "attack") {
      // Calculate standard physical sword damage
      const strBonus = getActiveStatValue("strength");
      damageToEnemy = Math.floor(10 + strBonus * 1.5 + (Math.random() * 8));
      
      updatedEnemyHp = Math.max(0, updatedEnemyHp - damageToEnemy);
      currentLogs.push(`⚔️ You swing your Broadsword! You inflict ${damageToEnemy} sharp damage to the ${activeEnemy.name}.`);
    } else if (actionType === "spell") {
      // Spell requires at least 15 Mana
      if (updatedPlayerMana < 15) {
        currentLogs.push("❌ Out of spell energy! You do not have enough Mana (needs 15 mana). Choose physical strike instead.");
        setBattleState(prev => ({ ...prev, logs: currentLogs }));
        return;
      }
      updatedPlayerMana -= 15;
      const intBonus = getActiveStatValue("intel");
      damageToEnemy = Math.floor(25 + intBonus * 2.5 + (Math.random() * 12));
      
      updatedEnemyHp = Math.max(0, updatedEnemyHp - damageToEnemy);
      currentLogs.push(`☄️ Spell Flame! You concentrate starlight runes and deal ${damageToEnemy} magic burst to the ${activeEnemy.name}. (Used 15 Mana)`);
    } else if (actionType === "defend") {
      // Defend blocks 60% of next turn damage, and generates 10 player mana refill!
      updatedPlayerMana = Math.min(battleState.playerMaxMana, updatedPlayerMana + 10);
      currentLogs.push("🛡️ Aegis Stance! You lift your shields to block incoming thrusts and meditate, recovering +10 Mana.");
      battleState.enemyEffects.push("defend_active"); // custom block signal
    } else if (actionType === "potion") {
      // Look if user has standard healing potion in active inventory / shop purchased
      const currentHPPotions = shopItems.filter(i => i.id === "item-potion-hp");
      
      // Heal user instantly and recover
      const hpRecovery = 80 + getActiveStatValue("focus") * 2;
      updatedPlayerHp = Math.min(battleState.playerMaxHp, updatedPlayerHp + hpRecovery);
      currentLogs.push(`🧪 Relieve vial! You gulp an Elixir of Life, restoring ${hpRecovery} HP to your body.`);
    } else if (actionType === "escape") {
      currentLogs.push("🏃 Retreat! You cast a brief smoke screen and flee safely to safe ground.");
      setActiveEnemy(null);
      setBattleState(prev => ({ ...prev, phase: "inactive", logs: currentLogs }));
      setActiveTab("home");
      return;
    }

    // React check if enemy dead
    if (updatedEnemyHp <= 0) {
      nextPhase = "victory";
      currentLogs.push(`🎉 Victory! The colossal ${activeEnemy.name} crumbles to pieces as mystical dust!`);
      currentLogs.push(`🎁 Rewards gained: +${activeEnemy.dropXp} XP, +${activeEnemy.dropCoins} Guild Gold!`);
      
      // Modify character progress
      setCharacter(prev => {
        if (!prev) return null;
        
        let earnedAchievements = [...prev.achievements];
        if (activeEnemy.id === "enemy-forest" && !earnedAchievements.includes("ach-1")) {
          earnedAchievements.push("ach-1");
        }

        // unlock areas
        let nextUnlocked = [...prev.unlockedAreas];
        let currentArea = prev.currentAreaId;
        if (activeEnemy.id === "enemy-forest" && !nextUnlocked.includes(2)) nextUnlocked.push(2);
        if (activeEnemy.id === "enemy-ruins" && !nextUnlocked.includes(3)) nextUnlocked.push(3);
        if (activeEnemy.id === "enemy-castle" && !nextUnlocked.includes(4)) nextUnlocked.push(4);

        let finalXp = prev.xp + activeEnemy.dropXp;
        let finalLevel = prev.level;
        let finalXpToNext = prev.xpToNextLevel;

        while (finalXp >= finalXpToNext) {
          finalXp -= finalXpToNext;
          finalLevel += 1;
          finalXpToNext = Math.floor(finalXpToNext * 1.4);
          
          spiritMessages.unshift({
            id: "lvl-" + Date.now(),
            sender: "spirit",
            text: `🎯 Phenomenal struggle Prince! You reached Level ${finalLevel}! The Shadow King trembles!`,
            timestamp: new Date().toISOString()
          });
        }

        return {
          ...prev,
          coins: prev.coins + activeEnemy.dropCoins,
          level: finalLevel,
          xp: finalXp,
          xpToNextLevel: finalXpToNext,
          unlockedAreas: nextUnlocked,
          totalFights: prev.totalFights + 1,
          wonFights: prev.wonFights + 1,
          achievements: earnedAchievements
        };
      });

      setActiveEnemy(prev => prev ? { ...prev, hp: 0 } : null);
      setBattleState(prev => ({
        ...prev,
        playerHp: updatedPlayerHp,
        playerMana: updatedPlayerMana,
        phase: nextPhase,
        logs: currentLogs
      }));
      return;
    }

    // If Alive, proceed to enemy AI turn
    setBattleState(prev => ({
      ...prev,
      playerHp: updatedPlayerHp,
      playerMana: updatedPlayerMana,
      phase: "enemy_turn",
      logs: currentLogs
    }));
    setActiveEnemy(prevEnemy => prevEnemy ? { ...prevEnemy, hp: updatedEnemyHp } : null);

    // AI Attack turn simulation with timeout for combat pacing
    setTimeout(() => {
      setBattleState(lastState => {
        const logsClone = [...lastState.logs];
        const isDefending = lastState.enemyEffects.includes("defend_active");
        
        let rawAttack = activeEnemy.attack + Math.floor(Math.random() * 6);
        if (isDefending) {
          rawAttack = Math.floor(rawAttack * 0.4); // reduce damage
        }

        // Subtract gear defense modifiers
        const armorItemsDefense = getActiveStatValue("focus") / 2;
        const finalDamage = Math.max(2, Math.floor(rawAttack - armorItemsDefense));

        const nextHp = Math.max(0, lastState.playerHp - finalDamage);
        
        logsClone.push(`👹 General Alert! The ${activeEnemy.name} retaliates with full kinetic impact! It deals ${finalDamage} physical damage points.`);
        
        let roundPhase: "player_turn" | "defeat" = "player_turn";
        if (nextHp <= 0) {
          roundPhase = "defeat";
          logsClone.push(`💀 Fallen Knight! Prince Lucien's health bar was depleted. You must study and train more to expand of your strength!`);
        }

        return {
          ...lastState,
          playerHp: nextHp,
          logs: logsClone,
          phase: roundPhase,
          enemyEffects: [] // clear defense active state
        };
      });
    }, 1200);
  };

  // Buy item
  const buyShopItem = (itemId: string) => {
    if (!character) return;
    const item = shopItems.find(i => i.id === itemId);
    if (!item) return;

    if (character.coins < item.cost) {
      alert("❌ Insolvency! You do not possess enough Guild Coins to procure this relic.");
      return;
    }

    // Deduct coins & apply purchase conditions
    setCharacter(prev => {
      if (!prev) return null;
      let updateCoins = prev.coins - item.cost;
      let finalStats = { ...prev.stats };
      let newMaxHp = prev.maxHp;
      let newMaxMana = prev.maxMana;
      let newXp = prev.xp;
      let newLevel = prev.level;
      let newXpToNext = prev.xpToNextLevel;

      // Some items have instant rewards (Crystals or Potions)
      if (item.statType === "instant_xp") {
        newXp += item.statValue;
        while (newXp >= newXpToNext) {
          newXp -= newXpToNext;
          newLevel += 1;
          newXpToNext = Math.floor(newXpToNext * 1.4);
        }
      } else if (item.statType === "instant_potion") {
        // heal player instantly
        prev.hp = Math.min(prev.maxHp, prev.hp + item.statValue);
      }

      return {
        ...prev,
        coins: updateCoins,
        maxHp: item.statType === "hp" ? prev.maxHp + item.statValue : prev.maxHp,
        maxMana: item.statType === "mana" ? prev.maxMana + item.statValue : prev.maxMana,
        xp: newXp,
        level: newLevel,
        xpToNextLevel: newXpToNext
      };
    });

    // Auto-equip weapons, armor, shield or capes
    if (["weapon", "shield", "armor", "cape"].includes(item.type)) {
      equipItem(itemId);
    } else {
      alert(`🎉 Bought item: ${item.name}! Its power has been released instantly!`);
    }
  };

  const equipItem = (itemId: string) => {
    if (!character) return;
    const item = shopItems.find(i => i.id === itemId);
    if (!item) return;

    setCharacter(prev => {
      if (!prev) return null;
      const updated = { ...prev };
      if (item.type === "weapon") {
        updated.equippedWeaponId = item.id;
      } else if (item.type === "shield") {
        updated.equippedShieldId = item.id;
      } else if (item.type === "armor") {
        updated.equippedArmorId = item.id;
      } else if (item.type === "cape") {
        updated.equippedCapeId = item.id;
      }
      return updated;
    });
  };

  // Spirit Guide AI Chat Interaction
  const speakToSpirit = async (msgText: string) => {
    if (msgText.trim() === "") return;

    const userMsg: SpiritMessage = {
      id: "usr-" + Date.now(),
      sender: "lucien",
      text: msgText,
      timestamp: new Date().toISOString()
    };

    setSpiritMessages((prev) => [userMsg, ...prev]);
    setIsAiLoading(true);

    try {
      const chatContextCopy = [...spiritMessages, userMsg].slice(0, 10).reverse(); // limit context size

      const response = await fetch("/api/ai/guidance", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          character,
          habits,
          query: msgText,
          chatHistory: chatContextCopy
        })
      });

      if (!response.ok) {
        throw new Error("Unable to establish communication with the sky tower.");
      }

      const data = await response.json();
      const spiritMsg: SpiritMessage = {
        id: "spr-" + Date.now(),
        sender: "spirit",
        text: data.text || "Your willpower burns brightly, My Prince. Persist on your chores, and victory shall follow.",
        timestamp: new Date().toISOString()
      };

      setSpiritMessages((prev) => [spiritMsg, ...prev]);
    } catch (err: any) {
      console.warn("AI Guidance Error:", err);
      // Fallback response for offline / developer environments lacking Gemini Key
      setTimeout(() => {
        const fallbacks = [
          "The shadow mist blocks our magical frequency, Prince Lucien. Train your physical strength, let your focus charge, and we shall prevail!",
          "Excellent spirit, Prince Lucien. By drinking your water potion and meditating 10 minutes, your defensive shield expands beautifully.",
          "Keep fighting, my Prince! Each task completed in the human realm breaks one rune holding down the Shadow Castle map gates."
        ];
        const randomAnswer = fallbacks[Math.floor(Math.random() * fallbacks.length)];
        const spiritMsg: SpiritMessage = {
          id: "spr-" + Date.now(),
          sender: "spirit",
          text: randomAnswer,
          timestamp: new Date().toISOString()
        };
        setSpiritMessages((prev) => [spiritMsg, ...prev]);
      }, 800);
    } finally {
      setIsAiLoading(false);
    }
  };

  const triggerStatsLevelUp = () => {
    // General developer hack or trigger of level progression for fun testing
    triggerRewards(110, 40, "skills");
  };

  const skipToLevel = (lvl: number) => {
    if (!character) return;
    setCharacter((prev) => {
      if (!prev) return null;

      // Unlock corresponding areas up to the skipped level
      const newUnlocked = [...prev.unlockedAreas];
      for (let i = 1; i <= lvl; i++) {
        if (!newUnlocked.includes(i)) {
          newUnlocked.push(i);
        }
      }

      // Level-specific health & mana increments
      const baseHp = 100;
      const baseMana = 40;
      const calculatedMaxHp = baseHp + (lvl - 1) * 20;
      const calculatedMaxMana = baseMana + (lvl - 1) * 10;

      // Add stats based on chosen levels to keep character viable
      const bonusStats = { ...prev.stats };
      if (lvl === 2) {
        bonusStats.strength = Math.max(bonusStats.strength, 10);
        bonusStats.focus = Math.max(bonusStats.focus, 10);
        bonusStats.intel = Math.max(bonusStats.intel, 10);
        bonusStats.talent = Math.max(bonusStats.talent, 10);
      } else if (lvl >= 3) {
        bonusStats.strength = Math.max(bonusStats.strength, 22);
        bonusStats.focus = Math.max(bonusStats.focus, 22);
        bonusStats.intel = Math.max(bonusStats.intel, 22);
        bonusStats.talent = Math.max(bonusStats.talent, 22);
      }

      // Inject notification from the spirit
      const skipMsg = {
        id: "skip-" + Date.now(),
        sender: "spirit" as const,
        text: `⚡ Divine Portal opened! You bypassed the training fields and ascended instantly to LEVEL ${lvl}! Your attributes have upgraded and new Area Keys are unlocked!`,
        timestamp: new Date().toISOString()
      };
      
      setSpiritMessages((prevMsgs) => [skipMsg, ...prevMsgs]);

      return {
        ...prev,
        level: lvl,
        xp: 0,
        xpToNextLevel: Math.floor(100 * Math.pow(1.4, lvl - 1)),
        maxHp: calculatedMaxHp,
        maxMana: calculatedMaxMana,
        stats: bonusStats,
        hp: calculatedMaxHp,
        mana: calculatedMaxMana,
        unlockedAreas: newUnlocked,
        currentAreaId: Math.min(lvl, 4)
      };
    });
  };

  const exitBattle = () => {
    setActiveEnemy(null);
    setBattleState(prev => ({
      ...prev,
      phase: "inactive"
    }));
    setActiveTab("home");
  };

  const revivePlayer = (payCoins: boolean) => {
    setCharacter(prev => {
      if (!prev) return null;
      let finalCoins = prev.coins;
      if (payCoins) {
        finalCoins = Math.max(0, prev.coins - 15);
      }
      return {
        ...prev,
        coins: finalCoins,
        hp: prev.maxHp,
        mana: prev.maxMana
      };
    });
    setActiveEnemy(null);
    setBattleState(prev => ({
      ...prev,
      phase: "inactive"
    }));
    setActiveTab("home");
  };

  const resetAllGame = () => {
    localStorage.removeItem("lucien_character");
    localStorage.removeItem("lucien_habits");
    localStorage.removeItem("lucien_shop");
    localStorage.removeItem("lucien_chat");
    localStorage.removeItem("lucien_guest_profile");
    if (user) {
      setCharacter(DEFAULT_CHARACTER(user.uid, user.displayName || "Lucien"));
    } else {
      setCharacter(null);
      setUser(null);
    }
    setHabits(SEED_HABITS);
    setShopItems(STATIC_SHOP_ITEMS);
    setSpiritMessages(INITIAL_SPIRIT_CHAT);
    setActiveTab("home");
  };

  return (
    <GameContext.Provider value={{
      user,
      character,
      habits,
      shopItems,
      enemies,
      activeEnemy,
      battleState,
      achievements: STATIC_ACHIEVEMENTS,
      spiritMessages,
      isAiLoading,
      isFirebaseLoading,
      activeTab,
      setActiveTab,
      registerUser,
      loginUser,
      loginWithGoogle,
      logout,
      playAsGuest,
      addHabit,
      completeHabit,
      deleteHabit,
      triggerBattle,
      executePlayerAction,
      buyShopItem,
      equipItem,
      speakToSpirit,
      triggerStatsLevelUp,
      skipToLevel,
      exitBattle,
      revivePlayer,
      resetAllGame
    }}>
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error("useGame must be wrapped within a valid GameProvider element.");
  }
  return context;
}
