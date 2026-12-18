/* ============================================================
 * Panda Chinese · 语法与短文阅读
 * 语法: { title, ex, q, a, o:[...], i:[...] }
 * 短文: { titleZh, titleEn, p:[{zh,py,en}], q, a, o:[...], i }
 * ============================================================ */
window.CN_GRAMMAR = { L1: [], L2: [], L3: [] };
window.CN_READINGS = { L1: [], L2: [], L3: [] };

window.CN_GRAMMAR.L1 = [
  {
    title: "是 (shì) = to be",
    ex: "是 links two nouns: 我是学生 (Wǒ shì xué sheng — I am a student). Never put 是 at the end of a sentence. With adjectives we usually drop 是 and say 我很好 (I am fine).",
    q: "Which sentence is correct?",
    a: "她是一名老师。",
    o: ["她是一名老师。", "她是一名老师是。", "她一名老师是。"],
    i: "Pattern: Subject + 是 + noun. 是 sits between the two nouns."
  },
  {
    title: "Basic word order: Subject + Verb + Object",
    ex: "Chinese sentences follow Subject + Verb + Object: 我喝茶 (Wǒ hē chá — I drink tea). Time words come after the subject and before the verb: 我今天喝茶 (I drink tea today).",
    q: "Choose the correct sentence for “I study Chinese today.”",
    a: "我今天学汉语。",
    o: ["我今天学汉语。", "我学汉语今天。", "今天我汉语学。"],
    i: "Time word 今天 comes after the subject 我 and before the verb 学."
  },
  {
    title: "的 (de) shows possession",
    ex: "Add 的 between the owner and the thing: 我的书 (my book), 妈妈的手机 (Mom's phone), 老师的名字 (the teacher's name).",
    q: "How do you say “my teacher”?",
    a: "我的老师",
    o: ["我的老师", "我老师", "老师我的"],
    i: "Owner + 的 + thing: 我 + 的 + 老师."
  },
  {
    title: "吗 (ma) makes yes/no questions",
    ex: "To turn a statement into a yes/no question, simply add 吗 at the end: 你是学生 → 你是学生吗？(Are you a student?) The word order does not change.",
    q: "How do you ask “Do you like tea?”",
    a: "你喜欢茶吗？",
    o: ["你喜欢茶吗？", "吗你喜欢茶？", "你喜欢吗茶？"],
    i: "Keep the statement 你喜欢茶 and put 吗 at the very end."
  },
  {
    title: "Measure words: 个 (gè)",
    ex: "Between a number and a noun you need a measure word. 个 is the most common one: 一个人 (one person), 两个朋友 (two friends), 三个学生 (three students).",
    q: "Choose the correct phrase for “three students”.",
    a: "三个学生",
    o: ["三个学生", "三学生", "三个学生们"],
    i: "Number + 个 + noun. 们 is not needed after 学生 here."
  },
  {
    title: "Adjectives with 很 (hěn)",
    ex: "A subject can go straight to an adjective, often with 很 (very): 熊猫很可爱 (Pandas are cute), 今天天气很好 (The weather is very good today). Do not add 是 before the adjective.",
    q: "Choose the correct sentence for “The weather is very good today.”",
    a: "今天天气很好。",
    o: ["今天天气很好。", "今天天气是很好。", "今天天气好很。"],
    i: "Subject + 很 + adjective: 今天天气 + 很 + 好."
  }
];

