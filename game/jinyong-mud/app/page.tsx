"use client";

import { FormEvent, KeyboardEvent, useEffect, useRef, useState } from "react";
import {
  chronicles,
  describePlace,
  findPlace,
  kindNames,
  npcs,
  places,
  renderAsciiMap,
  worldSummary,
} from "./world";
import CharacterWave from "./CharacterWave";
import {
  bunShopStock,
  Combat,
  directionAliases,
  directionFor,
  itemLabel,
  items,
  lootFor,
  martialSkills,
  manualStock,
  meatShopStock,
  npcAttack,
  npcDefense,
  npcMaxHp,
  pillStock,
  shopStock,
  weaponStock,
  xpFor,
} from "./mud-system";

type Line = { id: number; kind?: "system" | "speech" | "alert"; text: string };
const HUNGER_PER_MINUTE = 100 / (3 * 24 * 60);
type WaterKind = "river" | "waterfall" | "pond";
const waterSites: Partial<Record<string, WaterKind>> = {
  kaifeng: "river",
  nanjing: "river",
  jiangling: "river",
  xiangyang: "river",
  lanzhou: "river",
  guangzhou: "river",
  guilin: "waterfall",
  dali: "pond",
  hangzhou: "pond",
  jiaxing: "pond",
  suzhou: "pond",
  wuxi: "pond",
  taohua: "pond",
  wudang: "waterfall",
  emei: "waterfall",
  tianshan: "waterfall",
};
const waterNames: Record<WaterKind, string> = {
  river: "河流",
  waterfall: "瀑布",
  pond: "池塘",
};
const sceneDetails: Record<string, Record<string, string[]>> = {
  beijing: {
    城门告示: [
      "告示写着：夜间关闭内城诸门，携带兵刃者须受盘查。右下角还盖着顺天府朱印。",
    ],
    海捕文书: [
      "文书悬赏捉拿一名独眼悍匪。据说此人近日沿古北口逃往承德方向。",
      "〔线索〕北出北京，经承德一带或能找到匪踪。",
    ],
    说书茶馆: [
      "茶馆内座无虚席。说书人压低声音：『那人从宫里带出的，可不只是四十二章经……』",
      "伙计见你站在门口，笑问：『客官，饮茶还是听书？』",
    ],
    幽深胡同: [
      "胡同尽头有扇半掩木门，门框留下数道整齐剑痕。屋内之人察觉你的脚步，立刻熄了灯。",
    ],
  },
};

const intro = [
  "╔════════════════════════════════════════════╗",
  "║       金 庸 群 侠 传 · 十 四 天 书        ║",
  "║        JY MUD NETWORK  /  1996·2026        ║",
  "╚════════════════════════════════════════════╝",
  "",
  "链路就绪。输入 help 查看指令。",
  "你站在【群侠驿站】，全国官道、乡路与水路由此展开。",
];

const heroAscii = String.raw`
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢀⣀⣤⣤⣀⡀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢀⣴⣿⠿⠛⠉⠉⠛⢿⣷⣄⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢀⣾⡟⠁⠀⣠⣤⣤⣄⠀⠙⣿⣆⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⣾⣿⠀⠀⢰⣿⠋⠙⣿⡆⠀⢸⣿⡆⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢿⣿⣄⠀⠈⠻⠿⠿⠟⠁⣠⣿⡿⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠙⢿⣷⣦⣤⣀⣤⣴⣾⡿⠋⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠉⠛⠿⣿⠿⠛⠉⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢀⣠⣴⣾⣿⣷⣦⣄⡀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⠀⢀⣠⣴⣾⣿⠿⠛⢹⣿⡏⠛⠿⣿⣷⣦⣄⡀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⢰⣿⡿⠛⠉⠀⠀⠀⢸⣿⡇⠀⠀⠀⠈⠙⠻⣿⣷⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⠈⠁⠀⠀⠀⠀⠀⠀⢸⣿⡇⠀⠀⠀⠀⠀⠀⠀⠉⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢸⣿⡇⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⣠⣿⠟⣿⣄⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢀⣴⡿⠋⠀⠙⢿⣦⡀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⣠⣿⠟⠀⠀⠀⠀⠀⠻⣿⣄⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⠀⠀⢀⣾⡿⠁⠀⠀⠀⠀⠀⠀⠀⠈⢿⣷⡀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠛⠋⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠙⠛⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
　　　　　金　庸　群　侠　传　·　十　四　天　书`;

function mudHelp(topic: string) {
  const key = topic.trim().toLowerCase();
  const sections: Record<string, string[]> = {
    move: [
      "══ 走路与探索 ══",
      "look　　　　　　 查看所在地点、人物和出口",
      "roads　　　　　　列出道路、方向、路程与危险",
      "n / s / e / w　　 向北／南／东／西移动",
      "ne/nw/se/sw　　　 向东北／西北／东南／西南移动",
      "go 2　　　　　　 走第 2 条道路",
      "go 洛阳城　　　　 前往相邻的指定地点",
      "map　　　　　　　查看江湖地图摘要",
    ],
    combat: [
      "══ 战斗与武功 ══",
      "npcs　　　　　　 查看附近人物及等级",
      "kill 拦路强盗　　 向敌人开战（fight 同义）",
      "hit　　　　　　　 普通攻击",
      "perform　　　　　 消耗内力施展基础招式",
      "flee　　　　　　　尝试逃离战斗",
      "score　　　　　　 查看气血、内力、兵器与战况",
      "饥饿低于 50 开始减伤；归零时攻击力仅剩约 18%。",
      "注意：友善人物不会接受无故挑战。",
    ],
    rest: [
      "══ 休息与恢复 ══",
      "eat　　　　　　　 吃一顿热饭，恢复饱食和少量状态",
      "meditate / 打坐　　打坐一个时辰，主要恢复元气",
      "sleep 8　　　　　 在当地允许的场所睡 8 小时",
      "inn / 客栈　　　　 查看当地客栈服务",
      "rest 8　　　　　　花费银两住店休息 8 小时",
      "use 金创药　　　　 使用行囊药品疗伤",
      "time　　　　　　　查看江湖日期和时辰",
      "连续三天不进食，饥饿值才会从 100 降至 0；不会饿死。",
    ],
    shop: [
      "══ 购物与行囊 ══",
      "list / shop　　　　 查看行脚商人的货单",
      "包子店　　　　　　 查看包子铺货单",
      "肉店　　　　　　　 查看肉铺货单",
      "buy 肉包子　　　　 购买指定物品",
      "sell 木剑　　　　　出售行囊物品",
      "inventory / i　　　查看银两、装备和行囊",
      "examine 青钢剑　　 查看物品说明",
      "use 肉包子　　　　 使用食物或药品",
      "wield 青钢剑　　　 装备兵器",
      "wear 粗布衣　　　　穿戴防具",
      "money　　　　　　 查看身上银两",
    ],
    inn: [
      "══ 客栈 ══",
      "inn / 客栈　　　　 查看住宿与饭食",
      "rest 8 / 住店 8　 花费银两休息指定时数（1—12）",
      "eat / 吃饭　　　　 吃热饭恢复饱食",
      "sleep 8 客栈　　　 在城镇客栈睡眠",
      "客栈只在城镇、城市和都城营业；寺庙与野外有其他落脚方式。",
    ],
    fengyue: [
      "══ 风月楼 ══",
      "fengyue / 风月楼　 查看当地风月楼",
      "听曲　　　　　　　花 12 两听曲，恢复精神并消磨时辰",
      "饮茶　　　　　　　花 4 两饮茶，小幅恢复精神与体力",
      "风月楼只在城市或都城营业，战斗中不能进入。",
    ],
    training: [
      "══ 武学馆与场景修炼 ══",
      "武学馆 / enter 武学馆　进入当地武学馆",
      "站桩　　　　　　　　　在演武场锤炼根基",
      "练功 木头人　　　　　　攻击机关木人练习招式",
      "skills　　　　　　　　 查看已会武功及编号",
      "out　　　　　　　　　　离开武学馆",
      "河流 / 瀑布 / 池塘　　　查看当地水域（仅特定地点）",
      "水上漂 / 逆流功 / 听瀑　按水域修炼对应身法与内功",
      "钓鱼 / 捕鱼　　　　　　需要竹钓竿 / 麻绳渔网",
      "扎帐篷　　　　　　　　野外搭营；随后可 sleep 8 帐篷",
    ],
  };
  const aliases: Record<string, string> = {
    走路: "move",
    移动: "move",
    move: "move",
    战斗: "combat",
    combat: "combat",
    休息: "rest",
    rest: "rest",
    购物: "shop",
    商店: "shop",
    shop: "shop",
    客栈: "inn",
    inn: "inn",
    风月楼: "fengyue",
    fengyue: "fengyue",
    武学馆: "training",
    修炼: "training",
    生存: "training",
    training: "training",
  };
  if (key && sections[aliases[key] ?? key])
    return sections[aliases[key] ?? key];
  return [
    "╔══════ 江湖指令全书 ══════╗",
    "输入 help <分类> 查看详细用法：",
    "help 走路　　方向、道路与地图",
    "help 战斗　　开战、出招与逃跑",
    "help 休息　　吃饭、打坐、睡眠与疗伤",
    "help 购物　　买卖、行囊与装备",
    "help 客栈　　住店、饭食与恢复",
    "help 风月楼　听曲、饮茶与消遣",
    "help 武学馆　站桩、木人、水域、捕鱼与露营",
    "其他：talk / ask / quest / books / who / say / save",
    "示例：help 战斗",
    "╚══════════════════════════╝",
  ];
}

