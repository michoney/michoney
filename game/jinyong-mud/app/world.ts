export type PlaceKind =
  "capital" | "city" | "town" | "village" | "sect" | "pass" | "wild" | "island";
export type NpcKind =
  | "story"
  | "townsfolk"
  | "merchant"
  | "guard"
  | "healer"
  | "bandit"
  | "wanderer"
  | "master"
  | "scholar"
  | "rich"
  | "poor";

export type Exit = {
  to: string;
  label: string;
  distance: number;
  danger: number;
};
export type Place = {
  id: string;
  name: string;
  region: string;
  kind: PlaceKind;
  x: number;
  y: number;
  description: string;
  exits: Exit[];
  npcs: string[];
  books?: string[];
};

export type Npc = {
  id: string;
  name: string;
  kind: NpcKind;
  level: number;
  faction: string;
  greeting: string;
  hostile?: boolean;
  books?: string[];
};

export type Chronicle = {
  code: string;
  title: string;
  start: string;
  summary: string;
  cast: string[];
};

export const chronicles: Chronicle[] = [
  {
    code: "飞",
    title: "飞狐外传",
    start: "shengjing",
    summary: "关外雪原、商家堡与苗胡旧怨。",
    cast: [
      "胡斐",
      "程灵素",
      "袁紫衣",
      "苗人凤",
      "胡一刀",
      "南兰",
      "田归农",
      "福康安",
      "凤天南",
      "商宝震",
    ],
  },
  {
    code: "雪",
    title: "雪山飞狐",
    start: "changbai",
    summary: "玉笔峰上，一段旧事由众人口中重现。",
    cast: [
      "胡斐",
      "苗若兰",
      "苗人凤",
      "胡一刀",
      "胡夫人",
      "南兰",
      "田归农",
      "宝树",
      "陶百岁",
      "曹云奇",
    ],
  },
  {
    code: "连",
    title: "连城诀",
    start: "jiangling",
    summary: "荆楚牢狱、雪谷与一部失落剑诀。",
    cast: [
      "狄云",
      "水笙",
      "戚芳",
      "戚长发",
      "万震山",
      "万圭",
      "梅念笙",
      "丁典",
      "凌霜华",
      "血刀老祖",
    ],
  },
  {
    code: "天",
    title: "天龙八部",
    start: "dali",
    summary: "大理、江南、塞外与少林交织的群雄命运。",
    cast: [
      "乔峰",
      "段誉",
      "虚竹",
      "王语嫣",
      "阿朱",
      "阿紫",
      "木婉清",
      "钟灵",
      "慕容复",
      "鸠摩智",
      "段正淳",
      "天山童姥",
      "李秋水",
      "无崖子",
      "游坦之",
    ],
  },
  {
    code: "射",
    title: "射雕英雄传",
    start: "niujia",
    summary: "牛家村起步，经大漠、江南直至华山论剑。",
    cast: [
      "郭靖",
      "黄蓉",
      "杨康",
      "穆念慈",
      "黄药师",
      "欧阳锋",
      "洪七公",
      "一灯大师",
      "周伯通",
      "丘处机",
      "江南七怪",
      "成吉思汗",
    ],
  },
  {
    code: "白",
    title: "白马啸西风",
    start: "gaochang",
    summary: "回疆大漠中的白马、迷宫与旧仇。",
    cast: [
      "李文秀",
      "苏普",
      "阿曼",
      "计老人",
      "华辉",
      "马家骏",
      "瓦耳拉齐",
      "陈达海",
      "吕梁三杰",
    ],
  },
  {
    code: "鹿",
    title: "鹿鼎记",
    start: "beijing",
    summary: "京城、神龙岛、云南与雅克萨之间的奇遇。",
    cast: [
      "韦小宝",
      "康熙",
      "双儿",
      "阿珂",
      "建宁公主",
      "苏荃",
      "方怡",
      "沐剑屏",
      "曾柔",
      "陈近南",
      "洪安通",
      "吴三桂",
      "九难",
      "索额图",
    ],
  },
  {
    code: "笑",
    title: "笑傲江湖",
    start: "hengshan",
    summary: "五岳剑派、日月神教与江湖权谋。",
    cast: [
      "令狐冲",
      "任盈盈",
      "岳不群",
      "宁中则",
      "林平之",
      "岳灵珊",
      "东方不败",
      "任我行",
      "向问天",
      "仪琳",
      "左冷禅",
      "风清扬",
      "曲洋",
      "刘正风",
    ],
  },
  {
    code: "书",
    title: "书剑恩仇录",
    start: "hangzhou",
    summary: "红花会由江南辗转回疆的反清故事。",
    cast: [
      "陈家洛",
      "霍青桐",
      "香香公主",
      "乾隆",
      "文泰来",
      "骆冰",
      "余鱼同",
      "周绮",
      "赵半山",
      "张召重",
      "无尘道长",
      "袁士霄",
    ],
  },
  {
    code: "神",
    title: "神雕侠侣",
    start: "zhongnan",
    summary: "终南山、襄阳与绝情谷的漫长江湖路。",
    cast: [
      "杨过",
      "小龙女",
      "郭靖",
      "黄蓉",
      "郭芙",
      "郭襄",
      "李莫愁",
      "金轮法王",
      "公孙止",
      "裘千尺",
      "程英",
      "陆无双",
      "洪凌波",
      "周伯通",
    ],
  },
  {
    code: "侠",
    title: "侠客行",
    start: "xiake_island",
    summary: "雪山派、长乐帮与侠客岛石壁之谜。",
    cast: [
      "石破天",
      "石中玉",
      "丁珰",
      "白阿绣",
      "史小翠",
      "白自在",
      "谢烟客",
      "贝海石",
      "石清",
      "闵柔",
      "龙岛主",
      "木岛主",
    ],
  },
  {
    code: "倚",
    title: "倚天屠龙记",
    start: "wudang",
    summary: "武当、光明顶与元末群雄争逐。",
    cast: [
      "张无忌",
      "赵敏",
      "周芷若",
      "小昭",
      "殷离",
      "张三丰",
      "谢逊",
      "殷天正",
      "杨逍",
      "范遥",
      "灭绝师太",
      "宋青书",
      "成昆",
      "黛绮丝",
    ],
  },
  {
    code: "碧",
    title: "碧血剑",
    start: "huashan",
    summary: "华山金蛇秘事与明末风云。",
    cast: [
      "袁承志",
      "夏青青",
      "阿九",
      "何铁手",
      "金蛇郎君",
      "温仪",
      "穆人清",
      "归辛树",
      "木桑道长",
      "安小慧",
      "崇祯",
      "李自成",
    ],
  },
  {
    code: "鸳",
    title: "鸳鸯刀",
    start: "jinyang",
    summary: "晋阳古道上围绕双刀展开的轻快奇遇。",
    cast: [
      "袁冠南",
      "萧中慧",
      "林玉龙",
      "任飞燕",
      "周威信",
      "卓天雄",
      "太岳四侠",
      "萧半和",
    ],
  },
];

