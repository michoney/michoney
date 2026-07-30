import type { Exit, Npc, Place } from "./world";

export type Item = {
  id: string;
  name: string;
  type: "weapon" | "armor" | "food" | "medicine" | "pill" | "manual" | "misc";
  value: number;
  attack?: number;
  defense?: number;
  heal?: number;
  satiety?: number;
  spirit?: number;
  stamina?: number;
  skill?: string;
  skillPower?: number;
  description: string;
};
export type Combat = {
  npcId: string;
  enemyHp: number;
  enemyMaxHp: number;
  round: number;
};

export const items: Record<string, Item> = {
  cloth: {
    id: "cloth",
    name: "粗布衣",
    type: "armor",
    value: 8,
    defense: 2,
    description: "一件洗得发白的粗布衣。",
  },
  wood_sword: {
    id: "wood_sword",
    name: "木剑",
    type: "weapon",
    value: 12,
    attack: 3,
    description: "初学者练习剑招所用。",
  },
  iron_sword: {
    id: "iron_sword",
    name: "青钢剑",
    type: "weapon",
    value: 85,
    attack: 12,
    description: "剑锋清亮，是行走江湖的可靠兵刃。",
  },
  broad_saber: {
    id: "broad_saber",
    name: "雁翎刀",
    type: "weapon",
    value: 110,
    attack: 15,
    description: "刀身厚重，适合大开大合的刀法。",
  },
  iron_staff: {
    id: "iron_staff",
    name: "镔铁棍",
    type: "weapon",
    value: 75,
    attack: 10,
    description: "沉重结实的齐眉铁棍。",
  },
  long_spear: {
    id: "long_spear",
    name: "白蜡枪",
    type: "weapon",
    value: 130,
    attack: 17,
    description: "枪杆柔韧，枪头寒光闪闪。",
  },
  soft_sword: {
    id: "soft_sword",
    name: "紫薇软剑",
    type: "weapon",
    value: 260,
    attack: 25,
    description: "可藏于腰间的奇门软剑。",
  },
  black_saber: {
    id: "black_saber",
    name: "玄铁重刀",
    type: "weapon",
    value: 480,
    attack: 38,
    description: "以玄铁铸成，非深厚内力不能运使。",
  },
  ration: {
    id: "ration",
    name: "干粮",
    type: "food",
    value: 5,
    heal: 6,
    satiety: 30,
    description: "便于携带的烧饼与肉干。",
  },
  bun: {
    id: "bun",
    name: "肉包子",
    type: "food",
    value: 3,
    heal: 4,
    satiety: 18,
    description: "刚出笼的热包子，皮薄馅足。",
  },
  beef: {
    id: "beef",
    name: "酱牛肉",
    type: "food",
    value: 9,
    heal: 10,
    satiety: 45,
    description: "切成厚片的酱牛肉，能快速补充体力。",
  },
  roast_duck: {
    id: "roast_duck",
    name: "烧鸭",
    type: "food",
    value: 16,
    heal: 16,
    satiety: 65,
    description: "油亮喷香的整只烧鸭。",
  },
  herb: {
    id: "herb",
    name: "金创药",
    type: "medicine",
    value: 18,
    heal: 35,
    description: "敷治刀剑外伤的常用药。",
  },
  small_pill: {
    id: "small_pill",
    name: "小还丹",
    type: "pill",
    value: 35,
    heal: 28,
    spirit: 18,
    description: "少林常见疗伤药丸。",
  },
  qi_pill: {
    id: "qi_pill",
    name: "益气丸",
    type: "pill",
    value: 28,
    spirit: 32,
    description: "服后丹田温热，可恢复内力。",
  },
  tiger_pill: {
    id: "tiger_pill",
    name: "虎骨壮元丸",
    type: "pill",
    value: 42,
    stamina: 45,
    description: "补充体力的江湖药丸。",
  },
  nine_flower: {
    id: "nine_flower",
    name: "九花玉露丸",
    type: "pill",
    value: 120,
    heal: 70,
    spirit: 45,
    description: "桃花岛秘制灵药，清香沁人。",
  },
  manual: {
    id: "manual",
    name: "吐纳心法",
    type: "manual",
    value: 60,
    skill: "吐纳功",
    skillPower: 8,
    description: "研读后学会吐纳功，提升招式威力。",
  },
  basic_sword: {
    id: "basic_sword",
    name: "基础剑谱",
    type: "manual",
    value: 90,
    skill: "基础剑法",
    skillPower: 12,
    description: "记载刺、劈、撩、扫等剑法根基。",
  },
  arhat_fist: {
    id: "arhat_fist",
    name: "罗汉拳谱",
    type: "manual",
    value: 145,
    skill: "罗汉拳",
    skillPower: 18,
    description: "少林入门拳法，招式沉稳刚健。",
  },
  taiji_book: {
    id: "taiji_book",
    name: "太极拳经",
    type: "manual",
    value: 320,
    skill: "太极拳",
    skillPower: 28,
    description: "以柔克刚、后发制人的武当绝学。",
  },
  dog_staff_book: {
    id: "dog_staff_book",
    name: "打狗棒法残篇",
    type: "manual",
    value: 380,
    skill: "打狗棒法",
    skillPower: 32,
    description: "丐帮镇帮绝学的残缺篇章。",
  },
  dugu_book: {
    id: "dugu_book",
    name: "独孤九剑抄本",
    type: "manual",
    value: 650,
    skill: "独孤九剑",
    skillPower: 48,
    description: "破尽天下兵刃的剑理抄本。",
  },
  dragon_book: {
    id: "dragon_book",
    name: "降龙掌谱残页",
    type: "manual",
    value: 720,
    skill: "降龙十八掌",
    skillPower: 55,
    description: "丐帮至刚至猛的掌法残页。",
  },
  bixie_book: {
    id: "bixie_book",
    name: "辟邪剑谱",
    type: "manual",
    value: 880,
    skill: "辟邪剑法",
    skillPower: 62,
    description: "迅疾诡奇的剑法秘本。",
  },
  mantou: {
    id: "mantou",
    name: "白面馒头",
    type: "food",
    value: 2,
    heal: 1,
    satiety: 12,
    description: "便宜顶饱的白面馒头。",
  },
  noodles: {
    id: "noodles",
    name: "阳春面",
    type: "food",
    value: 6,
    heal: 5,
    satiety: 32,
    description: "一碗热气腾腾的清汤面。",
  },
  chicken: {
    id: "chicken",
    name: "叫花鸡",
    type: "food",
    value: 22,
    heal: 18,
    satiety: 78,
    description: "荷叶泥封烤出的整鸡，香气扑鼻。",
  },
  river_fish: {
    id: "river_fish",
    name: "鲜鱼",
    type: "food",
    value: 7,
    heal: 5,
    satiety: 26,
    description: "刚从水中捕来的鲜鱼，烤熟后可以充饥。",
  },
  fishing_rod: {
    id: "fishing_rod",
    name: "竹钓竿",
    type: "misc",
    value: 18,
    description: "竹竿、丝线与铁钩制成，可在河流或池塘边钓鱼。",
  },
  fishing_net: {
    id: "fishing_net",
    name: "麻绳渔网",
    type: "misc",
    value: 32,
    description: "结实的手撒网，可在水边捕鱼。",
  },
  tent: {
    id: "tent",
    name: "油布帐篷",
    type: "misc",
    value: 55,
    description: "可在野外扎营的轻便帐篷，能遮风挡雨。",
  },
};