window.CN_GRAMMAR.L2 = [
  {
    title: "了 (le) for completed actions",
    ex: "Put 了 right after a verb to show the action is completed: 我买了一本书 (I bought a book), 他吃了早饭 (He has eaten breakfast).",
    q: "Choose the correct sentence for “I bought a new book yesterday.”",
    a: "昨天我买了一本新书。",
    o: ["昨天我买了一本新书。", "昨天我买一本新书了。", "昨天我买一本书新了。"],
    i: "了 goes right after the verb 买: 买了一本新书."
  },
  {
    title: "在 / 正在: actions in progress",
    ex: "在 or 正在 before a verb means an action is happening now: 妈妈在做饭 / 妈妈正在做饭 (Mom is cooking). You can also end the sentence with 呢: 我在看书呢.",
    q: "“Dad is sleeping.” → 爸爸 ___ 睡觉。",
    a: "正在",
    o: ["正在", "已经", "了"],
    i: "正在 + verb shows an action happening right now."
  },
  {
    title: "想 (xiǎng) and 要 (yào): to want",
    ex: "想 + verb = would like to; 要 + verb = want to (stronger). 我想喝茶 (I'd like to drink tea). 我要买这本书 (I want to buy this book).",
    q: "我想 ___ 一杯茶。(I'd like to drink a cup of tea.)",
    a: "喝",
    o: ["喝", "喝了", "喝的"],
    i: "After 想, use the plain verb: 想喝."
  },
  {
    title: "比 (bǐ): comparisons",
    ex: "A + 比 + B + adjective: 我比弟弟高 (I am taller than my little brother). Do NOT use 很 after 比.",
    q: "Choose the correct sentence for “Today is colder than yesterday.”",
    a: "今天比昨天冷。",
    o: ["今天比昨天冷。", "今天比昨天很冷。", "今天冷比昨天。"],
    i: "A + 比 + B + adjective: 今天 + 比 + 昨天 + 冷."
  },
  {
    title: "因为…所以…: because… so…",
    ex: "因为 gives the reason and 所以 gives the result. You can use both in one sentence: 因为下雨，所以我没有去公园。(Because it rained, I didn't go to the park.)",
    q: "___ 我生病了，所以没去上学。",
    a: "因为",
    o: ["因为", "但是", "还是"],
    i: "The first half gives a reason, so it begins with 因为."
  },
  {
    title: "已经 (yǐ jīng) … 了: already",
    ex: "已经 means “already”. Put it before the verb and often add 了 after the verb or at the end: 我已经做完作业了。(I have already finished my homework.)",
    q: "我已经 ___ 午饭了。(I have already finished lunch.)",
    a: "吃完",
    o: ["吃完", "完吃", "吃着"],
    i: "已经 … 了 pairs with a completed action: 吃完 (finish eating)."
  },
  {
    title: "还是 (hái shi) vs 或者 (huò zhě): or",
    ex: "In questions, use 还是: 你喜欢茶还是咖啡？(Do you like tea or coffee?) In statements, use 或者: 我可以坐地铁或者坐公共汽车。",
    q: "你喜欢茶 ___ 咖啡？",
    a: "还是",
    o: ["还是", "或者", "和"],
    i: "This is a question, so “or” is 还是."
  }
];