export const npcs: Record<string, Npc> = {
  innkeeper: {
    id: "innkeeper",
    name: "驿站掌柜",
    kind: "townsfolk",
    level: 8,
    faction: "市井",
    greeting: "客官要住店，还是打听去路？",
  },
  courier: {
    id: "courier",
    name: "风尘驿卒",
    kind: "townsfolk",
    level: 5,
    faction: "驿站",
    greeting: "官道皆已记在路牌上，出门前先看 map。",
  },
  merchant: {
    id: "merchant",
    name: "行脚商人",
    kind: "merchant",
    level: 12,
    faction: "商旅",
    greeting: "南货北货都有，少侠可要补给？",
  },
  constable: {
    id: "constable",
    name: "巡城捕快",
    kind: "guard",
    level: 22,
    faction: "官府",
    greeting: "城中禁武，出了城可要小心山贼。",
  },
  doctor: {
    id: "doctor",
    name: "游方郎中",
    kind: "healer",
    level: 18,
    faction: "江湖",
    greeting: "受了伤就来找我，诊金好商量。",
  },
  beggar: {
    id: "beggar",
    name: "丐帮弟子",
    kind: "wanderer",
    level: 16,
    faction: "丐帮",
    greeting: "天下消息，十有八九逃不过丐帮耳目。",
  },
  bandit: {
    id: "bandit",
    name: "拦路强盗",
    kind: "bandit",
    level: 9,
    faction: "绿林",
    greeting: "此路是我开！留下盘缠！",
    hostile: true,
  },
  horse_thief: {
    id: "horse_thief",
    name: "塞外马贼",
    kind: "bandit",
    level: 19,
    faction: "马帮",
    greeting: "把马和干粮留下！",
    hostile: true,
  },
  river_raider: {
    id: "river_raider",
    name: "水寨喽啰",
    kind: "bandit",
    level: 24,
    faction: "水寨",
    greeting: "船过此处，先交买路钱！",
    hostile: true,
  },
  swordsman: {
    id: "swordsman",
    name: "青衫剑客",
    kind: "wanderer",
    level: 31,
    faction: "江湖散人",
    greeting: "山高水远，有缘切磋一招。",
  },
  hall_master: {
    id: "hall_master",
    name: "武馆教习",
    kind: "master",
    level: 28,
    faction: "地方武馆",
    greeting: "馆里的拳脚只为强身防身，若肯吃苦，我可以教你三四成本事。",
  },
  rich_man: {
    id: "rich_man",
    name: "锦衣富商",
    kind: "rich",
    level: 3,
    faction: "乡绅",
    greeting: "城外路不太平，我正想雇几位可靠的护院。",
  },
  poor_man: {
    id: "poor_man",
    name: "贫苦脚夫",
    kind: "poor",
    level: 2,
    faction: "市井",
    greeting: "只要码头还有活干，今日便能换两顿饭。",
  },
  urban_trader: {
    id: "urban_trader",
    name: "本地商人",
    kind: "merchant",
    level: 7,
    faction: "商会",
    greeting: "南北行情日日在变，做买卖全凭眼力。",
  },
  martial_artist: {
    id: "martial_artist",
    name: "游历武学家",
    kind: "master",
    level: 35,
    faction: "江湖",
    greeting: "招式易学，劲力难精；小武馆教不了真正的上乘功夫。",
  },
  scholar: {
    id: "scholar",
    name: "落第文人",
    kind: "scholar",
    level: 4,
    faction: "士林",
    greeting: "在下读过些史书杂记，江湖掌故也略知一二。",
  },
};

