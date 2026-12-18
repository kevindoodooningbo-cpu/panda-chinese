/* ============================================================
 * 拼音入门数据：声母 / 韵母 / 四声 / 听声调练习
 * ============================================================ */
window.PY_INITIALS = [
  { p: "b", zh: "爸", py: "bà", en: "dad" },
  { p: "p", zh: "跑", py: "pǎo", en: "to run" },
  { p: "m", zh: "妈", py: "mā", en: "mom" },
  { p: "f", zh: "飞", py: "fēi", en: "to fly" },
  { p: "d", zh: "大", py: "dà", en: "big" },
  { p: "t", zh: "天", py: "tiān", en: "sky; day" },
  { p: "n", zh: "你", py: "nǐ", en: "you" },
  { p: "l", zh: "老", py: "lǎo", en: "old" },
  { p: "g", zh: "狗", py: "gǒu", en: "dog" },
  { p: "k", zh: "看", py: "kàn", en: "to look" },
  { p: "h", zh: "好", py: "hǎo", en: "good" },
  { p: "j", zh: "家", py: "jiā", en: "home" },
  { p: "q", zh: "七", py: "qī", en: "seven" },
  { p: "x", zh: "小", py: "xiǎo", en: "small" },
  { p: "zh", zh: "中", py: "zhōng", en: "middle" },
  { p: "ch", zh: "吃", py: "chī", en: "to eat" },
  { p: "sh", zh: "书", py: "shū", en: "book" },
  { p: "r", zh: "人", py: "rén", en: "person" },
  { p: "z", zh: "早", py: "zǎo", en: "early" },
  { p: "c", zh: "菜", py: "cài", en: "dish" },
  { p: "s", zh: "三", py: "sān", en: "three" },
  { p: "y", zh: "一", py: "yī", en: "one" },
  { p: "w", zh: "五", py: "wǔ", en: "five" }
];

window.PY_FINALS = [
  { p: "a", zh: "啊", py: "ā", en: "ah" },
  { p: "o", zh: "哦", py: "ó", en: "oh" },
  { p: "e", zh: "饿", py: "è", en: "hungry" },
  { p: "i", zh: "一", py: "yī", en: "one" },
  { p: "u", zh: "五", py: "wǔ", en: "five" },
  { p: "ü", zh: "女", py: "nǚ", en: "woman" },
  { p: "ai", zh: "爱", py: "ài", en: "to love" },
  { p: "ei", zh: "北", py: "běi", en: "north" },
  { p: "ui", zh: "水", py: "shuǐ", en: "water" },
  { p: "ao", zh: "好", py: "hǎo", en: "good" },
  { p: "ou", zh: "手", py: "shǒu", en: "hand" },
  { p: "iu", zh: "六", py: "liù", en: "six" },
  { p: "ie", zh: "谢", py: "xiè", en: "to thank" },
  { p: "üe", zh: "月", py: "yuè", en: "moon; month" },
  { p: "er", zh: "二", py: "èr", en: "two" },
  { p: "an", zh: "三", py: "sān", en: "three" },
  { p: "en", zh: "人", py: "rén", en: "person" },
  { p: "in", zh: "今", py: "jīn", en: "today" },
  { p: "un", zh: "春", py: "chūn", en: "spring" },
  { p: "ün", zh: "云", py: "yún", en: "cloud" },
  { p: "ang", zh: "忙", py: "máng", en: "busy" },
  { p: "eng", zh: "冷", py: "lěng", en: "cold" },
  { p: "ing", zh: "听", py: "tīng", en: "to listen" },
  { p: "ong", zh: "中", py: "zhōng", en: "middle" },
  { p: "ia", zh: "家", py: "jiā", en: "home" },
  { p: "iao", zh: "小", py: "xiǎo", en: "small" },
  { p: "ian", zh: "天", py: "tiān", en: "sky; day" },
  { p: "iang", zh: "想", py: "xiǎng", en: "to want" },
  { p: "iong", zh: "熊", py: "xióng", en: "bear" },
  { p: "ua", zh: "花", py: "huā", en: "flower" },
  { p: "uo", zh: "多", py: "duō", en: "many" },
  { p: "uai", zh: "快", py: "kuài", en: "fast" },
  { p: "uan", zh: "玩", py: "wán", en: "to play" },
  { p: "uang", zh: "光", py: "guāng", en: "light" },
  { p: "üan", zh: "远", py: "yuǎn", en: "far" }
];

window.PY_TONES = [
  { n: 1, mark: "ā", name: "1st tone", desc: "High and flat — like holding a steady note.", zh: "妈", py: "mā", en: "mom" },
  { n: 2, mark: "á", name: "2nd tone", desc: "Rising — like asking “what?”", zh: "麻", py: "má", en: "hemp" },
  { n: 3, mark: "ǎ", name: "3rd tone", desc: "Low and dipping, then rising.", zh: "马", py: "mǎ", en: "horse" },
  { n: 4, mark: "à", name: "4th tone", desc: "Sharp and falling — like a firm “no!”", zh: "骂", py: "mà", en: "to scold" },
  { n: 0, mark: "a", name: "Neutral tone", desc: "Light and short — no tone mark.", zh: "吗", py: "ma", en: "question particle" }
];

