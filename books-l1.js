/* B1-L1BOOKS START */
// L1 亲子重复句式绘本（3–4 岁 seed 档）：10 本 × 8 页。
// 分级标准（docs/curriculum-3-6.md）：每页平均 ≤4 词、最多 5 词；每本只用 1 个重复句式；
// 每页只引入 1 个新词，`word` 均来自 CATEGORIES 的 L1 词条。
// 页面字段与 app.js 的 BOOK_SETS 完全一致：{ word, scene, bg, text, zh }。
(function () {
  'use strict';

  const L1_BOOKS = [
    {
      id: 'l1-animals',
      name: '小动物朋友',
      icon: '🐱',
      level: 1,
      pages: [
        { word: 'cat', scene: '🐱 🧶 🏠', bg: 'linear-gradient(145deg,#ffe9b8,#ffd1dc)', text: 'I see a cat.', zh: '我看见一只小猫。' },
        { word: 'dog', scene: '🐶 🦴 🌿', bg: 'linear-gradient(145deg,#d8f3dc,#b7e4c7)', text: 'I see a dog.', zh: '我看见一只小狗。' },
        { word: 'bird', scene: '🐦 🌳 🎵', bg: 'linear-gradient(145deg,#caf0f8,#ade8f4)', text: 'I see a bird.', zh: '我看见一只小鸟。' },
        { word: 'fish', scene: '🐟 💧 🌊', bg: 'linear-gradient(145deg,#bde0fe,#a2d2ff)', text: 'I see a fish.', zh: '我看见一条小鱼。' },
        { word: 'duck', scene: '🦆 💧 🌼', bg: 'linear-gradient(145deg,#fefae0,#e9edc9)', text: 'I see a duck.', zh: '我看见一只鸭子。' },
        { word: 'rabbit', scene: '🐰 🥕 🌸', bg: 'linear-gradient(145deg,#fde2e4,#fad2e1)', text: 'I see a rabbit.', zh: '我看见一只兔子。' },
        { word: 'pig', scene: '🐷 🌾 🚜', bg: 'linear-gradient(145deg,#ffe5ec,#ffc2d1)', text: 'I see a pig.', zh: '我看见一只小猪。' },
        { word: 'cow', scene: '🐮 🌾 🥛', bg: 'linear-gradient(145deg,#e2ece9,#d8e2dc)', text: 'I see a cow.', zh: '我看见一头奶牛。' }
      ]
    },
    {
      id: 'l1-colors',
      name: '颜色真有趣',
      icon: '🎨',
      level: 1,
      pages: [
        { word: 'apple', scene: '🍎 🧺 😋', bg: 'linear-gradient(145deg,#fee2e2,#fca5a5)', text: 'A red apple.', zh: '一个红苹果。' },
        { word: 'hat', scene: '🎩 ❤️ 😊', bg: 'linear-gradient(145deg,#ffd6d6,#ffe8cc)', text: 'A red hat.', zh: '一顶红帽子。' },
        { word: 'sock', scene: '🧦 💙 ✨', bg: 'linear-gradient(145deg,#dbeafe,#93c5fd)', text: 'A blue sock.', zh: '一只蓝袜子。' },
        { word: 'cup', scene: '🥤 💙 ☁️', bg: 'linear-gradient(145deg,#e0f2fe,#bae6fd)', text: 'A blue cup.', zh: '一个蓝杯子。' },
        { word: 'bus', scene: '🚌 💛 ☀️', bg: 'linear-gradient(145deg,#fef9c3,#fde047)', text: 'A yellow bus.', zh: '一辆黄校车。' },
        { word: 'book', scene: '📘 💛 ✨', bg: 'linear-gradient(145deg,#fff3b0,#ffd166)', text: 'A yellow book.', zh: '一本黄皮书。' },
        { word: 'cake', scene: '🎂 💚 🍓', bg: 'linear-gradient(145deg,#dcfce7,#86efac)', text: 'A green cake.', zh: '一个绿蛋糕。' },
        { word: 'toy', scene: '🧸 💚 😊', bg: 'linear-gradient(145deg,#d8f3dc,#95d5b2)', text: 'A green toy.', zh: '一个绿玩具。' }
      ]
    },
    {
      id: 'l1-count',
      name: '数到五',
      icon: '🔢',
      level: 1,
      pages: [
        { word: 'one', scene: '1️⃣ 🌞 ✨', bg: 'linear-gradient(145deg,#fef9c3,#fde68a)', text: 'I see one sun.', zh: '我看见一个太阳。' },
        { word: 'two', scene: '2️⃣ 🐦 🌳', bg: 'linear-gradient(145deg,#e0f2fe,#bae6fd)', text: 'I see two birds.', zh: '我看见两只小鸟。' },
        { word: 'three', scene: '3️⃣ 🐟 🌊', bg: 'linear-gradient(145deg,#cffafe,#a5f3fc)', text: 'I see three fish.', zh: '我看见三条小鱼。' },
        { word: 'four', scene: '4️⃣ 🦆 💧', bg: 'linear-gradient(145deg,#fefae0,#e9edc9)', text: 'I see four ducks.', zh: '我看见四只鸭子。' },
        { word: 'five', scene: '5️⃣ 🐱 🐱', bg: 'linear-gradient(145deg,#fce7f3,#fbcfe8)', text: 'I see five cats.', zh: '我看见五只小猫。' },
        { word: 'one', scene: '1️⃣ 🐶 🦴', bg: 'linear-gradient(145deg,#ffe5b4,#f8d49a)', text: 'I see one dog.', zh: '我看见一只小狗。' },
        { word: 'two', scene: '2️⃣ ⛵ ⛵', bg: 'linear-gradient(145deg,#caf0f8,#90e0ef)', text: 'I see two boats.', zh: '我看见两条小船。' },
        { word: 'five', scene: '5️⃣ 🎂 🎂', bg: 'linear-gradient(145deg,#ffe5ec,#ffc2d1)', text: 'I see five cakes.', zh: '我看见五个蛋糕。' }
      ]
    },
    {
      id: 'l1-body',
      name: '我的小身体',
      icon: '😊',
      level: 1,
      pages: [
        { word: 'nose', scene: '👃 🌸 😊', bg: 'linear-gradient(145deg,#ffedd5,#fed7aa)', text: 'Touch your nose.', zh: '摸摸你的鼻子。' },
        { word: 'eye', scene: '👀 ✨ 😊', bg: 'linear-gradient(145deg,#e0f2fe,#bae6fd)', text: 'Touch your eyes.', zh: '摸摸你的眼睛。' },
        { word: 'ear', scene: '👂 🎵 😊', bg: 'linear-gradient(145deg,#ffe5ec,#ffc2d1)', text: 'Touch your ears.', zh: '摸摸你的耳朵。' },
        { word: 'mouth', scene: '👄 😄 🎵', bg: 'linear-gradient(145deg,#fee2e2,#fecaca)', text: 'Touch your mouth.', zh: '摸摸你的嘴巴。' },
        { word: 'hand', scene: '✋ 👏 ✨', bg: 'linear-gradient(145deg,#fef9c3,#fde68a)', text: 'Touch your hands.', zh: '摸摸你的小手。' },
        { word: 'foot', scene: '🦶 👟 🌿', bg: 'linear-gradient(145deg,#dcfce7,#bbf7d0)', text: 'Touch your feet.', zh: '摸摸你的小脚。' },
        { word: 'nose', scene: '👃 🫧 😊', bg: 'linear-gradient(145deg,#f3e8ff,#e9d5ff)', text: 'Touch your nose.', zh: '再摸摸你的鼻子。' },
        { word: 'hand', scene: '✋ 🫧 ✨', bg: 'linear-gradient(145deg,#fce7f3,#fbcfe8)', text: 'Touch your hands.', zh: '再摸摸你的小手。' }
      ]
    },
    {
      id: 'l1-family',
      name: '我爱家人',
      icon: '👨‍👩‍👧',
      level: 1,
      pages: [
        { word: 'mom', scene: '👩 ❤️ 💐', bg: 'linear-gradient(145deg,#ffe5ec,#ffc2d1)', text: 'I love my mom.', zh: '我爱我的妈妈。' },
        { word: 'dad', scene: '👨 ❤️ ⭐', bg: 'linear-gradient(145deg,#dbeafe,#bfdbfe)', text: 'I love my dad.', zh: '我爱我的爸爸。' },
        { word: 'baby', scene: '👶 🍼 💕', bg: 'linear-gradient(145deg,#fef9c3,#fde68a)', text: 'I love my baby.', zh: '我爱我的小宝宝。' },
        { word: 'cat', scene: '🐱 🧶 ❤️', bg: 'linear-gradient(145deg,#ffe9b8,#ffd1dc)', text: 'I love my cat.', zh: '我爱我的小猫。' },
        { word: 'dog', scene: '🐶 🦴 ❤️', bg: 'linear-gradient(145deg,#d8f3dc,#b7e4c7)', text: 'I love my dog.', zh: '我爱我的小狗。' },
        { word: 'toy', scene: '🧸 ✨ ❤️', bg: 'linear-gradient(145deg,#fde2e4,#fad2e1)', text: 'I love my toy.', zh: '我爱我的玩具。' },
        { word: 'book', scene: '📖 📚 ❤️', bg: 'linear-gradient(145deg,#e0e7ff,#c7d2fe)', text: 'I love my book.', zh: '我爱我的书。' },
        { word: 'bed', scene: '🛏️ 💤 ❤️', bg: 'linear-gradient(145deg,#e0e7ff,#ddd6fe)', text: 'I love my bed.', zh: '我爱我的小床。' }
      ]
    },
    {
      id: 'l1-food',
      name: '好吃的',
      icon: '🍎',
      level: 1,
      pages: [
        { word: 'apple', scene: '🍎 🧺 😋', bg: 'linear-gradient(145deg,#ffd6d6,#ffe8cc)', text: 'I like apples.', zh: '我喜欢苹果。' },
        { word: 'banana', scene: '🍌 ☀️ 😋', bg: 'linear-gradient(145deg,#fff3b0,#fefae0)', text: 'I like bananas.', zh: '我喜欢香蕉。' },
        { word: 'milk', scene: '🥛 🍪 🌞', bg: 'linear-gradient(145deg,#e0f2fe,#f8fafc)', text: 'I like milk.', zh: '我喜欢牛奶。' },
        { word: 'egg', scene: '🥚 🍳 ☀️', bg: 'linear-gradient(145deg,#fff8db,#ffecb3)', text: 'I like eggs.', zh: '我喜欢鸡蛋。' },
        { word: 'cake', scene: '🎂 🍓 🎉', bg: 'linear-gradient(145deg,#ffe5ec,#ffc2d1)', text: 'I like cake.', zh: '我喜欢蛋糕。' },
        { word: 'cookie', scene: '🍪 ⭐ 😋', bg: 'linear-gradient(145deg,#fef3c7,#fde68a)', text: 'I like cookies.', zh: '我喜欢饼干。' },
        { word: 'apple', scene: '🍎 🌳 😊', bg: 'linear-gradient(145deg,#dcfce7,#bbf7d0)', text: 'I like apples.', zh: '苹果真好吃。' },
        { word: 'cake', scene: '🎂 🎈 🎉', bg: 'linear-gradient(145deg,#fce7f3,#fbcfe8)', text: 'I like cake.', zh: '蛋糕真好吃。' }
      ]
    },
    {
      id: 'l1-sleep',
      name: '晚安好梦',
      icon: '🌙',
      level: 1,
      pages: [
        { word: 'sun', scene: '🌇 🌞 💛', bg: 'linear-gradient(145deg,#fff3b0,#ffd166)', text: 'Good night, sun.', zh: '晚安，太阳。' },
        { word: 'mom', scene: '👩 💤 ❤️', bg: 'linear-gradient(145deg,#ffe5ec,#ffc2d1)', text: 'Good night, mom.', zh: '晚安，妈妈。' },
        { word: 'dad', scene: '👨 💤 ❤️', bg: 'linear-gradient(145deg,#dbeafe,#bfdbfe)', text: 'Good night, dad.', zh: '晚安，爸爸。' },
        { word: 'baby', scene: '👶 🍼 💤', bg: 'linear-gradient(145deg,#fef9c3,#fde68a)', text: 'Good night, baby.', zh: '晚安，宝宝。' },
        { word: 'cat', scene: '🐱 💤 🌙', bg: 'linear-gradient(145deg,#fce7f3,#fbcfe8)', text: 'Good night, cat.', zh: '晚安，小猫。' },
        { word: 'dog', scene: '🐶 💤 🌙', bg: 'linear-gradient(145deg,#d8f3dc,#b7e4c7)', text: 'Good night, dog.', zh: '晚安，小狗。' },
        { word: 'book', scene: '📖 💤 ⭐', bg: 'linear-gradient(145deg,#fef3c7,#fde68a)', text: 'Good night, book.', zh: '晚安，小书。' },
        { word: 'bed', scene: '🛏️ 😴 ⭐', bg: 'linear-gradient(145deg,#e0e7ff,#c7d2fe)', text: 'Good night, bed.', zh: '晚安，小床。' }
      ]
    },
    {
      id: 'l1-bath',
      name: '洗澡泡泡',
      icon: '🛁',
      level: 1,
      pages: [
        { word: 'nose', scene: '👃 🫧 😊', bg: 'linear-gradient(145deg,#ffedd5,#fed7aa)', text: 'Wash my nose.', zh: '洗洗我的鼻子。' },
        { word: 'hand', scene: '✋ 🫧 💧', bg: 'linear-gradient(145deg,#fef9c3,#fde68a)', text: 'Wash my hands.', zh: '洗洗我的小手。' },
        { word: 'foot', scene: '🦶 🫧 💧', bg: 'linear-gradient(145deg,#dcfce7,#bbf7d0)', text: 'Wash my feet.', zh: '洗洗我的小脚。' },
        { word: 'ear', scene: '👂 🫧 💧', bg: 'linear-gradient(145deg,#ffe5ec,#ffc2d1)', text: 'Wash my ears.', zh: '洗洗我的耳朵。' },
        { word: 'eye', scene: '👀 🫧 😊', bg: 'linear-gradient(145deg,#e0f2fe,#bae6fd)', text: 'Wash my eyes.', zh: '洗洗我的眼睛。' },
        { word: 'mouth', scene: '👄 🫧 😄', bg: 'linear-gradient(145deg,#fee2e2,#fecaca)', text: 'Wash my mouth.', zh: '洗洗我的嘴巴。' },
        { word: 'duck', scene: '🦆 🛁 💛', bg: 'linear-gradient(145deg,#fefae0,#e9edc9)', text: 'Wash my duck.', zh: '洗洗我的小鸭子。' },
        { word: 'toy', scene: '🧸 🫧 ✨', bg: 'linear-gradient(145deg,#fce7f3,#fbcfe8)', text: 'Wash my toy.', zh: '洗洗我的玩具。' }
      ]
    },
    {
      id: 'l1-weather',
      name: '看看天空',
      icon: '☀️',
      level: 1,
      pages: [
        { word: 'sun', scene: '☀️ 🌻 😊', bg: 'linear-gradient(145deg,#fef08a,#fde047)', text: 'The sun is here.', zh: '太阳出来啦。' },
        { word: 'rain', scene: '🌧️ ☂️ 💧', bg: 'linear-gradient(145deg,#cffafe,#bae6fd)', text: 'The rain is here.', zh: '下雨啦。' },
        { word: 'wind', scene: '💨 🍃 🪁', bg: 'linear-gradient(145deg,#dbeafe,#bfdbfe)', text: 'The wind is here.', zh: '风来啦。' },
        { word: 'cloud', scene: '☁️ 🌤️ 💙', bg: 'linear-gradient(145deg,#e2e8f0,#cbd5e1)', text: 'The cloud is here.', zh: '云朵来啦。' },
        { word: 'sun', scene: '🌞 🌈 ✨', bg: 'linear-gradient(145deg,#fff3b0,#ffd166)', text: 'The sun is here.', zh: '太阳又出来啦。' },
        { word: 'rain', scene: '🌦️ 💧 🥾', bg: 'linear-gradient(145deg,#bae6fd,#7dd3fc)', text: 'The rain is here.', zh: '又下雨啦。' },
        { word: 'wind', scene: '💨 🌿 🍂', bg: 'linear-gradient(145deg,#cffafe,#a5f3fc)', text: 'The wind is here.', zh: '风又吹起来啦。' },
        { word: 'cloud', scene: '☁️ ⭐ 🌙', bg: 'linear-gradient(145deg,#e0e7ff,#c7d2fe)', text: 'The cloud is here.', zh: '云朵飘呀飘。' }
      ]
    },
    {
      id: 'l1-vehicles',
      name: '出发啦',
      icon: '🚗',
      level: 1,
      pages: [
        { word: 'car', scene: '🚗 🛣️ ☀️', bg: 'linear-gradient(145deg,#fee2e2,#fecaca)', text: 'Go, car, go!', zh: '小汽车，出发！' },
        { word: 'bus', scene: '🚌 🏫 😊', bg: 'linear-gradient(145deg,#fef9c3,#fde047)', text: 'Go, bus, go!', zh: '公交车，出发！' },
        { word: 'bike', scene: '🚲 🌳 😄', bg: 'linear-gradient(145deg,#cffafe,#bae6fd)', text: 'Go, bike, go!', zh: '自行车，出发！' },
        { word: 'boat', scene: '⛵ 🌊 ☀️', bg: 'linear-gradient(145deg,#caf0f8,#90e0ef)', text: 'Go, boat, go!', zh: '小船，出发！' },
        { word: 'car', scene: '🚗 🎉 ✨', bg: 'linear-gradient(145deg,#ffedd5,#fdba74)', text: 'Go, car, go!', zh: '小汽车跑得快！' },
        { word: 'bus', scene: '🚌 🎉 ✨', bg: 'linear-gradient(145deg,#dcfce7,#bbf7d0)', text: 'Go, bus, go!', zh: '公交车开起来！' },
        { word: 'bike', scene: '🚲 🎉 ✨', bg: 'linear-gradient(145deg,#e0e7ff,#c7d2fe)', text: 'Go, bike, go!', zh: '自行车骑起来！' },
        { word: 'boat', scene: '⛵ 🎉 ✨', bg: 'linear-gradient(145deg,#bde0fe,#a2d2ff)', text: 'Go, boat, go!', zh: '小船划起来！' }
      ]
    }
  ];

  // 合并进现有绘本数据（BOOK_SETS 在 app.js 中是全局词法常量，本文件须在其后加载）。
  if (typeof BOOK_SETS !== 'undefined' && Array.isArray(BOOK_SETS)) {
    L1_BOOKS.forEach((book) => {
      if (!BOOK_SETS.some((set) => set.id === book.id)) BOOK_SETS.push(book);
    });
  }

  window.SunnyL1Books = {
    books: L1_BOOKS
  };
})();
/* B1-L1BOOKS END */