const road = (to: string, label: string, distance = 1, danger = 1): Exit => ({
  to,
  label,
  distance,
  danger,
});

export const places: Record<string, Place> = {
  hub: {
    id: "hub",
    name: "群侠驿站",
    region: "中原",
    kind: "town",
    x: 55,
    y: 48,
    description: "十四方来客在此换马歇脚。青铜路牌指向全国官道。",
    exits: [
      road("beijing", "北上京城", 3, 1),
      road("luoyang", "西去洛阳", 2, 1),
      road("nanjing", "东南金陵", 3, 1),
      road("xiangyang", "南下襄阳", 2, 2),
    ],
    npcs: ["innkeeper", "courier", "merchant", "beggar"],
    books: [],
  },
  beijing: {
    id: "beijing",
    name: "北京城",
    region: "燕云",
    kind: "capital",
    x: 60,
    y: 22,
    description: "皇城巍峨，九门车马不绝，茶馆里流传着朝野秘闻。",
    exits: [
      road("hub", "南下中原", 3, 1),
      road("chengde", "出古北口", 2, 2),
      road("shanhaiguan", "东赴山海关", 3, 2),
    ],
    npcs: ["constable", "merchant", "beggar"],
    books: ["鹿"],
  },
  chengde: {
    id: "chengde",
    name: "承德山庄",
    region: "燕云",
    kind: "town",
    x: 66,
    y: 16,
    description: "山庄外林木森森，禁军巡逻严密。",
    exits: [road("beijing", "回北京", 2, 1), road("shengjing", "越关外", 4, 3)],
    npcs: ["constable", "swordsman"],
    books: ["鹿"],
  },
  shanhaiguan: {
    id: "shanhaiguan",
    name: "山海关",
    region: "关外",
    kind: "pass",
    x: 72,
    y: 22,
    description: "长城入海，关门外便是风雪辽东。",
    exits: [
      road("beijing", "西返京城", 3, 1),
      road("shengjing", "东北官道", 3, 3),
    ],
    npcs: ["constable", "horse_thief"],
    books: ["飞", "雪"],
  },
  shengjing: {
    id: "shengjing",
    name: "盛京",
    region: "关外",
    kind: "city",
    x: 80,
    y: 17,
    description: "关外重镇，皮货铺与镖局沿街林立。",
    exits: [
      road("shanhaiguan", "西南入关", 3, 2),
      road("chengde", "西行承德", 4, 3),
      road("changbai", "长白山道", 4, 4),
    ],
    npcs: ["merchant", "doctor", "horse_thief"],
    books: ["飞"],
  },
  changbai: {
    id: "changbai",
    name: "长白山",
    region: "关外",
    kind: "wild",
    x: 89,
    y: 12,
    description: "积雪终年不化，猎户说玉笔峰上常有陌生脚印。",
    exits: [road("shengjing", "下山回城", 4, 4)],
    npcs: ["horse_thief", "swordsman"],
    books: ["雪"],
  },
  luoyang: {
    id: "luoyang",
    name: "洛阳城",
    region: "中原",
    kind: "city",
    x: 47,
    y: 43,
    description: "牡丹名城，也是南北镖路交会处。",
    exits: [
      road("hub", "东返驿站", 2, 1),
      road("songshan", "登封道", 1, 2),
      road("changan", "西出函谷", 3, 2),
      road("kaifeng", "东赴开封", 2, 1),
    ],
    npcs: ["constable", "merchant", "doctor"],
    books: ["笑"],
  },
  kaifeng: {
    id: "kaifeng",
    name: "开封府",
    region: "中原",
    kind: "city",
    x: 56,
    y: 40,
    description: "汴河穿城，客栈酒肆彻夜不息。",
    exits: [
      road("luoyang", "西去洛阳", 2, 1),
      road("jinan", "东北齐鲁", 3, 2),
      road("hub", "回群侠驿站", 2, 1),
    ],
    npcs: ["constable", "merchant", "beggar"],
    books: ["射"],
  },
  songshan: {
    id: "songshan",
    name: "嵩山",
    region: "中原",
    kind: "sect",
    x: 49,
    y: 47,
    description: "峻极峰与少室山遥遥相望，山道间钟声回荡。",
    exits: [
      road("luoyang", "下山洛阳", 1, 2),
      road("shaolin", "少林山门", 1, 2),
    ],
    npcs: ["swordsman", "beggar"],
    books: ["天", "笑"],
  },
  shaolin: {
    id: "shaolin",
    name: "少林寺",
    region: "中原",
    kind: "sect",
    x: 50,
    y: 49,
    description: "古刹庄严，知客僧守在山门。",
    exits: [road("songshan", "出山门", 1, 1)],
    npcs: ["doctor", "swordsman"],
    books: ["天", "倚"],
  },
  jinan: {
    id: "jinan",
    name: "济南府",
    region: "齐鲁",
    kind: "city",
    x: 66,
    y: 35,
    description: "泉城水巷纵横，泰山香客多在此歇脚。",
    exits: [
      road("kaifeng", "西南开封", 3, 2),
      road("taishan", "登泰山", 2, 3),
      road("niujia", "南下江浙", 4, 2),
    ],
    npcs: ["merchant", "constable", "bandit"],
    books: ["射"],
  },
  taishan: {
    id: "taishan",
    name: "泰山",
    region: "齐鲁",
    kind: "sect",
    x: 69,
    y: 37,
    description: "十八盘陡峭，五岳门人时常往来。",
    exits: [road("jinan", "下山济南", 2, 2)],
    npcs: ["swordsman"],
    books: ["笑"],
  },
  niujia: {
    id: "niujia",
    name: "牛家村",
    region: "江南",
    kind: "village",
    x: 69,
    y: 50,
    description: "临安府外的小村，酒铺、铁枪庙和几户农家相依。",
    exits: [
      road("jinan", "北上齐鲁", 4, 2),
      road("hangzhou", "南去临安", 1, 1),
      road("jiaxing", "东去嘉兴", 1, 1),
    ],
    npcs: ["innkeeper", "bandit"],
    books: ["射"],
  },
  hangzhou: {
    id: "hangzhou",
    name: "杭州城",
    region: "江南",
    kind: "city",
    x: 70,
    y: 55,
    description: "西湖烟柳，楼外楼上江湖客谈笑风生。",
    exits: [
      road("niujia", "北郊牛家村", 1, 1),
      road("jiaxing", "东北嘉兴", 1, 1),
      road("nanjing", "沿运河北上", 3, 1),
      road("fuzhou", "南下闽地", 4, 3),
    ],
    npcs: ["merchant", "doctor", "beggar", "swordsman"],
    books: ["射", "神", "书"],
  },
  jiaxing: {
    id: "jiaxing",
    name: "嘉兴",
    region: "江南",
    kind: "town",
    x: 74,
    y: 53,
    description: "南湖烟雨，醉仙楼旗幡临风。",
    exits: [
      road("niujia", "西回牛家村", 1, 1),
      road("hangzhou", "西南杭州", 1, 1),
      road("suzhou", "北去苏州", 2, 1),
      road("taohua", "东海码头", 3, 4),
    ],
    npcs: ["innkeeper", "beggar", "river_raider"],
    books: ["射", "神"],
  },
  suzhou: {
    id: "suzhou",
    name: "苏州城",
    region: "江南",
    kind: "city",
    x: 73,
    y: 49,
    description: "小桥流水，城外庄园与太湖水寨星布。",
    exits: [
      road("jiaxing", "南下嘉兴", 2, 1),
      road("wuxi", "西北无锡", 1, 1),
      road("nanjing", "西去金陵", 2, 1),
    ],
    npcs: ["merchant", "doctor", "river_raider"],
    books: ["天"],
  },
  wuxi: {
    id: "wuxi",
    name: "无锡",
    region: "江南",
    kind: "town",
    x: 70,
    y: 48,
    description: "太湖边酒楼林立，水陆英雄常在此会面。",
    exits: [
      road("suzhou", "东南苏州", 1, 1),
      road("nanjing", "西北金陵", 2, 1),
    ],
    npcs: ["innkeeper", "beggar"],
    books: ["天"],
  },
  nanjing: {
    id: "nanjing",
    name: "南京城",
    region: "江南",
    kind: "city",
    x: 66,
    y: 48,
    description: "长江锁钥，秦淮灯火与城门军伍相映。",
    exits: [
      road("hub", "西北驿站", 3, 1),
      road("hangzhou", "南下杭州", 3, 1),
      road("suzhou", "东去苏州", 2, 1),
      road("wuxi", "东南无锡", 2, 1),
      road("yangzhou", "东北扬州", 1, 1),
      road("jiangling", "溯江西行", 4, 2),
    ],
    npcs: ["constable", "merchant", "doctor", "beggar"],
    books: ["鹿", "碧"],
  },
  yangzhou: {
    id: "yangzhou",
    name: "扬州城",
    region: "江淮",
    kind: "city",
    x: 67,
    y: 45,
    description: "运河商埠，茶楼与盐商宅院鳞次栉比。",
    exits: [
      road("nanjing", "南下金陵", 1, 1),
      road("kaifeng", "北上开封", 4, 2),
    ],
    npcs: ["merchant", "constable", "innkeeper"],
    books: ["鹿"],
  },
  jiangling: {
    id: "jiangling",
    name: "江陵城",
    region: "荆楚",
    kind: "city",
    x: 54,
    y: 57,
    description: "长江古城，城西大牢阴森，南门外水田连片。",
    exits: [
      road("nanjing", "顺江东下", 4, 2),
      road("xiangyang", "北上襄阳", 2, 2),
      road("hengshan", "南去衡山", 3, 3),
    ],
    npcs: ["constable", "doctor", "bandit"],
    books: ["连"],
  },
  xiangyang: {
    id: "xiangyang",
    name: "襄阳城",
    region: "荆楚",
    kind: "city",
    x: 50,
    y: 53,
    description: "南北要冲，城墙高厚，守军与武林义士并肩巡防。",
    exits: [
      road("hub", "北返驿站", 2, 2),
      road("jiangling", "南下江陵", 2, 2),
      road("wudang", "西北武当", 2, 3),
      road("chengdu", "入川古道", 5, 4),
    ],
    npcs: ["constable", "doctor", "swordsman", "bandit"],
    books: ["射", "神"],
  },
  wudang: {
    id: "wudang",
    name: "武当山",
    region: "荆楚",
    kind: "sect",
    x: 46,
    y: 49,
    description: "七十二峰云雾缭绕，紫霄宫钟磬悠远。",
    exits: [road("xiangyang", "东南襄阳", 2, 2)],
    npcs: ["doctor", "swordsman"],
    books: ["倚"],
  },
  hengshan: {
    id: "hengshan",
    name: "衡山城",
    region: "湖湘",
    kind: "sect",
    x: 55,
    y: 67,
    description: "回雁峰下琴声隐约，五岳剑客往来频繁。",
    exits: [
      road("jiangling", "北去江陵", 3, 3),
      road("guilin", "南下桂林", 3, 3),
      road("guangzhou", "岭南官道", 4, 3),
    ],
    npcs: ["innkeeper", "swordsman", "bandit"],
    books: ["笑"],
  },
  fuzhou: {
    id: "fuzhou",
    name: "福州府",
    region: "闽粤",
    kind: "city",
    x: 79,
    y: 66,
    description: "闽江入海，镖局旗号在城中格外醒目。",
    exits: [
      road("hangzhou", "北上杭州", 4, 3),
      road("quanzhou", "沿海南下", 2, 2),
      road("xiake_island", "东海航路", 5, 5),
    ],
    npcs: ["merchant", "constable", "river_raider"],
    books: ["笑"],
  },
  quanzhou: {
    id: "quanzhou",
    name: "泉州港",
    region: "闽粤",
    kind: "city",
    x: 78,
    y: 71,
    description: "海舶云集，番商与武人混杂。",
    exits: [
      road("fuzhou", "北上福州", 2, 2),
      road("guangzhou", "西南海路", 5, 4),
      road("shenlong", "远海航线", 6, 6),
    ],
    npcs: ["merchant", "river_raider", "doctor"],
    books: ["鹿"],
  },
  guangzhou: {
    id: "guangzhou",
    name: "广州府",
    region: "岭南",
    kind: "city",
    x: 67,
    y: 79,
    description: "珠江商船密集，岭南武馆沿街开设。",
    exits: [
      road("quanzhou", "东北泉州", 5, 4),
      road("hengshan", "北上衡山", 4, 3),
      road("guilin", "西北桂林", 3, 2),
      road("dali", "西行滇南", 6, 5),
    ],
    npcs: ["merchant", "doctor", "constable", "bandit"],
    books: ["飞", "鹿"],
  },
  guilin: {
    id: "guilin",
    name: "桂林",
    region: "岭南",
    kind: "city",
    x: 58,
    y: 75,
    description: "奇峰夹江，山道与水路在此分岔。",
    exits: [
      road("hengshan", "北上衡山", 3, 3),
      road("guangzhou", "东南广州", 3, 2),
      road("dali", "西去大理", 5, 4),
    ],
    npcs: ["merchant", "bandit", "swordsman"],
    books: ["天"],
  },
  dali: {
    id: "dali",
    name: "大理城",
    region: "西南",
    kind: "capital",
    x: 37,
    y: 77,
    description: "苍山洱海之间，茶花与佛寺随处可见。",
    exits: [
      road("guilin", "东去桂林", 5, 4),
      road("guangzhou", "东南广州", 6, 5),
      road("kunming", "东北昆明", 2, 2),
      road("chengdu", "北上蜀道", 5, 4),
    ],
    npcs: ["merchant", "doctor", "swordsman"],
    books: ["天"],
  },
  kunming: {
    id: "kunming",
    name: "昆明城",
    region: "西南",
    kind: "city",
    x: 39,
    y: 70,
    description: "滇中商旅集散，西去大理，北上川蜀。",
    exits: [road("dali", "西南大理", 2, 2), road("chengdu", "北上成都", 4, 4)],
    npcs: ["merchant", "constable", "bandit"],
    books: ["鹿"],
  },
  chengdu: {
    id: "chengdu",
    name: "成都府",
    region: "巴蜀",
    kind: "city",
    x: 36,
    y: 58,
    description: "锦城繁华，茶馆中各门各派消息汇聚。",
    exits: [
      road("xiangyang", "出川襄阳", 5, 4),
      road("dali", "南下大理", 5, 4),
      road("kunming", "南去昆明", 4, 4),
      road("emei", "西南峨眉", 2, 2),
      road("lanzhou", "北上陇右", 6, 5),
    ],
    npcs: ["merchant", "doctor", "beggar", "swordsman"],
    books: ["倚"],
  },
  emei: {
    id: "emei",
    name: "峨眉山",
    region: "巴蜀",
    kind: "sect",
    x: 32,
    y: 61,
    description: "金顶云海翻涌，山门规矩森严。",
    exits: [road("chengdu", "下山成都", 2, 2)],
    npcs: ["doctor", "swordsman"],
    books: ["倚"],
  },
  changan: {
    id: "changan",
    name: "长安",
    region: "关中",
    kind: "city",
    x: 37,
    y: 40,
    description: "古都坊市纵横，西域商队在此整装。",
    exits: [
      road("luoyang", "东出函谷", 3, 2),
      road("huashan", "东南华山", 2, 3),
      road("lanzhou", "西行陇右", 4, 3),
      road("jinyang", "北上晋阳", 3, 2),
    ],
    npcs: ["merchant", "constable", "bandit"],
    books: ["碧"],
  },
  huashan: {
    id: "huashan",
    name: "华山",
    region: "关中",
    kind: "sect",
    x: 41,
    y: 43,
    description: "山势险峻，长空栈道旁常见练剑痕迹。",
    exits: [road("changan", "西返长安", 2, 3)],
    npcs: ["swordsman", "doctor"],
    books: ["射", "笑", "碧"],
  },
  jinyang: {
    id: "jinyang",
    name: "晋阳古道",
    region: "河东",
    kind: "pass",
    x: 45,
    y: 30,
    description: "车辙绵延，押镖队与绿林人马时常相遇。",
    exits: [
      road("changan", "南下长安", 3, 2),
      road("beijing", "东北京城", 4, 2),
    ],
    npcs: ["merchant", "bandit", "swordsman"],
    books: ["鸳"],
  },
  lanzhou: {
    id: "lanzhou",
    name: "兰州",
    region: "西北",
    kind: "city",
    x: 25,
    y: 44,
    description: "黄河穿城，出关商队在此补足水粮。",
    exits: [
      road("changan", "东去长安", 4, 3),
      road("chengdu", "南下蜀道", 6, 5),
      road("gaochang", "西进大漠", 7, 6),
      road("tianshan", "西北天山", 7, 6),
    ],
    npcs: ["merchant", "doctor", "horse_thief"],
    books: ["书", "白"],
  },
  gaochang: {
    id: "gaochang",
    name: "高昌迷宫",
    region: "西域",
    kind: "wild",
    x: 9,
    y: 45,
    description: "黄沙掩埋古城入口，夜间风声如同低语。",
    exits: [
      road("lanzhou", "东返兰州", 7, 6),
      road("tianshan", "北上天山", 4, 6),
    ],
    npcs: ["horse_thief", "swordsman"],
    books: ["白"],
  },
  tianshan: {
    id: "tianshan",
    name: "天山",
    region: "西域",
    kind: "wild",
    x: 12,
    y: 29,
    description: "雪峰与深谷并立，山路极难辨认。",
    exits: [
      road("lanzhou", "东南兰州", 7, 6),
      road("gaochang", "南下高昌", 4, 6),
    ],
    npcs: ["horse_thief", "doctor"],
    books: ["天", "书"],
  },
  zhongnan: {
    id: "zhongnan",
    name: "终南山",
    region: "关中",
    kind: "sect",
    x: 35,
    y: 44,
    description: "古墓幽深，全真宫观散落山腰。",
    exits: [
      road("changan", "北回长安", 1, 2),
      road("huashan", "东去华山", 2, 3),
    ],
    npcs: ["swordsman", "doctor"],
    books: ["神"],
  },
  taohua: {
    id: "taohua",
    name: "桃花岛",
    region: "东海",
    kind: "island",
    x: 90,
    y: 55,
    description: "桃林依奇门方位而植，海潮声中隐约有箫音。",
    exits: [road("jiaxing", "乘舟返嘉兴", 3, 4)],
    npcs: ["swordsman"],
    books: ["射", "神"],
  },
  xiake_island: {
    id: "xiake_island",
    name: "侠客岛",
    region: "东海",
    kind: "island",
    x: 92,
    y: 70,
    description: "孤岛石洞众多，壁上刻痕似诗似剑。",
    exits: [road("fuzhou", "乘舟返福州", 5, 5)],
    npcs: ["swordsman", "doctor"],
    books: ["侠"],
  },
  shenlong: {
    id: "shenlong",
    name: "神龙岛",
    region: "东海",
    kind: "island",
    x: 95,
    y: 38,
    description: "海雾终日不散，岛上教众戒备森严。",
    exits: [road("quanzhou", "乘海船返泉州", 6, 6)],
    npcs: ["river_raider", "doctor"],
    books: ["鹿"],
  },
};

