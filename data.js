/* ============================================================
   英语花园保卫战 · 词库数据
   教材：沪教版（2024 新版 · 辽沈用）三年级上册
   共 8 个单元：单词 / 重要短语 / 重点句子
   ------------------------------------------------------------
   说明：
   1. noQuiz: true 表示该词只出现在“单词图鉴”和句子里，
      不单独出选择题（多为 I / am / the 之类的功能词）。
   2. 修改单词、短语、句子时，直接编辑本文件即可，
      刷新网页后自动生效。
   3. 词表依据新版教材公开资料整理，个别内容可能随印次微调，
      如与课本有出入，请以课本为准。
   ============================================================ */
window.GAME_DATA = {
  textbook: "沪教版（2024新版）三年级上册",
  units: [
    /* ================= Unit 1 ================= */
    {
      id: "u1",
      no: 1,
      title: "How do we feel?",
      zh: "我们感觉怎么样？",
      stage: "心情花园",
      emoji: "😊",
      accent: "#ffb703",
      words: [
        { en: "happy",       zh: "开心的",        ipa: "/ˈhæpi/",        emoji: "😊" },
        { en: "sad",         zh: "伤心的",        ipa: "/sæd/",          emoji: "😢" },
        { en: "angry",       zh: "生气的",        ipa: "/ˈæŋɡri/",       emoji: "😠" },
        { en: "tired",       zh: "疲倦的",        ipa: "/ˈtaɪəd/",       emoji: "😴" },
        { en: "boy",         zh: "男孩",          ipa: "/bɔɪ/",          emoji: "👦" },
        { en: "girl",        zh: "女孩",          ipa: "/ɡɜːl/",         emoji: "👧" },
        { en: "cold",        zh: "冷的",          ipa: "/kəʊld/",        emoji: "🥶" },
        { en: "find",        zh: "找到",          ipa: "/faɪnd/",        emoji: "🔍" },
        { en: "pencil",      zh: "铅笔",          ipa: "/ˈpensl/",       emoji: "✏️" },
        { en: "I",           zh: "我",            ipa: "/aɪ/",           emoji: "🙋", noQuiz: true },
        { en: "am",          zh: "是",            ipa: "/æm/",           emoji: "🟰", noQuiz: true },
        { en: "OK",          zh: "好；行",        ipa: "/ˌəʊˈkeɪ/",      emoji: "👌", noQuiz: true },
        { en: "too",         zh: "也；太",        ipa: "/tuː/",          emoji: "➕", noQuiz: true },
        { en: "well",        zh: "好；好啦",      ipa: "/wel/",          emoji: "👍", noQuiz: true },
        { en: "now",         zh: "现在",          ipa: "/naʊ/",          emoji: "⏰", noQuiz: true }
      ],
      phrases: [
        { en: "look at the blackboard", zh: "看黑板",     emoji: "📋" },
        { en: "close the window",       zh: "关窗户",     emoji: "🪟" },
        { en: "good morning",           zh: "早上好",     emoji: "🌅" }
      ],
      sentences: [
        { en: "How are you?",             zh: "你好吗？" },
        { en: "I'm fine, thank you.",     zh: "我很好，谢谢。" },
        { en: "Not so good.",             zh: "不太好。" },
        { en: "Good morning.",            zh: "早上好。" },
        { en: "Let's close the window.",  zh: "我们把窗户关上吧。" },
        { en: "Look at the blackboard.",  zh: "看黑板。" }
      ]
    },

    /* ================= Unit 2 ================= */
    {
      id: "u2",
      no: 2,
      title: "What's interesting about families?",
      zh: "家庭有什么有趣的？",
      stage: "家庭小屋",
      emoji: "👨‍👩‍👧‍👦",
      accent: "#ff8fa3",
      words: [
        { en: "grandfather", zh: "（外）祖父；爷爷", ipa: "/ˈɡrænfɑːðə(r)/", emoji: "👴" },
        { en: "grandmother", zh: "（外）祖母；奶奶", ipa: "/ˈɡrænmʌðə(r)/", emoji: "👵" },
        { en: "father",      zh: "爸爸",            ipa: "/ˈfɑːðə(r)/",    emoji: "👨" },
        { en: "mother",      zh: "妈妈",            ipa: "/ˈmʌðə(r)/",     emoji: "👩" },
        { en: "sister",      zh: "姐姐；妹妹",      ipa: "/ˈsɪstə(r)/",    emoji: "👧" },
        { en: "brother",     zh: "哥哥；弟弟",      ipa: "/ˈbrʌðə(r)/",    emoji: "👦" },
        { en: "family",      zh: "家庭",            ipa: "/ˈfæməli/",      emoji: "👨‍👩‍👧‍👦" },
        { en: "name",        zh: "名字",            ipa: "/neɪm/",         emoji: "🔤" },
        { en: "she",         zh: "她",              ipa: "/ʃiː/",          emoji: "👧" },
        { en: "he",          zh: "他",              ipa: "/hiː/",          emoji: "👦" },
        { en: "twin",        zh: "双胞胎之一",      ipa: "/twɪn/",         emoji: "👯" },
        { en: "big",         zh: "大的",            ipa: "/bɪɡ/",          emoji: "🐘" },
        { en: "grandpa",     zh: "爷爷（口语）",    ipa: "/ˈɡrænpɑː/",     emoji: "👴", noQuiz: true },
        { en: "grandma",     zh: "奶奶（口语）",    ipa: "/ˈɡrænmɑː/",     emoji: "👵", noQuiz: true },
        { en: "me",          zh: "我",              ipa: "/miː/",          emoji: "🙋", noQuiz: true },
        { en: "my",          zh: "我的",            ipa: "/maɪ/",          emoji: "👆", noQuiz: true },
        { en: "is",          zh: "是",              ipa: "/ɪz/",           emoji: "🟰", noQuiz: true },
        { en: "this",        zh: "这；这个",        ipa: "/ðɪs/",          emoji: "👉", noQuiz: true },
        { en: "and",         zh: "和",              ipa: "/ænd/",          emoji: "➕", noQuiz: true },
        { en: "who",         zh: "谁",              ipa: "/huː/",          emoji: "❓", noQuiz: true }
      ],
      phrases: [
        { en: "family tree",     zh: "家庭树",       emoji: "🌳" },
        { en: "love each other", zh: "互相关爱",     emoji: "❤️" },
        { en: "take a photo",    zh: "拍照",         emoji: "📸" },
        { en: "twin brother",    zh: "双胞胎兄弟",   emoji: "👯" }
      ],
      sentences: [
        { en: "This is my family.",       zh: "这是我的家庭。" },
        { en: "Who is he?",               zh: "他是谁？" },
        { en: "He's my father.",          zh: "他是我的爸爸。" },
        { en: "She's my sister.",         zh: "她是我的姐姐/妹妹。" },
        { en: "He's my twin brother.",    zh: "他是我的双胞胎兄弟。" },
        { en: "I love my family.",        zh: "我爱我的家人。" }
      ]
    },

    /* ================= Unit 3 ================= */
    {
      id: "u3",
      no: 3,
      title: "What do we look like?",
      zh: "我们长什么样？",
      stage: "镜子花园",
      emoji: "🙂",
      accent: "#7cc6fe",
      words: [
        { en: "head",     zh: "头",              ipa: "/hed/",           emoji: "🙆" },
        { en: "eye",      zh: "眼睛",            ipa: "/aɪ/",            emoji: "👁️" },
        { en: "ear",      zh: "耳朵",            ipa: "/ɪə(r)/",         emoji: "👂" },
        { en: "mouth",    zh: "嘴巴",            ipa: "/maʊθ/",          emoji: "👄" },
        { en: "hair",     zh: "头发",            ipa: "/heə(r)/",        emoji: "💇" },
        { en: "nose",     zh: "鼻子",            ipa: "/nəʊz/",          emoji: "👃" },
        { en: "face",     zh: "脸",              ipa: "/feɪs/",          emoji: "😊" },
        { en: "haircut",  zh: "理发；发型",      ipa: "/ˈheəkʌt/",       emoji: "✂️" },
        { en: "long",     zh: "长的",            ipa: "/lɒŋ/",           emoji: "📏" },
        { en: "short",    zh: "短的；个子矮的",  ipa: "/ʃɔːt/",          emoji: "📐" },
        { en: "chair",    zh: "椅子",            ipa: "/tʃeə(r)/",       emoji: "🪑" },
        { en: "sit",      zh: "坐",              ipa: "/sɪt/",           emoji: "🪑" },
        { en: "see",      zh: "看见",            ipa: "/siː/",           emoji: "👀" },
        { en: "mum",      zh: "妈妈（口语）",    ipa: "/mʌm/",           emoji: "👩" },
        { en: "like",     zh: "喜欢",            ipa: "/laɪk/",          emoji: "❤️", noQuiz: true },
        { en: "but",      zh: "但是",            ipa: "/bʌt/",           emoji: "↔️", noQuiz: true },
        { en: "on",       zh: "在……上",          ipa: "/ɒn/",            emoji: "🔝", noQuiz: true },
        { en: "please",   zh: "请",              ipa: "/pliːz/",         emoji: "🙏", noQuiz: true },
        { en: "you",      zh: "你；你们",        ipa: "/juː/",           emoji: "🫵", noQuiz: true },
        { en: "have",     zh: "有",              ipa: "/hæv/",           emoji: "🤲", noQuiz: true },
        { en: "your",     zh: "你的；你们的",    ipa: "/jɔː(r)/",        emoji: "👆", noQuiz: true },
        { en: "a",        zh: "一；一个",        ipa: "/ə/",             emoji: "1️⃣", noQuiz: true },
        { en: "an",       zh: "一；一个",        ipa: "/ən/",            emoji: "1️⃣", noQuiz: true }
      ],
      phrases: [
        { en: "long hair",    zh: "长头发",         emoji: "💇" },
        { en: "short hair",   zh: "短头发",         emoji: "✂️" },
        { en: "big eyes",     zh: "大眼睛",         emoji: "👀" },
        { en: "a small nose", zh: "一个小鼻子",     emoji: "👃" },
        { en: "look great",   zh: "看起来很棒",     emoji: "🌟" }
      ],
      sentences: [
        { en: "I have long hair.",          zh: "我留长发。" },
        { en: "I have big eyes.",           zh: "我有大眼睛。" },
        { en: "Do you have a small nose?",  zh: "你有小鼻子吗？" },
        { en: "You look great!",            zh: "你看起来很棒！" },
        { en: "Look at your hair.",         zh: "看看你的头发。" },
        { en: "I like my haircut.",         zh: "我喜欢我的发型。" }
      ]
    },

    /* ================= Unit 4 ================= */
    {
      id: "u4",
      no: 4,
      title: "How do we have fun?",
      zh: "我们怎么玩得开心？",
      stage: "欢乐操场",
      emoji: "🎉",
      accent: "#8ac926",
      words: [
        { en: "skip",       zh: "跳绳",          ipa: "/skɪp/",            emoji: "🪢" },
        { en: "run",        zh: "跑",            ipa: "/rʌn/",             emoji: "🏃" },
        { en: "skateboard", zh: "滑滑板",        ipa: "/ˈskeɪtbɔːd/",      emoji: "🛹" },
        { en: "child",      zh: "孩子",          ipa: "/tʃaɪld/",          emoji: "🧒" },
        { en: "children",   zh: "孩子们",        ipa: "/ˈtʃɪldrən/",       emoji: "🧒🧒" },
        { en: "park",       zh: "公园",          ipa: "/pɑːk/",            emoji: "🏞️" },
        { en: "can",        zh: "能够",          ipa: "/kæn/",             emoji: "💪" },
        { en: "fun",        zh: "乐趣；有趣的",  ipa: "/fʌn/",             emoji: "🎉" },
        { en: "fast",       zh: "快的；快速地",  ipa: "/fɑːst/",           emoji: "⚡" },
        { en: "help",       zh: "帮助",          ipa: "/help/",            emoji: "🤝" },
        { en: "together",   zh: "一起",          ipa: "/təˈɡeðə(r)/",      emoji: "🤝" },
        { en: "get",        zh: "去取；得到",    ipa: "/ɡet/",             emoji: "🎁" },
        { en: "bring",      zh: "带来",          ipa: "/brɪŋ/",            emoji: "🎒" },
        { en: "jump",       zh: "跳",            ipa: "/dʒʌmp/",           emoji: "🤸" },
        { en: "in",         zh: "在……里面",      ipa: "/ɪn/",              emoji: "📥", noQuiz: true },
        { en: "the",        zh: "（表示特指）",  ipa: "/ðə/",              emoji: "🔤", noQuiz: true },
        { en: "are",        zh: "是",            ipa: "/ɑː(r)/",           emoji: "🟰", noQuiz: true }
      ],
      phrases: [
        { en: "fly a kite",       zh: "放风筝",     emoji: "🪁" },
        { en: "ride a bike",      zh: "骑自行车",   emoji: "🚲" },
        { en: "play in the park", zh: "在公园玩",   emoji: "🏞️" },
        { en: "have fun",         zh: "玩得开心",   emoji: "🎉" },
        { en: "go together",      zh: "一起去",     emoji: "🤝" }
      ],
      sentences: [
        { en: "I can skip.",                    zh: "我会跳绳。" },
        { en: "She can fly a kite.",            zh: "她会放风筝。" },
        { en: "He can ride a bike.",            zh: "他会骑自行车。" },
        { en: "Can you run fast?",              zh: "你能跑得快吗？" },
        { en: "Let's go to the park together.", zh: "我们一起去公园吧。" },
        { en: "We have fun together.",          zh: "我们一起玩得很开心。" }
      ]
    },

    /* ================= Unit 5 ================= */
    {
      id: "u5",
      no: 5,
      title: "What do we eat?",
      zh: "我们吃什么？",
      stage: "美味餐厅",
      emoji: "🍎",
      accent: "#ff9f1c",
      words: [
        { en: "milk",      zh: "牛奶",          ipa: "/mɪlk/",          emoji: "🥛" },
        { en: "juice",     zh: "果汁",          ipa: "/dʒuːs/",         emoji: "🧃" },
        { en: "tomato",    zh: "西红柿",        ipa: "/təˈmɑːtəʊ/",     emoji: "🍅" },
        { en: "carrot",    zh: "胡萝卜",        ipa: "/ˈkærət/",        emoji: "🥕" },
        { en: "apple",     zh: "苹果",          ipa: "/ˈæpl/",          emoji: "🍎" },
        { en: "banana",    zh: "香蕉",          ipa: "/bəˈnɑːnə/",      emoji: "🍌" },
        { en: "grape",     zh: "葡萄",          ipa: "/ɡreɪp/",         emoji: "🍇" },
        { en: "meat",      zh: "肉",            ipa: "/miːt/",          emoji: "🥩" },
        { en: "fish",      zh: "鱼；鱼肉",      ipa: "/fɪʃ/",           emoji: "🐟" },
        { en: "food",      zh: "食物",          ipa: "/fuːd/",          emoji: "🍽️" },
        { en: "fruit",     zh: "水果",          ipa: "/fruːt/",         emoji: "🍓" },
        { en: "vegetable", zh: "蔬菜",          ipa: "/ˈvedʒtəbl/",     emoji: "🥦" },
        { en: "cut",       zh: "切",            ipa: "/kʌt/",           emoji: "🔪" },
        { en: "chicken",   zh: "鸡肉",          ipa: "/ˈtʃɪkɪn/",       emoji: "🍗" },
        { en: "soup",      zh: "汤",            ipa: "/suːp/",          emoji: "🥣" },
        { en: "funny",     zh: "有趣的",        ipa: "/ˈfʌni/",         emoji: "😂" },
        { en: "what",      zh: "什么",          ipa: "/wɒt/",           emoji: "❓", noQuiz: true },
        { en: "some",      zh: "一些",          ipa: "/sʌm/",           emoji: "🥣", noQuiz: true },
        { en: "we",        zh: "我们",          ipa: "/wiː/",           emoji: "👨‍👩‍👧", noQuiz: true },
        { en: "no",        zh: "不；不是",      ipa: "/nəʊ/",           emoji: "❌", noQuiz: true },
        { en: "for",       zh: "给；对",        ipa: "/fɔː(r)/",        emoji: "🎁", noQuiz: true },
        { en: "yes",       zh: "是的",          ipa: "/jes/",           emoji: "✅", noQuiz: true }
      ],
      phrases: [
        { en: "some fruit",      zh: "一些水果",     emoji: "🍎" },
        { en: "some vegetables", zh: "一些蔬菜",     emoji: "🥦" },
        { en: "drink milk",      zh: "喝牛奶",       emoji: "🥛" },
        { en: "eat fish",        zh: "吃鱼",         emoji: "🐟" },
        { en: "chicken soup",    zh: "鸡汤",         emoji: "🍲" }
      ],
      sentences: [
        { en: "What do you like?",            zh: "你喜欢什么？" },
        { en: "I like apples.",               zh: "我喜欢苹果。" },
        { en: "Do you like juice?",           zh: "你喜欢果汁吗？" },
        { en: "Yes, I do.",                   zh: "是的，我喜欢。" },
        { en: "I don't like carrots.",        zh: "我不喜欢胡萝卜。" },
        { en: "Some fruit and vegetables.",   zh: "一些水果和蔬菜。" }
      ]
    },

    /* ================= Unit 6 ================= */
    {
      id: "u6",
      no: 6,
      title: "What do we like about small animals?",
      zh: "我们为什么喜欢小动物？",
      stage: "动物乐园",
      emoji: "🐾",
      accent: "#b388eb",
      words: [
        { en: "squirrel", zh: "松鼠",        ipa: "/ˈskwɪrəl/",     emoji: "🐿️" },
        { en: "rabbit",   zh: "兔子",        ipa: "/ˈræbɪt/",       emoji: "🐰" },
        { en: "cat",      zh: "猫",          ipa: "/kæt/",          emoji: "🐱" },
        { en: "mouse",    zh: "老鼠",        ipa: "/maʊs/",         emoji: "🐭" },
        { en: "mice",     zh: "老鼠（复数）", ipa: "/maɪs/",        emoji: "🐭🐭" },
        { en: "dog",      zh: "狗",          ipa: "/dɒɡ/",          emoji: "🐶" },
        { en: "frog",     zh: "青蛙",        ipa: "/frɒɡ/",         emoji: "🐸" },
        { en: "day",      zh: "白天；一天",  ipa: "/deɪ/",          emoji: "☀️" },
        { en: "nice",     zh: "美好的",      ipa: "/naɪs/",         emoji: "😊" },
        { en: "small",    zh: "小的",        ipa: "/smɔːl/",        emoji: "🐜" },
        { en: "cute",     zh: "可爱的",      ipa: "/kjuːt/",        emoji: "🥰" },
        { en: "tail",     zh: "尾巴",        ipa: "/teɪl/",         emoji: "🐒" },
        { en: "animal",   zh: "动物",        ipa: "/ˈænɪml/",       emoji: "🦁" },
        { en: "eat",      zh: "吃",          ipa: "/iːt/",          emoji: "🍽️" },
        { en: "bad",      zh: "坏的",        ipa: "/bæd/",          emoji: "😠" },
        { en: "bug",      zh: "虫子",        ipa: "/bʌɡ/",          emoji: "🐛" },
        { en: "it",       zh: "它",          ipa: "/ɪt/",           emoji: "📦", noQuiz: true },
        { en: "has",      zh: "有（第三人称单数）", ipa: "/hæz/",    emoji: "🤲", noQuiz: true },
        { en: "that",     zh: "那；那个",    ipa: "/ðæt/",          emoji: "👈", noQuiz: true },
        { en: "they",     zh: "他们；她们；它们", ipa: "/ðeɪ/",     emoji: "👥", noQuiz: true },
        { en: "two",      zh: "二；二个",    ipa: "/tuː/",          emoji: "2️⃣", noQuiz: true }
      ],
      phrases: [
        { en: "a long tail",    zh: "一条长尾巴",   emoji: "🐒" },
        { en: "small animals",  zh: "小动物",       emoji: "🐾" },
        { en: "a cute rabbit",  zh: "一只可爱的兔子", emoji: "🐰" },
        { en: "a bad bug",      zh: "一只坏虫子",   emoji: "🐛" }
      ],
      sentences: [
        { en: "What is it?",          zh: "它是什么？" },
        { en: "It is a cat.",         zh: "它是一只猫。" },
        { en: "What are they?",       zh: "它们是什么？" },
        { en: "They are dogs.",       zh: "它们是狗。" },
        { en: "It has a long tail.",  zh: "它有一条长尾巴。" },
        { en: "They are cute.",       zh: "它们很可爱。" }
      ]
    },

    /* ================= Unit 7 ================= */
    {
      id: "u7",
      no: 7,
      title: "What do we know about weather?",
      zh: "关于天气我们知道什么？",
      stage: "天气站台",
      emoji: "🌦️",
      accent: "#4cc9f0",
      words: [
        { en: "sunny",     zh: "晴朗的",      ipa: "/ˈsʌni/",        emoji: "☀️" },
        { en: "sun",       zh: "太阳",        ipa: "/sʌn/",          emoji: "🌞" },
        { en: "windy",     zh: "刮风的",      ipa: "/ˈwɪndi/",       emoji: "🌬️" },
        { en: "wind",      zh: "风",          ipa: "/wɪnd/",         emoji: "💨" },
        { en: "rainy",     zh: "下雨的",      ipa: "/ˈreɪni/",       emoji: "🌧️" },
        { en: "rain",      zh: "雨",          ipa: "/reɪn/",         emoji: "🌧️" },
        { en: "cloudy",    zh: "多云的",      ipa: "/ˈklaʊdi/",      emoji: "☁️" },
        { en: "cloud",     zh: "云",          ipa: "/klaʊd/",        emoji: "☁️" },
        { en: "different", zh: "不同的",      ipa: "/ˈdɪfrənt/",     emoji: "🔀" },
        { en: "weather",   zh: "天气",        ipa: "/ˈweðə(r)/",     emoji: "🌦️" },
        { en: "today",     zh: "今天",        ipa: "/təˈdeɪ/",       emoji: "📅" },
        { en: "hat",       zh: "帽子",        ipa: "/hæt/",          emoji: "👒" },
        { en: "plant",     zh: "植物",        ipa: "/plɑːnt/",       emoji: "🌱" },
        { en: "hot",       zh: "热的",        ipa: "/hɒt/",          emoji: "🥵" },
        { en: "how",       zh: "怎样；如何",  ipa: "/haʊ/",          emoji: "❓", noQuiz: true },
        { en: "very",      zh: "非常",        ipa: "/ˈveri/",        emoji: "⭐", noQuiz: true }
      ],
      phrases: [
        { en: "go to the park",   zh: "去公园",       emoji: "🏞️" },
        { en: "a sunny day",      zh: "一个晴天",     emoji: "☀️" },
        { en: "a rainy day",      zh: "一个雨天",     emoji: "🌧️" },
        { en: "different weather", zh: "不同的天气",  emoji: "🌦️" }
      ],
      sentences: [
        { en: "How is the weather?", zh: "天气怎么样？" },
        { en: "It is sunny.",        zh: "天气晴朗。" },
        { en: "It is rainy today.",  zh: "今天下雨。" },
        { en: "Let's go to the park.", zh: "我们去公园吧。" },
        { en: "Put on your hat.",    zh: "戴上你的帽子。" },
        { en: "I like sunny days.",  zh: "我喜欢晴天。" }
      ]
    },

    /* ================= Unit 8 ================= */
    {
      id: "u8",
      no: 8,
      title: "Why do we like birthdays?",
      zh: "我们为什么喜欢生日？",
      stage: "生日派对",
      emoji: "🎂",
      accent: "#ff6b6b",
      words: [
        { en: "cake",      zh: "蛋糕",        ipa: "/keɪk/",          emoji: "🎂" },
        { en: "candle",    zh: "蜡烛",        ipa: "/ˈkændl/",        emoji: "🕯️" },
        { en: "gift",      zh: "礼物",        ipa: "/ɡɪft/",          emoji: "🎁" },
        { en: "doll",      zh: "洋娃娃",      ipa: "/dɒl/",           emoji: "🧸" },
        { en: "card",      zh: "卡片",        ipa: "/kɑːd/",          emoji: "💌" },
        { en: "noodles",   zh: "面条",        ipa: "/ˈnuːdlz/",       emoji: "🍜" },
        { en: "come",      zh: "来",          ipa: "/kʌm/",           emoji: "🚶" },
        { en: "love",      zh: "爱",          ipa: "/lʌv/",           emoji: "❤️" },
        { en: "dad",       zh: "爸爸（口语）", ipa: "/dæd/",          emoji: "👨" },
        { en: "afternoon", zh: "下午",        ipa: "/ˌɑːftəˈnuːn/",   emoji: "🌇" },
        { en: "share",     zh: "分享",        ipa: "/ʃeə(r)/",        emoji: "🤝" },
        { en: "evening",   zh: "傍晚；晚上",  ipa: "/ˈiːvnɪŋ/",       emoji: "🌆" },
        { en: "his",       zh: "他的",        ipa: "/hɪz/",           emoji: "👦", noQuiz: true }
      ],
      phrases: [
        { en: "toy plane",       zh: "玩具飞机",   emoji: "✈️" },
        { en: "ten years old",   zh: "十岁",       emoji: "🔟" },
        { en: "go out",          zh: "出去",       emoji: "🚪" },
        { en: "birthday cake",   zh: "生日蛋糕",   emoji: "🎂" },
        { en: "birthday card",   zh: "生日卡片",   emoji: "💌" }
      ],
      sentences: [
        { en: "Happy birthday!",           zh: "生日快乐！" },
        { en: "How old are you?",          zh: "你多大了？" },
        { en: "I'm ten years old.",        zh: "我十岁。" },
        { en: "This gift is for you.",     zh: "这个礼物送给你。" },
        { en: "What a lovely picture!",    zh: "多么可爱的一幅画啊！" },
        { en: "Let's share the cake.",     zh: "我们分享蛋糕吧。" }
      ]
    }
  ],

  /* ---------------- 商店里的植物伙伴 ---------------- */
  plants: [
    {
      id: "sunflower",
      name: "太阳花",
      en: "Sunflower",
      emoji: "🌻",
      price: 150,
      perk: "coins",
      desc: "每关获得的金币 +20%"
    },
    {
      id: "wallnut",
      name: "坚果卫兵",
      en: "Wall-nut",
      emoji: "🥜",
      price: 300,
      perk: "heart",
      desc: "每关多 1 颗爱心"
    },
    {
      id: "icepea",
      name: "寒冰豆",
      en: "Snow Pea",
      emoji: "❄️",
      price: 500,
      perk: "shield",
      desc: "每关第 1 次答错，僵尸不前进"
    },
    {
      id: "clover",
      name: "三叶草",
      en: "Clover",
      emoji: "🍀",
      price: 700,
      perk: "hint",
      desc: "每关可用 1 次提示，去掉两个错误选项"
    }
  ]
};