export default function Home() {
  const [phase, setPhase] = useState<"offline" | "dialing" | "auth" | "online">(
    "offline",
  );
  const [dialLog, setDialLog] = useState<string[]>([]);
  const [authMode, setAuthMode] = useState<"login" | "register">("register");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [player, setPlayer] = useState("无名少侠");
  const [level, setLevel] = useState(1);
  const [xp, setXp] = useState(0);
  const [stamina, setStamina] = useState(100);
  const [vitality, setVitality] = useState(100);
  const [spirit, setSpirit] = useState(70);
  const [hunger, setHunger] = useState(80);
  const [worldMinutes, setWorldMinutes] = useState(7 * 60);
  const [locationId, setLocationId] = useState("hub");
  const [lines, setLines] = useState<Line[]>(
    intro.map((text, id) => ({ id, text, kind: "system" })),
  );
  const [command, setCommand] = useState("");
  const [gold, setGold] = useState(50);
  const [inventory, setInventory] = useState<string[]>([
    "cloth",
    "ration",
    "ration",
  ]);
  const [weapon, setWeapon] = useState<string | null>(null);
  const [armor, setArmor] = useState<string | null>("cloth");
  const [combat, setCombat] = useState<Combat | null>(null);
  const [quest, setQuest] = useState<"none" | "bandit" | "return" | "done">(
    "none",
  );
  const [history, setHistory] = useState<string[]>([]);
  const [knownSkills, setKnownSkills] = useState<string[]>(["基础拳脚"]);
  const [interior, setInterior] = useState<"martial_hall" | null>(null);
  const [foundation, setFoundation] = useState(0);
  const [fishingSkill, setFishingSkill] = useState(0);
  const [waterSkill, setWaterSkill] = useState(0);
  const [campedAt, setCampedAt] = useState<string | null>(null);
  const [masterId, setMasterId] = useState<string | null>(null);
  const [folkMastery, setFolkMastery] = useState(0);
  const historyIndex = useRef(-1);
  const outputRef = useRef<HTMLDivElement>(null);
  const nextId = useRef(100);
  const location = places[locationId] ?? places.hub;
  const urbanNpcIds = ["capital", "city", "town"].includes(location.kind)
    ? ["rich_man", "poor_man", "urban_trader", "martial_artist", "scholar"]
    : [];
  const localNpcIds = [...new Set([...location.npcs, ...urbanNpcIds])];
  const minuteOfDay = worldMinutes % 1440;
  const worldDay = Math.floor(worldMinutes / 1440) + 1;
  const period =
    minuteOfDay < 360
      ? "深夜"
      : minuteOfDay < 540
        ? "早上"
        : minuteOfDay < 1080
          ? "白天"
          : minuteOfDay < 1320
            ? "晚上"
            : "深夜";
  const clock = `${String(Math.floor(minuteOfDay / 60)).padStart(2, "0")}:${String(minuteOfDay % 60).padStart(2, "0")}`;
  const lodging =
    location.kind === "capital" || location.kind === "city"
      ? ["客栈", "旅馆"]
      : location.id === "shaolin"
        ? ["寺庙"]
        : location.kind === "town"
          ? ["客栈"]
          : location.kind === "sect"
            ? ["寺庙", "搭帐篷"]
            : ["搭帐篷"];

  useEffect(() => {
    outputRef.current?.scrollTo({
      top: outputRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [lines]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setWorldMinutes((old) => old + 1);
      setHunger((old) => Math.max(0, old - HUNGER_PER_MINUTE));
      setSpirit((old) => Math.max(0, old - 0.03));
    }, 12000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const raw = localStorage.getItem("jy-mud-save-v2");
    if (!raw) return;
    try {
      const save = JSON.parse(raw);
      if (save.player) setPlayer(save.player);
      if (save.level) setLevel(save.level);
      if (Number.isFinite(save.xp)) setXp(save.xp);
      if (save.locationId && places[save.locationId])
        setLocationId(save.locationId);
      if (Number.isFinite(save.gold)) setGold(save.gold);
      if (Number.isFinite(save.hunger)) setHunger(save.hunger);
      if (Number.isFinite(save.worldMinutes))
        setWorldMinutes(save.worldMinutes);
      if (Array.isArray(save.inventory)) setInventory(save.inventory);
      if (Array.isArray(save.knownSkills)) setKnownSkills(save.knownSkills);
      if (Number.isFinite(save.foundation)) setFoundation(save.foundation);
      if (Number.isFinite(save.fishingSkill))
        setFishingSkill(save.fishingSkill);
      if (Number.isFinite(save.waterSkill)) setWaterSkill(save.waterSkill);
      if (typeof save.campedAt === "string" || save.campedAt === null)
        setCampedAt(save.campedAt);
      if (typeof save.masterId === "string" || save.masterId === null)
        setMasterId(save.masterId);
      if (Number.isFinite(save.folkMastery)) setFolkMastery(save.folkMastery);
      if (save.weapon === null || items[save.weapon]) setWeapon(save.weapon);
      if (save.armor === null || items[save.armor]) setArmor(save.armor);
      if (["none", "bandit", "return", "done"].includes(save.quest))
        setQuest(save.quest);
    } catch {
      localStorage.removeItem("jy-mud-save-v2");
    }
  }, []);

  useEffect(() => {
    if (phase !== "online") return;
    localStorage.setItem(
      "jy-mud-save-v2",
      JSON.stringify({
        player,
        level,
        xp,
        locationId,
        gold,
        hunger,
        worldMinutes,
        inventory,
        weapon,
        armor,
        quest,
        knownSkills,
        foundation,
        fishingSkill,
        waterSkill,
        campedAt,
        masterId,
        folkMastery,
      }),
    );
  }, [
    phase,
    player,
    level,
    xp,
    locationId,
    gold,
    hunger,
    worldMinutes,
    inventory,
    weapon,
    armor,
    quest,
    knownSkills,
    foundation,
    fishingSkill,
    waterSkill,
    campedAt,
    masterId,
    folkMastery,
  ]);

  function append(text: string | string[], kind: Line["kind"] = "system") {
    const values = Array.isArray(text) ? text : [text];
    setLines((old) => [
      ...old,
      ...values.map((value) => ({ id: nextId.current++, text: value, kind })),
    ]);
  }

  function restore(hours: number, mode: "sleep" | "meditate") {
    advanceTime(hours * 60);
    if (mode === "sleep") {
      setStamina((old) => Math.min(100, old + hours * 16));
      setVitality((old) => Math.min(100, old + hours * 10));
      setSpirit((old) => Math.min(100, old + hours * 13));
    } else {
      setStamina((old) => Math.min(100, old + hours * 5));
      setVitality((old) => Math.min(100, old + hours * 18));
      setSpirit((old) => Math.min(100, old + hours * 8));
    }
  }

  function advanceTime(minutes: number) {
    setWorldMinutes((old) => old + minutes);
    setHunger((old) => Math.max(0, old - minutes * HUNGER_PER_MINUTE));
  }

  function moveTo(
    targetId: string,
    roadLabel: string,
    distance: number,
    danger: number,
  ) {
    if (interior) {
      append("你还在武学馆内。先输入 out 离开。", "alert");
      return;
    }
    if (combat) {
      append("你正在交战，无法脱身。输入 flee 尝试逃跑。", "alert");
      return;
    }
    const target = places[targetId];
    if (!target) return;
    const cost = Math.max(2, distance * 3);
    if (stamina < cost) {
      append("你体力不支，无法赶路。先休息或进食。", "alert");
      return;
    }
    setStamina((v) => Math.max(0, v - cost));
    advanceTime(distance * 28);
    setLocationId(target.id);
    setCampedAt(null);
    append([
      `你沿「${roadLabel}」行进 ${distance} 程……（危险 ${danger}/6）`,
      `抵达【${target.name}】。`,
      ...describePlace(target),
    ]);
    if (danger >= 4 && Math.random() < 0.28)
      append("风中传来兵刃碰撞声。此地并不太平。输入 npcs 留意四周。", "alert");
  }

  function startCombat(npcId: string) {
    if (combat) {
      append("你已经身在战局之中。", "alert");
      return;
    }
    const npc = npcs[npcId];
    if (!npc) {
      append("这里没有这个人。", "alert");
      return;
    }
    if (!npc.hostile) {
      append(`${npc.name}按住兵刃：『无冤无仇，何必动手？』`, "speech");
      return;
    }
    const hp = npcMaxHp(npc);
    setCombat({ npcId, enemyHp: hp, enemyMaxHp: hp, round: 1 });
    append(
      [
        `你对${npc.name}喝道：『看招！』`,
        `【战斗开始】${npc.name} 气血 ${hp}/${hp}`,
        "输入 hit 普通攻击，perform 施展招式，flee 逃跑。",
      ],
      "alert",
    );
  }

  function combatRound(useSkill = false) {
    if (!combat) {
      append("你现在没有与人交手。", "alert");
      return;
    }
    const npc = npcs[combat.npcId];
    if (!npc) {
      setCombat(null);
      return;
    }
    if (useSkill && spirit < 12) {
      append("你的内力不足，无法施展招式。", "alert");
      return;
    }
    const weaponAtk = weapon ? (items[weapon]?.attack ?? 0) : 0;
    const armorDef = armor ? (items[armor]?.defense ?? 0) : 0;
    const hungerPower =
      hunger <= 0
        ? 0.18
        : hunger < 20
          ? 0.35 + (hunger / 20) * 0.35
          : hunger < 50
            ? 0.7 + ((hunger - 20) / 30) * 0.3
            : 1;
    const playerHit = Math.max(
      1,
      Math.floor(
        (7 +
          level * 1.7 +
          foundation * 0.08 +
          weaponAtk +
          (useSkill ? 10 : 0) +
          Math.random() * 8 -
          npcDefense(npc)) *
          hungerPower,
      ),
    );
    const enemyHp = Math.max(0, combat.enemyHp - playerHit);
    if (useSkill) setSpirit((v) => Math.max(0, v - 12));
    append(
      `${useSkill ? "你运起内力施展基础剑诀" : "你挥动兵刃进攻"}，对${npc.name}造成 ${playerHit} 点伤害。${hunger <= 0 ? "〔饥肠辘辘，招式软弱无力〕" : ""}`,
      hunger <= 0 ? "alert" : "speech",
    );
    if (enemyHp <= 0) {
      const gain = xpFor(npc),
        coins = 8 + npc.level * 2 + Math.floor(Math.random() * 12),
        drops = lootFor(npc);
      setXp((v) => v + gain);
      setGold((v) => v + coins);
      setInventory((v) => [...v, ...drops]);
      setCombat(null);
      append(
        [
          `${npc.name}脚步踉跄，倒在地上。`,
          `你获得 ${gain} 点阅历、${coins} 两碎银${drops.length ? `，并拾得${drops.map(itemLabel).join("、")}` : ""}。`,
        ],
        "alert",
      );
      if (npc.kind === "bandit" && quest === "bandit") {
        setQuest("return");
        append("【任务】强盗已经伏诛，回城向巡城捕快复命。", "alert");
      }
      return;
    }
    const enemyHit = Math.max(
      1,
      Math.floor(npcAttack(npc) + Math.random() * 7 - armorDef - level * 0.35),
    );
    const nextVitality = Math.max(0, vitality - enemyHit);
    setVitality(nextVitality);
    append(
      `${npc.name}反手一击，你受到 ${enemyHit} 点伤害。〔气血 ${nextVitality}/100〕`,
      enemyHit > 15 ? "alert" : "system",
    );
    if (nextVitality <= 0) {
      setCombat(null);
      setLocationId("hub");
      setVitality(45);
      setStamina(30);
      setSpirit(25);
      setGold((v) => Math.max(0, v - 20));
      append(
        [
          "你眼前一黑，失去了知觉……",
          "不知过了多久，你在群侠驿站醒来。郎中救回了你，但遗失了部分银两。",
        ],
        "alert",
      );
    } else setCombat({ ...combat, enemyHp, round: combat.round + 1 });
  }

  function useItem(query: string) {
    const id = inventory.find(
      (itemId) => itemId === query || items[itemId]?.name === query,
    );
    const item = id ? items[id] : null;
    if (!id || !item) {
      append(`行囊里没有“${query}”。`, "alert");
      return;
    }
    if (!["food", "medicine"].includes(item.type)) {
      append(`${item.name}不能直接使用。`, "alert");
      return;
    }
    setInventory((v) => {
      const copy = [...v];
      copy.splice(copy.indexOf(id), 1);
      return copy;
    });
    if (item.type === "food") {
      setHunger((v) => Math.min(100, v + (item.satiety ?? 35)));
      setStamina((v) => Math.min(100, v + 10));
    }
    if (item.heal) setVitality((v) => Math.min(100, v + item.heal!));
    append(
      `你使用了${item.name}。${item.type === "food" ? "饱食与体力有所恢复。" : "伤势有所好转。"}`,
    );
  }

  function modemSound() {
    const AudioCtx =
      window.AudioContext ||
      (window as typeof window & { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    const ctx = new AudioCtx();
    const master = ctx.createGain();
    master.gain.value = 0.12;
    master.connect(ctx.destination);
    const tone = (
      frequency: number,
      start: number,
      duration: number,
      type: OscillatorType = "sine",
    ) => {
      const oscillator = ctx.createOscillator();
      const gain = ctx.createGain();
      oscillator.type = type;
      oscillator.frequency.value = frequency;
      gain.gain.setValueAtTime(0.0001, ctx.currentTime + start);
      gain.gain.exponentialRampToValueAtTime(
        0.7,
        ctx.currentTime + start + 0.02,
      );
      gain.gain.exponentialRampToValueAtTime(
        0.0001,
        ctx.currentTime + start + duration,
      );
      oscillator.connect(gain);
      gain.connect(master);
      oscillator.start(ctx.currentTime + start);
      oscillator.stop(ctx.currentTime + start + duration + 0.03);
    };
    tone(350, 0, 0.55);
    tone(440, 0, 0.55);
    [697, 1209, 770, 1336, 852, 1477].forEach((f, i) =>
      tone(f, 0.7 + i * 0.12, 0.09),
    );
    for (let i = 0; i < 18; i++)
      tone(
        500 + Math.random() * 2200,
        1.5 + i * 0.075,
        0.07,
        i % 2 ? "sawtooth" : "square",
      );
    tone(2100, 2.9, 0.35);
    tone(980, 3.05, 0.55, "square");
    window.setTimeout(() => ctx.close(), 4200);
  }

  function connect() {
    setPhase("dialing");
    setDialLog([]);
    modemSound();
    const steps = [
      "ATZ ........................ OK",
      "ATDT 20260729",
      "DIALING...",
      "CARRIER 33600 bps",
      "NEGOTIATING V.34 / MNP5",
      "VERIFYING TERMINAL ........ ANSI",
      "CONNECTED TO JY-MUD.NET",
    ];
    steps.forEach((step, index) =>
      window.setTimeout(
        () => {
          setDialLog((old) => [...old, step]);
          if (index === steps.length - 1)
            window.setTimeout(() => setPhase("auth"), 450);
        },
        420 + index * 430,
      ),
    );
  }

  function authenticate(event: FormEvent) {
    event.preventDefault();
    const clean = name.trim();
    if (clean.length < 2 || password.length < 4) return;
    setPlayer(clean);
    setPhase("online");
    append(
      [
        "",
        `[系统] ${authMode === "register" ? "角色创建成功" : "身份校验通过"}：${clean}`,
        "你听见远处传来驿马与刀剑碰撞的声音。",
      ],
      "alert",
    );
  }

  function run(raw: string) {
    const input = raw.trim();
    if (!input) return;
    append(`> ${input}`, "speech");
    const [verb, ...args] = input.split(/\s+/);
    const value = args.join(" ");
    switch (verb.toLowerCase()) {
      case "help":
      case "帮助":
        append(mudHelp(value));
        break;
      case "look":
        if (interior === "martial_hall")
          append([
            `【${location.name}·武学馆】演武场`,
            "青砖地上立着数具机关木人，拳桩、兵器架与梅花桩分列两旁。",
            "人物：武馆教习　练功对象：机关木人",
            "可做：站桩 / 练功 木头人 / skills / out",
          ]);
        else
          append([
            ...describePlace(location),
            ...(waterSites[location.id]
              ? [
                  `水域：${waterNames[waterSites[location.id]!]}（可查看、修炼、钓鱼或捕鱼）`,
                ]
              : []),
            ...(urbanNpcIds.length
              ? [
                  `城中百态：${urbanNpcIds.map((id) => npcs[id].name).join("、")}`,
                ]
              : []),
            ...(["capital", "city", "town", "village", "sect"].includes(
              location.kind,
            )
              ? ["建筑：武学馆〔enter 武学馆〕"]
              : []),
            ...(campedAt === location.id
              ? ["营地：你的油布帐篷已经搭好。"]
              : []),
          ]);
        break;
      case "武学馆":
      case "enter": {
        if (combat) append("你还在交战，无法进馆。", "alert");
        else if (verb === "enter" && value !== "武学馆")
          append("这里暂时只能进入武学馆。", "alert");
        else if (
          !["capital", "city", "town", "village", "sect"].includes(
            location.kind,
          )
        )
          append("荒野中没有武学馆。", "alert");
        else {
          setInterior("martial_hall");
          append(
            [
              `你走进【${location.name}·武学馆】。`,
              "武馆教习：『机关木人不还手，正适合新人磨炼基本功。』",
              "输入 look 查看馆内；可站桩、练功 木头人、拜师 武馆教习、请教。",
            ],
            "speech",
          );
        }
        break;
      }
      case "out":
      case "出去":
        if (!interior) append("你已经在外面了。");
        else {
          setInterior(null);
          append(`你走出武学馆，回到【${location.name}】。`);
        }
        break;
      case "站桩": {
        if (interior !== "martial_hall")
          append("要到武学馆演武场才能站桩。", "alert");
        else if (stamina < 8 || hunger < 5)
          append("你又累又饿，腿脚发软，无法站桩。", "alert");
        else {
          setStamina((v) => Math.max(0, v - 8));
          setFoundation((v) => Math.min(100, v + 1));
          setXp((v) => v + 8);
          advanceTime(30);
          append(
            `你沉肩坠肘站了半个时辰。武学根基提升至 ${Math.min(100, foundation + 1)}/100。`,
            "speech",
          );
        }
        break;
      }
      case "skills":
      case "武功":
        append([
          `基本功根基 ${foundation}/100　民间武学 ${folkMastery}/40　水域修为 ${waterSkill}/100　捕鱼 ${fishingSkill}/100`,
          `师承：${masterId ? npcs[masterId]?.name : "无"}（地方武馆最多传授四成功力）`,
          ...martialSkills.map(
            (s) =>
              `[${s.slot}] ${s.name.padEnd(8, "　")} ${knownSkills.includes(s.name) ? "已学会" : `未学〔${s.manual ?? "需修炼"}〕`}`,
          ),
        ]);
        break;
      case "拜师": {
        if (interior !== "martial_hall")
          append("拜师要当面行礼。先进入当地武学馆。", "alert");
        else if (value && !/武馆教习|教习|hall_master/.test(value))
          append("馆内没有这位师傅。", "alert");
        else if (masterId === "hall_master")
          append("武馆教习：『既已入门，更要日日用功。』", "speech");
        else {
          setMasterId("hall_master");
          append(
            "你向武馆教习行了拜师礼。教习扶你起身：『我只会些小门小道，最多领你入门四成；往后的路，要另寻名师。』",
            "speech",
          );
        }
        break;
      }
      case "请教": {
        if (interior !== "martial_hall" || masterId !== "hall_master")
          append("你尚未拜武馆教习为师。", "alert");
        else if (folkMastery >= 40)
          append(
            "武馆教习摇头：『我会的都教完了。四成之后，须入名门、访高人或参悟秘籍。』",
            "speech",
          );
        else if (stamina < 10 || hunger < 5)
          append("你精神体力不足，听不进师傅讲解。", "alert");
        else {
          const gain = Math.min(2, 40 - folkMastery);
          setFolkMastery((v) => v + gain);
          setFoundation((v) => Math.min(100, v + 1));
          setStamina((v) => v - 10);
          advanceTime(50);
          append(
            `教习拆解一段拳路，又纠正你的发力。民间武学达到 ${folkMastery + gain}/40。`,
            "speech",
          );
        }
        break;
      }
      case "河流":
      case "瀑布":
      case "池塘": {
        const water = waterSites[location.id];
        if (!water || waterNames[water] !== verb)
          append(`【${location.name}】附近没有${verb}。`, "alert");
        else
          append(
            `【${location.name}·${verb}】水声与地势各异。可用：${water === "river" ? "水上漂 / 逆流功" : water === "waterfall" ? "听瀑 / 瀑下打坐" : "踏水 / 池边吐纳"}，也可钓鱼或捕鱼。`,
          );
        break;
      }
      case "水上漂":
      case "逆流功":
      case "听瀑":
      case "瀑下打坐":
      case "踏水":
      case "池边吐纳": {
        const water = waterSites[location.id];
        const allowed =
          water === "river"
            ? ["水上漂", "逆流功"]
            : water === "waterfall"
              ? ["听瀑", "瀑下打坐"]
              : water === "pond"
                ? ["踏水", "池边吐纳"]
                : [];
        if (!allowed.includes(verb))
          append(
            "这里的水势不适合修炼这门功夫。先输入河流、瀑布或池塘查看。",
            "alert",
          );
        else if (stamina < 12 || hunger < 8)
          append("你体力或饱食不足，贸然下水十分危险。", "alert");
        else {
          setStamina((v) => v - 12);
          setSpirit((v) => Math.min(100, v + 6));
          setWaterSkill((v) => Math.min(100, v + 1));
          setXp((v) => v + 12);
          advanceTime(45);
          append(
            `你借${waterNames[water!]}的水势修炼「${verb}」，水域修为提升至 ${Math.min(100, waterSkill + 1)}/100。`,
            "speech",
          );
        }
        break;
      }
      case "钓鱼":
      case "捕鱼": {
        const water = waterSites[location.id];
        const tool = verb === "钓鱼" ? "fishing_rod" : "fishing_net";
        if (!water) append("这里没有可捕鱼的水域。", "alert");
        else if (!inventory.includes(tool))
          append(`你需要${itemLabel(tool)}。可向行脚商人购买。`, "alert");
        else if (stamina < 5) append("你累得拿不稳渔具。", "alert");
        else {
          const success =
            Math.random() <
            Math.min(
              0.88,
              0.48 +
                fishingSkill * 0.012 +
                (water === "pond" && verb === "钓鱼" ? 0.12 : 0),
            );
          setStamina((v) => Math.max(0, v - 5));
          setFishingSkill((v) => Math.min(100, v + 1));
          advanceTime(35);
          if (success) {
            setInventory((v) => [...v, "river_fish"]);
            append(
              `你在${waterNames[water]}中${verb}，收获一尾鲜鱼。捕鱼技能提升至 ${Math.min(100, fishingSkill + 1)}/100。`,
              "speech",
            );
          } else
            append(
              `你守了半个多时辰，只看见水面泛起几圈涟漪。捕鱼技能仍获得练习。`,
            );
        }
        break;
      }
      case "扎帐篷":
      case "搭帐篷": {
        if (combat || interior) append("现在不能扎营。", "alert");
        else if (!inventory.includes("tent"))
          append("你没有油布帐篷。可向行脚商人购买。", "alert");
        else if (["capital", "city", "town"].includes(location.kind))
          append("城镇内不准随意扎营，请去客栈。", "alert");
        else {
          setCampedAt(location.id);
          setStamina((v) => Math.max(0, v - 4));
          advanceTime(20);
          append(
            "你避开低洼与兽道，搭好油布帐篷并生起小火。现在可输入 sleep 8 帐篷。",
            "speech",
          );
        }
        break;
      }
      case "map":
        append([
          `中国江湖图：${Object.keys(places).length} 个地点`,
          worldSummary(),
          `当前位置：${location.region} / ${location.name} (${location.x},${location.y})`,
          "输入 roads 查看相邻路线；移动必须沿道路进行。",
        ]);
        break;
      case "/map":
        append([
          "══ 江湖点线舆图 ══",
          ...renderAsciiMap(location.id),
          "输入 roads 查看当前位置道路编号。",
        ]);
        break;
      case "roads":
        append(
          location.exits.length
            ? location.exits.map((exit, index) => {
                const target = places[exit.to];
                return `[${index + 1}] ${directionFor(location, exit, target).padEnd(9, " ")} ${exit.label} → ${target.name}　${exit.distance}程　危险 ${exit.danger}/6`;
              })
            : ["这里没有可走的路。"],
        );
        break;
      case "npcs":
        append(
          localNpcIds.length
            ? localNpcIds.map((id) => {
                const npc = npcs[id];
                return `${npc.hostile ? "!" : "·"} ${npc.name}　Lv.${npc.level}　${npc.faction} / ${npc.kind}`;
              })
            : ["附近没有人物。"],
        );
        break;
      case "talk": {
        const npc = localNpcIds
          .map((id) => npcs[id])
          .find((item) => item && (item.name === value || item.id === value));
        append(
          !value
            ? "用法：talk <人物>"
            : npc
              ? `${npc.name}：『${npc.greeting}』`
              : `【${location.name}】附近没有找到“${value}”。`,
          npc ? "speech" : "alert",
        );
        break;
      }
      case "fight":
      case "kill": {
        const npc = localNpcIds
          .map((id) => npcs[id])
          .find((item) => item && (item.name === value || item.id === value));
        if (!value) append("用法：kill <人物>");
        else if (!npc) append(`附近没有找到“${value}”。`, "alert");
        else startCombat(npc.id);
        break;
      }
      case "books":
        append(
          chronicles.map(
            (book) =>
              `[${book.code}] ${book.title.padEnd(8, "　")} 起点：${places[book.start].name}`,
          ),
        );
        break;
      case "book":
      case "cast": {
        const book = chronicles.find(
          (item) => item.code === value || item.title === value,
        );
        append(
          book
            ? [
                `《${book.title}》人物谱（首批）`,
                book.cast.join("、"),
                book.summary,
              ]
            : "用法：cast <天书代号>，例如 cast 射",
          book ? "system" : "alert",
        );
        break;
      }
      case "go": {
        const numbered = Number.parseInt(value, 10);
        const wantedDirection = directionAliases[value.toLowerCase()];
        const directionalRoad =
          wantedDirection &&
          location.exits.find(
            (exit) =>
              directionFor(location, exit, places[exit.to]) === wantedDirection,
          );
        const target = directionalRoad
          ? places[directionalRoad.to]
          : Number.isFinite(numbered) && String(numbered) === value
            ? places[location.exits[numbered - 1]?.to]
            : findPlace(value);
        const road =
          directionalRoad ??
          (target && location.exits.find((exit) => exit.to === target.id));
        if (!value)
          append(
            "用法：go <道路编号|相邻地点>。先输入 roads 查看路线。",
            "alert",
          );
        else if (!target || !road)
          append(
            `从【${location.name}】不能直接到达“${value}”。请输入 roads 查看相邻道路。`,
            "alert",
          );
        else moveTo(target.id, road.label, road.distance, road.danger);
        break;
      }
      case "north":
      case "n":
      case "北":
      case "south":
      case "s":
      case "南":
      case "east":
      case "e":
      case "东":
      case "west":
      case "w":
      case "西":
      case "northeast":
      case "ne":
      case "东北":
      case "northwest":
      case "nw":
      case "西北":
      case "southeast":
      case "se":
      case "东南":
      case "southwest":
      case "sw":
      case "西南": {
        const direction =
          directionAliases[verb.toLowerCase()] ?? directionAliases[verb];
        const road = location.exits.find(
          (exit) => directionFor(location, exit, places[exit.to]) === direction,
        );
        if (!road) append(`这个方向没有路。输入 roads 查看出口。`, "alert");
        else moveTo(road.to, road.label, road.distance, road.danger);
        break;
      }
      case "who":
        append([
          "在线玩家 3 人（原型模拟）：",
          `* ${player.padEnd(12, " ")} Lv.${String(level).padStart(3, "0")}  ${location.name}`,
          "  令狐冲_1998   Lv. 18   衡山城",
          "  modem_cat     Lv. 07   群侠驿站",
        ]);
        break;
      case "say":
        value
          ? append(`${player} 说道：${value}`, "speech")
          : append("你想说什么？用法：say 内容");
        break;
      case "time":
        append(`江湖第 ${worldDay} 日　${period} ${clock}　时间倍率 5×`);
        break;
      case "eat":
      case "吃饭": {
        if (hunger >= 98) append("你现在一点也不饿。");
        else {
          setHunger((old) => Math.min(100, old + 38));
          setStamina((old) => Math.min(100, old + 8));
          setVitality((old) => Math.min(100, old + 5));
          advanceTime(25);
          append("你吃了一顿热饭。饥饿缓解，体力与元气略有恢复。");
        }
        break;
      }
      case "meditate":
      case "打坐": {
        restore(1, "meditate");
        append(
          "你盘膝打坐一个时辰，调匀呼吸。元气恢复，精神也渐渐安定。",
          "alert",
        );
        break;
      }
      case "sleep":
      case "睡觉": {
        const requested = Number.parseInt(args[0] ?? "8", 10);
        const hours = Math.min(
          12,
          Math.max(1, Number.isFinite(requested) ? requested : 8),
        );
        const method =
          args.slice(1).join(" ") ||
          (campedAt === location.id ? "帐篷" : lodging[0]);
        const validLodging = [
          ...lodging,
          ...(campedAt === location.id ? ["帐篷"] : []),
        ];
        if (!validLodging.includes(method))
          append(
            `【${location.name}】不能使用“${method}”。可选：${validLodging.join(" / ")}`,
            "alert",
          );
        else {
          restore(hours, "sleep");
          append(
            [
              `你在${method}安睡了 ${hours} 小时……`,
              "体力、元气得到恢复，精神也慢慢充盈。",
            ],
            "alert",
          );
        }
        break;
      }
      case "stats":
        append([
          `姓名：${player}`,
          `等级：${level}/100`,
          `阅历：${xp}/${level * 100}`,
          `体力：${Math.round(stamina)}/100　元气：${Math.round(vitality)}/100`,
          `精神：${Math.round(spirit)}/100　饱食：${Math.round(hunger)}/100`,
          `时间：第${worldDay}日 ${period} ${clock}（5×）`,
          `位置：${location.region}·${location.name}`,
          `落脚：${lodging.join(" / ")}`,
          "门派：江湖散人　内力：100　气血：100",
        ]);
        break;
      case "score":
        append([
          `【${player}】江湖散人　等级 ${level}`,
          `气血 ${Math.round(vitality)}/100　内力 ${Math.round(spirit)}/100`,
          `体力 ${Math.round(stamina)}/100　饱食 ${Math.round(hunger)}/100`,
          `阅历 ${xp}/${level * 100}　银两 ${gold}`,
          `兵器 ${weapon ? itemLabel(weapon) : "赤手空拳"}　防具 ${armor ? itemLabel(armor) : "无"}`,
          combat
            ? `交战：${npcs[combat.npcId]?.name} 气血 ${combat.enemyHp}/${combat.enemyMaxHp}`
            : "当前没有战斗",
        ]);
        break;
      case "hit":
      case "attack":
      case "攻击":
        combatRound(false);
        break;
      case "perform":
      case "施展":
        combatRound(true);
        break;
      case "flee":
      case "逃跑": {
        if (!combat) append("你并未身处战斗。", "alert");
        else if (Math.random() < Math.min(0.85, 0.42 + level * 0.015)) {
          append("你虚晃一招，成功脱离战斗。", "alert");
          setCombat(null);
          setStamina((v) => Math.max(0, v - 8));
        } else {
          append("对方封住去路，你没能逃脱！", "alert");
          combatRound(false);
        }
        break;
      }
      case "inventory":
      case "i":
      case "背包": {
        const grouped = inventory.reduce<Record<string, number>>(
          (all, id) => ((all[id] = (all[id] ?? 0) + 1), all),
          {},
        );
        append([
          `你携带 ${gold} 两碎银。`,
          `兵器：${weapon ? itemLabel(weapon) : "无"}　防具：${armor ? itemLabel(armor) : "无"}`,
          "行囊：",
          ...Object.entries(grouped).map(
            ([id, count]) => `  ${itemLabel(id)} × ${count}`,
          ),
          ...(inventory.length ? [] : ["  空空如也"]),
        ]);
        break;
      }
      case "examine":
      case "查看": {
        const scene = sceneDetails[location.id]?.[value];
        if (scene) {
          append(scene, "speech");
          break;
        }
        const item = Object.values(items).find(
          (v) => v.id === value || v.name === value,
        );
        append(
          item
            ? `${item.name}：${item.description}　价值 ${item.value} 两。`
            : `没有找到“${value}”。`,
          item ? "system" : "alert",
        );
        break;
      }
      case "use":
      case "使用":
        useItem(value);
        break;
      case "wield":
      case "equip":
      case "装备": {
        const id = inventory.find(
          (x) => x === value || items[x]?.name === value,
        );
        const item = id ? items[id] : null;
        if (!id || !item || item.type !== "weapon")
          append("行囊里没有这件兵器。", "alert");
        else {
          setWeapon(id);
          append(`你装备了${item.name}，攻击提升 ${item.attack}。`);
        }
        break;
      }
      case "wear":
      case "穿戴": {
        const id = inventory.find(
          (x) => x === value || items[x]?.name === value,
        );
        const item = id ? items[id] : null;
        if (!id || !item || item.type !== "armor")
          append("行囊里没有这件防具。", "alert");
        else {
          setArmor(id);
          append(`你穿上${item.name}，防御提升 ${item.defense}。`);
        }
        break;
      }
      case "list":
      case "shop":
      case "商店": {
        if (!location.npcs.includes("merchant"))
          append("这里没有商人。输入 npcs 查看附近人物。", "alert");
        else
          append([
            "行脚商人的货单：",
            ...shopStock.map(
              (id) =>
                `${items[id].name.padEnd(8, "　")} ${items[id].value} 两　〔buy ${items[id].name}〕`,
            ),
            "输入 help 购物 查看买卖说明。",
          ]);
        break;
      }
      case "包子店":
      case "包子铺": {
        if (!["capital", "city", "town"].includes(location.kind))
          append("荒郊野外没有包子铺。", "alert");
        else
          append(
            [
              `【${location.name}·张记包子铺】`,
              `蒸笼白气腾腾，老板高声招呼客人。`,
              ...bunShopStock.map(
                (id) =>
                  `${items[id].name.padEnd(8, "　")} ${items[id].value} 两　〔buy ${items[id].name}〕`,
              ),
              `当前银两：${gold}`,
            ],
            "speech",
          );
        break;
      }
      case "肉店":
      case "肉铺": {
        if (!["capital", "city", "town"].includes(location.kind))
          append("这里没有肉铺。", "alert");
        else
          append(
            [
              `【${location.name}·陈记肉铺】`,
              `案上摆着酱牛肉与新出炉的烧鸭。`,
              ...meatShopStock.map(
                (id) =>
                  `${items[id].name.padEnd(8, "　")} ${items[id].value} 两　〔buy ${items[id].name}〕`,
              ),
              `当前银两：${gold}`,
            ],
            "speech",
          );
        break;
      }
      case "buy": {
        const townShop = ["capital", "city", "town"].includes(location.kind);
        const available = [
          ...(location.npcs.includes("merchant") ? shopStock : []),
          ...(townShop ? [...bunShopStock, ...meatShopStock] : []),
        ];
        const item = available
          .map((id) => items[id])
          .find((v) => v.id === value || v.name === value);
        if (!item)
          append(
            "附近的店铺没有这件货。先输入 shop、包子店或肉店查看货单。",
            "alert",
          );
        else if (gold < item.value) append("你的银两不够。", "alert");
        else {
          setGold((v) => v - item.value);
          setInventory((v) => [...v, item.id]);
          append(`你花 ${item.value} 两买下了${item.name}。`);
        }
        break;
      }
      case "sell": {
        if (!location.npcs.includes("merchant")) {
          append("这里没有商人。", "alert");
          break;
        }
        const id = inventory.find(
          (x) => x === value || items[x]?.name === value,
        );
        const item = id ? items[id] : null;
        if (!id || !item) append("行囊里没有这件东西。", "alert");
        else {
          const price = Math.max(1, Math.floor(item.value * 0.45));
          setInventory((v) => {
            const c = [...v];
            c.splice(c.indexOf(id), 1);
            return c;
          });
          setGold((v) => v + price);
          if (weapon === id) setWeapon(null);
          if (armor === id) setArmor(null);
          append(`商人以 ${price} 两收下了${item.name}。`);
        }
        break;
      }
      case "money":
        append(`你身上共有 ${gold} 两碎银。`);
        break;
      case "inn":
      case "客栈": {
        if (!["capital", "city", "town"].includes(location.kind))
          append(
            `【${location.name}】没有客栈。这里可用的落脚方式：${lodging.join(" / ")}。`,
            "alert",
          );
        else
          append(
            [
              `【${location.name}·悦来客栈】`,
              `掌柜：『上房每时辰 3 两，热饭 5 两。客官要住店还是吃饭？』`,
              `rest 8 / 住店 8　休息八小时`,
              `eat / 吃饭　　　　 用一顿热饭`,
              `当前银两：${gold}`,
            ],
            "speech",
          );
        break;
      }
      case "rest":
      case "住店": {
        if (combat) {
          append("你还在交战，不能住店。", "alert");
          break;
        }
        if (!["capital", "city", "town"].includes(location.kind)) {
          append("这里没有可住的客栈。", "alert");
          break;
        }
        const hours = Math.min(
          12,
          Math.max(1, Number.parseInt(value || "8", 10) || 8),
        );
        const cost = hours * 3;
        if (gold < cost) append(`住店需要 ${cost} 两，你的银两不够。`, "alert");
        else {
          setGold((v) => v - cost);
          restore(hours, "sleep");
          append(
            `你花 ${cost} 两住进上房，安睡 ${hours} 小时。气血、体力与精神得到恢复。`,
            "alert",
          );
        }
        break;
      }
      case "fengyue":
      case "风月楼": {
        if (combat) {
          append("你还在交战，不能进入风月楼。", "alert");
          break;
        }
        if (!["capital", "city"].includes(location.kind))
          append(`【${location.name}】没有风月楼。`, "alert");
        else
          append(
            [
              `【${location.name}·风月楼】`,
              `丝竹声从雕花窗内传来，宾客饮茶听曲。`,
              `听曲　花费 12 两，恢复精神`,
              `饮茶　花费 4 两，恢复少量精神与体力`,
              `当前银两：${gold}`,
            ],
            "speech",
          );
        break;
      }
      case "听曲": {
        if (!["capital", "city"].includes(location.kind))
          append("这里听不到风月楼的曲子。", "alert");
        else if (gold < 12) append("听曲需要 12 两，你的银两不够。", "alert");
        else {
          setGold((v) => v - 12);
          setSpirit((v) => Math.min(100, v + 24));
          advanceTime(90);
          append(
            "一曲《沧海一声笑》唱罢，你胸中郁气尽消，精神大振。",
            "speech",
          );
        }
        break;
      }
      case "饮茶": {
        if (!["capital", "city"].includes(location.kind))
          append("这里没有风月楼的茶座。", "alert");
        else if (gold < 4) append("饮茶需要 4 两，你的银两不够。", "alert");
        else {
          setGold((v) => v - 4);
          setSpirit((v) => Math.min(100, v + 8));
          setStamina((v) => Math.min(100, v + 5));
          advanceTime(30);
          append("你临窗饮了一盏香茶，听楼下说书人讲江湖旧事。", "speech");
        }
        break;
      }
      case "ask": {
        const match = input.match(/^ask\s+(.+?)\s+about\s+(.+)$/i);
        const who = match?.[1] ?? "",
          topic = match?.[2] ?? "";
        const npc = localNpcIds
          .map((id) => npcs[id])
          .find((v) => v && (v.name === who || v.id === who));
        if (!npc) append("这里没有你要询问的人。", "alert");
        else if (
          npc.id === "constable" &&
          /强盗|山贼|bandit/.test(topic) &&
          quest === "none"
        ) {
          setQuest("bandit");
          append(
            "巡城捕快：『近来官道有强盗出没。若少侠能除掉一人，回来领赏。』\n【任务接受】清剿强盗",
            "speech",
          );
        } else if (npc.id === "constable" && quest === "return") {
          setQuest("done");
          setGold((v) => v + 80);
          setXp((v) => v + 100);
          append(
            "巡城捕快：『果然英雄出少年！这是官府赏银。』\n【任务完成】获得 80 两、100 阅历。",
            "alert",
          );
        } else
          append(`${npc.name}：『关于${topic}，我知道的也不多。』`, "speech");
        break;
      }
      case "quest":
        append(
          quest === "none"
            ? "当前没有任务。可向巡城捕快打听强盗。"
            : quest === "bandit"
              ? "【清剿强盗】击败任意一名强盗。"
              : quest === "return"
                ? "【清剿强盗】回城向巡城捕快复命。"
                : "【清剿强盗】已完成。",
        );
        break;
      case "save":
        localStorage.setItem(
          "jy-mud-save-v2",
          JSON.stringify({
            player,
            level,
            xp,
            locationId,
            gold,
            hunger,
            worldMinutes,
            inventory,
            weapon,
            armor,
            quest,
            knownSkills,
            foundation,
            fishingSkill,
            waterSkill,
            campedAt,
            masterId,
            folkMastery,
          }),
        );
        append("角色状态已保存到本机。", "alert");
        break;
      case "practice":
      case "练功":
      case "train": {
        if (/木头人|木人/.test(value)) {
          if (interior !== "martial_hall")
            append("机关木人在武学馆内。先输入 enter 武学馆。", "alert");
          else if (stamina < 10 || hunger < 5)
            append("你体力或饱食不足，无法击打木人。", "alert");
          else {
            setStamina((v) => v - 10);
            setFoundation((v) => Math.min(100, v + 2));
            setXp((v) => v + 18);
            advanceTime(40);
            append(
              `你绕着机关木人连续出招，木臂咔咔回击。武学根基提升至 ${Math.min(100, foundation + 2)}/100。`,
              "speech",
            );
          }
          break;
        }
        if (level >= 100) {
          append("你已臻化境，天下再无可练之功。", "alert");
          break;
        }
        if (stamina < 15 || vitality < 10 || hunger < 10) {
          append("你又累又饿，无法继续练功。先吃饭、打坐或睡觉。", "alert");
          break;
        }
        const gain = 35;
        const target = level * 100;
        const total = xp + gain;
        setStamina((old) => Math.max(0, old - 15));
        setVitality((old) => Math.max(0, old - 10));
        setSpirit((old) => Math.max(0, old - 3));
        advanceTime(60);
        if (total >= target) {
          setLevel((v) => v + 1);
          setXp(total - target);
          append(`你潜心修炼，升到了 ${level + 1} 级！`, "alert");
        } else {
          setXp(total);
          append(`你练功一个时辰，获得 ${gain} 点阅历，体力与元气有所消耗。`);
        }
        break;
      }
      case "clear":
        setLines([]);
        break;
      default:
        append(`未知指令：${verb}。输入 help 查看帮助。`, "alert");
    }
  }

  function submitCommand(event: FormEvent) {
    event.preventDefault();
    if (command.trim()) {
      setHistory((v) => [command.trim(), ...v].slice(0, 50));
      historyIndex.current = -1;
    }
    run(command);
    setCommand("");
  }
  function historyKey(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Escape") setCommand("");
    if (event.key === "ArrowUp") {
      event.preventDefault();
      historyIndex.current = Math.min(
        history.length - 1,
        historyIndex.current + 1,
      );
      if (historyIndex.current >= 0) setCommand(history[historyIndex.current]);
    }
    if (event.key === "ArrowDown") {
      event.preventDefault();
      historyIndex.current = Math.max(-1, historyIndex.current - 1);
      setCommand(
        historyIndex.current >= 0 ? history[historyIndex.current] : "",
      );
    }
  }

  return (
    <main className="crt-shell">
      {phase === "offline" && <CharacterWave />}
      <div className="scanlines" aria-hidden="true" />
      <header className="topline">
        <span>JY-MUD // NODE 01</span>
        <span className="signal">
          ● LINK {phase === "online" ? "UP" : "DOWN"}
        </span>
        <span>北京时间 23:17</span>
      </header>

      {phase === "offline" && (
        <section className="gate wave-gate">
          <p className="gate-eyebrow">江湖并非远方，而是一行命令</p>
          <pre className="logo ascii-logo" aria-label="金庸群侠传 · 十四天书">
            {heroAscii}
          </pre>
          <div className="gate-rule" />
          <p className="gate-subtitle">文字构成世界 · 选择决定命运</p>
          <p className="dim">
            普通人的江湖 · 十四天书共用一张中国地图 · 多人在线
          </p>
          <button className="terminal-button" onClick={connect}>
            [ 拨号连接江湖 ]
          </button>
          <small>点击后将播放模拟 Modem 拨号与电流声</small>
          <small className="effect-status">动态字符正在重组江湖世界</small>
        </section>
      )}

      {phase === "dialing" && (
        <section className="dial-screen">
          <h1>MODEM TERMINAL v2.4</h1>
          {dialLog.map((line) => (
            <p key={line}>{line}</p>
          ))}
          <span className="cursor-block" />
        </section>
      )}

      {phase === "auth" && (
        <section className="auth-screen">
          <div className="ascii-sword">&lt;═══════|:::::::::::::::::&gt;</div>
          <h1>江湖身份验证</h1>
          <p className="dim">线路已加密 · 新玩家请选择注册</p>
          <div className="tabs">
            <button
              onClick={() => setAuthMode("register")}
              className={authMode === "register" ? "active" : ""}
            >
              注册角色
            </button>
            <button
              onClick={() => setAuthMode("login")}
              className={authMode === "login" ? "active" : ""}
            >
              旧友登录
            </button>
          </div>
          <form onSubmit={authenticate}>
            <label>
              江湖名号
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                minLength={2}
                maxLength={16}
                autoFocus
              />
            </label>
            <label>
              接头暗号
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                minLength={4}
              />
            </label>
            <button className="terminal-button">
              [ {authMode === "register" ? "建立角色" : "进入江湖"} ]
            </button>
          </form>
          <p className="notice">
            ALPHA：当前为体验存档，正式联网账号将在第二阶段接入。
          </p>
        </section>
      )}

      {phase === "online" && (
        <section className="mud-layout">
          <aside className="status-panel">
            <h2>角色档案</h2>
            <dl>
              <dt>名号</dt>
              <dd>{player}</dd>
              <dt>等级</dt>
              <dd>{level}/100</dd>
              <dt>阅历</dt>
              <dd>
                {xp}/{level * 100}
              </dd>
              <dt>饱食</dt>
              <dd>{Math.round(hunger)}/100</dd>
              <dt>银两</dt>
              <dd>{gold}</dd>
              <dt>兵器</dt>
              <dd>{weapon ? itemLabel(weapon) : "拳脚"}</dd>
              <dt>所在</dt>
              <dd>{location.name}</dd>
            </dl>
            <div className="vital-bars">
              <div>
                <span>血</span>
                <i>
                  <b style={{ width: `${vitality}%` }} />
                </i>
                <em>{Math.round(vitality)}</em>
              </div>
              <div>
                <span>内</span>
                <i>
                  <b style={{ width: `${spirit}%` }} />
                </i>
                <em>{Math.round(spirit)}</em>
              </div>
              <div>
                <span>体</span>
                <i>
                  <b style={{ width: `${stamina}%` }} />
                </i>
                <em>{Math.round(stamina)}</em>
              </div>
              <div>
                <span>饥</span>
                <i>
                  <b style={{ width: `${hunger}%` }} />
                </i>
                <em>{Math.round(hunger)}</em>
              </div>
            </div>
            <div className="meter xp-meter">
              <i
                style={{ width: `${Math.max(4, (xp / (level * 100)) * 100)}%` }}
              />
            </div>
            {combat && (
              <div className="combat-card">
                <b>交战：{npcs[combat.npcId]?.name}</b>
                <span>
                  气血 {combat.enemyHp}/{combat.enemyMaxHp}
                </span>
              </div>
            )}
            <h2>十四部作品人物谱</h2>
            <p className="dim">点击代号查看人物，不代表已取得天书</p>
            <div className="book-grid">
              {chronicles.map((book) => (
                <button
                  key={book.code}
                  title={`查看《${book.title}》人物谱`}
                  aria-label={`查看《${book.title}》人物谱`}
                  onClick={() => run(`book ${book.code}`)}
                >
                  {book.code}
                </button>
              ))}
            </div>
            <button className="side-command" onClick={() => run("roads")}>
              附近道路 [ROADS]
            </button>
            <button className="side-command" onClick={() => run("inventory")}>
              行囊装备 [INV]
            </button>
            <button className="side-command" onClick={() => run("quest")}>
              当前任务 [QUEST]
            </button>
          </aside>
          <div className="terminal">
            <div className="terminal-title">
              tty0 — {player}@群侠网络 — {location.name} — {period} {clock} / 5×
            </div>
            <div
              className="output"
              ref={outputRef}
              role="log"
              aria-live="polite"
            >
              {lines.map((line) => (
                <div key={line.id} className={line.kind ?? "system"}>
                  {line.text || "\u00a0"}
                </div>
              ))}
            </div>
            <form className="command-line" onSubmit={submitCommand}>
              <span>&gt;</span>
              <input
                aria-label="江湖指令"
                value={command}
                onChange={(e) => setCommand(e.target.value)}
                onKeyDown={historyKey}
                autoFocus
                autoComplete="off"
                spellCheck={false}
              />
              <span className="blink">█</span>
            </form>
            <div className="quickbar">
              <button onClick={() => run("look")}>LOOK</button>
              <button onClick={() => run(combat ? "hit" : "roads")}>
                {combat ? "攻击" : "道路"}
              </button>
              <button onClick={() => run(combat ? "perform" : "inventory")}>
                {combat ? "招式" : "行囊"}
              </button>
              <button onClick={() => run("practice")}>练功</button>
              <button onClick={() => run("meditate")}>打坐</button>
              <button onClick={() => run("score")}>状态</button>
              <button onClick={() => run("help")}>HELP</button>
            </div>
          </div>
        </section>
      )}
      <footer>© 群侠网络实验室 · 向早期中文 MUD 致敬 · 非商业原型</footer>
    </main>
  );
}
