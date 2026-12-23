/* CONTENT-SENTENCES START */
// 句型扩充包：81 句新句型（L1 ×30 / L2 ×30 / L3 ×21），字段与 app.js 的 SENTENCES 一致：
// { tag, emoji, zh, text, level }。
// 本文件必须在 app.js 之后加载：向全局 SENTENCES 追加（参考 books-l1.js 追加 BOOK_SETS）。
// 已与现有句型逐条去重；内容全部原创，主题正向（礼貌、情绪、分享、作息、自然、安全）。
// 新句子暂无离线 MP3，会走系统 TTS 朗读。
(function () {
  'use strict';

  const SENTENCES_EXT = [
    // ---------- L1：可替换框架，≤5 词 ----------
    { tag: '观察表达', emoji: '🐶', zh: '我看见一只小狗。', text: 'I see a dog.', level: 1 },
    { tag: '观察表达', emoji: '🌸', zh: '我看见一朵花。', text: 'I see a flower.', level: 1 },
    { tag: '喜好表达', emoji: '🍌', zh: '我喜欢香蕉。', text: 'I like bananas.', level: 1 },
    { tag: '喜好表达', emoji: '🎨', zh: '我喜欢画画。', text: 'I like drawing.', level: 1 },
    { tag: '介绍事物', emoji: '🧢', zh: '这是我的帽子。', text: 'This is my hat.', level: 1 },
    { tag: '介绍事物', emoji: '🏠', zh: '这是我的家。', text: 'This is my home.', level: 1 },
    { tag: '日常问候', emoji: '🌞', zh: '早上好，老师。', text: 'Good morning, teacher.', level: 1 },
    { tag: '礼貌道别', emoji: '👋', zh: '再见，我的朋友们。', text: 'Goodbye, my friends.', level: 1 },
    { tag: '需求表达', emoji: '💧', zh: '我想要水。', text: 'I want water.', level: 1 },
    { tag: '需求表达', emoji: '🍚', zh: '我想要一些米饭。', text: 'I want some rice.', level: 1 },
    { tag: '情绪表达', emoji: '😊', zh: '我很开心。', text: 'I am happy.', level: 1 },
    { tag: '情绪表达', emoji: '😴', zh: '我很困。', text: 'I am sleepy.', level: 1 },
    { tag: '能力表达', emoji: '🏃', zh: '我会跑。', text: 'I can run.', level: 1 },
    { tag: '能力表达', emoji: '✏️', zh: '我会画画。', text: 'I can draw.', level: 1 },
    { tag: '数量表达', emoji: '✋', zh: '我有两只手。', text: 'I have two hands.', level: 1 },
    { tag: '数量表达', emoji: '🐱', zh: '我看见四只猫。', text: 'I see four cats.', level: 1 },
    { tag: '颜色描述', emoji: '🍓', zh: '草莓是红色的。', text: 'The strawberry is red.', level: 1 },
    { tag: '颜色描述', emoji: '🌿', zh: '叶子是绿色的。', text: 'The leaf is green.', level: 1 },
    { tag: '日常动作', emoji: '🍽️', zh: '该吃饭啦。', text: 'It is time to eat.', level: 1 },
    { tag: '日常动作', emoji: '🛌', zh: '该睡觉啦。', text: 'Time for bed.', level: 1 },
    { tag: '卫生习惯', emoji: '🪥', zh: '我刷牙。', text: 'I brush my teeth.', level: 1 },
    { tag: '家庭表达', emoji: '🤗', zh: '我爱我的妈妈。', text: 'I love my mom.', level: 1 },
    { tag: '家庭表达', emoji: '👨', zh: '我爱你，爸爸。', text: 'I love you, dad.', level: 1 },
    { tag: '分享友好', emoji: '🍪', zh: '给你一块饼干。', text: 'Have a cookie.', level: 1 },
    { tag: '分享友好', emoji: '🧸', zh: '我们一起玩。', text: 'Let us play.', level: 1 },
    { tag: '天气表达', emoji: '🌧️', zh: '下雨了。', text: 'It is raining.', level: 1 },
    { tag: '穿戴表达', emoji: '👟', zh: '这是我的鞋子。', text: 'These are my shoes.', level: 1 },
    { tag: '睡前道别', emoji: '🌙', zh: '晚安，妈妈。', text: 'Good night, mom.', level: 1 },
    { tag: '生日祝福', emoji: '🎁', zh: '这个礼物送给你。', text: 'This gift is for you.', level: 1 },
    { tag: '认识动物', emoji: '🐭', zh: '小老鼠很小。', text: 'The mouse is small.', level: 1 },
    // ---------- L2：形容词、方位与需求 ----------
    { tag: '方位表达', emoji: '🐱', zh: '小猫在桌子下面。', text: 'The cat is under the table.', level: 2 },
    { tag: '方位表达', emoji: '📘', zh: '书在我的书包里。', text: 'The book is in my bag.', level: 2 },
    { tag: '方位表达', emoji: '🐦', zh: '小鸟在树上。', text: 'The bird is in the tree.', level: 2 },
    { tag: '描述事物', emoji: '🍎', zh: '这个苹果又大又红。', text: 'This apple is big and red.', level: 2 },
    { tag: '描述事物', emoji: '🧸', zh: '我的泰迪熊很软。', text: 'My teddy bear is very soft.', level: 2 },
    { tag: '情绪表达', emoji: '😢', zh: '我今天有点难过。', text: 'I feel a little sad today.', level: 2 },
    { tag: '需求表达', emoji: '🚻', zh: '我想去洗手间。', text: 'I need to use the bathroom.', level: 2 },
    { tag: '需求表达', emoji: '🥤', zh: '我可以喝点水吗？', text: 'Can I have some water?', level: 2 },
    { tag: '需求表达', emoji: '🪑', zh: '请给我一把椅子。', text: 'I need a chair, please.', level: 2 },
    { tag: '天气表达', emoji: '🌬️', zh: '今天有风又凉爽。', text: 'It is windy and cool today.', level: 2 },
    { tag: '感受天气', emoji: '🥶', zh: '我觉得冷。我的围巾在哪？', text: 'I feel cold. Where is my scarf?', level: 2 },
    { tag: '请求帮助', emoji: '🔑', zh: '你能帮我开门吗？', text: 'Can you help me open the door?', level: 2 },
    { tag: '请求帮助', emoji: '🧩', zh: '请帮我找找拼图。', text: 'Please help me find my puzzle.', level: 2 },
    { tag: '日常动作', emoji: '🥣', zh: '我正在吃早餐。', text: 'I am eating my breakfast.', level: 2 },
    { tag: '日常动作', emoji: '🚶', zh: '我们正在公园散步。', text: 'We are walking in the park.', level: 2 },
    { tag: '习惯表达', emoji: '📖', zh: '睡前我会读一本书。', text: 'I read a book before bed.', level: 2 },
    { tag: '能力表达', emoji: '🚲', zh: '我会骑自行车。', text: 'I can ride my bike.', level: 2 },
    { tag: '帮忙做家务', emoji: '🍴', zh: '我会帮忙摆餐具。', text: 'I can help set the table.', level: 2 },
    { tag: '数量表达', emoji: '🍇', zh: '盘子里有五颗葡萄。', text: 'Five grapes are on the plate.', level: 2 },
    { tag: '比较表达', emoji: '🐕', zh: '我的狗跑得比我快。', text: 'My dog is faster than me.', level: 2 },
    { tag: '颜色描述', emoji: '🌈', zh: '彩虹有很多颜色。', text: 'The rainbow has many colors.', level: 2 },
    { tag: '动物特征', emoji: '🐰', zh: '兔子有四条腿。', text: 'A rabbit has four legs.', level: 2 },
    { tag: '动物特征', emoji: '🦆', zh: '鸭子喜欢游泳。', text: 'The duck likes to swim.', level: 2 },
    { tag: '家庭表达', emoji: '👪', zh: '我家有三口人。', text: 'My family has three people.', level: 2 },
    { tag: '校园生活', emoji: '✏️', zh: '我可以借你的铅笔吗？', text: 'Can I borrow your pencil?', level: 2 },
    { tag: '校园生活', emoji: '🧑‍🏫', zh: '请说慢一点。', text: 'Please speak a little slowly.', level: 2 },
    { tag: '安全表达', emoji: '🚦', zh: '过马路前看两边。', text: 'Look both ways before crossing.', level: 2 },
    { tag: '安全表达', emoji: '🔥', zh: '不要碰热的锅。', text: 'Do not touch the hot pan.', level: 2 },
    { tag: '情绪表达', emoji: '😠', zh: '我深呼吸让自己平静。', text: 'I take a deep breath.', level: 2 },
    { tag: '观察自然', emoji: '🌙', zh: '晚上星星很亮。', text: 'The stars are bright at night.', level: 2 },
    // ---------- L3：问答、因果与礼貌请求 ----------
    { tag: '因果表达', emoji: '🌧️', zh: '我带雨伞，因为可能会下雨。', text: 'I take my umbrella because it may rain.', level: 3 },
    { tag: '因果表达', emoji: '😴', zh: '我很困，因为我起得很早。', text: 'I am sleepy because I woke up early.', level: 3 },
    { tag: '因果表达', emoji: '🐝', zh: '蜜蜂喜欢花，因为花有花蜜。', text: 'Bees like flowers because they have nectar.', level: 3 },
    { tag: '问答练习', emoji: '🚌', zh: '你怎样去学校？我坐公交车。', text: 'How do you go to school? I take the bus.', level: 3 },
    { tag: '问答练习', emoji: '🍦', zh: '你喜欢什么口味？我喜欢香草味。', text: 'What flavor do you like? I like vanilla.', level: 3 },
    { tag: '问答练习', emoji: '🐕', zh: '狗为什么摇尾巴？因为它很开心。', text: 'Why does the dog wag its tail? Because it is happy.', level: 3 },
    { tag: '礼貌请求', emoji: '🧂', zh: '可以请你把盐递给我吗？', text: 'Could you pass me the salt, please?', level: 3 },
    { tag: '礼貌请求', emoji: '🙋', zh: '打扰一下，我可以问个问题吗？', text: 'Excuse me, may I ask a question?', level: 3 },
    { tag: '礼貌请求', emoji: '🎵', zh: '可以把音乐调小一点吗？', text: 'Could you turn the music down?', level: 3 },
    { tag: '建议表达', emoji: '🧼', zh: '你应该饭前洗手。', text: 'You should wash your hands before eating.', level: 3 },
    { tag: '建议表达', emoji: '🌳', zh: '我们可以一起种一棵树。', text: 'We could plant a tree together.', level: 3 },
    { tag: '规划表达', emoji: '🎒', zh: '明天我们要去动物园。', text: 'Tomorrow we are going to the zoo.', level: 3 },
    { tag: '对比描述', emoji: '🐢', zh: '乌龟比兔子慢，但很有耐心。', text: 'The turtle is slower than the rabbit, but patient.', level: 3 },
    { tag: '顺序表达', emoji: '🥪', zh: '先涂果酱，再放面包。', text: 'First spread the jam, then add the bread.', level: 3 },
    { tag: '位置问答', emoji: '🔑', zh: '我的钥匙在哪？在门旁边。', text: 'Where are my keys? They are by the door.', level: 3 },
    { tag: '自然变化', emoji: '🍂', zh: '叶子在秋天会变黄。', text: 'Leaves turn yellow in autumn.', level: 3 },
    { tag: '情绪表达', emoji: '😌', zh: '当我难过时，我会抱抱妈妈。', text: 'When I am sad, I hug my mom.', level: 3 },
    { tag: '时间顺序', emoji: '🌅', zh: '吃完早饭，我们就去上学。', text: 'After breakfast, we go to school.', level: 3 },
    { tag: '条件表达', emoji: '☂️', zh: '如果下雨，我们就在家画画。', text: 'If it rains, we will draw at home.', level: 3 },
    { tag: '礼貌请求', emoji: '📖', zh: '你能给我读这个故事吗？', text: 'Can you read this story to me?', level: 3 },
    { tag: '问答练习', emoji: '🌞', zh: '今天天气怎么样？又晴又暖。', text: 'How is the weather today? It is sunny and warm.', level: 3 }
  ];

  // 合并进现有句型数据（SENTENCES 在 app.js 中是全局词法常量，本文件须在其后加载）。
  if (typeof SENTENCES !== 'undefined' && Array.isArray(SENTENCES)) {
    const seen = new Set(SENTENCES.map((item) => String(item && item.text || '').toLowerCase()));
    SENTENCES_EXT.forEach((sentence) => {
      const key = sentence.text.toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        SENTENCES.push(sentence);
      }
    });
  }

  window.SunnySentences = {
    sentences: SENTENCES_EXT
  };
})();
/* CONTENT-SENTENCES END */