window.CN_GRAMMAR.L3 = [
  {
    title: "把 (bǎ) sentences: putting things somewhere",
    ex: "When an action moves or changes an object, use 把: Subject + 把 + object + verb + result. 我把书放在桌子上了。(I put the book on the table.) 请把窗户关上。(Please close the window.)",
    q: "Choose the correct 把 sentence for “Please close the window.”",
    a: "请把窗户关上。",
    o: ["请把窗户关上。", "请把关窗户上。", "窗户请把关上。"],
    i: "把 comes before the object 窗户, then the verb 关 and its result 上."
  },
  {
    title: "被 (bèi): the passive voice",
    ex: "被 marks who or what does the action: Thing + 被 + doer + verb. 我的自行车被弟弟骑走了。(My bike was ridden away by my little brother.)",
    q: "Which sentence means “The cake was eaten by the cat.”?",
    a: "蛋糕被猫吃了。",
    o: ["蛋糕被猫吃了。", "猫被蛋糕吃了。", "蛋糕把猫吃了。"],
    i: "The thing affected (蛋糕) comes first, then 被 + the doer (猫) + verb."
  },
  {
    title: "过 (guo): past experience",
    ex: "Verb + 过 shows you have done something at least once: 我去过北京。(I have been to Beijing.) 我看过这部电影。(I have seen this film.)",
    q: "“I have seen this film.” → 我看 ___ 这部电影。",
    a: "过",
    o: ["过", "了", "着"],
    i: "过 shows an experience in your life."
  },
  {
    title: "越来越 (yuè lái yuè): more and more",
    ex: "越来越 + adjective means “more and more …”: 天气越来越暖和了。(The weather is getting warmer and warmer.) 他的汉语越来越好。(His Chinese is getting better and better.)",
    q: "Choose the correct sentence for “The weather is getting warmer and warmer.”",
    a: "天气越来越暖和了。",
    o: ["天气越来越暖和了。", "天气暖和越来越了。", "天气越来越了暖和。"],
    i: "越来越 comes right before the adjective 暖和."
  },
  {
    title: "只要…就…: as long as…, then…",
    ex: "只要 introduces a condition and 就 introduces the result: 只要坚持练习，就一定能写好汉字。(As long as you keep practising, you will surely write Chinese characters well.)",
    q: "___ 努力，就一定会进步。",
    a: "只要",
    o: ["只要", "虽然", "因为"],
    i: "只要…就… = as long as …, then …"
  },
  {
    title: "虽然…但是…: although…, but…",
    ex: "虽然 introduces a fact that is surprising, and 但是 gives the other side: 虽然天很冷，但是我们还是去跑步了。(Although it was cold, we still went running.)",
    q: "Which sentence is correct?",
    a: "虽然天很冷，但是我们还是去跑步了。",
    o: ["虽然天很冷，但是我们还是去跑步了。", "虽然天很冷，所以我们都去跑步了。", "因为天很冷，但是我们去跑步了。"],
    i: "虽然 pairs with 但是 — not with 所以."
  },
  {
    title: "如果…就…: if…, then…",
    ex: "如果 introduces a condition, and 就 introduces the result: 如果明天下雨，比赛就改到下周六。(If it rains tomorrow, the match will be put off to next Saturday.)",
    q: "如果明天下雨，我们 ___ 在家看书。",
    a: "就",
    o: ["就", "把", "被"],
    i: "如果…就… is the “if… then…” pattern."
  },
  {
    title: "除了…还…: besides…, also…",
    ex: "除了 X，…还… means “besides X, also …”: 除了汉语，他还会说法语。(Besides Chinese, he can also speak French.)",
    q: "除了汉语，他 ___ 会说英语。",
    a: "还",
    o: ["还", "但是", "因为"],
    i: "除了…还… = besides …, also …"
  },
  {
    title: "为了 (wèi le): in order to",
    ex: "为了 introduces a purpose: 为了学好汉语，他每天坚持练习。(In order to learn Chinese well, he practises every day.)",
    q: "___ 通过考试，他每天复习到很晚。",
    a: "为了",
    o: ["为了", "关于", "比"],
    i: "为了 = in order to, followed by a purpose."
  }
];

window.CN_READINGS.L1 = [
  {
    titleZh: "我的家",
    titleEn: "My Family",
    p: [
      { zh: "大家好，我叫安娜。我是美国人。我家有四口人：爸爸、妈妈、弟弟和我。", py: "Dà jiā hǎo, wǒ jiào Ānnà. Wǒ shì Měi guó rén. Wǒ jiā yǒu sì kǒu rén: bà ba, mā ma, dì di hé wǒ.", en: "Hello everyone, my name is Anna. I am American. There are four people in my family: Dad, Mom, my little brother and me." },
      { zh: "爸爸是医生，妈妈是老师。弟弟今年五岁。我们都很爱这个家。", py: "Bà ba shì yī shēng, mā ma shì lǎo shī. Dì di jīn nián wǔ suì. Wǒ men dōu hěn ài zhè ge jiā.", en: "Dad is a doctor and Mom is a teacher. My little brother is five this year. We all love this family very much." }
    ],
    q: "What does Anna's mother do?",
    a: "She is a teacher.",
    o: ["She is a teacher.", "She is a doctor.", "She is a student."],
    i: "文中说：妈妈是老师 (Mom is a teacher)."
  },
  {
    titleZh: "我的一天",
    titleEn: "My Day",
    p: [
      { zh: "我每天早上六点半起床。早上我喝牛奶，吃鸡蛋。七点半我去学校。", py: "Wǒ měi tiān zǎo shang liù diǎn bàn qǐ chuáng. Zǎo shang wǒ hē niú nǎi, chī jī dàn. Qī diǎn bàn wǒ qù xué xiào.", en: "I get up at half past six every morning. In the morning I drink milk and eat eggs. At half past seven I go to school." },
      { zh: "上午我有汉语课和数学课。中午我在学校吃米饭。下午五点我回家。晚上我写作业，然后九点睡觉。", py: "Shàng wǔ wǒ yǒu Hàn yǔ kè hé shù xué kè. Zhōng wǔ wǒ zài xué xiào chī mǐ fàn. Xià wǔ wǔ diǎn wǒ huí jiā. Wǎn shang wǒ xiě zuò yè, rán hòu jiǔ diǎn shuì jiào.", en: "In the morning I have Chinese and maths lessons. At noon I eat rice at school. At five in the afternoon I go home. In the evening I do my homework, and then I go to bed at nine." }
    ],
    q: "When does Anna go to bed?",
    a: "At nine o'clock.",
    o: ["At nine o'clock.", "At half past six.", "At five o'clock."],
    i: "最后一句：然后九点睡觉 (and then go to bed at nine)."
  }
];