/* 听声调练习：同一音节四声对比，点击题目时朗读汉字，选出正确拼音 */
window.TONE_SETS = [
  { syl: "ma", items: [{ zh: "妈", py: "mā", en: "mom" }, { zh: "麻", py: "má", en: "hemp" }, { zh: "马", py: "mǎ", en: "horse" }, { zh: "骂", py: "mà", en: "to scold" }] },
  { syl: "ba", items: [{ zh: "八", py: "bā", en: "eight" }, { zh: "拔", py: "bá", en: "to pull" }, { zh: "把", py: "bǎ", en: "measure word" }, { zh: "爸", py: "bà", en: "dad" }] },
  { syl: "yi", items: [{ zh: "一", py: "yī", en: "one" }, { zh: "姨", py: "yí", en: "aunt" }, { zh: "椅", py: "yǐ", en: "chair" }, { zh: "意", py: "yì", en: "meaning" }] },
  { syl: "wu", items: [{ zh: "屋", py: "wū", en: "room; house" }, { zh: "无", py: "wú", en: "none" }, { zh: "五", py: "wǔ", en: "five" }, { zh: "雾", py: "wù", en: "fog" }] },
  { syl: "tang", items: [{ zh: "汤", py: "tāng", en: "soup" }, { zh: "糖", py: "táng", en: "sugar; candy" }, { zh: "躺", py: "tǎng", en: "to lie down" }, { zh: "烫", py: "tàng", en: "hot (to touch)" }] },
  { syl: "shu", items: [{ zh: "书", py: "shū", en: "book" }, { zh: "熟", py: "shú", en: "ripe; cooked" }, { zh: "鼠", py: "shǔ", en: "mouse" }, { zh: "树", py: "shù", en: "tree" }] },
  { syl: "ji", items: [{ zh: "鸡", py: "jī", en: "chicken" }, { zh: "急", py: "jí", en: "anxious; urgent" }, { zh: "几", py: "jǐ", en: "how many" }, { zh: "记", py: "jì", en: "to remember" }] },
  { syl: "qing", items: [{ zh: "清", py: "qīng", en: "clear" }, { zh: "晴", py: "qíng", en: "sunny" }, { zh: "请", py: "qǐng", en: "please" }, { zh: "庆", py: "qìng", en: "to celebrate" }] },
  { syl: "xi", items: [{ zh: "西", py: "xī", en: "west" }, { zh: "习", py: "xí", en: "to practise" }, { zh: "喜", py: "xǐ", en: "to like" }, { zh: "细", py: "xì", en: "thin; fine" }] },
  { syl: "hu", items: [{ zh: "呼", py: "hū", en: "to breathe out" }, { zh: "湖", py: "hú", en: "lake" }, { zh: "虎", py: "hǔ", en: "tiger" }, { zh: "户", py: "hù", en: "household" }] },
  { syl: "zhu", items: [{ zh: "猪", py: "zhū", en: "pig" }, { zh: "竹", py: "zhú", en: "bamboo" }, { zh: "煮", py: "zhǔ", en: "to boil" }, { zh: "住", py: "zhù", en: "to live" }] },
  { syl: "wan", items: [{ zh: "弯", py: "wān", en: "bent" }, { zh: "玩", py: "wán", en: "to play" }, { zh: "晚", py: "wǎn", en: "late; evening" }, { zh: "万", py: "wàn", en: "ten thousand" }] },
  { syl: "fan", items: [{ zh: "帆", py: "fān", en: "sail" }, { zh: "烦", py: "fán", en: "annoyed" }, { zh: "反", py: "fǎn", en: "opposite" }, { zh: "饭", py: "fàn", en: "meal; rice" }] },
  { syl: "kan", items: [{ zh: "刊", py: "kān", en: "publication" }, { zh: "砍", py: "kǎn", en: "to chop" }, { zh: "看", py: "kàn", en: "to look" }] },
  { syl: "yan", items: [{ zh: "烟", py: "yān", en: "smoke; cigarette" }, { zh: "盐", py: "yán", en: "salt" }, { zh: "眼", py: "yǎn", en: "eye" }, { zh: "燕", py: "yàn", en: "swallow (bird)" }] },
  { syl: "ya", items: [{ zh: "鸭", py: "yā", en: "duck" }, { zh: "牙", py: "yá", en: "tooth" }, { zh: "哑", py: "yǎ", en: "mute" }, { zh: "亚", py: "yà", en: "Asia (short)" }] },
  { syl: "shi", items: [{ zh: "师", py: "shī", en: "teacher" }, { zh: "十", py: "shí", en: "ten" }, { zh: "使", py: "shǐ", en: "to use; envoy" }, { zh: "是", py: "shì", en: "to be" }] },
  { syl: "yu", items: [{ zh: "淤", py: "yū", en: "silt" }, { zh: "鱼", py: "yú", en: "fish" }, { zh: "雨", py: "yǔ", en: "rain" }, { zh: "玉", py: "yù", en: "jade" }] },
  { syl: "bao", items: [{ zh: "包", py: "bāo", en: "bag; bun" }, { zh: "薄", py: "báo", en: "thin" }, { zh: "饱", py: "bǎo", en: "full (not hungry)" }, { zh: "报", py: "bào", en: "newspaper; to report" }] },
  { syl: "tan", items: [{ zh: "滩", py: "tān", en: "beach" }, { zh: "谈", py: "tán", en: "to chat" }, { zh: "毯", py: "tǎn", en: "blanket; carpet" }, { zh: "探", py: "tàn", en: "to explore" }] },
  { syl: "sheng", items: [{ zh: "生", py: "shēng", en: "to be born; raw" }, { zh: "绳", py: "shéng", en: "rope" }, { zh: "省", py: "shěng", en: "province; to save" }, { zh: "胜", py: "shèng", en: "to win" }] }
];
