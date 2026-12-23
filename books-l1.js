/* B1-L1BOOKS START */
// L1 亲子押韵绘本（3–4 岁 seed 档）：10 本 × 8 页。
// 页面字段与 app.js 的 BOOK_SETS 完全一致：{ word, scene, bg, text, zh }。
// 只追加数据，不改绘本渲染逻辑；每本带 level: 1，seed 档（maxLevel 1）即可看到。
(function () {
  'use strict';

  const L1_BOOKS = [
    {
      id: 'l1-animals',
      name: '小动物朋友',
      icon: '🐱',
      level: 1,
      pages: [
        { word: 'cat', scene: '🐱 🧶 🏠', bg: 'linear-gradient(145deg,#ffe9b8,#ffd1dc)', text: 'I see a cat on a mat.', zh: '我看见一只小猫坐在垫子上。' },
        { word: 'dog', scene: '🐶 🦴 🌫️', bg: 'linear-gradient(145deg,#d8f3dc,#b7e4c7)', text: 'I see a dog in the fog.', zh: '我看见一只小狗在雾里。' },
        { word: 'bird', scene: '🐦 🌳 🎵', bg: 'linear-gradient(145deg,#caf0f8,#ade8f4)', text: 'I see a bird, a little bird.', zh: '我看见一只小鸟，小小的一只。' },
        { word: 'fish', scene: '🐟 💧 🌊', bg: 'linear-gradient(145deg,#bde0fe,#a2d2ff)', text: 'I see a fish, swish, swish.', zh: '我看见一条小鱼，游呀游。' },
        { word: 'duck', scene: '🦆 💧 🌼', bg: 'linear-gradient(145deg,#fefae0,#e9edc9)', text: 'I see a duck. Quack, quack!', zh: '我看见一只鸭子，嘎嘎嘎！' },
        { word: 'rabbit', scene: '🐰 🥕 🌸', bg: 'linear-gradient(145deg,#fde2e4,#fad2e1)', text: 'I see a rabbit. Hop, hop!', zh: '我看见一只兔子，跳跳跳！' },
        { word: 'panda', scene: '🐼 🎋 ⛰️', bg: 'linear-gradient(145deg,#e2ece9,#d8e2dc)', text: 'I see a panda, big and round.', zh: '我看见一只熊猫，又大又圆。' },
        { word: 'friend', scene: '🐱 🐶 🐦 🐟', bg: 'linear-gradient(145deg,#ffe5ec,#ffc2d1)', text: 'I see a friend. Safe and sound.', zh: '我看见一个好朋友，大家平平安安。' }
      ]
    },
    {
      id: 'l1-colors',
      name: '颜色真有趣',
      icon: '🎨',
      level: 1,
      pages: [
        { word: 'red', scene: '❤️ 🍎 🌹', bg: 'linear-gradient(145deg,#fee2e2,#fca5a5)', text: 'I see red.', zh: '我看见红色。' },
        { word: 'red', scene: '🎩 ❤️ 😊', bg: 'linear-gradient(145deg,#ffd6d6,#ffe8cc)', text: 'Red on my head.', zh: '红色戴在我头上。' },
        { word: 'blue', scene: '💙 🐳 ☁️', bg: 'linear-gradient(145deg,#dbeafe,#93c5fd)', text: 'I see blue.', zh: '我看见蓝色。' },
        { word: 'blue', scene: '👟 💙 ✨', bg: 'linear-gradient(145deg,#e0f2fe,#bae6fd)', text: 'Blue on my shoe.', zh: '蓝色在我的鞋子上。' },
        { word: 'yellow', scene: '💛 ☀️ 🌼', bg: 'linear-gradient(145deg,#fef9c3,#fde047)', text: 'I see yellow.', zh: '我看见黄色。' },
        { word: 'yellow', scene: '🌻 👋 😄', bg: 'linear-gradient(145deg,#fff3b0,#ffd166)', text: 'Yellow, wave hello.', zh: '黄色，挥挥手问好吧。' },
        { word: 'green', scene: '💚 🐸 🌿', bg: 'linear-gradient(145deg,#dcfce7,#86efac)', text: 'I see green.', zh: '我看见绿色。' },
        { word: 'green', scene: '🌳 🌱 😊', bg: 'linear-gradient(145deg,#d8f3dc,#95d5b2)', text: 'Green, green, green!', zh: '绿绿的，真好看！' }
      ]
    },
    {
      id: 'l1-count',
      name: '数到五',
      icon: '🔢',
      level: 1,
      pages: [
        { word: 'one', scene: '1️⃣ 🌞 ✨', bg: 'linear-gradient(145deg,#fef9c3,#fde68a)', text: 'One sun so bright.', zh: '一个太阳亮亮的。' },
        { word: 'two', scene: '2️⃣ ⭐ 🌙', bg: 'linear-gradient(145deg,#e0e7ff,#c7d2fe)', text: 'Two stars at night.', zh: '夜里两颗小星星。' },
        { word: 'three', scene: '3️⃣ 🐦 🌳', bg: 'linear-gradient(145deg,#e0f2fe,#bae6fd)', text: 'Three birds in a tree.', zh: '树上有三只小鸟。' },
        { word: 'four', scene: '4️⃣ 🐟 🌊', bg: 'linear-gradient(145deg,#cffafe,#a5f3fc)', text: 'Four fish in the sea.', zh: '海里有四条小鱼。' },
        { word: 'five', scene: '5️⃣ 🐝 🍯', bg: 'linear-gradient(145deg,#fef3c7,#fcd34d)', text: 'Five bees in a hive.', zh: '蜂巢里有五只小蜜蜂。' },
        { word: 'one', scene: '1️⃣ 🐸 💧', bg: 'linear-gradient(145deg,#dcfce7,#86efac)', text: 'One frog takes a dive.', zh: '一只青蛙扑通跳下水。' },
        { word: 'two', scene: '2️⃣ 🐱 🐱', bg: 'linear-gradient(145deg,#fce7f3,#fbcfe8)', text: 'Two cats say meow.', zh: '两只小猫喵喵叫。' },
        { word: 'five', scene: '5️⃣ 👧 👦 🎉', bg: 'linear-gradient(145deg,#ffe5ec,#ffc2d1)', text: 'Five friends take a bow.', zh: '五个好朋友一起鞠躬谢幕。' }
      ]
    },
    {
      id: 'l1-body',
      name: '我的小身体',
      icon: '😊',
      level: 1,
      pages: [
        { word: 'eye', scene: '👀 ✨ 😊', bg: 'linear-gradient(145deg,#e0f2fe,#bae6fd)', text: 'My eyes can see.', zh: '我的眼睛会看。' },
        { word: 'ear', scene: '👂 🎵 😊', bg: 'linear-gradient(145deg,#ffe5ec,#ffc2d1)', text: 'My ears hear me.', zh: '我的耳朵能听见。' },
        { word: 'nose', scene: '👃 🌸 😊', bg: 'linear-gradient(145deg,#ffedd5,#fed7aa)', text: 'My nose can smell.', zh: '我的鼻子会闻。' },
        { word: 'mouth', scene: '👄 😄 🎵', bg: 'linear-gradient(145deg,#fee2e2,#fecaca)', text: 'My mouth can tell.', zh: '我的嘴巴会说话。' },
        { word: 'hand', scene: '✋ 👏 ✨', bg: 'linear-gradient(145deg,#fef9c3,#fde68a)', text: 'My hands can clap.', zh: '我的小手会拍手。' },
        { word: 'foot', scene: '🦶 👟 🌿', bg: 'linear-gradient(145deg,#dcfce7,#bbf7d0)', text: 'My foot can tap.', zh: '我的小脚会打拍子。' },
        { word: 'head', scene: '🙆 👑 😊', bg: 'linear-gradient(145deg,#f3e8ff,#e9d5ff)', text: 'My head can nod.', zh: '我的头会点点。' },
        { word: 'hug', scene: '🤗 ❤️ 😊', bg: 'linear-gradient(145deg,#ffe5ec,#ffc2d1)', text: 'Give a big hug.', zh: '给一个大大的拥抱。' }
      ]
    },
    {
      id: 'l1-family',
      name: '我爱家人',
      icon: '👨‍👩‍👧',
      level: 1,
      pages: [
        { word: 'mom', scene: '👩 ❤️ 💐', bg: 'linear-gradient(145deg,#ffe5ec,#ffc2d1)', text: 'Mom, mom, I love you.', zh: '妈妈，妈妈，我爱你。' },
        { word: 'dad', scene: '👨 ❤️ ⭐', bg: 'linear-gradient(145deg,#dbeafe,#bfdbfe)', text: 'Dad, dad, you love me too.', zh: '爸爸，爸爸，你也爱我。' },
        { word: 'baby', scene: '👶 🍼 💕', bg: 'linear-gradient(145deg,#fef9c3,#fde68a)', text: 'Baby, baby, clap your hands.', zh: '宝宝，宝宝，拍拍手。' },
        { word: 'sister', scene: '👧 🎀 🌸', bg: 'linear-gradient(145deg,#fce7f3,#f9a8d4)', text: 'Sister, sister, dance and dance.', zh: '姐姐，姐姐，一起跳舞。' },
        { word: 'brother', scene: '👦 🚲 😄', bg: 'linear-gradient(145deg,#dcfce7,#bbf7d0)', text: 'Brother, brother, run with me.', zh: '哥哥，哥哥，和我一起跑。' },
        { word: 'grandma', scene: '👵 🍵 ❤️', bg: 'linear-gradient(145deg,#f3e8ff,#ddd6fe)', text: 'Grandma, grandma, hug me please.', zh: '奶奶，奶奶，抱抱我吧。' },
        { word: 'grandpa', scene: '👴 📖 ❤️', bg: 'linear-gradient(145deg,#ffedd5,#fed7aa)', text: 'Grandpa, grandpa, read a book.', zh: '爷爷，爷爷，读本书吧。' },
        { word: 'family', scene: '👨‍👩‍👧 🏡 ❤️', bg: 'linear-gradient(145deg,#fde2e4,#fad2e1)', text: 'I love my family. Look, look, look!', zh: '我爱我的家人，快看快看！' }
      ]
    },
    {
      id: 'l1-food',
      name: '好吃的',
      icon: '🍎',
      level: 1,
      pages: [
        { word: 'apple', scene: '🍎 🧺 😋', bg: 'linear-gradient(145deg,#ffd6d6,#ffe8cc)', text: 'Apple, apple, in my tummy.', zh: '苹果苹果，吃到小肚子里。' },
        { word: 'banana', scene: '🍌 ☀️ 😋', bg: 'linear-gradient(145deg,#fff3b0,#fefae0)', text: 'Banana, banana, very yummy.', zh: '香蕉香蕉，真好吃。' },
        { word: 'milk', scene: '🥛 🍪 🌞', bg: 'linear-gradient(145deg,#e0f2fe,#f8fafc)', text: 'Milk, milk, in my cup.', zh: '牛奶牛奶，倒进杯子里。' },
        { word: 'egg', scene: '🥚 🍳 ☀️', bg: 'linear-gradient(145deg,#fff8db,#ffecb3)', text: 'Egg, egg, eat it up.', zh: '鸡蛋鸡蛋，全都吃掉。' },
        { word: 'cake', scene: '🎂 🍓 🎉', bg: 'linear-gradient(145deg,#ffe5ec,#ffc2d1)', text: 'Cake, cake, on a plate.', zh: '蛋糕蛋糕，放在盘子上。' },
        { word: 'cookie', scene: '🍪 ⭐ 😋', bg: 'linear-gradient(145deg,#fef3c7,#fde68a)', text: 'Cookie, cookie, tastes so great.', zh: '饼干饼干，味道真棒。' },
        { word: 'rice', scene: '🍚 🥢 😊', bg: 'linear-gradient(145deg,#f8fafc,#e2e8f0)', text: 'Rice, rice, in a pot.', zh: '米饭米饭，装在小锅里。' },
        { word: 'soup', scene: '🥣 🥕 ✨', bg: 'linear-gradient(145deg,#ffedd5,#fed7aa)', text: 'Soup, soup, nice and hot.', zh: '汤汤，热乎乎的真好喝。' }
      ]
    },
    {
      id: 'l1-sleep',
      name: '晚安好梦',
      icon: '🌙',
      level: 1,
      pages: [
        { word: 'sun', scene: '🌇 🌞 💛', bg: 'linear-gradient(145deg,#fff3b0,#ffd166)', text: 'The sun is low.', zh: '太阳公公下山啦。' },
        { word: 'moon', scene: '🌙 ⭐ 🌌', bg: 'linear-gradient(145deg,#e0e7ff,#c7d2fe)', text: 'The moon says hello.', zh: '月亮出来打招呼。' },
        { word: 'pajamas', scene: '🩱 🧸 😊', bg: 'linear-gradient(145deg,#fce7f3,#fbcfe8)', text: 'Put on pajamas.', zh: '换上软软的睡衣。' },
        { word: 'book', scene: '📖 👩 👧', bg: 'linear-gradient(145deg,#fef3c7,#fde68a)', text: 'Read a book with mama.', zh: '和妈妈一起读本书。' },
        { word: 'light', scene: '💡 🌙 😴', bg: 'linear-gradient(145deg,#e0e7ff,#ddd6fe)', text: 'Turn off the light.', zh: '关掉小台灯。' },
        { word: 'night', scene: '🌃 💤 ✨', bg: 'linear-gradient(145deg,#c7d2fe,#a5b4fc)', text: 'Say good night.', zh: '说一声晚安。' },
        { word: 'bear', scene: '🧸 🤗 💤', bg: 'linear-gradient(145deg,#ffe5b4,#f8d49a)', text: 'Hug your teddy bear.', zh: '抱抱你的小熊。' },
        { word: 'sleep', scene: '🛏️ 😴 ⭐', bg: 'linear-gradient(145deg,#e0e7ff,#c7d2fe)', text: 'Sleep tight, teddy bear.', zh: '小熊，晚安好梦。' }
      ]
    },
    {
      id: 'l1-bath',
      name: '洗澡泡泡',
      icon: '🛁',
      level: 1,
      pages: [
        { word: 'water', scene: '🛁 💧 🌡️', bg: 'linear-gradient(145deg,#caf0f8,#dff5ff)', text: 'Warm water in the tub.', zh: '浴缸里是暖暖的水。' },
        { word: 'bubbles', scene: '🫧 🛁 ✨', bg: 'linear-gradient(145deg,#e0f2fe,#bae6fd)', text: 'Lots of bubbles, rub-a-dub.', zh: '好多泡泡，搓一搓。' },
        { word: 'soap', scene: '🧼 🦶 ✨', bg: 'linear-gradient(145deg,#fef9c3,#fde68a)', text: 'Soap on my toes.', zh: '香皂擦到小脚趾。' },
        { word: 'nose', scene: '👃 🫧 😊', bg: 'linear-gradient(145deg,#ffe5ec,#ffc2d1)', text: 'Wash my nose.', zh: '洗洗小鼻子。' },
        { word: 'hair', scene: '🧴 💇 ✨', bg: 'linear-gradient(145deg,#fce7f3,#fbcfe8)', text: 'Wash my hair.', zh: '洗洗头发。' },
        { word: 'everywhere', scene: '🫧 🧒 💧', bg: 'linear-gradient(145deg,#dcfce7,#bbf7d0)', text: 'Wash everywhere.', zh: '全身都洗一洗。' },
        { word: 'duck', scene: '🦆 🛁 💛', bg: 'linear-gradient(145deg,#fefae0,#e9edc9)', text: 'Duck in the bath.', zh: '小鸭子也在浴缸里。' },
        { word: 'laugh', scene: '😄 🫧 🎉', bg: 'linear-gradient(145deg,#ffe8cc,#ffd8a8)', text: 'Time to laugh!', zh: '洗澡真开心，笑一笑！' }
      ]
    },
    {
      id: 'l1-weather',
      name: '看看天空',
      icon: '☀️',
      level: 1,
      pages: [
        { word: 'sun', scene: '☀️ 🌻 😊', bg: 'linear-gradient(145deg,#fef08a,#fde047)', text: 'Sun, sun, warm and bright.', zh: '太阳太阳，暖暖又明亮。' },
        { word: 'cloud', scene: '☁️ 🌤️ 💙', bg: 'linear-gradient(145deg,#e0f2fe,#bae6fd)', text: 'Cloud, cloud, soft and white.', zh: '白云白云，软软又洁白。' },
        { word: 'rain', scene: '🌧️ ☂️ 💧', bg: 'linear-gradient(145deg,#cffafe,#bae6fd)', text: 'Rain, rain, on my feet.', zh: '小雨小雨，落在小脚上。' },
        { word: 'wind', scene: '💨 🍃 🪁', bg: 'linear-gradient(145deg,#dbeafe,#bfdbfe)', text: 'Wind, wind, cool and sweet.', zh: '风儿风儿，凉凉又舒服。' },
        { word: 'snow', scene: '❄️ ☃️ 🧤', bg: 'linear-gradient(145deg,#e0f2fe,#f8fafc)', text: 'Snow, snow, falling down.', zh: '雪花雪花，飘呀飘下来。' },
        { word: 'rainbow', scene: '🌈 ☁️ ✨', bg: 'linear-gradient(145deg,#fce7f3,#bae6fd)', text: 'Rainbow, rainbow, colorful crown.', zh: '彩虹彩虹，像彩色的皇冠。' },
        { word: 'moon', scene: '🌙 ⭐ 🌌', bg: 'linear-gradient(145deg,#e0e7ff,#c7d2fe)', text: 'Moon, moon, say good night.', zh: '月亮月亮，说晚安。' },
        { word: 'star', scene: '⭐ ✨ 🌙', bg: 'linear-gradient(145deg,#fef9c3,#fde047)', text: 'Star, star, twinkle bright.', zh: '星星星星，一闪一闪亮晶晶。' }
      ]
    },
    {
      id: 'l1-vehicles',
      name: '出发啦',
      icon: '🚗',
      level: 1,
      pages: [
        { word: 'car', scene: '🚗 🛣️ ☀️', bg: 'linear-gradient(145deg,#fee2e2,#fecaca)', text: 'A car, a car, near and far.', zh: '小汽车，小汽车，近的近、远的远。' },
        { word: 'bus', scene: '🚌 🏫 😊', bg: 'linear-gradient(145deg,#fef9c3,#fde047)', text: 'A bus, a bus, comes to us.', zh: '公交车，公交车，开向我们。' },
        { word: 'bike', scene: '🚲 🌳 😄', bg: 'linear-gradient(145deg,#cffafe,#bae6fd)', text: 'A bike, a bike, I like.', zh: '自行车，自行车，我喜欢。' },
        { word: 'train', scene: '🚂 🚃 🌧️', bg: 'linear-gradient(145deg,#e0f2fe,#c7d2fe)', text: 'A train, a train, in the rain.', zh: '小火车，小火车，开在雨里。' },
        { word: 'boat', scene: '⛵ 🌊 ☀️', bg: 'linear-gradient(145deg,#caf0f8,#90e0ef)', text: 'A boat, a boat, afloat.', zh: '小船，小船，漂在水上。' },
        { word: 'plane', scene: '✈️ ☁️ 💙', bg: 'linear-gradient(145deg,#dbeafe,#93c5fd)', text: 'A plane, a plane, let it fly.', zh: '飞机，飞机，让它飞起来。' },
        { word: 'truck', scene: '🚚 📦 🛣️', bg: 'linear-gradient(145deg,#ffedd5,#fdba74)', text: 'A truck, a truck, passing by.', zh: '卡车，卡车，开过去啦。' },
        { word: 'go', scene: '🚦 🚗 🎉', bg: 'linear-gradient(145deg,#dcfce7,#bbf7d0)', text: 'Go, go, go! Off we go.', zh: '出发，出发，我们出发啦！' }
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
