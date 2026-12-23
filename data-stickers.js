/* CONTENT-STICKERS START */
// 扩充贴纸：26 枚，带难度梯度（cost 5 → 120）与系列主题：
// 季节（雪花/枫叶/樱花/向日葵）、节日（南瓜灯/红灯笼/圣诞树/生日蛋糕）、
// 职业（宇航员/厨师/医生/消防员）、太空（行星/飞碟/银河）、海洋（鲸鱼/章鱼/螃蟹/海螺）。
// 字段与 app.js 的 STICKERS 完全一致：{ id, emoji, name, cost }。
// 本文件必须在 app.js 之后加载，向全局 STICKERS 追加。
(function () {
  'use strict';

  const MORE_STICKERS = [
    { id: 'acorn', emoji: '🌰', name: '小橡果', cost: 5 },
    { id: 'snowflake', emoji: '❄️', name: '小雪花', cost: 6 },
    { id: 'maple', emoji: '🍁', name: '枫叶糖', cost: 7 },
    { id: 'bee', emoji: '🐝', name: '小蜜蜂', cost: 8 },
    { id: 'blossom', emoji: '🌸', name: '樱花糖', cost: 9 },
    { id: 'sunflower', emoji: '🌻', name: '向日葵', cost: 11 },
    { id: 'turtle', emoji: '🐢', name: '慢乌龟', cost: 12 },
    { id: 'shell', emoji: '🐚', name: '小海螺', cost: 13 },
    { id: 'penguin', emoji: '🐧', name: '企鹅仔', cost: 14 },
    { id: 'fox', emoji: '🦊', name: '机灵狐', cost: 15 },
    { id: 'crab', emoji: '🦀', name: '小螃蟹', cost: 16 },
    { id: 'whale', emoji: '🐳', name: '大鲸鱼', cost: 18 },
    { id: 'octopus', emoji: '🐙', name: '章鱼先生', cost: 20 },
    { id: 'snowman', emoji: '⛄', name: '雪孩子', cost: 22 },
    { id: 'pumpkin', emoji: '🎃', name: '南瓜灯', cost: 24 },
    { id: 'lantern', emoji: '🏮', name: '红灯笼', cost: 26 },
    { id: 'planet', emoji: '🪐', name: '土星环', cost: 30 },
    { id: 'astronaut', emoji: '🧑‍🚀', name: '小宇航员', cost: 32 },
    { id: 'ufo', emoji: '🛸', name: '飞碟来客', cost: 35 },
    { id: 'chef', emoji: '🧑‍🍳', name: '小厨师', cost: 36 },
    { id: 'doctor', emoji: '🧑‍⚕️', name: '白大褂', cost: 38 },
    { id: 'firefighter', emoji: '🧑‍🚒', name: '消防英雄', cost: 45 },
    { id: 'bday-cake', emoji: '🎂', name: '生日蛋糕', cost: 50 },
    { id: 'xmas-tree', emoji: '🎄', name: '圣诞树', cost: 55 },
    { id: 'castle', emoji: '🏰', name: '魔法城堡', cost: 80 },
    { id: 'galaxy', emoji: '🌌', name: '银河之光', cost: 120 }
  ];

  // 合并进现有贴纸数据（STICKERS 在 app.js 中是全局词法常量，本文件须在其后加载）。
  if (typeof STICKERS !== 'undefined' && Array.isArray(STICKERS)) {
    MORE_STICKERS.forEach((sticker) => {
      if (!STICKERS.some((item) => item.id === sticker.id)) STICKERS.push(sticker);
    });
  }

  window.SunnyMoreStickers = {
    stickers: MORE_STICKERS
  };
})();
/* CONTENT-STICKERS END */
