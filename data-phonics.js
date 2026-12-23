/* P0-PHONICS START */
// Sunny Kids 英语乐园 - P0 自然拼读线数据（字母音 + CVC 词族）
// 独立数据文件，必须在 phonics.js 之前加载；对外暴露 window.SUNNY_PHONICS_DATA。
// LETTER_SOUNDS：26 个字母的字母音、可读发音提示、例词与 emoji。
// CVC_WORDS：辅音-元音-辅音短词，按词族（-at / -ig ...）分组。
(function () {
  'use strict';

  const LETTER_SOUNDS = [
    { letter: 'a', sound: '/æ/', say: 'ah', word: 'apple', wordZh: '苹果', emoji: '🍎' },
    { letter: 'b', sound: '/b/', say: 'buh', word: 'bear', wordZh: '小熊', emoji: '🐻' },
    { letter: 'c', sound: '/k/', say: 'kuh', word: 'cat', wordZh: '小猫', emoji: '🐱' },
    { letter: 'd', sound: '/d/', say: 'duh', word: 'dog', wordZh: '小狗', emoji: '🐶' },
    { letter: 'e', sound: '/ɛ/', say: 'eh', word: 'egg', wordZh: '鸡蛋', emoji: '🥚' },
    { letter: 'f', sound: '/f/', say: 'fuh', word: 'fish', wordZh: '小鱼', emoji: '🐟' },
    { letter: 'g', sound: '/g/', say: 'guh', word: 'goat', wordZh: '山羊', emoji: '🐐' },
    { letter: 'h', sound: '/h/', say: 'huh', word: 'hat', wordZh: '帽子', emoji: '👒' },
    { letter: 'i', sound: '/ɪ/', say: 'ih', word: 'iguana', wordZh: '鬣蜥', emoji: '🦎' },
    { letter: 'j', sound: '/dʒ/', say: 'juh', word: 'juice', wordZh: '果汁', emoji: '🧃' },
    { letter: 'k', sound: '/k/', say: 'kuh', word: 'kite', wordZh: '风筝', emoji: '🪁' },
    { letter: 'l', sound: '/l/', say: 'luh', word: 'lion', wordZh: '狮子', emoji: '🦁' },
    { letter: 'm', sound: '/m/', say: 'muh', word: 'monkey', wordZh: '猴子', emoji: '🐵' },
    { letter: 'n', sound: '/n/', say: 'nuh', word: 'nose', wordZh: '鼻子', emoji: '👃' },
    { letter: 'o', sound: '/ɒ/', say: 'aw', word: 'octopus', wordZh: '章鱼', emoji: '🐙' },
    { letter: 'p', sound: '/p/', say: 'puh', word: 'panda', wordZh: '熊猫', emoji: '🐼' },
    { letter: 'q', sound: '/kw/', say: 'kwuh', word: 'queen', wordZh: '女王', emoji: '👑' },
    { letter: 'r', sound: '/r/', say: 'ruh', word: 'rabbit', wordZh: '兔子', emoji: '🐰' },
    { letter: 's', sound: '/s/', say: 'suh', word: 'sun', wordZh: '太阳', emoji: '☀️' },
    { letter: 't', sound: '/t/', say: 'tuh', word: 'tiger', wordZh: '老虎', emoji: '🐯' },
    { letter: 'u', sound: '/ʌ/', say: 'uh', word: 'umbrella', wordZh: '雨伞', emoji: '☂️' },
    { letter: 'v', sound: '/v/', say: 'vuh', word: 'van', wordZh: '小货车', emoji: '🚐' },
    { letter: 'w', sound: '/w/', say: 'wuh', word: 'watermelon', wordZh: '西瓜', emoji: '🍉' },
    { letter: 'x', sound: '/ks/', say: 'kss', word: 'box', wordZh: '盒子', emoji: '📦' },
    { letter: 'y', sound: '/j/', say: 'yuh', word: 'yo-yo', wordZh: '悠悠球', emoji: '🪀' },
    { letter: 'z', sound: '/z/', say: 'zuh', word: 'zebra', wordZh: '斑马', emoji: '🦓' }
  ];

  const CVC_WORDS = [
    // -at
    { word: 'cat', zh: '猫', emoji: '🐱', family: '-at' },
    { word: 'bat', zh: '蝙蝠', emoji: '🦇', family: '-at' },
    { word: 'hat', zh: '帽子', emoji: '👒', family: '-at' },
    { word: 'rat', zh: '老鼠', emoji: '🐀', family: '-at' },
    // -an
    { word: 'can', zh: '罐头', emoji: '🥫', family: '-an' },
    { word: 'man', zh: '男人', emoji: '👨', family: '-an' },
    { word: 'pan', zh: '平底锅', emoji: '🍳', family: '-an' },
    { word: 'van', zh: '货车', emoji: '🚐', family: '-an' },
    // -ap
    { word: 'cap', zh: '棒球帽', emoji: '🧢', family: '-ap' },
    { word: 'map', zh: '地图', emoji: '🗺️', family: '-ap' },
    { word: 'nap', zh: '小睡', emoji: '😴', family: '-ap' },
    { word: 'tap', zh: '水龙头', emoji: '🚰', family: '-ap' },
    // -ig
    { word: 'pig', zh: '小猪', emoji: '🐷', family: '-ig' },
    { word: 'wig', zh: '假发', emoji: '💇', family: '-ig' },
    { word: 'dig', zh: '挖', emoji: '⛏️', family: '-ig' },
    { word: 'big', zh: '大的', emoji: '🐘', family: '-ig' },
    // -in
    { word: 'pin', zh: '图钉', emoji: '📌', family: '-in' },
    { word: 'bin', zh: '垃圾桶', emoji: '🗑️', family: '-in' },
    { word: 'fin', zh: '鱼鳍', emoji: '🐟', family: '-in' },
    { word: 'win', zh: '赢', emoji: '🏆', family: '-in' },
    // -op
    { word: 'mop', zh: '拖把', emoji: '🧹', family: '-op' },
    { word: 'top', zh: '顶部', emoji: '🔝', family: '-op' },
    { word: 'hop', zh: '单脚跳', emoji: '🐰', family: '-op' },
    { word: 'pop', zh: '砰', emoji: '🎉', family: '-op' },
    // -ot
    { word: 'hot', zh: '热的', emoji: '🔥', family: '-ot' },
    { word: 'pot', zh: '锅', emoji: '🍲', family: '-ot' },
    { word: 'dot', zh: '圆点', emoji: '🔴', family: '-ot' },
    { word: 'cot', zh: '小床', emoji: '🛏️', family: '-ot' },
    // -ug
    { word: 'bug', zh: '小虫', emoji: '🐛', family: '-ug' },
    { word: 'mug', zh: '杯子', emoji: '☕', family: '-ug' },
    { word: 'hug', zh: '拥抱', emoji: '🤗', family: '-ug' },
    { word: 'jug', zh: '水壶', emoji: '🏺', family: '-ug' },
    // -un
    { word: 'sun', zh: '太阳', emoji: '☀️', family: '-un' },
    { word: 'run', zh: '跑步', emoji: '🏃', family: '-un' },
    { word: 'bun', zh: '小面包', emoji: '🥯', family: '-un' },
    { word: 'fun', zh: '好玩', emoji: '🎠', family: '-un' },
    // -ed
    { word: 'bed', zh: '床', emoji: '🛏️', family: '-ed' },
    { word: 'red', zh: '红色', emoji: '❤️', family: '-ed' },
    { word: 'fed', zh: '喂', emoji: '🍼', family: '-ed' },
    { word: 'wed', zh: '结婚', emoji: '💍', family: '-ed' },
    // -en
    { word: 'hen', zh: '母鸡', emoji: '🐔', family: '-en' },
    { word: 'pen', zh: '钢笔', emoji: '🖊️', family: '-en' },
    { word: 'ten', zh: '十', emoji: '🔟', family: '-en' },
    { word: 'men', zh: '男人们', emoji: '👬', family: '-en' }
  ];

  window.SUNNY_PHONICS_DATA = {
    LETTER_SOUNDS,
    CVC_WORDS
  };
})();
/* P0-PHONICS END */
