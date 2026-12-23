/* CONTENT-WORDS START */
// 主题单词扩充包：向 app.js 的全局 CATEGORIES 追加词条与新分类。
// 字段与 app.js 完全一致：{ id, name, icon, items: [{ word, zh, emoji, level }] }。
// 分级口径（docs/curriculum-3-6.md）：L1 = 3–4 岁能指认的具体词，L2 = 4–5 岁，
// L3 = 5–6 岁；本文件必须在 app.js 之后加载。
(function () {
  'use strict';

  // 给已有主题补词：key 为主题 id，避免与 app.js 现有词条重复。
  const EXTRA_ITEMS = {
    animals: [
      { word: 'Bear', zh: '小熊', emoji: '🐻', level: 1 },
      { word: 'Elephant', zh: '大象', emoji: '🐘', level: 1 },
      { word: 'Ant', zh: '蚂蚁', emoji: '🐜', level: 1 },
      { word: 'Puppy', zh: '小狗崽', emoji: '🐕', level: 1 },
      { word: 'Kitten', zh: '小猫崽', emoji: '🐈', level: 1 },
      { word: 'Chick', zh: '小鸡', emoji: '🐤', level: 1 },
      { word: 'Monkey', zh: '猴子', emoji: '🐵', level: 2 },
      { word: 'Tiger', zh: '老虎', emoji: '🐯', level: 2 },
      { word: 'Zebra', zh: '斑马', emoji: '🦓', level: 2 },
      { word: 'Giraffe', zh: '长颈鹿', emoji: '🦒', level: 3 },
      { word: 'Snake', zh: '蛇', emoji: '🐍', level: 3 }
    ],
    fruits: [
      { word: 'Pear', zh: '梨', emoji: '🍐', level: 1 },
      { word: 'Lemon', zh: '柠檬', emoji: '🍋', level: 1 },
      { word: 'Melon', zh: '甜瓜', emoji: '🍈', level: 1 },
      { word: 'Mango', zh: '芒果', emoji: '🥭', level: 2 },
      { word: 'Kiwi', zh: '猕猴桃', emoji: '🥝', level: 2 },
      { word: 'Pineapple', zh: '菠萝', emoji: '🍍', level: 3 },
      { word: 'Blueberry', zh: '蓝莓', emoji: '🫐', level: 3 }
    ],
    colors: [
      { word: 'White', zh: '白色', colorHex: '#ffffff', emoji: '🤍', level: 2 },
      { word: 'Brown', zh: '棕色', colorHex: '#8b5e34', emoji: '🤎', level: 2 },
      { word: 'Gray', zh: '灰色', colorHex: '#9ca3af', emoji: '🩶', level: 2 },
      { word: 'Gold', zh: '金色', colorHex: '#f59e0b', emoji: '🥇', level: 3 }
    ],
    numbers: [
      { word: 'Zero', zh: '零', emoji: '0️⃣', level: 1 },
      { word: 'Eleven', zh: '十一', emoji: '1️⃣1️⃣', level: 2 },
      { word: 'Twelve', zh: '十二', emoji: '1️⃣2️⃣', level: 2 },
      { word: 'Hundred', zh: '一百', emoji: '💯', level: 3 }
    ],
    school: [
      { word: 'Paper', zh: '纸', emoji: '📄', level: 1 },
      { word: 'Crayon', zh: '蜡笔', emoji: '🖍️', level: 1 },
      { word: 'Scissors', zh: '剪刀', emoji: '✂️', level: 2 },
      { word: 'Marker', zh: '马克笔', emoji: '🖊️', level: 2 },
      { word: 'Globe', zh: '地球仪', emoji: '🌏', level: 3 },
      { word: 'Library', zh: '图书馆', emoji: '📚', level: 3 }
    ],
    actions: [
      { word: 'Walk', zh: '走路', emoji: '🚶', level: 1 },
      { word: 'Clap', zh: '拍手', emoji: '👏', level: 1 },
      { word: 'Draw', zh: '画画', emoji: '🎨', level: 1 },
      { word: 'Laugh', zh: '大笑', emoji: '😂', level: 1 },
      { word: 'Wave', zh: '挥手', emoji: '👋', level: 1 },
      { word: 'Paint', zh: '涂色', emoji: '🖌️', level: 1 },
      { word: 'Fly', zh: '飞', emoji: '🕊️', level: 2 },
      { word: 'Kick', zh: '踢球', emoji: '⚽', level: 2 },
      { word: 'Climb', zh: '攀爬', emoji: '🧗', level: 2 },
      { word: 'Throw', zh: '投掷', emoji: '🏀', level: 2 }
    ],
    food: [
      { word: 'Cheese', zh: '奶酪', emoji: '🧀', level: 1 },
      { word: 'Pizza', zh: '披萨', emoji: '🍕', level: 1 },
      { word: 'Candy', zh: '糖果', emoji: '🍬', level: 1 },
      { word: 'Pie', zh: '派', emoji: '🥧', level: 1 },
      { word: 'Donut', zh: '甜甜圈', emoji: '🍩', level: 1 },
      { word: 'Water', zh: '水', emoji: '💧', level: 1 },
      { word: 'Ice cream', zh: '冰淇淋', emoji: '🍦', level: 1 },
      { word: 'Noodle', zh: '面条', emoji: '🍜', level: 2 },
      { word: 'Honey', zh: '蜂蜜', emoji: '🍯', level: 2 },
      { word: 'Butter', zh: '黄油', emoji: '🧈', level: 2 }
    ],
    vehicles: [
      { word: 'Tractor', zh: '拖拉机', emoji: '🚜', level: 2 },
      { word: 'Scooter', zh: '滑板车', emoji: '🛴', level: 2 },
      { word: 'Van', zh: '小货车', emoji: '🚐', level: 2 },
      { word: 'Ship', zh: '轮船', emoji: '🚢', level: 2 },
      { word: 'Helicopter', zh: '直升机', emoji: '🚁', level: 3 },
      { word: 'Motorcycle', zh: '摩托车', emoji: '🏍️', level: 3 }
    ],
    body: [
      { word: 'Toe', zh: '脚趾', emoji: '🦶', level: 1 },
      { word: 'Leg', zh: '腿', emoji: '🦵', level: 2 },
      { word: 'Hair', zh: '头发', emoji: '💇', level: 2 },
      { word: 'Shoulder', zh: '肩膀', emoji: '🤷', level: 2 },
      { word: 'Thumb', zh: '拇指', emoji: '👍', level: 2 },
      { word: 'Face', zh: '脸', emoji: '😊', level: 3 },
      { word: 'Tooth', zh: '牙齿', emoji: '🦷', level: 3 }
    ],
    family: [
      { word: 'Pet', zh: '宠物', emoji: '🐶', level: 1 },
      { word: 'Kiss', zh: '亲亲', emoji: '💋', level: 1 },
      { word: 'Uncle', zh: '叔叔', emoji: '🧑', level: 2 },
      { word: 'Aunt', zh: '阿姨', emoji: '👩', level: 2 },
      { word: 'Boy', zh: '男孩', emoji: '👦', level: 3 },
      { word: 'Girl', zh: '女孩', emoji: '👧', level: 3 }
    ],
    weather: [
      { word: 'Sky', zh: '天空', emoji: '🌤️', level: 1 },
      { word: 'Hot', zh: '热', emoji: '🌞', level: 1 },
      { word: 'Cold', zh: '冷', emoji: '🥶', level: 1 },
      { word: 'Storm', zh: '暴风雨', emoji: '⛈️', level: 2 },
      { word: 'Fog', zh: '雾', emoji: '🌫️', level: 2 }
    ],
    clothes: [
      { word: 'Boots', zh: '靴子', emoji: '👢', level: 1 },
      { word: 'Cap', zh: '帽子', emoji: '🧢', level: 1 },
      { word: 'Gloves', zh: '手套', emoji: '🧤', level: 2 },
      { word: 'Skirt', zh: '裙子', emoji: '👚', level: 2 },
      { word: 'Pajamas', zh: '睡衣', emoji: '🩳', level: 3 }
    ],
    home: [
      { word: 'Chair', zh: '椅子', emoji: '🪑', level: 1 },
      { word: 'Spoon', zh: '勺子', emoji: '🥄', level: 1 },
      { word: 'Fork', zh: '叉子', emoji: '🍴', level: 1 },
      { word: 'Plate', zh: '盘子', emoji: '🍽️', level: 1 },
      { word: 'Broom', zh: '扫帚', emoji: '🧹', level: 1 },
      { word: 'TV', zh: '电视', emoji: '📺', level: 1 },
      { word: 'Ball', zh: '球', emoji: '⚽', level: 1 },
      { word: 'Kite', zh: '风筝', emoji: '🪁', level: 1 },
      { word: 'Doll', zh: '玩偶', emoji: '🪆', level: 1 },
      { word: 'Key', zh: '钥匙', emoji: '🔑', level: 2 },
      { word: 'Phone', zh: '手机', emoji: '📱', level: 2 },
      { word: 'Mirror', zh: '镜子', emoji: '🪞', level: 2 }
    ],
    feelings: [
      { word: 'Love', zh: '爱', emoji: '💖', level: 1 },
      { word: 'Silly', zh: '傻笑', emoji: '🤪', level: 2 },
      { word: 'Surprised', zh: '惊讶', emoji: '😮', level: 2 },
      { word: 'Proud', zh: '自豪', emoji: '🥹', level: 3 },
      { word: 'Worried', zh: '担心', emoji: '😟', level: 3 }
    ]
  };

  // 全新主题：每个分类会在闯关地图上各多一关。
  const NEW_CATEGORIES = [
    {
      id: 'shapes',
      name: '形状',
      icon: '🔺',
      items: [
        { word: 'Circle', zh: '圆形', emoji: '⭕', level: 1 },
        { word: 'Square', zh: '正方形', emoji: '🟥', level: 1 },
        { word: 'Heart', zh: '爱心', emoji: '❤️', level: 1 },
        { word: 'Triangle', zh: '三角形', emoji: '🔺', level: 2 },
        { word: 'Diamond', zh: '菱形', emoji: '🔷', level: 2 },
        { word: 'Oval', zh: '椭圆形', emoji: '🥚', level: 2 },
        { word: 'Rectangle', zh: '长方形', emoji: '🟩', level: 3 },
        { word: 'Hexagon', zh: '六边形', emoji: '🛑', level: 3 }
      ]
    },
    {
      id: 'vegetables',
      name: '蔬菜',
      icon: '🥕',
      items: [
        { word: 'Carrot', zh: '胡萝卜', emoji: '🥕', level: 1 },
        { word: 'Tomato', zh: '番茄', emoji: '🍅', level: 1 },
        { word: 'Corn', zh: '玉米', emoji: '🌽', level: 1 },
        { word: 'Pumpkin', zh: '南瓜', emoji: '🎃', level: 1 },
        { word: 'Pea', zh: '豌豆', emoji: '🫛', level: 1 },
        { word: 'Potato', zh: '土豆', emoji: '🥔', level: 2 },
        { word: 'Broccoli', zh: '西兰花', emoji: '🥦', level: 2 },
        { word: 'Onion', zh: '洋葱', emoji: '🧅', level: 2 },
        { word: 'Mushroom', zh: '蘑菇', emoji: '🍄', level: 2 },
        { word: 'Pepper', zh: '青椒', emoji: '🫑', level: 3 },
        { word: 'Cucumber', zh: '黄瓜', emoji: '🥒', level: 3 }
      ]
    },
    {
      id: 'sea',
      name: '海洋动物',
      icon: '🌊',
      items: [
        { word: 'Sand', zh: '沙子', emoji: '🏖️', level: 1 },
        { word: 'Shell', zh: '贝壳', emoji: '🐚', level: 1 },
        { word: 'Crab', zh: '螃蟹', emoji: '🦀', level: 2 },
        { word: 'Whale', zh: '鲸鱼', emoji: '🐳', level: 2 },
        { word: 'Turtle', zh: '海龟', emoji: '🐢', level: 2 },
        { word: 'Shrimp', zh: '小虾', emoji: '🦐', level: 2 },
        { word: 'Octopus', zh: '章鱼', emoji: '🐙', level: 2 },
        { word: 'Dolphin', zh: '海豚', emoji: '🐬', level: 3 },
        { word: 'Shark', zh: '鲨鱼', emoji: '🦈', level: 3 }
      ]
    },
    {
      id: 'jobs',
      name: '职业',
      icon: '🧑‍🚀',
      items: [
        { word: 'Nurse', zh: '护士', emoji: '🧑‍⚕️', level: 1 },
        { word: 'Police', zh: '警察', emoji: '👮', level: 2 },
        { word: 'Farmer', zh: '农夫', emoji: '🧑‍🌾', level: 2 },
        { word: 'Singer', zh: '歌手', emoji: '🧑‍🎤', level: 2 },
        { word: 'Chef', zh: '厨师', emoji: '🧑‍🍳', level: 2 },
        { word: 'Doctor', zh: '医生', emoji: '🧑‍⚕️', level: 2 },
        { word: 'Artist', zh: '画家', emoji: '🧑‍🎨', level: 2 },
        { word: 'Firefighter', zh: '消防员', emoji: '🧑‍🚒', level: 3 },
        { word: 'Pilot', zh: '飞行员', emoji: '🧑‍✈️', level: 3 }
      ]
    },
    {
      id: 'music',
      name: '乐器音乐',
      icon: '🎵',
      items: [
        { word: 'Drum', zh: '鼓', emoji: '🥁', level: 1 },
        { word: 'Bell', zh: '铃铛', emoji: '🔔', level: 1 },
        { word: 'Song', zh: '歌曲', emoji: '🎶', level: 1 },
        { word: 'Music', zh: '音乐', emoji: '🎵', level: 2 },
        { word: 'Piano', zh: '钢琴', emoji: '🎹', level: 2 },
        { word: 'Guitar', zh: '吉他', emoji: '🎸', level: 2 },
        { word: 'Microphone', zh: '麦克风', emoji: '🎤', level: 2 },
        { word: 'Violin', zh: '小提琴', emoji: '🎻', level: 2 },
        { word: 'Saxophone', zh: '萨克斯', emoji: '🎷', level: 3 }
      ]
    },
    {
      id: 'space',
      name: '太空',
      icon: '🚀',
      items: [
        { word: 'Rocket', zh: '火箭', emoji: '🚀', level: 1 },
        { word: 'Planet', zh: '行星', emoji: '🪐', level: 2 },
        { word: 'Earth', zh: '地球', emoji: '🌍', level: 2 },
        { word: 'Alien', zh: '外星人', emoji: '👽', level: 2 },
        { word: 'Astronaut', zh: '宇航员', emoji: '🧑‍🚀', level: 2 },
        { word: 'Telescope', zh: '望远镜', emoji: '🔭', level: 2 },
        { word: 'Satellite', zh: '卫星', emoji: '🛰️', level: 3 }
      ]
    }
  ];

  // 合并进现有词库（CATEGORIES 在 app.js 中是全局词法常量，本文件须在其后加载）。
  if (typeof CATEGORIES !== 'undefined' && Array.isArray(CATEGORIES)) {
    Object.keys(EXTRA_ITEMS).forEach((catId) => {
      const cat = CATEGORIES.find((c) => c.id === catId);
      if (!cat || !Array.isArray(cat.items)) return;
      EXTRA_ITEMS[catId].forEach((item) => {
        const exists = cat.items.some((x) => String(x.word).toLowerCase() === item.word.toLowerCase());
        if (!exists) cat.items.push(item);
      });
    });

    NEW_CATEGORIES.forEach((cat) => {
      if (!CATEGORIES.some((c) => c.id === cat.id)) CATEGORIES.push(cat);
    });
  }

  // 与 books-l1.js 的 window.SunnyL1Books 保持一致，方便家长端/调试读取。
  window.SunnyExtraWords = {
    extraItems: EXTRA_ITEMS,
    newCategories: NEW_CATEGORIES
  };
})();
/* CONTENT-WORDS END */
