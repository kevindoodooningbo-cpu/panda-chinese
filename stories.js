/* ============================================================
 * Panda Chinese · 中国故事（插图 + 拼音 + 英文对照 + 生词 + 理解题）
 * 每篇: { id, emoji, level, titleZh, titlePy, titleEn, art, text:[{zh,py,en}],
 *         glossary:[{w,py,m}], questions:[{q,a,o,i}], moral }
 * ============================================================ */
window.CN_STORIES = [
  {
    id: "tortoise-hare",
    emoji: "🐢",
    level: "L1",
    titleZh: "龟兔赛跑",
    titlePy: "Guī tù sài pǎo",
    titleEn: "The Tortoise and the Hare",
    art: `<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Tortoise and hare racing">
<rect width="320" height="180" fill="#d9f4ff"/>
<circle cx="272" cy="34" r="20" fill="#ffe066"/>
<path d="M0 128 Q90 112 180 126 T320 120 L320 180 L0 180Z" fill="#9be07a"/>
<path d="M0 150 Q120 138 320 148 L320 180 L0 180Z" fill="#f6d38a"/>
<rect x="286" y="62" width="4" height="66" fill="#8a6d3b"/>
<path d="M290 64 L312 72 L290 80Z" fill="#ff5e5e"/>
<text x="36" y="110" font-size="16">🌳</text>
<path d="M70 40 q8 -8 16 0 M86 40 q8 -8 16 0" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
<text x="126" y="146" font-size="52">🐢</text>
<text x="186" y="104" font-size="56">🐇</text>
<text x="226" y="66" font-size="24">💤</text>
</svg>`,
    text: [
      { zh: "有一天，兔子和乌龟要比赛跑步。兔子跑得很快，乌龟走得很慢。", py: "Yǒu yì tiān, tù zi hé wū guī yào bǐ sài pǎo bù. Tù zi pǎo de hěn kuài, wū guī zǒu de hěn màn.", en: "One day, the hare and the tortoise had a running race. The hare ran very fast, and the tortoise walked very slowly." },
      { zh: "比赛开始了。兔子很快就跑到了前面。它回头一看，乌龟还在很远的地方。", py: "Bǐ sài kāi shǐ le. Tù zi hěn kuài jiù pǎo dào le qián miàn. Tā huí tóu yí kàn, wū guī hái zài hěn yuǎn de dì fang.", en: "The race began. The hare quickly ran ahead. It looked back and saw that the tortoise was still far away." },
      { zh: "兔子想：“乌龟那么慢，我一定赢。我先睡一会儿吧。”于是，它在大树下睡着了。", py: "Tù zi xiǎng: “Wū guī nà me màn, wǒ yí dìng yíng. Wǒ xiān shuì yí huìr ba.” Yú shì, tā zài dà shù xià shuì zháo le.", en: "The hare thought, “The tortoise is so slow, I will surely win. I'll take a nap first.” So it fell asleep under a big tree." },
      { zh: "乌龟没有停。它一步一步地往前走，最后到了终点。兔子醒来的时候，乌龟已经赢了！", py: "Wū guī méi yǒu tíng. Tā yí bù yí bù de wǎng qián zǒu, zuì hòu dào le zhōng diǎn. Tù zi xǐng lái de shí hou, wū guī yǐ jīng yíng le!", en: "The tortoise did not stop. It walked forward step by step and finally reached the finishing line. When the hare woke up, the tortoise had already won!" }
    ],
    glossary: [
      { w: "兔子", py: "tù zi", m: "hare; rabbit" },
      { w: "乌龟", py: "wū guī", m: "tortoise" },
      { w: "比赛", py: "bǐ sài", m: "race; competition" },
      { w: "快", py: "kuài", m: "fast" },
      { w: "慢", py: "màn", m: "slow" },
      { w: "睡觉", py: "shuì jiào", m: "to sleep" },
      { w: "终点", py: "zhōng diǎn", m: "finishing line" },
      { w: "赢", py: "yíng", m: "to win" }
    ],
    questions: [
      { q: "Why did the hare stop and go to sleep?", a: "Because it thought the tortoise was too slow to win.", o: ["Because it thought the tortoise was too slow to win.", "Because it was hungry.", "Because the tortoise asked it to rest."], i: "兔子想：乌龟那么慢，我一定赢。(The hare thought the tortoise was so slow that it would surely win.)" },
      { q: "Who won the race in the end?", a: "The tortoise.", o: ["The tortoise.", "The hare.", "Neither of them finished."], i: "最后，乌龟一步一步走到了终点。(The tortoise reached the finishing line step by step.)" },
      { q: "What lesson does the story teach us?", a: "Slow and steady can beat being fast but careless.", o: ["Slow and steady can beat being fast but careless.", "Fast runners never need to practise.", "Sleeping helps you win races."], i: "兔子因为骄傲和偷懒输了，乌龟因为坚持赢了。(The hare lost through pride and laziness; the tortoise won by keeping going.)" }
    ],
    moral: "🐢 Slow and steady wins the race. 坚持到底，才能成功。"
  },
  {
    id: "kong-rong-pears",
    emoji: "🍐",
    level: "L1",
    titleZh: "孔融让梨",
    titlePy: "Kǒng Róng ràng lí",
    titleEn: "Kong Rong Shares Pears",
    art: `<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Kong Rong choosing the smallest pear">
<rect width="320" height="180" fill="#fff1d6"/>
<rect y="132" width="320" height="48" fill="#e8c48a"/>
<circle cx="46" cy="34" r="18" fill="#ffd166"/>
<text x="20" y="82" font-size="30">🏠</text>
<rect x="96" y="118" width="150" height="10" rx="4" fill="#a86b3c"/>
<rect x="108" y="128" width="8" height="36" fill="#a86b3c"/>
<rect x="226" y="128" width="8" height="36" fill="#a86b3c"/>
<ellipse cx="170" cy="112" rx="54" ry="11" fill="#fff" stroke="#e0c9a6" stroke-width="2"/>
<text x="132" y="110" font-size="26">🍐</text>
<text x="160" y="108" font-size="30">🍐</text>
<text x="190" y="110" font-size="24">🍐</text>
<text x="44" y="150" font-size="44">👨</text>
<text x="248" y="150" font-size="42">👦</text>
<text x="242" y="86" font-size="20">🍐</text>
<text x="286" y="60" font-size="18">💛</text>
</svg>`,
    text: [
      { zh: "孔融小时候很聪明，也很懂事。他四岁的时候，家里有五个哥哥和一个小弟弟。", py: "Kǒng Róng xiǎo shí hou hěn cōng ming, yě hěn dǒng shì. Tā sì suì de shí hou, jiā lǐ yǒu wǔ ge gē ge hé yí ge xiǎo dì di.", en: "When Kong Rong was little, he was clever and very sensible. When he was four, he had five older brothers and one younger brother at home." },
      { zh: "有一天，爸爸买回来一盘梨。爸爸让孔融先挑。孔融看了看，拿了一个最小的梨。", py: "Yǒu yì tiān, bà ba mǎi huí lái yì pán lí. Bà ba ràng Kǒng Róng xiān tiāo. Kǒng Róng kàn le kàn, ná le yí ge zuì xiǎo de lí.", en: "One day, Dad brought home a plate of pears. Dad asked Kong Rong to choose first. Kong Rong looked at them and took the smallest pear." },
      { zh: "爸爸觉得很奇怪，就问：“你为什么拿最小的呢？”孔融说：“我年纪小，应该吃小的。大的给哥哥们吃。”", py: "Bà ba jué de hěn qí guài, jiù wèn: “Nǐ wèi shén me ná zuì xiǎo de ne?” Kǒng Róng shuō: “Wǒ nián jì xiǎo, yīng gāi chī xiǎo de. Dà de gěi gē ge men chī.”", en: "Dad found it strange and asked, “Why did you take the smallest one?” Kong Rong said, “I am young, so I should eat the small one. The big ones are for my older brothers.”" },
      { zh: "爸爸听了非常高兴，笑着说：“你真是个懂事的好孩子！”", py: "Bà ba tīng le fēi cháng gāo xìng, xiào zhe shuō: “Nǐ zhēn shì ge dǒng shì de hǎo hái zi!”", en: "Dad was very happy to hear this and said with a smile, “What a sensible good child you are!”" }
    ],
    glossary: [
      { w: "梨", py: "lí", m: "pear" },
      { w: "盘子", py: "pán zi", m: "plate" },
      { w: "挑", py: "tiāo", m: "to pick; to choose" },
      { w: "最小", py: "zuì xiǎo", m: "the smallest" },
      { w: "年纪", py: "nián jì", m: "age" },
      { w: "应该", py: "yīng gāi", m: "should" },
      { w: "懂事", py: "dǒng shì", m: "sensible; thoughtful" }
    ],
    questions: [
      { q: "How many brothers did Kong Rong have?", a: "Five older brothers and one younger brother.", o: ["Five older brothers and one younger brother.", "Four older brothers.", "One older brother and five younger brothers."], i: "第一段：家里有五个哥哥和一个小弟弟。(He had five older brothers and one younger brother.)" },
      { q: "Which pear did Kong Rong take?", a: "The smallest one.", o: ["The biggest one.", "The smallest one.", "He did not take any pear."], i: "孔融拿了一个最小的梨。(Kong Rong took the smallest pear.)" },
      { q: "Why did Kong Rong take the small pear?", a: "Because he was young and wanted the big ones for his brothers.", o: ["Because he was young and wanted the big ones for his brothers.", "Because he did not like pears.", "Because his father told him to take it."], i: "孔融说：我年纪小，应该吃小的。大的给哥哥们吃。" }
    ],
    moral: "🍐 Sharing and thinking of others makes a family happy. 懂得分享，关心家人。"
  },
  {
    id: "monkeys-moon",
    emoji: "🐒",
    level: "L1",
    titleZh: "猴子捞月",
    titlePy: "Hóu zi lāo yuè",
    titleEn: "Monkeys Fish for the Moon",
    art: `<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Monkeys trying to scoop the moon out of a well">
<rect width="320" height="180" fill="#1f2a5c"/>
<circle cx="286" cy="34" r="20" fill="#ffe680"/>
<circle cx="40" cy="24" r="2" fill="#fff"/><circle cx="96" cy="40" r="2" fill="#fff"/><circle cx="150" cy="20" r="2" fill="#fff"/><circle cx="240" cy="70" r="2" fill="#fff"/><circle cx="300" cy="86" r="2" fill="#fff"/>
<path d="M0 150 Q90 134 180 148 T320 142 L320 180 L0 180Z" fill="#2f8f5b"/>
<rect x="236" y="44" width="28" height="122" rx="12" fill="#7a4b2a"/>
<rect x="60" y="52" width="196" height="14" rx="7" fill="#8a5a33"/>
<text x="216" y="40" font-size="26">🌿</text>
<text x="198" y="96" font-size="30">🐒</text>
<text x="168" y="118" font-size="30">🐒</text>
<text x="128" y="136" font-size="30">🐒</text>
<ellipse cx="70" cy="152" rx="56" ry="18" fill="#9aa7b8"/>
<ellipse cx="70" cy="148" rx="40" ry="12" fill="#1b2a4a"/>
<ellipse cx="70" cy="150" rx="17" ry="6" fill="#ffe680"/>
<text x="46" y="124" font-size="22">🌕</text>
<text x="18" y="170" font-size="16">💧</text>
</svg>`,
    text: [
      { zh: "一天晚上，小猴子在井边玩。它往井里一看，大叫起来：“不好了，月亮掉到井里去了！”", py: "Yì tiān wǎn shang, xiǎo hóu zi zài jǐng biān wán. Tā wǎng jǐng lǐ yí kàn, dà jiào qǐ lái: “Bù hǎo le, yuè liang diào dào jǐng lǐ qù le!”", en: "One evening, a little monkey was playing by a well. It looked into the well and cried out, “Oh no! The moon has fallen into the well!”" },
      { zh: "大猴子听见了，跑过来看。它也以为月亮掉进井里了。猴子们说：“我们快把月亮捞上来吧！”", py: "Dà hóu zi tīng jiàn le, pǎo guò lái kàn. Tā yě yǐ wéi yuè liang diào jìn jǐng lǐ le. Hóu zi men shuō: “Wǒ men kuài bǎ yuè liang lāo shàng lái ba!”", en: "The big monkey heard it and came running to look. It also thought the moon had fallen into the well. The monkeys said, “Let's fish the moon out quickly!”" },
      { zh: "猴子们爬到大树上，一只拉着另一只的尾巴，一直挂到井里。最下面的小猴子伸手去捞月亮。可是手刚一碰到水，月亮就变成了一块一块的。", py: "Hóu zi men pá dào dà shù shàng, yì zhī lā zhe lìng yì zhī de wěi ba, yì zhí guà dào jǐng lǐ. Zuì xià miàn de xiǎo hóu zi shēn shǒu qù lāo yuè liang. Kě shì shǒu gāng yí pèng dào shuǐ, yuè liang jiù biàn chéng le yí kuài yí kuài de.", en: "The monkeys climbed up a big tree, each holding the tail of the one above, and hung all the way down into the well. The little monkey at the bottom reached out to fish for the moon. But as soon as its hand touched the water, the moon broke into pieces." },
      { zh: "老猴子抬头一看，笑着说：“月亮还在天上呢！井里的只是月亮的影子啊！”", py: "Lǎo hóu zi tái tóu yí kàn, xiào zhe shuō: “Yuè liang hái zài tiān shàng ne! Jǐng lǐ de zhǐ shì yuè liang de yǐng zi a!”", en: "The old monkey looked up and said with a laugh, “The moon is still in the sky! The one in the well is only the moon's reflection!”" }
    ],
    glossary: [
      { w: "猴子", py: "hóu zi", m: "monkey" },
      { w: "井", py: "jǐng", m: "well" },
      { w: "捞", py: "lāo", m: "to fish out; to scoop up" },
      { w: "尾巴", py: "wěi ba", m: "tail" },
      { w: "影子", py: "yǐng zi", m: "shadow; reflection" },
      { w: "天上", py: "tiān shàng", m: "in the sky" }
    ],
    questions: [
      { q: "What did the little monkey see in the well?", a: "The moon's reflection.", o: ["The moon's reflection.", "A big fish.", "A banana."], i: "井里的是月亮的影子。(It was only the moon's reflection.)" },
      { q: "What happened when the monkey touched the water?", a: "The moon in the water broke into pieces.", o: ["The moon in the water broke into pieces.", "The moon fell out of the sky.", "The well turned into a tree."], i: "手一碰到水，月亮就变成了一块一块的。(As soon as its hand touched the water, the moon broke into pieces.)" },
      { q: "Where was the real moon?", a: "Still in the sky.", o: ["In the well.", "Still in the sky.", "In the monkey's hand."], i: "老猴子说：月亮还在天上呢！(The old monkey said the moon was still in the sky!)" }
    ],
    moral: "🌕 Look carefully and think twice before you act. 遇事多观察、多思考。"
  },
  {
    id: "waiting-rabbit",
    emoji: "🌾",
    level: "L2",
    titleZh: "守株待兔",
    titlePy: "Shǒu zhū dài tù",
    titleEn: "Waiting for a Hare by the Stump",
    art: `<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Farmer waiting by a tree stump for a hare">
<rect width="320" height="180" fill="#dff3ff"/>
<circle cx="264" cy="34" r="18" fill="#ffe066"/>
<path d="M0 116 Q90 104 180 116 T320 110 L320 180 L0 180Z" fill="#a8dd7a"/>
<rect x="0" y="144" width="320" height="36" fill="#c9a35f" opacity=".65"/>
<text x="24" y="84" font-size="32">🌳</text>
<ellipse cx="206" cy="140" rx="28" ry="8" fill="#7a4b2a"/>
<rect x="190" y="112" width="32" height="28" rx="6" fill="#a86b3c"/>
<ellipse cx="206" cy="112" rx="16" ry="6" fill="#c98a52"/>
<text x="216" y="148" font-size="26">🐇</text>
<text x="92" y="152" font-size="46">👨‍🌾</text>
<text x="128" y="78" font-size="22">💭</text>
<text x="152" y="64" font-size="16">🐇</text>
<text x="46" y="172" font-size="14">🌾</text><text x="272" y="174" font-size="14">🌾</text>
</svg>`,
    text: [
      { zh: "从前，宋国有一个农民。他每天都在田里干活，非常辛苦。", py: "Cóng qián, Sòng guó yǒu yí ge nóng mín. Tā měi tiān dōu zài tián lǐ gàn huó, fēi cháng xīn kǔ.", en: "Long ago, in the State of Song there was a farmer. He worked in his field every day, and it was very hard work." },
      { zh: "有一天，一只兔子飞快地跑过来，不小心撞在田边的树桩上，死了。农民高兴极了，没花一点力气就得到了一只兔子。", py: "Yǒu yì tiān, yì zhī tù zi fēi kuài de pǎo guò lái, bù xiǎo xīn zhuàng zài tián biān de shù zhuāng shàng, sǐ le. Nóng mín gāo xìng jí le, méi huā yì diǎn lì qi jiù dé dào le yì zhī tù zi.", en: "One day, a hare came running at full speed and accidentally crashed into a tree stump at the edge of the field and died. The farmer was overjoyed — without using any effort at all, he had got a hare." },
      { zh: "从此，他不再干活了。他每天坐在树桩旁边，等着再有兔子撞过来。可是，再也没有兔子来了，他的田里长满了草。", py: "Cóng cǐ, tā bú zài gàn huó le. Tā měi tiān zuò zài shù zhuāng páng biān, děng zhe zài yǒu tù zi zhuàng guò lái. Kě shì, zài yě méi yǒu tù zi lái le, tā de tián lǐ zhǎng mǎn le cǎo.", en: "From then on, he stopped working. Every day he sat beside the stump, waiting for another hare to crash into it. But no hare ever came again, and his field became overgrown with weeds." }
    ],
    glossary: [
      { w: "农民", py: "nóng mín", m: "farmer" },
      { w: "田", py: "tián", m: "field" },
      { w: "兔子", py: "tù zi", m: "hare; rabbit" },
      { w: "撞", py: "zhuàng", m: "to bump into; to crash into" },
      { w: "树桩", py: "shù zhuāng", m: "tree stump" },
      { w: "力气", py: "lì qi", m: "physical strength; effort" },
      { w: "从此", py: "cóng cǐ", m: "from then on" },
      { w: "等", py: "děng", m: "to wait" }
    ],
    questions: [
      { q: "How did the farmer get the first hare?", a: "It crashed into a tree stump and died.", o: ["It crashed into a tree stump and died.", "He caught it with a net.", "He bought it at the market."], i: "兔子撞在树桩上，死了。(The hare crashed into the stump and died.)" },
      { q: "What did the farmer do after that?", a: "He sat by the stump and waited every day.", o: ["He worked even harder in the field.", "He sat by the stump and waited every day.", "He bought more hares."], i: "他每天坐在树桩旁边，等着再有兔子撞过来。(He sat by the stump every day, waiting for another hare to crash into it.)" },
      { q: "What happened to his field?", a: "It became full of weeds.", o: ["It became full of weeds.", "It produced a lot of rice.", "He sold it for a lot of money."], i: "他的田里长满了草。(His field became overgrown with weeds.)" }
    ],
    moral: "🌾 Don't wait for luck — work hard for what you want. 不要把偶然的运气当成永远的办法。"
  },
  {
    id: "sima-guang",
    emoji: "🪨",
    level: "L2",
    titleZh: "司马光砸缸",
    titlePy: "Sī mǎ Guāng zá gāng",
    titleEn: "Sima Guang Breaks the Vat",
    art: `<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sima Guang smashing a water vat with a stone">
<rect width="320" height="180" fill="#e3f6ff"/>
<path d="M0 132 Q100 118 200 130 T320 124 L320 180 L0 180Z" fill="#8fd67a"/>
<text x="14" y="96" font-size="34">🌳</text>
<text x="278" y="102" font-size="24">🌺</text>
<ellipse cx="180" cy="150" rx="50" ry="8" fill="#4f7d4a" opacity=".4"/>
<path d="M142 72 Q132 148 180 152 Q228 148 218 72Z" fill="#9fb3c8" stroke="#7f93a8" stroke-width="3"/>
<ellipse cx="180" cy="72" rx="38" ry="12" fill="#6f8fb0"/>
<ellipse cx="180" cy="72" rx="29" ry="8" fill="#5cc9ff"/>
<text x="168" y="58" font-size="20">🙋</text>
<text x="86" y="154" font-size="38">👦</text>
<text x="58" y="112" font-size="24">🪨</text>
<text x="246" y="158" font-size="26">😨</text>
<path d="M136 84 l8 8 M126 98 l10 4" stroke="#5cc9ff" stroke-width="4" stroke-linecap="round"/>
<text x="146" y="122" font-size="16">💦</text>
</svg>`,
    text: [
      { zh: "司马光小时候，有一天和几个小朋友在花园里玩。", py: "Sī mǎ Guāng xiǎo shí hou, yǒu yì tiān hé jǐ ge xiǎo péng you zài huā yuán lǐ wán.", en: "When Sima Guang was a child, one day he was playing in a garden with a few other children." },
      { zh: "花园里有一口很大的水缸，里面装满了水。一个小朋友爬上缸边玩，不小心掉进了水缸里。", py: "Huā yuán lǐ yǒu yì kǒu hěn dà de shuǐ gāng, lǐ miàn zhuāng mǎn le shuǐ. Yí ge xiǎo péng you pá shàng gāng biān wán, bù xiǎo xīn diào jìn le shuǐ gāng lǐ.", en: "In the garden there was a huge water vat filled with water. One child climbed up on the edge to play and accidentally fell into the vat." },
      { zh: "别的小朋友都吓坏了，有的哭，有的跑去找大人。只有司马光没有慌。他拿起一块大石头，用力砸向水缸。", py: "Bié de xiǎo péng you dōu xià huài le, yǒu de kū, yǒu de pǎo qù zhǎo dà rén. Zhǐ yǒu Sī mǎ Guāng méi yǒu huāng. Tā ná qǐ yí kuài dà shí tou, yòng lì zá xiàng shuǐ gāng.", en: "The other children were terrified — some cried, and some ran to find grown-ups. Only Sima Guang stayed calm. He picked up a big stone and smashed it hard against the vat." },
      { zh: "水缸破了，水流了出来，掉进缸里的小朋友得救了。大家都说：“司马光真是个又聪明又勇敢的孩子！”", py: "Shuǐ gāng pò le, shuǐ liú le chū lái, diào jìn gāng lǐ de xiǎo péng you dé jiù le. Dà jiā dōu shuō: “Sī mǎ Guāng zhēn shì ge yòu cōng ming yòu yǒng gǎn de hái zi!”", en: "The vat broke, the water flowed out, and the child who had fallen in was saved. Everyone said, “Sima Guang is such a clever and brave child!”" }
    ],
    glossary: [
      { w: "水缸", py: "shuǐ gāng", m: "water vat" },
      { w: "装满", py: "zhuāng mǎn", m: "filled full" },
      { w: "掉", py: "diào", m: "to fall; to drop" },
      { w: "吓坏", py: "xià huài", m: "frightened; scared stiff" },
      { w: "哭", py: "kū", m: "to cry" },
      { w: "石头", py: "shí tou", m: "stone" },
      { w: "砸", py: "zá", m: "to smash; to pound" },
      { w: "得救", py: "dé jiù", m: "to be saved" }
    ],
    questions: [
      { q: "Where was the child who fell in?", a: "In a big water vat.", o: ["In a river.", "In a big water vat.", "Under a tree."], i: "一个小朋友不小心掉进了水缸里。(One child accidentally fell into the water vat.)" },
      { q: "What did the other children do?", a: "They cried or ran to find grown-ups.", o: ["They jumped into the vat.", "They cried or ran to find grown-ups.", "They broke the vat with stones."], i: "别的小朋友有的哭，有的跑去找大人。(Some cried, and some ran to find grown-ups.)" },
      { q: "How did Sima Guang save the child?", a: "He smashed the vat with a big stone so the water flowed out.", o: ["He smashed the vat with a big stone so the water flowed out.", "He climbed into the vat and pulled the child out.", "He waited for a grown-up to come."], i: "他拿起一块大石头，用力砸向水缸，水就流出来了。(He smashed the vat with a big stone and the water flowed out.)" }
    ],
    moral: "🧠 Stay calm and think clearly when trouble comes. 遇到危险要冷静，想办法。"
  },
  {
    id: "nian-monster",
    emoji: "🧧",
    level: "L2",
    titleZh: "年兽的故事",
    titlePy: "Nián shòu de gù shi",
    titleEn: "The Story of the Nian Monster",
    art: `<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The Nian monster frightened by red lanterns and firecrackers">
<rect width="320" height="180" fill="#2b2358"/>
<circle cx="46" cy="30" r="2" fill="#fff"/><circle cx="110" cy="22" r="2" fill="#fff"/><circle cx="286" cy="60" r="2" fill="#fff"/><circle cx="196" cy="34" r="2" fill="#fff"/>
<path d="M0 142 Q100 130 200 142 T320 136 L320 180 L0 180Z" fill="#3d3270"/>
<text x="20" y="62" font-size="26">🏮</text>
<text x="110" y="52" font-size="22">🏮</text>
<rect x="60" y="88" width="24" height="34" rx="3" fill="#e53935"/>
<text x="66" y="110" font-size="14" fill="#ffd54f">福</text>
<rect x="146" y="72" width="26" height="40" rx="3" fill="#e53935"/>
<text x="152" y="98" font-size="15" fill="#ffd54f">福</text>
<text x="30" y="132" font-size="24">🧨</text>
<text x="176" y="164" font-size="24">🧨</text>
<text x="244" y="122" font-size="58">👹</text>
<text x="112" y="160" font-size="40">🏃</text>
<text x="216" y="70" font-size="22">💥</text>
<text x="196" y="118" font-size="18">✨</text>
</svg>`,
    text: [
      { zh: "很久很久以前，有一种可怕的动物叫“年兽”。它住在山里，每到冬天最冷的时候，就会跑进村子，大家都非常害怕它。", py: "Hěn jiǔ hěn jiǔ yǐ qián, yǒu yì zhǒng kě pà de dòng wù jiào “nián shòu”. Tā zhù zài shān lǐ, měi dào dōng tiān zuì lěng de shí hou, jiù huì pǎo jìn cūn zi, dà jiā dōu fēi cháng hài pà tā.", en: "Long, long ago there was a terrifying creature called the Nian monster. It lived in the mountains, and every time the coldest days of winter came, it would run into the village. Everyone was very afraid of it." },
      { zh: "有一年，一位白头发的老爷爷来到村里。他告诉人们：“年兽最怕三样东西：红色的东西、很亮的光，还有很大的声音。”", py: "Yǒu yì nián, yí wèi bái tóu fa de lǎo yé ye lái dào cūn lǐ. Tā gào su rén men: “Nián shòu zuì pà sān yàng dōng xi: hóng sè de dōng xi, hěn liàng de guāng, hái yǒu hěn dà de shēng yīn.”", en: "One year, a white-haired old man came to the village. He told the people, “The Nian monster is most afraid of three things: red things, bright light, and loud noises.”" },
      { zh: "到了年兽要来的那个晚上，家家户户都贴上了红纸，点起了明亮的灯火。年兽刚走进村子，人们就放起了鞭炮，“噼里啪啦”响个不停。", py: "Dào le nián shòu yào lái de nà ge wǎn shang, jiā jiā hù hù dōu tiē shàng le hóng zhǐ, diǎn qǐ le míng liàng de dēng huǒ. Nián shòu gāng zǒu jìn cūn zi, rén men jiù fàng qǐ le biān pào, “pī li pā lā” xiǎng ge bù tíng.", en: "On the night the Nian monster was coming, every household pasted up red paper and lit bright lights. As soon as Nian walked into the village, the people set off firecrackers, which kept crackling loudly." },
      { zh: "年兽看到红色，听到响声，吓得转身就跑，从此再也不敢来了。后来，每到这一天，人们都会贴红纸、放鞭炮、互相拜年。这就是中国最重要的节日——春节。", py: "Nián shòu kàn dào hóng sè, tīng dào xiǎng shēng, xià de zhuǎn shēn jiù pǎo, cóng cǐ zài yě bù gǎn lái le. Hòu lái, měi dào zhè yì tiān, rén men dōu huì tiē hóng zhǐ, fàng biān pào, hù xiāng bài nián. Zhè jiù shì Zhōng guó zuì zhòng yào de jié rì——Chūn jié.", en: "When the Nian monster saw the red colour and heard the noise, it was so frightened that it turned and ran, and never dared to come again. Later, on this day every year, people would paste red paper, set off firecrackers and wish each other a happy New Year. This is China's most important festival — the Spring Festival." }
    ],
    glossary: [
      { w: "年兽", py: "nián shòu", m: "the Nian monster" },
      { w: "可怕", py: "kě pà", m: "scary; terrifying" },
      { w: "害怕", py: "hài pà", m: "to be afraid" },
      { w: "光", py: "guāng", m: "light" },
      { w: "声音", py: "shēng yīn", m: "sound; noise" },
      { w: "贴", py: "tiē", m: "to paste; to stick" },
      { w: "鞭炮", py: "biān pào", m: "firecrackers" },
      { w: "春节", py: "Chūn jié", m: "Spring Festival" }
    ],
    questions: [
      { q: "What was the Nian monster afraid of?", a: "Red things, bright light and loud noises.", o: ["Red things, bright light and loud noises.", "Dark nights and cold snow.", "Children and dogs.", "Rice and noodles."], i: "老爷爷说：年兽最怕红色的东西、很亮的光和很大的声音。(The old man said Nian was most afraid of red things, bright light and loud noises.)" },
      { q: "What did people do when Nian came?", a: "They pasted red paper, lit lights and set off firecrackers.", o: ["They pasted red paper, lit lights and set off firecrackers.", "They hid in the mountains.", "They gave Nian food and wine."], i: "人们贴红纸、点灯火、放鞭炮，把年兽吓跑了。(People pasted red paper, lit lights and set off firecrackers, which scared Nian away.)" },
      { q: "Which festival comes from this story?", a: "The Spring Festival.", o: ["The Mid-Autumn Festival.", "The Spring Festival.", "The Dragon Boat Festival."], i: "最后一句：这就是中国最重要的节日——春节。(This is China's most important festival — the Spring Festival.)" }
    ],
    moral: "🧧 Brains and courage can beat fear. 智慧与团结能战胜恐惧。"
  },
  {
    id: "pull-seedlings",
    emoji: "🌱",
    level: "L2",
    titleZh: "拔苗助长",
    titlePy: "Bá miáo zhù zhǎng",
    titleEn: "Pulling Up Seedlings to Help Them Grow",
    art: `<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A farmer pulling up seedlings in a field">
<rect width="320" height="180" fill="#d9f1ff"/>
<circle cx="268" cy="36" r="20" fill="#ffd23f"/>
<path d="M0 118 Q100 106 200 118 T320 112 L320 180 L0 180Z" fill="#b98554"/>
<text x="24" y="152" font-size="20">🌱</text><text x="74" y="152" font-size="20">🌱</text><text x="124" y="152" font-size="20">🌱</text><text x="232" y="152" font-size="20">🌱</text><text x="282" y="152" font-size="20">🌱</text>
<text x="148" y="154" font-size="50">👨‍🌾</text>
<text x="170" y="100" font-size="22">🌱</text>
<text x="196" y="94" font-size="16">💦</text>
<text x="126" y="108" font-size="16">💦</text>
<text x="40" y="60" font-size="18">☁️</text>
</svg>`,
    text: [
      { zh: "古时候，有个农夫种了一片禾苗。他每天都去看，觉得禾苗长得太慢了，心里很着急。", py: "Gǔ shí hou, yǒu ge nóng fū zhòng le yí piàn hé miáo. Tā měi tiān dōu qù kàn, jué de hé miáo zhǎng de tài màn le, xīn lǐ hěn zháo jí.", en: "In ancient times, a farmer planted a field of seedlings. He went to look at them every day and felt they were growing too slowly, so he became anxious." },
      { zh: "有一天，他想出了一个“好办法”。他把田里的禾苗一棵一棵地往上拔高了一点。从早上忙到太阳下山，他累得满头大汗，但是心里很高兴。", py: "Yǒu yì tiān, tā xiǎng chū le yí ge “hǎo bàn fǎ”. Tā bǎ tián lǐ de hé miáo yì kē yì kē de wǎng shàng bá gāo le yì diǎn. Cóng zǎo shang máng dào tài yáng xià shān, tā lèi de mǎn tóu dà hàn, dàn shì xīn lǐ hěn gāo xìng.", en: "One day he came up with a “good idea”. He pulled every seedling in the field up a little bit. He worked from morning until the sun went down and was dripping with sweat, but he was happy." },
      { zh: "回到家，他得意地对家里人说：“今天可把我累坏了，不过我帮禾苗长高了一大截！”他的儿子听了，赶快跑到田里去看。可是，禾苗已经全都枯死了。", py: "Huí dào jiā, tā dé yì de duì jiā lǐ rén shuō: “Jīn tiān kě bǎ wǒ lèi huài le, bú guò wǒ bāng hé miáo zhǎng gāo le yí dà jié!” Tā de ér zi tīng le, gǎn kuài pǎo dào tián lǐ qù kàn. Kě shì, hé miáo yǐ jīng quán dōu kū sǐ le.", en: "Back home, he said proudly to his family, “I'm worn out today, but I helped the seedlings grow a lot taller!” His son hurried to the field to look. But the seedlings had all withered and died." }
    ],
    glossary: [
      { w: "古时候", py: "gǔ shí hou", m: "in ancient times" },
      { w: "农夫", py: "nóng fū", m: "farmer" },
      { w: "禾苗", py: "hé miáo", m: "seedlings" },
      { w: "着急", py: "zháo jí", m: "anxious; worried" },
      { w: "拔", py: "bá", m: "to pull up" },
      { w: "大汗", py: "dà hàn", m: "a lot of sweat" },
      { w: "得意", py: "dé yì", m: "pleased with oneself" },
      { w: "枯死", py: "kū sǐ", m: "to wither and die" }
    ],
    questions: [
      { q: "Why did the farmer pull the seedlings up?", a: "He thought they were growing too slowly.", o: ["He thought they were growing too slowly.", "He wanted to take them home.", "His son asked him to do it."], i: "他觉得禾苗长得太慢了，心里很着急。(He felt the seedlings were growing too slowly and was anxious.)" },
      { q: "How did the farmer feel after working in the field?", a: "Tired but happy.", o: ["Tired but happy.", "Angry and sad.", "Bored and sleepy."], i: "他累得满头大汗，但是心里很高兴。(He was dripping with sweat, but he was happy.)" },
      { q: "What happened to the seedlings in the end?", a: "They all withered and died.", o: ["They all withered and died.", "They grew much taller than before.", "They produced a lot of fruit."], i: "禾苗已经全都枯死了。(The seedlings had all withered and died.)" }
    ],
    moral: "🌱 Be patient. You can't force things to grow faster. 做事要耐心，不能急于求成。"
  },
  {
    id: "draw-snake-feet",
    emoji: "🐍",
    level: "L3",
    titleZh: "画蛇添足",
    titlePy: "Huà shé tiān zú",
    titleEn: "Drawing a Snake and Adding Feet",
    art: `<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A man drawing a snake and adding feet to it">
<rect width="320" height="180" fill="#f5e6c8"/>
<rect y="126" width="320" height="54" fill="#d9b77c"/>
<text x="24" y="58" font-size="28">🍶</text>
<text x="58" y="64" font-size="20">🍵</text>
<text x="234" y="152" font-size="46">🧑‍🎨</text>
<path d="M50 132 Q84 100 128 122 Q160 140 196 118" fill="none" stroke="#3f8f4f" stroke-width="8" stroke-linecap="round"/>
<path d="M56 124 l-8 -12 M66 119 l-6 -12 M150 128 l4 14 M164 126 l8 12" stroke="#3f8f4f" stroke-width="4" stroke-linecap="round"/>
<text x="136" y="72" font-size="18">✏️</text>
<text x="196" y="76" font-size="20">😄</text>
<text x="284" y="96" font-size="30">🧍</text>
<text x="14" y="160" font-size="18">🐍</text>
<text x="208" y="170" font-size="14">🍶</text>
</svg>`,
    text: [
      { zh: "古时候，楚国有一家人祭过祖先以后，把剩下的一壶酒赏给几个仆人。可是人很多，酒却只有一壶，怎么分呢？", py: "Gǔ shí hou, Chǔ guó yǒu yì jiā rén jì guo zǔ xiān yǐ hòu, bǎ shèng xià de yì hú jiǔ shǎng gěi jǐ ge pú rén. Kě shì rén hěn duō, jiǔ què zhǐ yǒu yì hú, zěn me fēn ne?", en: "In ancient times, after a family in the State of Chu had sacrificed to their ancestors, they gave the remaining pot of wine to their servants. But there were many people and only one pot of wine — how should they share it?" },
      { zh: "有人提议：“我们每人在地上画一条蛇，谁先画完，这壶酒就归谁。”大家都同意了，于是几个人同时开始画。", py: "Yǒu rén tí yì: “Wǒ men měi rén zài dì shàng huà yì tiáo shé, shéi xiān huà wán, zhè hú jiǔ jiù guī shéi.” Dà jiā dōu tóng yì le, yú shì jǐ ge rén tóng shí kāi shǐ huà.", en: "Someone suggested, “Each of us draws a snake on the ground. Whoever finishes first gets the pot of wine.” Everyone agreed, and several people began drawing at the same time." },
      { zh: "有一个人画得特别快，一会儿就画好了。他左手拿起酒壶，右手还拿着树枝，得意地说：“你们画得太慢了，我再给蛇添上几只脚吧！”", py: "Yǒu yí ge rén huà de tè bié kuài, yí huìr jiù huà hǎo le. Tā zuǒ shǒu ná qǐ jiǔ hú, yòu shǒu hái ná zhe shù zhī, dé yì de shuō: “Nǐ men huà de tài màn le, wǒ zài gěi shé tiān shàng jǐ zhī jiǎo ba!”", en: "One man drew especially fast and finished in a moment. Holding the wine pot in his left hand and still holding a twig in his right, he said proudly, “You are drawing too slowly — let me add a few feet to my snake!”" },
      { zh: "可是，他还没把脚画完，另一个人已经把蛇画好了，一把夺过酒壶说：“蛇本来就没有脚，你给它添上脚，那还是蛇吗？”说完，就把酒喝了下去。那个给蛇添足的人，只好眼睁睁地看着，后悔极了。", py: "Kě shì, tā hái méi bǎ jiǎo huà wán, lìng yí ge rén yǐ jīng bǎ shé huà hǎo le, yì bǎ duó guò jiǔ hú shuō: “Shé běn lái jiù méi yǒu jiǎo, nǐ gěi tā tiān shàng jiǎo, nà hái shì shé ma?” Shuō wán, jiù bǎ jiǔ hē le xià qù. Nà ge gěi shé tiān zú de rén, zhǐ hǎo yǎn zhēng zhēng de kàn zhe, hòu huǐ jí le.", en: "But before he had finished drawing the feet, another man had already finished his snake. He snatched the wine pot and said, “A snake has no feet to begin with. If you add feet to it, is it still a snake?” With that, he drank the wine. The man who had added feet to the snake could only watch helplessly, filled with regret." }
    ],
    glossary: [
      { w: "祖先", py: "zǔ xiān", m: "ancestors" },
      { w: "仆人", py: "pú rén", m: "servant" },
      { w: "一壶酒", py: "yì hú jiǔ", m: "a pot of wine" },
      { w: "提议", py: "tí yì", m: "to suggest; to propose" },
      { w: "蛇", py: "shé", m: "snake" },
      { w: "添", py: "tiān", m: "to add" },
      { w: "夺", py: "duó", m: "to snatch; to grab" },
      { w: "后悔", py: "hòu huǐ", m: "to regret" }
    ],
    questions: [
      { q: "How did the servants decide who would get the wine?", a: "Whoever finished drawing a snake first would get it.", o: ["Whoever finished drawing a snake first would get it.", "The oldest servant would get it.", "They would each take one cup."], i: "谁先画完蛇，这壶酒就归谁。(Whoever finished the snake first got the pot of wine.)" },
      { q: "What did the first man do after finishing his snake?", a: "He added feet to his snake.", o: ["He shared the wine with everyone.", "He added feet to his snake.", "He drew a second snake."], i: "他说：我再给蛇添上几只脚吧！(He said he would add a few feet to the snake.)" },
      { q: "Why did he lose the wine?", a: "Because snakes have no feet, so his drawing was no longer a snake.", o: ["Because snakes have no feet, so his drawing was no longer a snake.", "Because he spilled the wine on the ground.", "Because he finished last."], i: "蛇本来就没有脚，添上脚就不是蛇了。(A snake has no feet; once feet are added, it is no longer a snake.)" }
    ],
    moral: "🐍 Don't spoil a good job by adding something unnecessary. 做事不要多此一举。"
  }
];