window.CN_READINGS.L2 = [
  {
    titleZh: "周末去公园",
    titleEn: "A Weekend in the Park",
    p: [
      { zh: "昨天是星期天，天气非常好。我和爸爸妈妈一起去公园。公园里有很多花和树，非常漂亮。", py: "Zuó tiān shì xīng qī tiān, tiān qì fēi cháng hǎo. Wǒ hé bà ba mā ma yì qǐ qù gōng yuán. Gōng yuán lǐ yǒu hěn duō huā hé shù, fēi cháng piào liang.", en: "Yesterday was Sunday, and the weather was very nice. I went to the park with my dad and mom. There were many flowers and trees in the park — it was very pretty." },
      { zh: "弟弟在草地上跑步，妈妈在树下看书，爸爸和我一起打篮球。中午我们在公园旁边的小饭店吃面条。下午下雨了，我们就回家了。今天虽然有点累，但是我们都很开心。", py: "Dì di zài cǎo dì shàng pǎo bù, mā ma zài shù xià kàn shū, bà ba hé wǒ yì qǐ dǎ lán qiú. Zhōng wǔ wǒ men zài gōng yuán páng biān de xiǎo fàn diàn chī miàn tiáo. Xià wǔ xià yǔ le, wǒ men jiù huí jiā le. Jīn tiān suī rán yǒu diǎn lèi, dàn shì wǒ men dōu hěn kāi xīn.", en: "My little brother was running on the grass, Mom was reading under a tree, and Dad and I played basketball together. At noon we ate noodles at a small restaurant next to the park. In the afternoon it rained, so we went home. Although we were a bit tired today, we were all very happy." }
    ],
    q: "What did the family eat for lunch?",
    a: "Noodles.",
    o: ["Noodles.", "Dumplings.", "Rice."],
    i: "文中说：在小饭店吃面条 (ate noodles at a small restaurant)."
  },
  {
    titleZh: "给妈妈的生日礼物",
    titleEn: "A Birthday Present for Mom",
    p: [
      { zh: "下个星期六是妈妈的生日。我想给她买一件礼物。今天下午我去了商店。商店里的东西很多。", py: "Xià ge xīng qī liù shì mā ma de shēng rì. Wǒ xiǎng gěi tā mǎi yí jiàn lǐ wù. Jīn tiān xià wǔ wǒ qù le shāng diàn. Shāng diàn lǐ de dōng xi hěn duō.", en: "Next Saturday is Mom's birthday. I want to buy her a present. This afternoon I went to the shop. There were lots of things in the shop." },
      { zh: "我买了一条蓝色的围巾，八十块钱。虽然有点贵，但是我觉得妈妈一定会喜欢。然后我又去花店买了一束花。回到家，我把礼物放在妈妈的桌子上，想给她一个惊喜。", py: "Wǒ mǎi le yì tiáo lán sè de wéi jīn, bā shí kuài qián. Suī rán yǒu diǎn guì, dàn shì wǒ jué de mā ma yí dìng huì xǐ huan. Rán hòu wǒ yòu qù huā diàn mǎi le yí shù huā. Huí dào jiā, wǒ bǎ lǐ wù fàng zài mā ma de zhuō zi shàng, xiǎng gěi tā yí ge jīng xǐ.", en: "I bought a blue scarf for eighty yuan. Although it was a bit expensive, I think Mom will definitely like it. Then I went to the flower shop and bought a bunch of flowers. Back home, I put the present on Mom's table, hoping to give her a surprise." }
    ],
    q: "What colour is the scarf?",
    a: "Blue.",
    o: ["Blue.", "Red.", "Yellow."],
    i: "文中说：我买了一条蓝色的围巾 (I bought a blue scarf)."
  }
];