/* ============================================================
   每个单元的知识点（语法/用法）
   - title: 知识点名称
   - tip: 给孩子的简明解释
   - example: 例句（用于展示和朗读）
   - quiz: 选词填空小测
   ============================================================ */
window.GAME_DATA.knowledge = {
  u1: [
    {
      id: "u1k1",
      title: "How are you? 的答语",
      tip: "别人问你好不好，可以用 I'm fine, thank you. 来回答。",
      example: "— How are you?\n— I'm fine, thank you.",
      quiz: {
        question: "— How ___ you?\n— I'm fine, thank you.",
        options: ["are", "is", "am", "be"],
        answer: "are",
        explain: "you 前面用 are。"
      }
    },
    {
      id: "u1k2",
      title: "Let's + 动词原形",
      tip: "Let's 后面直接跟动词原形，表示“我们一起……吧”。",
      example: "Let's close the window.",
      quiz: {
        question: "Let's ___ the window.",
        options: ["close", "closes", "closing", "closed"],
        answer: "close",
        explain: "Let's 后面用动词原形。"
      }
    }
  ],
  u2: [
    {
      id: "u2k1",
      title: "Who is he / she? 的答语",
      tip: "问“他/她是谁”，用 He's / She's + 身份来回答。",
      example: "— Who is he?\n— He's my father.",
      quiz: {
        question: "— Who ___ he?\n— He's my father.",
        options: ["is", "are", "am", "be"],
        answer: "is",
        explain: "he 是第三人称单数，用 is。"
      }
    },
    {
      id: "u2k2",
      title: "This is... 介绍家人",
      tip: "介绍单个家人时，用 This is + 人。",
      example: "This is my family.",
      quiz: {
        question: "This ___ my family.",
        options: ["is", "are", "am", "be"],
        answer: "is",
        explain: "family 在这里表示一个整体，用 is。"
      }
    }
  ],
  u3: [
    {
      id: "u3k1",
      title: "have 表示“有”",
      tip: "说自己的外貌时用 I have...，例如 I have long hair.",
      example: "I have long hair.",
      quiz: {
        question: "I ___ long hair.",
        options: ["have", "has", "am", "are"],
        answer: "have",
        explain: "I 后面用 have。"
      }
    },
    {
      id: "u3k2",
      title: "Do you have...? 的答语",
      tip: "问“你有……吗”，用 Do you have...? 回答 Yes, I do. 或 No, I don't.",
      example: "— Do you have a small nose?\n— Yes, I do.",
      quiz: {
        question: "— ___ you have a small nose?\n— Yes, I do.",
        options: ["Do", "Does", "Are", "Is"],
        answer: "Do",
        explain: "you 前面用 Do 提问。"
      }
    }
  ],
  u4: [
    {
      id: "u4k1",
      title: "can + 动词原形",
      tip: "can 表示“会、能”，后面直接跟动词原形；否定是 can't。",
      example: "I can skip. / She can fly a kite.",
      quiz: {
        question: "She can ___ a kite.",
        options: ["fly", "flies", "flying", "flew"],
        answer: "fly",
        explain: "can 后面用动词原形。"
      }
    },
    {
      id: "u4k2",
      title: "Let's + 动词原形",
      tip: "Let's 后面跟动词原形，together 表示“一起”。",
      example: "Let's go to the park together.",
      quiz: {
        question: "Let's ___ to the park together.",
        options: ["go", "goes", "going", "went"],
        answer: "go",
        explain: "Let's 后面用动词原形。"
      }
    }
  ],
  u5: [
    {
      id: "u5k1",
      title: "What do you like? 的答语",
      tip: "问“你喜欢什么”，用 I like + 名词来回答。",
      example: "— What do you like?\n— I like apples.",
      quiz: {
        question: "— What do you like?\n— I ___ apples.",
        options: ["like", "likes", "liking", "liked"],
        answer: "like",
        explain: "I 后面用动词原形 like。"
      }
    },
    {
      id: "u5k2",
      title: "Do you like...? 的答语",
      tip: "问“你喜欢……吗”，肯定回答 Yes, I do.；否定回答 No, I don't.",
      example: "— Do you like juice?\n— Yes, I do.",
      quiz: {
        question: "— Do you like juice?\n— Yes, I ___.",
        options: ["do", "does", "am", "are"],
        answer: "do",
        explain: "用 Do 提问，就用 do 回答。"
      }
    }
  ],
  u6: [
    {
      id: "u6k1",
      title: "单数和复数的问答",
      tip: "单数用 What is it? — It is...；复数用 What are they? — They are...",
      example: "— What is it?\n— It is a cat.\n— What are they?\n— They are dogs.",
      quiz: {
        question: "— What ___ they?\n— They are dogs.",
        options: ["are", "is", "am", "be"],
        answer: "are",
        explain: "they 是复数，用 are。"
      }
    },
    {
      id: "u6k2",
      title: "has 表示“有”",
      tip: "主语是 it / he / she 时，用 has。",
      example: "It has a long tail.",
      quiz: {
        question: "It ___ a long tail.",
        options: ["has", "have", "is", "are"],
        answer: "has",
        explain: "it 后面用 has。"
      }
    }
  ],
  u7: [
    {
      id: "u7k1",
      title: "How is the weather? 的答语",
      tip: "问天气用 How is the weather?，回答 It is + 天气词。",
      example: "— How is the weather?\n— It is sunny.",
      quiz: {
        question: "— How ___ the weather?\n— It is sunny.",
        options: ["is", "are", "am", "be"],
        answer: "is",
        explain: "weather 是不可数名词，用 is。"
      }
    },
    {
      id: "u7k2",
      title: "天气形容词",
      tip: "sunny / rainy / windy / cloudy 都是天气形容词，放在 It is 后面。",
      example: "It is rainy today.",
      quiz: {
        question: "It is ___ today. （下雨的）",
        options: ["rainy", "rain", "rains", "rained"],
        answer: "rainy",
        explain: "It is 后面用形容词 rainy。"
      }
    }
  ],
  u8: [
    {
      id: "u8k1",
      title: "How old are you? 的答语",
      tip: "问年龄用 How old are you?，回答 I'm + 数字 + years old.",
      example: "— How old are you?\n— I'm ten years old.",
      quiz: {
        question: "— How old ___ you?\n— I'm ten years old.",
        options: ["are", "is", "am", "be"],
        answer: "are",
        explain: "you 前面用 are。"
      }
    },
    {
      id: "u8k2",
      title: "for 表示“给……”",
      tip: "把东西送给别人时，可以说 This is for you. / This gift is for you.",
      example: "This gift is for you.",
      quiz: {
        question: "This gift is ___ you.",
        options: ["for", "to", "at", "of"],
        answer: "for",
        explain: "for you 表示“给你”。"
      }
    }
  ]
};
