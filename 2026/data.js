/**
 * ============================================================================
 *  ARTHALTER · 2026 年度总结 & AGA 颁奖盛典 — 独立内容配置文件 (data.js)
 * ============================================================================
 *  如何编辑你的年度报告（无需碰任何 HTML / CSS 代码）：
 *    方法 A（推荐）：直接打开 index.html，点击右下角「编辑内容」按钮，
 *            在可视化面板中修改文字、评语、获奖作品、增删条目或更换封面，
 *            改完点击「导出 data.js」覆盖本文件即可永久保存。
 *    方法 B：直接用任意文本编辑器打开本文件，修改下方对应的文字与路径，
 *            保存后刷新网页即可看到效果。
 * ============================================================================
 */

window.ANNUAL_REPORT_DATA = {
  // --------------------------------------------------------------------------
  // 1. 基本信息与序幕
  // --------------------------------------------------------------------------
  meta: {
    year: "2026",
    dateLabel: "2026.12.31 · 岁末封存",
    author: "arthalter",
    awardShort: "AGA",
    awardFull: "ARTHALTER GRAND AWARDS",
    heroTitle: "二〇二六 · 年度巡礼",
    heroSubtitle: "六场通关、六部终卷、两座古城、两台机甲，以及深夜台灯下的通辽电台。",
    heroQuote: "把这一年通关的世界、读完的故事、走过的城墙和拼好的板件，收进一座只属于自己的展厅。",
    closingTitle: "致 2026 的最后一夜",
    closingMessage: "从虚拟世界的绝境翻盘，到现实书桌前剪下第一块水口；从姑苏的烟雨园林，到荆州的青砖城垣。2026 年的每一帧都已存档，2027 年，下一局继续。",
    closingSign: "— arthalter · 写于 2026 年 12 月 31 日夜",
    keywords: [
      "通关六作",
      "AGA 2026",
      "宿命与玄鉴",
      "姑苏烟雨",
      "荆州古城",
      "素组入坑",
      "雷霆魔鬼鱼",
      "天幕 1108件",
      "黑听小约翰",
      "通辽宇宙"
    ]
  },

  // --------------------------------------------------------------------------
  // 2. AGA 游戏大赏 · 2026 通关游戏（共 6 款，可自由增删）
  //    cover: 竖版封面路径或在线图片 URL
  //    hero:  横版宽屏背景图（用于详情弹层与颁奖舞台）
  // --------------------------------------------------------------------------
  games: [
    {
      id: "pbz",
      title: "影之刃零",
      subtitle: "Phantom Blade Zero",
      studio: "灵游坊 S-GAME",
      genre: "暗黑武侠 · 动作",
      platform: "PC / Steam",
      cover: "assets/games/pbz_cover.jpg",
      hero: "assets/games/pbz_hero.jpg",
      accent: "#C84B31",
      rating: "9.5",
      highlight: "疾风骤雨般的冷兵器高速连招与中式暗黑武侠美学。",
      review: "刀光起落间尽是克制与凌厉，每一场 Boss 对决都像在看一部老派硬桥硬马的武侠动作片。（可在编辑面板替换为你的通关感言）",
      tags: ["中式武侠", "高速动作", "年度黑马"]
    },
    {
      id: "sts2",
      title: "杀戮尖塔 2",
      subtitle: "Slay the Spire 2",
      studio: "Mega Crit",
      genre: "卡牌构筑 · Roguelike",
      platform: "PC / Steam",
      cover: "assets/games/sts2_cover.jpg",
      hero: "assets/games/sts2_hero.jpg",
      accent: "#D99B26",
      rating: "9.4",
      highlight: "“再来最后一把就睡”的终极时间黑洞，千年后的尖塔依然上头。",
      review: "新角色与新机制让构筑上限彻底打开，每次抽牌、算费与删牌的博弈都让人欲罢不能。（可在编辑面板替换为你的通关感言）",
      tags: ["卡牌构筑", "再来一把", "策略深度"]
    },
    {
      id: "lor",
      title: "废墟图书馆",
      subtitle: "Library of Ruina",
      studio: "Project Moon",
      genre: "书页拼点 · 叙事策略",
      platform: "PC / Steam",
      cover: "assets/games/lor_cover.jpg",
      hero: "assets/games/lor_hero.jpg",
      accent: "#4EA89B",
      rating: "9.6",
      highlight: "愿您在此找到属于您的那本书——硬核拼点与顶级音乐叙事的结合。",
      review: "都市怪谈般的残酷底色、层层递进的接待战与极具记忆点的配乐，打通结局后余韵久久不散。（可在编辑面板替换为你的通关感言）",
      tags: ["神级配乐", "厚重叙事", "硬核策略"]
    },
    {
      id: "re",
      title: "生化危机",
      subtitle: "Resident Evil Requiem",
      studio: "CAPCOM",
      genre: "生存恐怖 · 动作冒险",
      platform: "PC / Steam",
      cover: "assets/games/re_cover.jpg",
      hero: "assets/games/re_hero.jpg",
      accent: "#B83B2E",
      rating: "9.1",
      highlight: "资源紧绷的压迫感与暴雨夜下的经典生存恐怖张力。",
      review: "箱庭探索、弹药管理与步步紧逼的惊悚节奏依然稳健，一口气推完主线非常痛快。（可在编辑面板替换为你的通关感言）",
      tags: ["生存恐怖", "箱庭探索", "紧张刺激"]
    },
    {
      id: "007",
      title: "007 初露锋芒",
      subtitle: "007 First Light",
      studio: "IO Interactive",
      genre: "潜行谍战 · 动作冒险",
      platform: "PC / Steam",
      cover: "assets/games/007_cover.jpg",
      hero: "assets/games/007_hero.jpg",
      accent: "#C9A55A",
      rating: "8.8",
      highlight: "年轻邦德的特工试炼，兼具沙盒潜行巧思与银幕大片质感。",
      review: "IOI 标志性的潜行箱庭设计遇上经典谍战题材，潜入、伪装与临场破局各有解法。（可在编辑面板替换为你的通关感言）",
      tags: ["谍战潜行", "电影化体验", "特工美学"]
    },
    {
      id: "palworld",
      title: "幻兽帕鲁",
      subtitle: "Palworld",
      studio: "Pocketpair",
      genre: "开放世界 · 生存建造",
      platform: "PC / Steam",
      cover: "assets/games/palworld_cover.jpg",
      hero: "assets/games/palworld_hero.jpg",
      accent: "#3B82C4",
      rating: "8.7",
      highlight: "从徒手撸树到流水线帕鲁工厂，纯粹直接的抓宠建家快乐。",
      review: "探索收集、据点自动化与词条配种的循环极其解压，不知不觉就盖起了一整座基地。（可在编辑面板替换为你的通关感言）",
      tags: ["帕鲁流水线", "开放世界", "联机快乐"]
    }
  ],

  // AGA 游戏奖项列表（可自由修改奖项名称、获奖作品 ID 与颁奖词）
  gameAwards: [
    {
      id: "aga-goty",
      category: "AGA 年度最佳游戏",
      english: "GAME OF THE YEAR",
      winnerId: "lor",
      nomineeIds: ["lor", "pbz", "sts2", "re", "007", "palworld"],
      citation: "在规则、音乐与群像命运的交响里，它交出了今年最难忘的通关余韵。从接待第一批来宾到翻过最终书页，这份沉重又炽热的体验无可替代。"
    },
    {
      id: "aga-action",
      category: "最佳动作与手感",
      english: "BEST ACTION & COMBAT",
      winnerId: "pbz",
      nomineeIds: ["pbz", "re", "007"],
      citation: "冷兵器的锋芒、电光火石的弹反与毫不拖泥带水的处决演出，把暗黑武侠的凌厉做到了极致。"
    },
    {
      id: "aga-strategy",
      category: "最佳策略与上头奖",
      english: "BEST STRATEGY & REPLAYABILITY",
      winnerId: "sts2",
      nomineeIds: ["sts2", "lor", "palworld"],
      citation: "看似只是多打一张牌，回过神来窗外已经天亮。用极简规则撬动近乎无限的构筑乐趣。"
    },
    {
      id: "aga-atmosphere",
      category: "最佳沉浸与氛围",
      english: "BEST ATMOSPHERE & IMMERSION",
      winnerId: "re",
      nomineeIds: ["re", "007", "lor"],
      citation: "转角处的脚步声、有限的弹药和步步惊心的箱庭设计，精准拿捏每一次心跳加速。"
    },
    {
      id: "aga-sandbox",
      category: "最佳自由探索奖",
      english: "BEST SANDBOX & ADVENTURE",
      winnerId: "palworld",
      nomineeIds: ["palworld", "007"],
      citation: "把抓宠、冒险与工业流水线塞进同一张地图，提供了今年最轻松上头的探索时光。"
    }
  ],

  // --------------------------------------------------------------------------
  // 3. AGA 文学大赏 · 2026 已读书单（共 6 部，可自由增删）
  // --------------------------------------------------------------------------
  books: [
    {
      id: "xuanjian",
      title: "玄鉴仙族",
      author: "季越人",
      genre: "家族修仙 · 群像史诗",
      platform: "起点中文网",
      cover: "assets/books/xuanjian.jpg",
      accent: "#4B8673",
      rating: "9.6",
      highlight: "一面青灰铜镜，照见大黎山下李氏数代人的微末挣扎与仙道传承。",
      review: "没有廉价的爽点堆砌，每个角色都在时代与家族的洪流中真实生长与谢幕，读完极具历史厚重感。（可随时修改书评）",
      tags: ["家族群像", "古典仙侠", "史诗感"]
    },
    {
      id: "coi",
      title: "宿命之环",
      author: "爱潜水的乌贼",
      genre: "西方玄幻 · 神秘学",
      platform: "起点中文网",
      cover: "assets/books/coi.jpg",
      accent: "#B83B2E",
      rating: "9.2",
      highlight: "1368 之年，深红再临；在诡秘与宿命的闭环中重返蒸汽与神秘世界。",
      review: "严谨的魔药体系与层层嵌套的阴谋布局延续了诡秘宇宙的独特质感，一路追完终章感慨万千。（可随时修改书评）",
      tags: ["诡秘世界", "神秘学", "长篇终卷"]
    },
    {
      id: "regressor",
      title: "无限回归者讲述故事",
      author: "Shin Noah (신노아)",
      genre: "韩国奇幻 · 无限轮回",
      platform: "KakaoPage / 译本",
      cover: "assets/books/regressor.jpg",
      accent: "#9E7B4F",
      rating: "9.4",
      highlight: "在无数次毁灭与重开之后，由亲历者围炉讲述末日里的荒诞与温柔。",
      review: "极其惊艳的单元剧结构与说书人叙事视角，既有怪谈般的奇诡脑洞，又藏着令人动容的人物弧光。（可随时修改书评）",
      tags: ["无限流", "单元怪谈", "神级叙事"]
    },
    {
      id: "kuangyan",
      title: "诳言法师的十三试炼",
      author: "王子2326",
      genre: "轻小说 · 欺诈学院",
      platform: "起点中文网",
      cover: "assets/books/kuangyan.jpg",
      accent: "#4979B8",
      rating: "9.0",
      highlight: "九成是妙趣横生的校园喜剧，剩下一成是孤注一掷的英雄传奇。",
      review: "节奏明快、笑点密集又不失智斗反转，以谎言为刃破局的设定让人读起来格外痛快。（可随时修改书评）",
      tags: ["欺诈智斗", "学院喜剧", "脑洞清奇"]
    },
    {
      id: "fuzhai",
      title: "负债魔术师日志",
      author: "银钥匙",
      genre: "型月同人 · 都市奇幻",
      platform: "独阅读",
      cover: "assets/books/fuzhai.jpg",
      accent: "#C28B37",
      rating: "8.9",
      highlight: "账单与魔术回路齐飞，在神秘侧世界里精打细算活下去的魔术师日志。",
      review: "接地气的“还债”视角巧妙切入宏大的型月世界观，设定考据扎实，日常与危机之间的切换很有趣。（可随时修改书评）",
      tags: ["型月衍生", "都市神秘", "设定考据"]
    },
    {
      id: "hengshan",
      title: "剑出衡山",
      author: "一片苏叶",
      genre: "武侠 · 衡山江湖",
      platform: "起点中文网",
      cover: "assets/books/hengshan.jpg",
      accent: "#5C8A6E",
      rating: "8.8",
      highlight: "从衡山剑法起步，以别具一格的视角重走刀光剑影与人情练达的江湖。",
      review: "既有传统武侠的快意恩仇，又有令人会心一笑的门派经营与江湖职场解构，读来酣畅。（可随时修改书评）",
      tags: ["传统武侠", "衡山一脉", "爽利江湖"]
    }
  ],

  // AGA 文学奖项列表
  bookAwards: [
    {
      id: "aga-boty",
      category: "AGA 年度最佳读物",
      english: "BOOK OF THE YEAR",
      winnerId: "xuanjian",
      nomineeIds: ["xuanjian", "regressor", "coi", "kuangyan", "fuzhai", "hengshan"],
      citation: "以冷静克制的笔力写透百年家族兴衰，把“修仙”二字从个体传奇拉回到代际传承的苍凉与壮阔。"
    },
    {
      id: "aga-storytelling",
      category: "最佳叙事结构奖",
      english: "BEST NARRATIVE CRAFT",
      winnerId: "regressor",
      nomineeIds: ["regressor", "coi", "kuangyan"],
      citation: "借“无限回归者讲故事”的壳，装下了千奇百怪的末日奇谈与深沉的人性回响，每一篇都像围炉夜话。"
    },
    {
      id: "aga-worldbuilding",
      category: "最佳世界观构筑",
      english: "BEST WORLDBUILDING",
      winnerId: "coi",
      nomineeIds: ["coi", "xuanjian", "fuzhai"],
      citation: "从密契符号到非凡途径，用极为精密的神秘学拼图完成了跨越两部鸿篇的宏大收束。"
    },
    {
      id: "aga-wit",
      category: "最佳智斗与趣味",
      english: "BEST WIT & CHARM",
      winnerId: "kuangyan",
      nomineeIds: ["kuangyan", "fuzhai", "hengshan"],
      citation: "谎言与试炼交织，喜剧外壳下藏着少年意气与精巧伏笔，是今年读得最停不下来的快乐读物。"
    }
  ],

  // --------------------------------------------------------------------------
  // 4. 双城足迹 · 2026 去过的城市（可自由添加更多城市）
  //    mapX / mapY: 在自定义长江走廊路线图上的相对坐标 (0~100)
  // --------------------------------------------------------------------------
  cities: [
    {
      id: "suzhou",
      name: "苏州",
      english: "SUZHOU",
      province: "江苏 · 姑苏",
      coords: "31.30° N · 120.59° E",
      season: "2026 行旅记忆",
      tagline: "青瓦白墙与园林倒影，时间在水面慢了下来。",
      photo: "assets/cities/suzhou.jpg",
      mapX: 78,
      mapY: 46,
      highlights: ["拙政园与水巷倒影", "粉墙黛瓦的姑苏慢步", "江南烟雨与街巷烟火"],
      note: "走在苏州的园林与水巷之间，一步一景都是克制而精致的江南气韵。把日常的快节奏暂时按下了暂停键。（点击「编辑内容」记录你此行的专属瞬间）"
    },
    {
      id: "jingzhou",
      name: "荆州",
      english: "JINGZHOU",
      province: "湖北 · 江陵故地",
      coords: "30.33° N · 112.24° E",
      season: "2026 行旅记忆",
      tagline: "护城河水绕古城墙，风里仍带着楚地与三国的余响。",
      photo: "assets/cities/jingzhou.jpg",
      mapX: 28,
      mapY: 56,
      highlights: ["荆州古城墙与宾阳楼", "护城河畔的厚重青砖", "楚风遗韵与江汉烟火"],
      note: "登上厚实的古城砖墙，俯瞰护城河与老城街巷，书本里的三国风云与楚国故都一下子有了触手可及的实感。（点击「编辑内容」记录你此行的专属瞬间）"
    }
  ],

  // --------------------------------------------------------------------------
  // 5. 2026 新副本 · 拼装模型工坊 × 黑听小约翰
  // --------------------------------------------------------------------------
  hobby: {
    sectionTitle: "新副本解锁：拼装模型 × 黑听小约翰",
    sectionSubtitle: "2026 年最意外也最上头的新爱好——一手模型钳、一把笔刀，耳机里放着通辽宇宙的奇闻逸事，一整个周末就这样心流拉满。",
    models: [
      {
        id: "manta",
        name: "雷霆魔鬼鱼",
        english: "THUNDERBOLT MANTA",
        brand: "无限新星 IN ERA+",
        scale: "1/100 比例 · 国模原创机甲",
        photo: "assets/models/manta.jpg",
        specs: [
          { label: "成品形态", value: "本体 + 巨型蝠鲼变形背包" },
          { label: "视觉风格", value: "深海仿生 × 超跑流线" },
          { label: "拼装手感", value: "外甲顺滑 · 骨架考验指力" },
          { label: "成就状态", value: "已顺利竣工入柜" }
        ],
        note: "“买鱼送本体”的巨型魔鬼鱼背包展开那一刻真的帅到失语，骨架虽然紧实费手，但装完摆上桌的成就感拉满。"
      },
      {
        id: "skydefender",
        name: "天幕",
        english: "SKY DEFENDER",
        brand: "爱因塔 EINTA INDUSTRIES",
        scale: "1/72 比例 · 1108 枚零件",
        photo: "assets/models/skydefender.jpg",
        specs: [
          { label: "零件规模", value: "1108 枚 · 多层类 PGU 骨架" },
          { label: "展开体量", value: "全高约 34cm · 翼展 50cm" },
          { label: "核心机构", value: "全身爆甲展开 + POM 承重关节" },
          { label: "成就状态", value: "2026 镇柜级竣工" }
        ],
        note: "一千多枚零件一点点筑城般搭出多层内构，每一次剪水口、修件、合拢装甲，都像在亲手造一台真正的重型机甲。"
      }
    ],
    podcast: {
      title: "拼胶最佳伴侣 · 黑听小约翰",
      creator: "小约翰可汗",
      subtitle: "通辽广播电台 · 深夜拼装专属 BGM",
      avatar: "assets/models/xiaoyuehan.jpg",
      quote: "“剪板件的手不能停，耳机里的小约翰更不能停——一边给天幕装骨架，一边听奇葩小国和硬核狠人，真是太有趣了！”",
      series: [
        {
          name: "奇葩小国系列",
          tag: "通辽宇宙",
          desc: "魔幻离谱的现代史小国演义，剪两板零件刚好听完一期。"
        },
        {
          name: "硬核狠人系列",
          tag: "传奇人物",
          desc: "跌宕起伏的狠人传记，拼紧实关节时的最佳精神兴奋剂。"
        },
        {
          name: "神奇组织系列",
          tag: "历史奇观",
          desc: "画风清奇的组织兴衰史，深夜素组时的绝佳背景音。"
        }
      ],
      note: "今年因为拼模型意外开启了大规模“黑听”模式，把小约翰的视频当播客一期接一期循环，动手与听故事的双倍快乐。"
    }
  }
};
