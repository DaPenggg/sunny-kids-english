/* CONTENT-BADGES START */
// 成长等级与徽章数据（identity.js 使用，纯数据表，无 DOM 操作）。
// 等级门槛按「成长值 XP」计算；XP 只由已有学习记录换算（见 XP_RULES），
// 不引入新的学习进度。文案中英双语，面向 3–6 岁儿童。
(function () {
  'use strict';

  // 至少 8 级：小芽 → 超级太阳。xp 为该等级的最低成长值。
  const LEVELS = [
    { level: 1, zh: '小芽', en: 'Sprout', emoji: '🌱', xp: 0 },
    { level: 2, zh: '小树', en: 'Sapling', emoji: '🌿', xp: 40 },
    { level: 3, zh: '小花', en: 'Flower', emoji: '🌸', xp: 100 },
    { level: 4, zh: '小太阳', en: 'Sun', emoji: '☀️', xp: 180 },
    { level: 5, zh: '小星星', en: 'Star', emoji: '⭐', xp: 280 },
    { level: 6, zh: '小火箭', en: 'Rocket', emoji: '🚀', xp: 400 },
    { level: 7, zh: '小冠军', en: 'Champion', emoji: '🏆', xp: 540 },
    { level: 8, zh: '超级太阳', en: 'Super Sun', emoji: '🌟', xp: 700 },
    { level: 9, zh: '彩虹太阳', en: 'Rainbow Sun', emoji: '🌈', xp: 900 },
    { level: 10, zh: '传奇太阳', en: 'Legend Sun', emoji: '👑', xp: 1200 }
  ];

  // XP 规则：全部来自现有 localStorage 学习数据。
  // star=星星余额, mapStar=闯关地图星级, bookPage=绘本通过页, bookSet=整套绘本通过,
  // word=学过的词（SRS 词条）, reviewCorrect=复习答对次数, sticker=已兑换贴纸。
  const XP_RULES = {
    star: 1,
    mapStar: 5,
    bookPage: 3,
    bookSet: 10,
    word: 1,
    reviewCorrect: 1,
    sticker: 4
  };

  // 证书里程碑：type=level 达到等级；tierThemes 当前年龄档全部主题通关。
  const MILESTONES = [
    { id: 'level-3', type: 'level', value: 3, emoji: '🌸', title: '小花学习证书', titleEn: 'Flower Certificate' },
    { id: 'level-5', type: 'level', value: 5, emoji: '⭐', title: '小星星学习证书', titleEn: 'Star Certificate' },
    { id: 'level-8', type: 'level', value: 8, emoji: '🌟', title: '超级太阳学习证书', titleEn: 'Super Sun Certificate' },
    { id: 'tier-themes', type: 'tierThemes', emoji: '📔', title: '护照小达人证书', titleEn: 'Passport Explorer Certificate' }
  ];

  window.SUNNY_LEVELS = LEVELS;
  window.SUNNY_XP_RULES = XP_RULES;
  window.SUNNY_MILESTONES = MILESTONES;
  window.SunnyBadges = { levels: LEVELS, xpRules: XP_RULES, milestones: MILESTONES };
})();
/* CONTENT-BADGES END */