export const shopStock = [
  "ration",
  "herb",
  "wood_sword",
  "manual",
  "fishing_rod",
  "fishing_net",
  "tent",
];
export const weaponStock = [
  "wood_sword",
  "iron_sword",
  "broad_saber",
  "iron_staff",
  "long_spear",
  "soft_sword",
  "black_saber",
];
export const manualStock = [
  "manual",
  "basic_sword",
  "arhat_fist",
  "taiji_book",
  "dog_staff_book",
  "dugu_book",
  "dragon_book",
  "bixie_book",
];
export const pillStock = [
  "herb",
  "small_pill",
  "qi_pill",
  "tiger_pill",
  "nine_flower",
];
export const bunShopStock = ["mantou", "bun", "ration", "noodles"];
export const meatShopStock = ["beef", "roast_duck", "chicken"];

export const martialSkills = [
  { slot: 1, name: "基础拳脚", power: 4, cost: 0, manual: null },
  { slot: 2, name: "基础剑法", power: 12, cost: 8, manual: "基础剑谱" },
  { slot: 3, name: "罗汉拳", power: 18, cost: 12, manual: "罗汉拳谱" },
  { slot: 4, name: "太极拳", power: 28, cost: 16, manual: "太极拳经" },
  { slot: 5, name: "打狗棒法", power: 32, cost: 20, manual: "打狗棒法残篇" },
  { slot: 6, name: "独孤九剑", power: 48, cost: 28, manual: "独孤九剑抄本" },
  { slot: 7, name: "降龙十八掌", power: 55, cost: 34, manual: "降龙掌谱残页" },
  { slot: 8, name: "辟邪剑法", power: 62, cost: 38, manual: "辟邪剑谱" },
];

export function npcMaxHp(npc: Npc) {
  return 35 + npc.level * 7;
}
export function npcAttack(npc: Npc) {
  return 4 + Math.floor(npc.level * 1.15);
}
export function npcDefense(npc: Npc) {
  return 1 + Math.floor(npc.level * 0.55);
}
export function xpFor(npc: Npc) {
  return 18 + npc.level * 5;
}
export function lootFor(npc: Npc) {
  const base = npc.kind === "bandit" ? ["ration"] : [];
  if (npc.kind === "bandit" && Math.random() < 0.35) base.push("herb");
  return base;
}

export function directionFor(from: Place, exit: Exit, target: Place) {
  const dx = target.x - from.x,
    dy = target.y - from.y;
  if (Math.abs(dx) > Math.abs(dy) * 1.4) return dx > 0 ? "east" : "west";
  if (Math.abs(dy) > Math.abs(dx) * 1.4) return dy > 0 ? "south" : "north";
  return `${dy > 0 ? "south" : "north"}${dx > 0 ? "east" : "west"}`;
}

export const directionAliases: Record<string, string> = {
  n: "north",
  北: "north",
  north: "north",
  s: "south",
  南: "south",
  south: "south",
  e: "east",
  东: "east",
  east: "east",
  w: "west",
  西: "west",
  west: "west",
  ne: "northeast",
  东北: "northeast",
  northeast: "northeast",
  nw: "northwest",
  西北: "northwest",
  northwest: "northwest",
  se: "southeast",
  东南: "southeast",
  southeast: "southeast",
  sw: "southwest",
  西南: "southwest",
  southwest: "southwest",
};

export function itemLabel(id: string) {
  return items[id]?.name ?? id;
}
