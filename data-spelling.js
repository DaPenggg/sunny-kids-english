/* CONTENT-SPELLING START */
// 拼写词扩充包：向 app.js 的全局 SPELLING_WORDS 追加词条。
// 字段与 app.js 完全一致：{ word, zh, emoji, level }。
// easy = 3–4 字母短词（level 2），hard = 5–6 字母词（level 3）；
// 本文件必须在 app.js 之后加载。
(function () {
  'use strict';

  const EXTRA_SPELLING = {
    easy: [
      { word: 'ant', zh: '蚂蚁', emoji: '🐜', level: 2 },
      { word: 'bee', zh: '蜜蜂', emoji: '🐝', level: 2 },
      { word: 'cow', zh: '奶牛', emoji: '🐮', level: 2 },
      { word: 'egg', zh: '鸡蛋', emoji: '🥚', level: 2 },
      { word: 'pig', zh: '小猪', emoji: '🐷', level: 2 },
      { word: 'fox', zh: '狐狸', emoji: '🦊', level: 2 },
      { word: 'owl', zh: '猫头鹰', emoji: '🦉', level: 2 },
      { word: 'bat', zh: '蝙蝠', emoji: '🦇', level: 2 },
      { word: 'hen', zh: '母鸡', emoji: '🐔', level: 2 },
      { word: 'cup', zh: '杯子', emoji: '🥤', level: 2 },
      { word: 'bed', zh: '床', emoji: '🛏️', level: 2 },
      { word: 'box', zh: '盒子', emoji: '📦', level: 2 },
      { word: 'key', zh: '钥匙', emoji: '🔑', level: 2 },
      { word: 'map', zh: '地图', emoji: '🗺️', level: 2 },
      { word: 'pen', zh: '钢笔', emoji: '🖊️', level: 2 },
      { word: 'red', zh: '红色', emoji: '❤️', level: 2 },
      { word: 'big', zh: '大的', emoji: '🐘', level: 2 },
      { word: 'hot', zh: '热的', emoji: '🔥', level: 2 },
      { word: 'run', zh: '跑步', emoji: '🏃', level: 2 },
      { word: 'hop', zh: '蹦跳', emoji: '🐰', level: 2 },
      { word: 'sit', zh: '坐下', emoji: '🪑', level: 2 },
      { word: 'eat', zh: '吃饭', emoji: '🍽️', level: 2 },
      { word: 'cry', zh: '哭', emoji: '😭', level: 2 },
      { word: 'fly', zh: '飞', emoji: '🕊️', level: 2 },
      { word: 'arm', zh: '手臂', emoji: '💪', level: 2 },
      { word: 'leg', zh: '腿', emoji: '🦵', level: 2 },
      { word: 'eye', zh: '眼睛', emoji: '👀', level: 2 },
      { word: 'ear', zh: '耳朵', emoji: '👂', level: 2 },
      { word: 'toe', zh: '脚趾', emoji: '🦶', level: 2 },
      { word: 'ice', zh: '冰', emoji: '🧊', level: 2 },
      { word: 'pie', zh: '派', emoji: '🥧', level: 2 },
      { word: 'nut', zh: '坚果', emoji: '🥜', level: 2 },
      { word: 'web', zh: '蜘蛛网', emoji: '🕸️', level: 2 },
      { word: 'kite', zh: '风筝', emoji: '🪁', level: 2 },
      { word: 'leaf', zh: '叶子', emoji: '🍃', level: 2 },
      { word: 'ring', zh: '戒指', emoji: '💍', level: 2 },
      { word: 'sock', zh: '袜子', emoji: '🧦', level: 2 },
      { word: 'worm', zh: '小虫', emoji: '🪱', level: 2 },
      { word: 'bus', zh: '公交车', emoji: '🚌', level: 2 },
      { word: 'car', zh: '小汽车', emoji: '🚗', level: 2 }
    ],
    hard: [
      { word: 'house', zh: '房子', emoji: '🏠', level: 3 },
      { word: 'water', zh: '水', emoji: '💧', level: 3 },
      { word: 'mouse', zh: '老鼠', emoji: '🐭', level: 3 },
      { word: 'horse', zh: '马', emoji: '🐴', level: 3 },
      { word: 'sheep', zh: '绵羊', emoji: '🐑', level: 3 },
      { word: 'snake', zh: '蛇', emoji: '🐍', level: 3 },
      { word: 'zebra', zh: '斑马', emoji: '🦓', level: 3 },
      { word: 'whale', zh: '鲸鱼', emoji: '🐳', level: 3 },
      { word: 'shark', zh: '鲨鱼', emoji: '🦈', level: 3 },
      { word: 'plane', zh: '飞机', emoji: '✈️', level: 3 },
      { word: 'truck', zh: '卡车', emoji: '🚚', level: 3 },
      { word: 'pizza', zh: '披萨', emoji: '🍕', level: 3 },
      { word: 'juice', zh: '果汁', emoji: '🧃', level: 3 },
      { word: 'bread', zh: '面包', emoji: '🍞', level: 3 },
      { word: 'candy', zh: '糖果', emoji: '🍬', level: 3 },
      { word: 'honey', zh: '蜂蜜', emoji: '🍯', level: 3 },
      { word: 'green', zh: '绿色', emoji: '💚', level: 3 },
      { word: 'black', zh: '黑色', emoji: '🖤', level: 3 },
      { word: 'white', zh: '白色', emoji: '🤍', level: 3 },
      { word: 'brown', zh: '棕色', emoji: '🤎', level: 3 },
      { word: 'chair', zh: '椅子', emoji: '🪑', level: 3 },
      { word: 'spoon', zh: '勺子', emoji: '🥄', level: 3 },
      { word: 'brush', zh: '牙刷', emoji: '🪥', level: 3 },
      { word: 'shoes', zh: '鞋子', emoji: '👟', level: 3 },
      { word: 'skirt', zh: '裙子', emoji: '👚', level: 3 },
      { word: 'glove', zh: '手套', emoji: '🧤', level: 3 },
      { word: 'plant', zh: '植物', emoji: '🪴', level: 3 },
      { word: 'flower', zh: '花', emoji: '🌸', level: 3 },
      { word: 'garden', zh: '花园', emoji: '🌷', level: 3 },
      { word: 'river', zh: '河流', emoji: '🏞️', level: 3 },
      { word: 'ocean', zh: '海洋', emoji: '🌊', level: 3 },
      { word: 'beach', zh: '沙滩', emoji: '🏖️', level: 3 },
      { word: 'music', zh: '音乐', emoji: '🎵', level: 3 },
      { word: 'piano', zh: '钢琴', emoji: '🎹', level: 3 },
      { word: 'robot', zh: '机器人', emoji: '🤖', level: 3 },
      { word: 'magic', zh: '魔法', emoji: '✨', level: 3 },
      { word: 'story', zh: '故事', emoji: '📖', level: 3 },
      { word: 'friend', zh: '朋友', emoji: '🧑‍🤝‍🧑', level: 3 },
      { word: 'mother', zh: '妈妈', emoji: '👩', level: 3 },
      { word: 'father', zh: '爸爸', emoji: '👨', level: 3 }
    ]
  };

  // 合并进现有拼写词库（SPELLING_WORDS 在 app.js 中是全局词法常量，本文件须在其后加载）。
  if (typeof SPELLING_WORDS !== 'undefined' && SPELLING_WORDS) {
    Object.keys(EXTRA_SPELLING).forEach((tier) => {
      if (!Array.isArray(SPELLING_WORDS[tier])) SPELLING_WORDS[tier] = [];
      EXTRA_SPELLING[tier].forEach((item) => {
        const exists = SPELLING_WORDS[tier].some((x) => String(x.word).toLowerCase() === item.word.toLowerCase());
        if (!exists) SPELLING_WORDS[tier].push(item);
      });
    });
  }

  window.SunnyExtraSpelling = EXTRA_SPELLING;
})();
/* CONTENT-SPELLING END */
