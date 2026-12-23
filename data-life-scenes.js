/* P2-LIFESCENES DATA START */
// 生活场景主题数据：按「生活情境」组织单词，与 app.js 的主题分类并存。
// 每个词的英文必须来自现有 CATEGORIES；life-scenes.js 加载时会校验，
// 缺失的词跳过并 console.warn，不会硬塞进场景。
// 字段：{ id, name, nameZh, emoji, bg, desc, descZh, words: [英文词...], line: { en, zh } }
(function () {
  'use strict';

  const SCENES = [
    {
      id: 'morning',
      name: 'Morning',
      nameZh: '起床',
      emoji: '🌅',
      bg: 'linear-gradient(160deg, #fff4c2 0%, #ffd97d 48%, #ffb347 100%)',
      desc: 'Wake up, get dressed and start a happy day.',
      descZh: '起床、穿衣，开开心心开始新的一天。',
      words: ['Wake up', 'Sun', 'Milk', 'Bread', 'Brush', 'Wash', 'Shoe', 'Sock', 'Happy'],
      line: { en: 'Good morning! Time to wake up.', zh: '早上好！该起床啦。' }
    },
    {
      id: 'mealtime',
      name: 'Mealtime',
      nameZh: '吃饭',
      emoji: '🍽️',
      bg: 'linear-gradient(160deg, #ffe8d6 0%, #ffc6a8 48%, #ff9f68 100%)',
      desc: 'Sit at the table and enjoy yummy food.',
      descZh: '坐到餐桌旁，享受好吃的饭菜。',
      words: ['Eat', 'Milk', 'Egg', 'Rice', 'Soup', 'Spoon', 'Fork', 'Plate', 'Cup', 'Cookie'],
      line: { en: "Yummy! It's time to eat.", zh: '真好吃！开饭啦。' }
    },
    {
      id: 'park',
      name: 'Park',
      nameZh: '公园',
      emoji: '🛝',
      bg: 'linear-gradient(160deg, #d9f7d0 0%, #a7e8a0 48%, #6fcf73 100%)',
      desc: 'Run, jump and play outside in the park.',
      descZh: '在公园里跑一跑、跳一跳，开心玩耍。',
      words: ['Run', 'Jump', 'Ball', 'Kite', 'Sun', 'Cloud', 'Bird', 'Dog', 'Climb', 'Happy'],
      line: { en: "Let's go to the park and play!", zh: '我们去公园玩吧！' }
    },
    {
      id: 'bedtime',
      name: 'Bedtime',
      nameZh: '睡前',
      emoji: '🌙',
      bg: 'linear-gradient(160deg, #e3e6ff 0%, #a5a9f5 48%, #6a6fce 100%)',
      desc: 'Put on pajamas, read a book and say good night.',
      descZh: '换上睡衣，读本小书，说声晚安。',
      words: ['Sleep', 'Moon', 'Star', 'Bed', 'Pajamas', 'Hug', 'Book', 'Lamp', 'Kiss', 'Tired'],
      line: { en: 'Good night! Time for bed.', zh: '晚安！该睡觉啦。' }
    },
    {
      id: 'bathroom',
      name: 'Bathroom',
      nameZh: '洗澡刷牙',
      emoji: '🛁',
      bg: 'linear-gradient(160deg, #d9f2ff 0%, #a3dcf7 48%, #63c1e8 100%)',
      desc: 'Wash your hands and brush your teeth.',
      descZh: '洗洗手，刷刷牙，做个干净小宝贝。',
      words: ['Bath', 'Brush', 'Wash', 'Tooth', 'Mouth', 'Hand', 'Hair', 'Mirror', 'Nose', 'Cup'],
      line: { en: 'Wash up and brush your teeth.', zh: '洗一洗，刷刷牙。' }
    },
    {
      id: 'shopping',
      name: 'Shopping',
      nameZh: '超市',
      emoji: '🛒',
      bg: 'linear-gradient(160deg, #ffe1ec 0%, #ffb3c9 48%, #ff7fa8 100%)',
      desc: 'Pick fruit, milk and snacks at the supermarket.',
      descZh: '在超市里挑选水果、牛奶和小点心。',
      words: ['Apple', 'Banana', 'Milk', 'Bread', 'Egg', 'Carrot', 'Tomato', 'Cheese', 'Juice', 'Bag'],
      line: { en: "Let's go shopping for food!", zh: '我们去买东西吧！' }
    }
  ];

  window.SunnyLifeScenesData = { scenes: SCENES };
})();
/* P2-LIFESCENES DATA END */