export const kindNames: Record<PlaceKind, string> = {
  capital: "都城",
  city: "城市",
  town: "城镇",
  village: "乡村",
  sect: "门派",
  pass: "关隘",
  wild: "野外",
  island: "岛屿",
};

export function findPlace(query: string) {
  const normalized = query.trim().toLowerCase();
  return (
    places[normalized] ??
    Object.values(places).find((place) => place.name === query.trim())
  );
}

export function describePlace(place: Place) {
  const npcNames =
    place.npcs
      .map((id) => npcs[id]?.name)
      .filter(Boolean)
      .join("、") || "无人";
  const exits = place.exits
    .map(
      (exit, index) =>
        `${index + 1}.${exit.label}→${places[exit.to]?.name ?? exit.to}[险${exit.danger}]`,
    )
    .join("　");
  const specialScenes: Partial<Record<string, string[]>> = {
    beijing: [
      "北面朱红宫墙层层相叠，城楼黄旗被风卷得猎猎作响。外城长街车马拥挤，偶有披甲禁军开道而过。",
      "街东说书茶馆醒木一拍，正讲到天地会夜探王府；街西贴着一张墨迹未干的海捕文书。",
      "空气里混着煤烟、烤鸭油香和牲口棚的气味。胡同深处传来磨刀声，很快又被货郎的吆喝盖住。",
      "可调查：城门告示、海捕文书、说书茶馆、幽深胡同　建筑：客栈、武学馆、兵器铺、药铺、风月楼",
    ],
    luoyang: [
      "牡丹花市沿石桥铺开，镖车在南门外排成长队。几名拳师正围着一块裂开的试刀石争论劲力。",
      "可调查：牡丹花市、镖局旗杆、试刀石　建筑：客栈、武学馆、书店、药铺",
    ],
    nanjing: [
      "长江水汽漫过城墙，秦淮画舫的灯影在暮色里摇曳。守城军卒逐一检查过往行囊。",
      "可调查：秦淮河埠、城墙箭楼、旧朝石碑　建筑：客栈、武学馆、肉铺、风月楼",
    ],
    xiangyang: [
      "城墙上箭垛密布，运送滚木与药材的民夫来往不停。城外隐隐传来军号，茶棚里仍有人摆开残局。",
      "可调查：守城榜文、烽火台、棋摊　建筑：客栈、武学馆、兵器铺、药铺",
    ],
    hangzhou: [
      "远处西湖水光如镜，柳枝拂过青石堤。游船歌声与寺院晚钟隔水相和。",
      "可调查：断桥、湖边碑亭、画舫码头　建筑：客栈、武学馆、书店、风月楼",
    ],
  };
  const atmosphere: Record<PlaceKind, string> = {
    capital: "主街旗幡相接，官差、商贩与各色江湖人在人流中穿行。",
    city: "青石街面被车轮磨得发亮，酒旗、药幌和兵器铺招牌随风轻摆。",
    town: "镇口拴着几匹换脚驿马，饭铺灶烟和铁匠铺的叮当声交织在一起。",
    village: "土墙院落散在田埂间，鸡犬声中夹着水车缓慢转动的吱呀声。",
    sect: "山门石阶留有深浅足印，风过林梢，偶尔传来练武时的呼喝。",
    pass: "关墙与烽燧压在官道两侧，风里卷着尘沙，客商都加快了脚步。",
    wild: "人烟渐绝，草木与岩壁遮住远路；风声中似乎藏着野兽或陌生人的脚步。",
    island: "潮声阵阵撞上礁石，咸湿海风穿过林木，沙地留着来历不明的足迹。",
  };
  const scene = specialScenes[place.id] ?? [atmosphere[place.kind]];
  return [
    `╭─【${place.name}】${place.region}·${kindNames[place.kind]} ─────────`,
    place.description,
    ...scene,
    `这里的人：${npcNames}`,
    `明显出口：${exits || "无"}`,
    place.books?.length
      ? `江湖传闻：此地似乎牵涉《${place.books.map((code) => chronicles.find((book) => book.code === code)?.title ?? code).join("》《")}》的线索。`
      : "",
    "╰────────────────────────────────",
  ].filter(Boolean);
}

