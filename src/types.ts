export interface CharacterStats {
  strength: number; // Health
  focus: number;    // Mind
  intel: number;    // School
  talent: number;   // Skills
}

export interface UserCharacter {
  uid: string;
  name: string;
  level: number;
  xp: number;
  xpToNextLevel: number;
  coins: number;
  hp: number;
  maxHp: number;
  mana: number;
  maxMana: number;
  stats: CharacterStats;
  equippedWeaponId: string | null;
  equippedArmorId: string | null;
  equippedShieldId: string | null;
  equippedCapeId: string | null;
  currentAreaId: number; // 1 to 4
  unlockedAreas: number[]; // e.g. [1]
  completedTaskCount: number;
  totalFights: number;
  wonFights: number;
  achievements: string[];
}

export type HabitCategory = "health" | "mind" | "school" | "skills";

export interface HabitTask {
  id: string;
  title: string;
  description: string;
  category: HabitCategory;
  streak: number;
  isCompletedToday: boolean;
  completedAtList: string[]; // ISO Date Strings
  xpReward: number;
  coinsReward: number;
  createdAt: string;
}

export interface ShopItem {
  id: string;
  name: string;
  description: string;
  cost: number;
  type: "weapon" | "shield" | "armor" | "cape" | "potion" | "crystal";
  statType: "strength" | "focus" | "intel" | "talent" | "hp" | "mana" | "instant_xp" | "instant_potion";
  statValue: number;
  rarity: "common" | "rare" | "epic" | "legendary";
  iconName: string;
}

export interface Enemy {
  id: string;
  name: string;
  description: string;
  maxHp: number;
  hp: number;
  attack: number;
  dropCoins: number;
  dropXp: number;
  imageUrl: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  category: HabitCategory | "general";
  reqValue: number;
  iconName: string;
  badgeColor: string;
}

export interface SpiritMessage {
  id: string;
  sender: "spirit" | "lucien";
  text: string;
  timestamp: string;
}