window.CN_READINGS.L3 = [
  {
    titleZh: "保护环境，从小事做起",
    titleEn: "Protect the Environment: Start with Small Things",
    p: [
      { zh: "地球是我们共同的家园。可是现在环境问题越来越严重。我们应该怎样保护环境呢？", py: "Dì qiú shì wǒ men gòng tóng de jiā yuán. Kě shì xiàn zài huán jìng wèn tí yuè lái yuè yán zhòng. Wǒ men yīng gāi zěn yàng bǎo hù huán jìng ne?", en: "The Earth is our shared home. But environmental problems are getting more and more serious now. How should we protect the environment?" },
      { zh: "其实，每个人都能从身边的小事做起。比如，出门时少坐出租车，多坐地铁或者骑自行车；买东西时少用塑料袋；离开房间时记得关灯。只要大家都努力，我们的城市一定会变得更干净、更美丽。", py: "Qí shí, měi ge rén dōu néng cóng shēn biān de xiǎo shì zuò qǐ. Bǐ rú, chū mén shí shǎo zuò chū zū chē, duō zuò dì tiě huò zhě qí zì xíng chē; mǎi dōng xi shí shǎo yòng sù liào dài; lí kāi fáng jiān shí jì de guān dēng. Zhǐ yào dà jiā dōu nǔ lì, wǒ men de chéng shì yí dìng huì biàn de gèng gān jìng, gèng měi lì.", en: "In fact, everyone can start with the small things around them. For example, take taxis less and the subway or a bike more when you go out; use fewer plastic bags when you shop; and remember to turn off the lights when you leave a room. As long as everyone works hard, our city will surely become cleaner and more beautiful." }
    ],
    q: "According to the passage, what should we do when leaving a room?",
    a: "Turn off the lights.",
    o: ["Turn off the lights.", "Take a taxi.", "Use more plastic bags."],
    i: "文中说：离开房间时记得关灯 (remember to turn off the lights when leaving a room)."
  },
  {
    titleZh: "我的中文老师",
    titleEn: "My Chinese Teacher",
    p: [
      { zh: "王老师是我的中文老师。他教我们汉语已经十年了。上课的时候，他讲得非常生动，还常常给我们讲中国的历史故事。", py: "Wáng lǎo shī shì wǒ de Zhōng wén lǎo shī. Tā jiāo wǒ men Hàn yǔ yǐ jīng shí nián le. Shàng kè de shí hou, tā jiǎng de fēi cháng shēng dòng, hái cháng cháng gěi wǒ men jiǎng Zhōng guó de lì shǐ gù shi.", en: "Teacher Wang is my Chinese teacher. He has taught us Chinese for ten years. In class he explains things very vividly, and he often tells us stories from Chinese history." },
      { zh: "他常说：“学语言不要害怕说错。不怕说错，才能越说越好。”在他的帮助下，我的汉语进步很快。虽然我现在还会说错，但是我已经越来越喜欢学中文了。我希望将来能去中国看看长城和故宫。", py: "Tā cháng shuō: “Xué yǔ yán bú yào hài pà shuō cuò. Bú pà shuō cuò, cái néng yuè shuō yuè hǎo.” Zài tā de bāng zhù xià, wǒ de Hàn yǔ jìn bù hěn kuài. Suī rán wǒ xiàn zài hái huì shuō cuò, dàn shì wǒ yǐ jīng yuè lái yuè xǐ huan xué Zhōng wén le. Wǒ xī wàng jiāng lái néng qù Zhōng guó kàn kan Cháng chéng hé Gù gōng.", en: "He often says: “When learning a language, don't be afraid of making mistakes. Only when you are not afraid of speaking wrongly can you speak better and better.” With his help, my Chinese has improved quickly. Although I still make mistakes now, I have already grown to like learning Chinese more and more. I hope that one day I can go to China to see the Great Wall and the Forbidden City." }
    ],
    q: "What does Teacher Wang often tell his students?",
    a: "Don't be afraid of making mistakes when speaking.",
    o: ["Don't be afraid of making mistakes when speaking.", "Chinese is too difficult to learn.", "You must memorise every word in the dictionary."],
    i: "王老师说：学语言不要害怕说错 (When learning a language, don't be afraid of speaking wrongly)."
  }
];