export function worldSummary() {
  const grouped = Object.values(places).reduce<Record<string, number>>(
    (result, place) => {
      result[place.region] = (result[place.region] ?? 0) + 1;
      return result;
    },
    {},
  );
  return Object.entries(grouped)
    .map(([region, count]) => `${region}:${count}`)
    .join("　");
}

export function renderAsciiMap(currentId: string) {
  const width = 61,
    height = 23;
  const grid = Array.from({ length: height }, () => Array(width).fill(" "));
  const plotted = Object.values(places).map((place) => ({
    place,
    x: Math.round(((place.x - 5) / 92) * (width - 1)),
    y: Math.round(((place.y - 8) / 74) * (height - 1)),
  }));
  const coords = Object.fromEntries(plotted.map((p) => [p.place.id, p]));
  const drawn = new Set<string>();
  for (const from of plotted)
    for (const exit of from.place.exits) {
      const to = coords[exit.to];
      if (!to) continue;
      const key = [from.place.id, to.place.id].sort().join(":");
      if (drawn.has(key)) continue;
      drawn.add(key);
      let x = from.x,
        y = from.y;
      const dx = Math.abs(to.x - x),
        sx = x < to.x ? 1 : -1;
      const dy = -Math.abs(to.y - y),
        sy = y < to.y ? 1 : -1;
      let error = dx + dy;
      while (x !== to.x || y !== to.y) {
        if (grid[y]?.[x] === " ") {
          const horizontal =
            Math.abs(to.x - from.x) > Math.abs(to.y - from.y) * 1.7;
          const vertical =
            Math.abs(to.y - from.y) > Math.abs(to.x - from.x) * 1.7;
          grid[y][x] = horizontal ? "-" : vertical ? "|" : ".";
        }
        const twice = 2 * error;
        if (twice >= dy) {
          error += dy;
          x += sx;
        }
        if (twice <= dx) {
          error += dx;
          y += sy;
        }
      }
    }
  for (const point of plotted)
    grid[point.y][point.x] =
      point.place.id === currentId
        ? "@"
        : point.place.kind === "capital"
          ? "#"
          : "o";
  return [
    `+${"-".repeat(width)}+`,
    ...grid.map((row) => `|${row.join("")}|`),
    `+${"-".repeat(width)}+`,
    "@ YOU   # CAPITAL   o PLACE   - | . ROAD",
    `当前：${places[currentId]?.name ?? currentId}　相邻：${places[currentId]?.exits.map((e) => places[e.to]?.name).join(" / ") || "无"}`,
  ];
}
