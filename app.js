// Sunny Kids 英语乐园 (4-6岁)

const ALPHABET = [
  { letter: 'A', lower: 'a', word: 'Apple', zh: '苹果', emoji: '🍎', phonics: '/æ/', color: '#ef5350' },
  { letter: 'B', lower: 'b', word: 'Bear', zh: '小熊', emoji: '🐻', phonics: '/b/', color: '#8d6e63' },
  { letter: 'C', lower: 'c', word: 'Cat', zh: '小猫', emoji: '🐱', phonics: '/k/', color: '#ff9800' },
  { letter: 'D', lower: 'd', word: 'Dog', zh: '小狗', emoji: '🐶', phonics: '/d/', color: '#5c6bc0' },
  { letter: 'E', lower: 'e', word: 'Elephant', zh: '大象', emoji: '🐘', phonics: '/ɛ/', color: '#26a69a' },
  { letter: 'F', lower: 'f', word: 'Fish', zh: '小鱼', emoji: '🐟', phonics: '/f/', color: '#29b6f6' },
  { letter: 'G', lower: 'g', word: 'Grape', zh: '葡萄', emoji: '🍇', phonics: '/g/', color: '#7e57c2' },
  { letter: 'H', lower: 'h', word: 'Hat', zh: '帽子', emoji: '👒', phonics: '/h/', color: '#ec407a' },
  { letter: 'I', lower: 'i', word: 'Ice cream', zh: '冰淇淋', emoji: '🍦', phonics: '/aɪ/', color: '#ff7043' },
  { letter: 'J', lower: 'j', word: 'Juice', zh: '果汁', emoji: '🧃', phonics: '/dʒ/', color: '#ffa726' },
  { letter: 'K', lower: 'k', word: 'Kite', zh: '风筝', emoji: '🪁', phonics: '/k/', color: '#42a5f5' },
  { letter: 'L', lower: 'l', word: 'Lion', zh: '狮子', emoji: '🦁', phonics: '/l/', color: '#f9a825' },
  { letter: 'M', lower: 'm', word: 'Monkey', zh: '猴子', emoji: '🐵', phonics: '/m/', color: '#a1887f' },
  { letter: 'N', lower: 'n', word: 'Nose', zh: '鼻子', emoji: '👃', phonics: '/n/', color: '#f06292' },
  { letter: 'O', lower: 'o', word: 'Orange', zh: '橙子', emoji: '🍊', phonics: '/ɒ/', color: '#fb8c00' },
  { letter: 'P', lower: 'p', word: 'Panda', zh: '熊猫', emoji: '🐼', phonics: '/p/', color: '#455a64' },
  { letter: 'Q', lower: 'q', word: 'Queen', zh: '女王', emoji: '👑', phonics: '/kw/', color: '#ab47bc' },
  { letter: 'R', lower: 'r', word: 'Rabbit', zh: '兔子', emoji: '🐰', phonics: '/r/', color: '#ec407a' },
  { letter: 'S', lower: 's', word: 'Sun', zh: '太阳', emoji: '☀️', phonics: '/s/', color: '#fbc02d' },
  { letter: 'T', lower: 't', word: 'Tiger', zh: '老虎', emoji: '🐯', phonics: '/t/', color: '#f57c00' },
  { letter: 'U', lower: 'u', word: 'Umbrella', zh: '雨伞', emoji: '☂️', phonics: '/ʌ/', color: '#7e57c2' },
  { letter: 'V', lower: 'v', word: 'Van', zh: '小货车', emoji: '🚐', phonics: '/v/', color: '#26c6da' },
  { letter: 'W', lower: 'w', word: 'Watermelon', zh: '西瓜', emoji: '🍉', phonics: '/w/', color: '#43a047' },
  { letter: 'X', lower: 'x', word: 'Xylophone', zh: '木琴', emoji: '🎵', phonics: '/z/', color: '#5e35b1' },
  { letter: 'Y', lower: 'y', word: 'Yo-yo', zh: '悠悠球', emoji: '🪀', phonics: '/j/', color: '#e53935' },
  { letter: 'Z', lower: 'z', word: 'Zebra', zh: '斑马', emoji: '🦓', phonics: '/z/', color: '#37474f' }
];

const CATEGORIES = [
  {
    id: 'animals',
    name: '动物',
    icon: '🐾',
    items: [
      { word: 'Cat', zh: '小猫', emoji: '🐱' },
      { word: 'Dog', zh: '小狗', emoji: '🐶' },
      { word: 'Rabbit', zh: '兔子', emoji: '🐰' },
      { word: 'Panda', zh: '熊猫', emoji: '🐼' },
      { word: 'Lion', zh: '狮子', emoji: '🦁' },
      { word: 'Duck', zh: '鸭子', emoji: '🦆' },
      { word: 'Frog', zh: '青蛙', emoji: '🐸' },
      { word: 'Bird', zh: '小鸟', emoji: '🐦' }
    ]
  },
  {
    id: 'fruits',
    name: '水果',
    icon: '🍓',
    items: [
      { word: 'Apple', zh: '苹果', emoji: '🍎' },
      { word: 'Banana', zh: '香蕉', emoji: '🍌' },
      { word: 'Orange', zh: '橙子', emoji: '🍊' },
      { word: 'Strawberry', zh: '草莓', emoji: '🍓' },
      { word: 'Grape', zh: '葡萄', emoji: '🍇' },
      { word: 'Watermelon', zh: '西瓜', emoji: '🍉' },
      { word: 'Peach', zh: '桃子', emoji: '🍑' },
      { word: 'Cherry', zh: '樱桃', emoji: '🍒' }
    ]
  },
  {
    id: 'colors',
    name: '颜色',
    icon: '🎨',
    items: [
      { word: 'Red', zh: '红色', colorHex: '#ef4444', emoji: '❤️' },
      { word: 'Blue', zh: '蓝色', colorHex: '#3b82f6', emoji: '💙' },
      { word: 'Yellow', zh: '黄色', colorHex: '#facc15', emoji: '💛' },
      { word: 'Green', zh: '绿色', colorHex: '#22c55e', emoji: '💚' },
      { word: 'Orange', zh: '橙色', colorHex: '#f97316', emoji: '🧡' },
      { word: 'Purple', zh: '紫色', colorHex: '#a855f7', emoji: '💜' },
      { word: 'Pink', zh: '粉色', colorHex: '#ec4899', emoji: '💗' },
      { word: 'Black', zh: '黑色', colorHex: '#1f2937', emoji: '🖤' }
    ]
  },
  {
    id: 'numbers',
    name: '数字',
    icon: '🔢',
    items: [
      { word: 'One', zh: '一', emoji: '1️⃣' },
      { word: 'Two', zh: '二', emoji: '2️⃣' },
      { word: 'Three', zh: '三', emoji: '3️⃣' },
      { word: 'Four', zh: '四', emoji: '4️⃣' },
      { word: 'Five', zh: '五', emoji: '5️⃣' },
      { word: 'Six', zh: '六', emoji: '6️⃣' },
      { word: 'Seven', zh: '七', emoji: '7️⃣' },
      { word: 'Eight', zh: '八', emoji: '8️⃣' },
      { word: 'Nine', zh: '九', emoji: '9️⃣' },
      { word: 'Ten', zh: '十', emoji: '🔟' }
    ]
  },
  {
    id: 'school',
    name: '文具校园',
    icon: '🎒',
    items: [
      { word: 'Book', zh: '书本', emoji: '📘' },
      { word: 'Pencil', zh: '铅笔', emoji: '✏️' },
      { word: 'Ruler', zh: '尺子', emoji: '📏' },
      { word: 'Bag', zh: '书包', emoji: '🎒' },
      { word: 'Desk', zh: '书桌', emoji: '🪑' },
      { word: 'Clock', zh: '时钟', emoji: '⏰' },
      { word: 'School', zh: '学校', emoji: '🏫' },
      { word: 'Teacher', zh: '老师', emoji: '🧑‍🏫' }
    ]
  },
  {
    id: 'actions',
    name: '日常动作',
    icon: '🏃',
    items: [
      { word: 'Run', zh: '跑步', emoji: '🏃' },
      { word: 'Jump', zh: '跳高', emoji: '🦘' },
      { word: 'Read', zh: '阅读', emoji: '📖' },
      { word: 'Write', zh: '写字', emoji: '✍️' },
      { word: 'Sing', zh: '唱歌', emoji: '🎤' },
      { word: 'Dance', zh: '跳舞', emoji: '💃' },
      { word: 'Swim', zh: '游泳', emoji: '🏊' },
      { word: 'Sleep', zh: '睡觉', emoji: '😴' }
    ]
  }
];

const SPELLING_WORDS = {
  easy: [
    { word: 'cat', zh: '小猫', emoji: '🐱' },
    { word: 'dog', zh: '小狗', emoji: '🐶' },
    { word: 'sun', zh: '太阳', emoji: '☀️' },
    { word: 'hat', zh: '帽子', emoji: '👒' },
    { word: 'bag', zh: '书包', emoji: '🎒' },
    { word: 'book', zh: '书本', emoji: '📘' },
    { word: 'fish', zh: '小鱼', emoji: '🐟' },
    { word: 'bird', zh: '小鸟', emoji: '🐦' },
    { word: 'duck', zh: '鸭子', emoji: '🦆' },
    { word: 'frog', zh: '青蛙', emoji: '🐸' },
    { word: 'lion', zh: '狮子', emoji: '🦁' },
    { word: 'swim', zh: '游泳', emoji: '🏊' }
  ],
  hard: [
    { word: 'apple', zh: '苹果', emoji: '🍎' },
    { word: 'panda', zh: '熊猫', emoji: '🐼' },
    { word: 'tiger', zh: '老虎', emoji: '🐯' },
    { word: 'grape', zh: '葡萄', emoji: '🍇' },
    { word: 'peach', zh: '桃子', emoji: '🍑' },
    { word: 'ruler', zh: '尺子', emoji: '📏' },
    { word: 'clock', zh: '时钟', emoji: '⏰' },
    { word: 'dance', zh: '跳舞', emoji: '💃' },
    { word: 'sleep', zh: '睡觉', emoji: '😴' },
    { word: 'rabbit', zh: '兔子', emoji: '🐰' },
    { word: 'pencil', zh: '铅笔', emoji: '✏️' },
    { word: 'banana', zh: '香蕉', emoji: '🍌' },
    { word: 'school', zh: '学校', emoji: '🏫' }
  ]
};

const SENTENCES = [
  { tag: '喜好表达', emoji: '🍎', zh: '我喜欢红苹果。', text: 'I like red apples.' },
  { tag: '介绍事物', emoji: '🐱', zh: '这是一只开心的小猫。', text: 'This is a happy cat.' },
  { tag: '日常问候', emoji: '👋', zh: '你今天好吗？', text: 'How are you today?' },
  { tag: '数量表达', emoji: '🐦', zh: '有三只小鸟。', text: 'There are three birds.' },
  { tag: '能力表达', emoji: '🏊', zh: '我会游泳。', text: 'I can swim fast.' },
  { tag: '校园生活', emoji: '📘', zh: '打开你的书本。', text: 'Open your book please.' },
  { tag: '颜色描述', emoji: '☀️', zh: '太阳是黄色的。', text: 'The sun is yellow.' },
  { tag: '日常动作', emoji: '📖', zh: '我们每天都阅读。', text: 'We read every day.' },
  { tag: '动物特征', emoji: '🐘', zh: '大象非常大。', text: 'The elephant is very big.' },
  { tag: '礼貌用语', emoji: '🙏', zh: '非常感谢你。', text: 'Thank you very much.' }
];

// Picture Book Sets (10 themes x 10 words = 100 simple pages!)
const BOOK_SETS = [
  {
    id: 'zoo',
    name: '动物园',
    icon: '🦁',
    pages: [
      { word: 'cat', scene: '🐱 🧶 🏠', bg: 'linear-gradient(145deg,#ffe9b8,#ffd1dc)', text: 'I see a cat.', zh: '我看见一只小猫。' },
      { word: 'dog', scene: '🐶 🦴 🌿', bg: 'linear-gradient(145deg,#d8f3dc,#b7e4c7)', text: 'It is a dog.', zh: '这是一只小狗。' },
      { word: 'bird', scene: '🐦 🌳 🎵', bg: 'linear-gradient(145deg,#caf0f8,#ade8f4)', text: 'Look at the bird.', zh: '看那只小鸟。' },
      { word: 'fish', scene: '🐟 🫧 🌊', bg: 'linear-gradient(145deg,#bde0fe,#a2d2ff)', text: 'I like the fish.', zh: '我喜欢小鱼。' },
      { word: 'rabbit', scene: '🐰 🥕 🌸', bg: 'linear-gradient(145deg,#fde2e4,#fad2e1)', text: 'The rabbit is white.', zh: '小兔子是白色的。' },
      { word: 'panda', scene: '🐼 🎋 ⛰️', bg: 'linear-gradient(145deg,#e2ece9,#d8e2dc)', text: 'I love the panda.', zh: '我爱大熊猫。' },
      { word: 'lion', scene: '🦁 ☀️ 🌾', bg: 'linear-gradient(145deg,#fff3b0,#ffda85)', text: 'This is a lion.', zh: '这是一只狮子。' },
      { word: 'bear', scene: '🐻 🍯 🌲', bg: 'linear-gradient(145deg,#ffe5b4,#f8d49a)', text: 'A big brown bear.', zh: '一只棕色大熊。' },
      { word: 'duck', scene: '🦆 💧 🌼', bg: 'linear-gradient(145deg,#fefae0,#e9edc9)', text: 'The duck can swim.', zh: '小鸭子会游泳。' },
      { word: 'frog', scene: '🐸 🪷 💧', bg: 'linear-gradient(145deg,#d8f3dc,#95d5b2)', text: 'The frog can jump.', zh: '小青蛙会跳。' }
    ]
  },
  {
    id: 'fruits',
    name: '香甜水果',
    icon: '🍎',
    pages: [
      { word: 'apple', scene: '🍎 🌳 ✨', bg: 'linear-gradient(145deg,#ffd6d6,#ffe8cc)', text: 'I like red apples.', zh: '我喜欢红苹果。' },
      { word: 'banana', scene: '🍌 ☀️ 😋', bg: 'linear-gradient(145deg,#fff3b0,#fefae0)', text: 'A yellow banana.', zh: '一根黄香蕉。' },
      { word: 'orange', scene: '🍊 🍃 ✨', bg: 'linear-gradient(145deg,#ffe0b2,#ffcc80)', text: 'I eat an orange.', zh: '我吃一个橙子。' },
      { word: 'grape', scene: '🍇 💜 🍃', bg: 'linear-gradient(145deg,#e9d8fd,#d6bcfa)', text: 'Sweet purple grapes.', zh: '甜甜的紫葡萄。' },
      { word: 'pear', scene: '🍐 🌿 💛', bg: 'linear-gradient(145deg,#ecfccb,#d9f99d)', text: 'This is a pear.', zh: '这是一个梨子。' },
      { word: 'peach', scene: '🍑 🌸 💕', bg: 'linear-gradient(145deg,#ffe5ec,#ffc2d1)', text: 'I like sweet peach.', zh: '我喜欢甜桃子。' },
      { word: 'cherry', scene: '🍒 ✨ ❤️', bg: 'linear-gradient(145deg,#ffd6e0,#ffb3c6)', text: 'Little red cherry.', zh: '小小红樱桃。' },
      { word: 'lemon', scene: '🍋 ☀️ 💧', bg: 'linear-gradient(145deg,#fef9c3,#fde047)', text: 'It is a lemon.', zh: '这是一个柠檬。' },
      { word: 'mango', scene: '🥭 🌴 ☀️', bg: 'linear-gradient(145deg,#ffedd5,#fdba74)', text: 'I love sweet mango.', zh: '我爱甜芒果。' },
      { word: 'melon', scene: '🍉 🌿 ☀️', bg: 'linear-gradient(145deg,#dcfce7,#fecaca)', text: 'Big green melon.', zh: '大大的西瓜。' }
    ]
  },
  {
    id: 'food',
    name: '美味食物',
    icon: '🍰',
    pages: [
      { word: 'milk', scene: '🥛 🍪 🌞', bg: 'linear-gradient(145deg,#e0f2fe,#f8fafc)', text: 'I drink milk.', zh: '我喝牛奶。' },
      { word: 'bread', scene: '🍞 🧈 😋', bg: 'linear-gradient(145deg,#fae1dd,#fcd5ce)', text: 'I eat bread.', zh: '我吃面包。' },
      { word: 'egg', scene: '🥚 🍳 ☀️', bg: 'linear-gradient(145deg,#fff8db,#ffecb3)', text: 'It is an egg.', zh: '这是一个鸡蛋。' },
      { word: 'cake', scene: '🎂 🍓 🎉', bg: 'linear-gradient(145deg,#ffe5ec,#ffc2d1)', text: 'I like cake.', zh: '我喜欢蛋糕。' },
      { word: 'rice', scene: '🍚 🥢 😊', bg: 'linear-gradient(145deg,#f8fafc,#e2e8f0)', text: 'Warm white rice.', zh: '热乎乎的白米饭。' },
      { word: 'soup', scene: '🥣 🥕 ✨', bg: 'linear-gradient(145deg,#ffedd5,#fed7aa)', text: 'Hot yummy soup.', zh: '热乎乎的好喝汤。' },
      { word: 'cookie', scene: '🍪 ⭐ 😋', bg: 'linear-gradient(145deg,#fef3c7,#fde68a)', text: 'A sweet cookie.', zh: '一块甜饼干。' },
      { word: 'juice', scene: '🧃 🍊 😄', bg: 'linear-gradient(145deg,#ffe8cc,#ffd8a8)', text: 'I like juice.', zh: '我喜欢果汁。' },
      { word: 'water', scene: '💧 🥤 🌿', bg: 'linear-gradient(145deg,#caf0f8,#dff5ff)', text: 'Drink some water.', zh: '喝一点水。' },
      { word: 'tea', scene: '🍵 🌿 ☁️', bg: 'linear-gradient(145deg,#dcfce7,#bbf7d0)', text: 'A cup of tea.', zh: '一杯茶。' }
    ]
  },
  {
    id: 'colors',
    name: '可爱颜色',
    icon: '🎨',
    pages: [
      { word: 'red', scene: '❤️ 🍎 🌹', bg: 'linear-gradient(145deg,#fee2e2,#fca5a5)', text: 'It is red.', zh: '它是红色的。' },
      { word: 'blue', scene: '💙 🐳 ☁️', bg: 'linear-gradient(145deg,#dbeafe,#93c5fd)', text: 'It is blue.', zh: '它是蓝色的。' },
      { word: 'yellow', scene: '💛 ☀️ 🌼', bg: 'linear-gradient(145deg,#fef9c3,#fde047)', text: 'It is yellow.', zh: '它是黄色的。' },
      { word: 'green', scene: '💚 🐸 🌿', bg: 'linear-gradient(145deg,#dcfce7,#86efac)', text: 'It is green.', zh: '它是绿色的。' },
      { word: 'pink', scene: '💗 🌸 🎀', bg: 'linear-gradient(145deg,#fce7f3,#f9a8d4)', text: 'I like pink.', zh: '我喜欢粉色。' },
      { word: 'purple', scene: '💜 🍇 🦄', bg: 'linear-gradient(145deg,#f3e8ff,#d8b4fe)', text: 'I like purple.', zh: '我喜欢紫色。' },
      { word: 'orange', scene: '🧡 🍊 🦊', bg: 'linear-gradient(145deg,#ffedd5,#fdba74)', text: 'It is orange.', zh: '它是橙色的。' },
      { word: 'white', scene: '🤍 🐑 ☁️', bg: 'linear-gradient(145deg,#f8fafc,#e2e8f0)', text: 'It is white.', zh: '它是白色的。' },
      { word: 'black', scene: '🖤 🐈‍⬛ 🎩', bg: 'linear-gradient(145deg,#e2e8f0,#cbd5e1)', text: 'It is black.', zh: '它是黑色的。' },
      { word: 'brown', scene: '🤎 🐻 🍪', bg: 'linear-gradient(145deg,#efebe9,#d7ccc8)', text: 'It is brown.', zh: '它是棕色的。' }
    ]
  },
  {
    id: 'numbers',
    name: '快乐数字',
    icon: '🔢',
    pages: [
      { word: 'one', scene: '1️⃣ 🌞 ✨', bg: 'linear-gradient(145deg,#fef9c3,#fde68a)', text: 'I see one sun.', zh: '我看见一个太阳。' },
      { word: 'two', scene: '2️⃣ 🐰 🐰', bg: 'linear-gradient(145deg,#fce7f3,#fbcfe8)', text: 'I see two rabbits.', zh: '我看见两只兔子。' },
      { word: 'three', scene: '3️⃣ 🐦 🌳', bg: 'linear-gradient(145deg,#e0f2fe,#bae6fd)', text: 'I see three birds.', zh: '我看见三只小鸟。' },
      { word: 'four', scene: '4️⃣ 🍎 🧺', bg: 'linear-gradient(145deg,#fee2e2,#fecaca)', text: 'I have four apples.', zh: '我有四个苹果。' },
      { word: 'five', scene: '5️⃣ ⭐ 🌙', bg: 'linear-gradient(145deg,#fef3c7,#fcd34d)', text: 'I see five stars.', zh: '我看见五颗星星。' },
      { word: 'six', scene: '6️⃣ 🐟 🌊', bg: 'linear-gradient(145deg,#cffafe,#a5f3fc)', text: 'I see six fish.', zh: '我看见六条鱼。' },
      { word: 'seven', scene: '7️⃣ 🌈 ☁️', bg: 'linear-gradient(145deg,#e0e7ff,#ddd6fe)', text: 'Seven bright colors.', zh: '七种明亮的颜色。' },
      { word: 'eight', scene: '8️⃣ 🎈 🎉', bg: 'linear-gradient(145deg,#ffedd5,#fed7aa)', text: 'Eight red balloons.', zh: '八个红气球。' },
      { word: 'nine', scene: '9️⃣ 🌸 🌿', bg: 'linear-gradient(145deg,#fce7f3,#f9a8d4)', text: 'Nine pink flowers.', zh: '九朵粉花。' },
      { word: 'ten', scene: '🔟 👏 😄', bg: 'linear-gradient(145deg,#dcfce7,#86efac)', text: 'I count to ten.', zh: '我数到十。' }
    ]
  },
  {
    id: 'nature',
    name: '自然与天',
    icon: '🌞',
    pages: [
      { word: 'sun', scene: '🌞 ☁️ 🌻', bg: 'linear-gradient(145deg,#fff3b0,#ffd166)', text: 'The sun is hot.', zh: '太阳很温暖。' },
      { word: 'moon', scene: '🌙 ⭐ 🌌', bg: 'linear-gradient(145deg,#e0e7ff,#c7d2fe)', text: 'I see the moon.', zh: '我看见月亮。' },
      { word: 'star', scene: '⭐ ✨ 🌙', bg: 'linear-gradient(145deg,#fef9c3,#fde047)', text: 'A bright little star.', zh: '一颗亮亮的小星星。' },
      { word: 'cloud', scene: '☁️ 🌤️ 💙', bg: 'linear-gradient(145deg,#e0f2fe,#bae6fd)', text: 'A soft white cloud.', zh: '一朵软软的白云。' },
      { word: 'rain', scene: '🌧️ ☂️ 💧', bg: 'linear-gradient(145deg,#cffafe,#bae6fd)', text: 'I like the rain.', zh: '我喜欢下雨。' },
      { word: 'tree', scene: '🌳 🐦 🌿', bg: 'linear-gradient(145deg,#dcfce7,#86efac)', text: 'A tall green tree.', zh: '一棵高高的大树。' },
      { word: 'flower', scene: '🌸 🦋 🌿', bg: 'linear-gradient(145deg,#fce7f3,#fbcfe8)', text: 'A pretty flower.', zh: '一朵漂亮的花。' },
      { word: 'park', scene: '🌳 🛝 🌼', bg: 'linear-gradient(145deg,#d8f3dc,#b7e4c7)', text: 'Let us go to park.', zh: '我们去公园吧。' },
      { word: 'home', scene: '🏡 ❤️ 🌇', bg: 'linear-gradient(145deg,#ffedd5,#fed7aa)', text: 'I love my home.', zh: '我爱我的家。' },
      { word: 'sleep', scene: '🌙 🛏️ 😴', bg: 'linear-gradient(145deg,#e0e7ff,#ddd6fe)', text: 'Time to sleep now.', zh: '现在去睡觉啦。' }
    ]
  },
  {
    id: 'school',
    name: '校园文具',
    icon: '🎒',
    pages: [
      { word: 'book', scene: '📘 👓 ✨', bg: 'linear-gradient(145deg,#dbeafe,#bfdbfe)', text: 'Open your book.', zh: '打开你的书。' },
      { word: 'pen', scene: '🖊️ 📝 ✨', bg: 'linear-gradient(145deg,#e0e7ff,#c7d2fe)', text: 'It is a pen.', zh: '这是一支钢笔。' },
      { word: 'pencil', scene: '✏️ 📝 🎨', bg: 'linear-gradient(145deg,#fef3c7,#fde68a)', text: 'I have a pencil.', zh: '我有一支铅笔。' },
      { word: 'bag', scene: '🎒 📚 ⭐', bg: 'linear-gradient(145deg,#ffe5d9,#ffcad4)', text: 'This is my bag.', zh: '这是我的书包。' },
      { word: 'desk', scene: '🪑 📚 ✏️', bg: 'linear-gradient(145deg,#f5ebe0,#e3d5ca)', text: 'Clean your desk.', zh: '整理你的书桌。' },
      { word: 'chair', scene: '🪑 🏫 😊', bg: 'linear-gradient(145deg,#e0f2fe,#dbeafe)', text: 'Sit on the chair.', zh: '坐在椅子上。' },
      { word: 'ruler', scene: '📏 📐 ✏️', bg: 'linear-gradient(145deg,#fef9c3,#fde68a)', text: 'A long ruler.', zh: '一把长尺子。' },
      { word: 'paper', scene: '📄 🎨 ✨', bg: 'linear-gradient(145deg,#f8fafc,#e2e8f0)', text: 'Draw on the paper.', zh: '在纸上画画。' },
      { word: 'clock', scene: '⏰ ☀️ 🏫', bg: 'linear-gradient(145deg,#fee2e2,#fecaca)', text: 'Look at the clock.', zh: '看一看时钟。' },
      { word: 'school', scene: '🏫 👧 👦', bg: 'linear-gradient(145deg,#d8f3dc,#e0f2fe)', text: 'I like my school.', zh: '我喜欢我的学校。' }
    ]
  },
  {
    id: 'vehicles',
    name: '交通工具',
    icon: '🚗',
    pages: [
      { word: 'car', scene: '🚗 🛣️ ☀️', bg: 'linear-gradient(145deg,#fee2e2,#fecaca)', text: 'A fast red car.', zh: '一辆快快的红车。' },
      { word: 'bus', scene: '🚌 🏫 😊', bg: 'linear-gradient(145deg,#fef9c3,#fde047)', text: 'Take the yellow bus.', zh: '坐黄色校车。' },
      { word: 'bike', scene: '🚲 🌳 😄', bg: 'linear-gradient(145deg,#cffafe,#bae6fd)', text: 'I ride my bike.', zh: '我骑我的自行车。' },
      { word: 'train', scene: '🚂 🚃 ⛰️', bg: 'linear-gradient(145deg,#e0f2fe,#c7d2fe)', text: 'The train goes fast.', zh: '火车开得很快。' },
      { word: 'plane', scene: '✈️ ☁️ 💙', bg: 'linear-gradient(145deg,#dbeafe,#93c5fd)', text: 'The plane can fly.', zh: '飞机会飞。' },
      { word: 'boat', scene: '⛵ 🌊 ☀️', bg: 'linear-gradient(145deg,#caf0f8,#90e0ef)', text: 'A little white boat.', zh: '一艘白色小船。' },
      { word: 'ship', scene: '🚢 🌊 ☁️', bg: 'linear-gradient(145deg,#bde0fe,#a2d2ff)', text: 'A big blue ship.', zh: '一艘蓝色大轮船。' },
      { word: 'truck', scene: '🚚 📦 🛣️', bg: 'linear-gradient(145deg,#ffedd5,#fdba74)', text: 'A big strong truck.', zh: '一辆结实的大卡车。' },
      { word: 'taxi', scene: '🚕 🏙️ ✨', bg: 'linear-gradient(145deg,#fef3c7,#fde68a)', text: 'Here is a taxi.', zh: '来了一辆出租车。' },
      { word: 'van', scene: '🚐 🏡 🌿', bg: 'linear-gradient(145deg,#dcfce7,#bbf7d0)', text: 'We drive the van.', zh: '我们开面包车。' }
    ]
  },
  {
    id: 'body',
    name: '身体部位',
    icon: '😊',
    pages: [
      { word: 'eye', scene: '👀 ✨ 😊', bg: 'linear-gradient(145deg,#e0f2fe,#bae6fd)', text: 'Touch your eyes.', zh: '摸摸你的眼睛。' },
      { word: 'ear', scene: '👂 🎵 😊', bg: 'linear-gradient(145deg,#ffe5ec,#ffc2d1)', text: 'Touch your ears.', zh: '摸摸你的耳朵。' },
      { word: 'nose', scene: '👃 🌸 😊', bg: 'linear-gradient(145deg,#ffedd5,#fed7aa)', text: 'Touch your nose.', zh: '摸摸你的鼻子。' },
      { word: 'mouth', scene: '👄 😄 🎵', bg: 'linear-gradient(145deg,#fee2e2,#fecaca)', text: 'Open your mouth.', zh: '张开你的嘴巴。' },
      { word: 'hand', scene: '✋ 👏 ✨', bg: 'linear-gradient(145deg,#fef9c3,#fde68a)', text: 'Clap your hands.', zh: '拍拍你的小手。' },
      { word: 'foot', scene: '🦶 👟 🌿', bg: 'linear-gradient(145deg,#dcfce7,#bbf7d0)', text: 'Stamp your feet.', zh: '跺跺你的小脚。' },
      { word: 'arm', scene: '💪 😊 ✨', bg: 'linear-gradient(145deg,#e0e7ff,#c7d2fe)', text: 'Wave your arms.', zh: '挥挥你的手臂。' },
      { word: 'leg', scene: '🦵 🏃 😄', bg: 'linear-gradient(145deg,#cffafe,#a5f3fc)', text: 'Move your legs.', zh: '动动你的双腿。' },
      { word: 'head', scene: '🙆 👑 😊', bg: 'linear-gradient(145deg,#f3e8ff,#e9d5ff)', text: 'Nod your head.', zh: '点点你的头。' },
      { word: 'hair', scene: '💇 ✨ 🎀', bg: 'linear-gradient(145deg,#fce7f3,#fbcfe8)', text: 'Brush your hair.', zh: '梳梳你的头发。' }
    ]
  },
  {
    id: 'family',
    name: '幸福家庭',
    icon: '👨‍👩‍👧',
    pages: [
      { word: 'mom', scene: '👩 ❤️ 💐', bg: 'linear-gradient(145deg,#ffe5ec,#ffc2d1)', text: 'I love my mom.', zh: '我爱我的妈妈。' },
      { word: 'dad', scene: '👨 ❤️ ⭐', bg: 'linear-gradient(145deg,#dbeafe,#bfdbfe)', text: 'I love my dad.', zh: '我爱我的爸爸。' },
      { word: 'baby', scene: '👶 🍼 💕', bg: 'linear-gradient(145deg,#fef9c3,#fde68a)', text: 'The baby smiles.', zh: '小宝宝在笑。' },
      { word: 'boy', scene: '👦 ⚽ 😄', bg: 'linear-gradient(145deg,#e0f2fe,#bae6fd)', text: 'A happy boy.', zh: '一个开心的小男孩。' },
      { word: 'girl', scene: '👧 🎀 😊', bg: 'linear-gradient(145deg,#fce7f3,#f9a8d4)', text: 'A cute girl.', zh: '一个可爱的小女孩。' },
      { word: 'sister', scene: '👧 💕 🌸', bg: 'linear-gradient(145deg,#fde2e4,#fad2e1)', text: 'She is my sister.', zh: '她是我的姐妹。' },
      { word: 'brother', scene: '👦 🚲 😄', bg: 'linear-gradient(145deg,#dcfce7,#bbf7d0)', text: 'He is my brother.', zh: '他是我的兄弟。' },
      { word: 'grandma', scene: '👵 🍵 ❤️', bg: 'linear-gradient(145deg,#f3e8ff,#ddd6fe)', text: 'I hug grandma.', zh: '我抱抱奶奶/外婆。' },
      { word: 'grandpa', scene: '👴 📖 ❤️', bg: 'linear-gradient(145deg,#ffedd5,#fed7aa)', text: 'I hug grandpa.', zh: '我抱抱爷爷/外公。' },
      { word: 'friend', scene: '🤝 😄 🌈', bg: 'linear-gradient(145deg,#fef3c7,#bae6fd)', text: 'You are my friend.', zh: '你是我的好朋友。' }
    ]
  }
];

const PRAISE_WORDS = ['Great job!', 'Awesome!', 'Super star!', 'Well done!', 'You did it!'];

// App State
const state = {
  showZh: true,
  slowSpeech: true,
  stars: Number(localStorage.getItem('sunny_kids_stars') || 0),
  activeCategory: 'animals',
  currentLetterIndex: 0,
  quizMode: 'listen',
  quizAnswer: null,
  quizLocked: false,
  streak: 0,
  abcReading: false,
  spellLevel: 'easy',
  spellCurrent: null,
  spellSlots: [],
  spellBank: [],
  spellDone: 0,
  spellLocked: false,
  sentIndex: -1,
  sentCurrent: null,
  sentBank: [],
  sentPicked: [],
  sentDone: 0,
  sentLocked: false,
  bookSetId: 'zoo',
  bookPageIdx: 0,
  bookPassed: JSON.parse(localStorage.getItem('sunny_kids_book_passed') || '{}'),
  isRecording: false
};

// Audio: Web Speech + Web Audio chimes
let audioCtx = null;
function getAudioCtx() {
  if (!audioCtx) {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (AudioContext) audioCtx = new AudioContext();
  }
  return audioCtx;
}

function playTone(freq, duration = 0.14, type = 'sine', delay = 0) {
  const ctx = getAudioCtx();
  if (!ctx) return;
  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(0.18, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

function sfxPop() {
  playTone(520, 0.08, 'triangle', 0);
}

function sfxCorrect() {
  playTone(523.25, 0.14, 'triangle', 0);
  playTone(659.25, 0.14, 'triangle', 0.1);
  playTone(783.99, 0.24, 'triangle', 0.2);
}

function sfxWrong() {
  playTone(280, 0.16, 'sine', 0);
  playTone(220, 0.22, 'sine', 0.12);
}

function getEnglishVoice() {
  if (!('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  return (
    voices.find((v) => v.lang === 'en-US' && /female|samantha|zira|google/i.test(v.name)) ||
    voices.find((v) => v.lang === 'en-US') ||
    voices.find((v) => v.lang.startsWith('en')) ||
    null
  );
}

let speakTimer = null;
let activeUtterance = null;
let currentAudio = null;
let activeSpeakId = 0;

function stopAllSpeech() {
  activeSpeakId += 1;
  if (speakTimer) {
    clearTimeout(speakTimer);
    speakTimer = null;
  }
  if (currentAudio) {
    try {
      currentAudio.pause();
      currentAudio.src = '';
    } catch (_) {}
    currentAudio = null;
  }
  if ('speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch (_) {}
  }
}

function getTtsUrls(text) {
  const clean = String(text || '').trim();
  const norm = clean.toLowerCase();
  const localUrl = window.AUDIO_MAP && window.AUDIO_MAP[norm];
  const isSingleWord = /^[A-Za-z]+(-[A-Za-z]+)?$/.test(clean);
  const googleUrl = `https://translate.googleapis.com/translate_tts?client=gtx&ie=UTF-8&tl=en-US&q=${encodeURIComponent(clean)}`;
  const youdaoUrl = `https://dict.youdao.com/dictvoice?audio=${encodeURIComponent(clean)}&type=2`;
  const list = [];
  // Local pre-generated MP3 first (instant, works in China, iPad Safari, offline APK!)
  if (localUrl) list.push(`./${localUrl}`);
  if (isSingleWord) list.push(youdaoUrl, googleUrl);
  else list.push(googleUrl);
  return list;
}

let lastAudioError = '';
let sharedAudio = null;

function getSharedAudio() {
  if (!sharedAudio) {
    sharedAudio = new Audio();
    sharedAudio.preload = 'auto';
  }
  return sharedAudio;
}

function playAudioUrl(url, myId) {
  return new Promise((resolve, reject) => {
    if (myId !== activeSpeakId) {
      resolve('canceled');
      return;
    }
    const audio = getSharedAudio();
    try {
      audio.pause();
      audio.currentTime = 0;
    } catch (_) {}

    const isLocal = url.startsWith('./');
    if (!isLocal) audio.referrerPolicy = 'no-referrer';
    else audio.removeAttribute('referrerpolicy');

    const rate = state.slowSpeech ? 0.85 : 1.0;
    currentAudio = audio;

    let settled = false;
    const done = (ok, reason) => {
      if (settled) return;
      settled = true;
      clearTimeout(timeoutId);
      audio.onended = null;
      audio.onerror = null;
      audio.onplaying = null;
      if (currentAudio === audio) currentAudio = null;
      if (ok) {
        lastAudioError = '';
        resolve(reason || 'done');
      } else {
        lastAudioError = reason ? `${reason.name || 'Error'}: ${reason.message || reason}` : 'audio error';
        reject(reason || new Error('audio failed'));
      }
    };

    const timeoutId = setTimeout(() => {
      done(false, new Error('audio timeout'));
    }, 6500);

    audio.onplaying = () => {
      try { audio.playbackRate = rate; } catch (_) {}
    };
    audio.onended = () => done(true, 'ended');
    audio.onerror = () => {
      const code = audio.error ? audio.error.code : 'unknown';
      done(false, new Error(`media error code ${code}`));
    };

    audio.src = url;
    try { audio.playbackRate = rate; } catch (_) {}

    const p = audio.play();
    if (p && typeof p.then === 'function') {
      p.catch((err) => done(false, err));
    }
  });
}

function speakWithSystemTts(text, myId) {
  return new Promise((resolve, reject) => {
    if (myId !== activeSpeakId) {
      resolve('canceled');
      return;
    }
    if (!('speechSynthesis' in window) || typeof SpeechSynthesisUtterance === 'undefined') {
      reject(new Error('no-speech-synthesis'));
      return;
    }
    const synth = window.speechSynthesis;
    const voices = synth.getVoices ? synth.getVoices() : [];
    const voice = getEnglishVoice();
    // If browser exposes a voice list and has zero voices at all, treat as likely silent
    if (voices && voices.length === 0) {
      // Still attempt once, with a short timeout
    }

    const doSpeak = () => {
      if (myId !== activeSpeakId) {
        resolve('canceled');
        return;
      }
      try {
        if (synth.paused) synth.resume();
      } catch (_) {}

      const utter = new SpeechSynthesisUtterance(text);
      activeUtterance = utter;
      utter.lang = 'en-US';
      utter.rate = state.slowSpeech ? 0.72 : 0.95;
      utter.pitch = 1.08;
      if (voice) utter.voice = voice;

      let finished = false;
      const finish = (ok, err) => {
        if (finished) return;
        finished = true;
        clearTimeout(fallbackTimer);
        activeUtterance = null;
        if (ok) resolve('ended');
        else reject(err || new Error('tts-error'));
      };

      const maxWait = Math.max(2500, text.length * 180);
      const fallbackTimer = setTimeout(() => finish(true, null), maxWait);

      utter.onend = () => finish(true, null);
      utter.onerror = (err) => {
        if (err && (err.error === 'canceled' || err.error === 'interrupted')) {
          finish(true, null);
        } else {
          finish(false, err);
        }
      };

      synth.speak(utter);
      setTimeout(() => {
        try {
          if (synth.paused) synth.resume();
        } catch (_) {}
      }, 60);
    };

    if (synth.speaking || synth.pending) {
      synth.cancel();
      speakTimer = setTimeout(doSpeak, 60);
    } else {
      doSpeak();
    }
  });
}

async function speak(text, onEnd, options = {}) {
  const { buttonEl = null, feedbackEl = null } = options;
  const clean = String(text || '').trim();
  if (!clean) {
    if (onEnd) onEnd();
    return false;
  }

  stopAllSpeech();
  const myId = activeSpeakId;

  const resetBtn = () => {
    if (buttonEl) {
      buttonEl.classList.remove('speaking');
      if (buttonEl.dataset.origLabel) {
        buttonEl.textContent = buttonEl.dataset.origLabel;
      }
    }
  };

  if (buttonEl) {
    if (!buttonEl.dataset.origLabel) buttonEl.dataset.origLabel = buttonEl.textContent;
    buttonEl.classList.add('speaking');
    buttonEl.textContent = '🔊 朗读中...';
  }

  let played = false;
  const urls = getTtsUrls(clean);

  // 1) Try online natural MP3 audio first (works even when system TTS is silent!)
  for (const url of urls) {
    if (myId !== activeSpeakId) break;
    try {
      await playAudioUrl(url, myId);
      played = true;
      break;
    } catch (_) {
      // Try next URL / fallback
    }
  }

  // 2) Fallback to browser Web Speech API
  if (!played && myId === activeSpeakId) {
    try {
      await speakWithSystemTts(clean, myId);
      played = true;
    } catch (_) {
      played = false;
    }
  }

  if (myId === activeSpeakId) {
    resetBtn();
    if (!played && feedbackEl) {
      const hasMap = !!(window.AUDIO_MAP && Object.keys(window.AUDIO_MAP).length > 0);
      const detail = lastAudioError ? `（${lastAudioError}）` : '';
      const mapTip = hasMap ? '' : '（未加载音频索引，请强制刷新清除缓存）';
      feedbackEl.textContent = `未检测到可用声音${mapTip}${detail}`;
      feedbackEl.className = feedbackEl.classList.contains('book-detect-box')
        ? 'book-detect-box mid'
        : 'quiz-feedback try';
    }
    if (onEnd) onEnd();
  }
  return played;
}

function addStars(amount = 1) {
  state.stars += amount;
  localStorage.setItem('sunny_kids_stars', String(state.stars));
  document.getElementById('starCount').textContent = state.stars;
}

function launchConfetti() {
  const layer = document.getElementById('confettiLayer');
  const icons = ['⭐', '🎉', '✨', '🌟', '🎈', '💖'];
  for (let i = 0; i < 18; i++) {
    const el = document.createElement('span');
    el.className = 'confetti';
    el.textContent = icons[Math.floor(Math.random() * icons.length)];
    el.style.left = `${Math.random() * 100}%`;
    el.style.animationDuration = `${0.9 + Math.random() * 0.7}s`;
    el.style.fontSize = `${18 + Math.random() * 16}px`;
    layer.appendChild(el);
    setTimeout(() => el.remove(), 1700);
  }
}

// UI Init
function init() {
  document.getElementById('starCount').textContent = state.stars;

  // Top controls
  document.getElementById('toggleZhBtn').addEventListener('click', (e) => {
    state.showZh = !state.showZh;
    document.body.classList.toggle('hide-zh', !state.showZh);
    document.getElementById('zhState').textContent = state.showZh ? '开' : '关';
    e.currentTarget.classList.toggle('active', state.showZh);
    sfxPop();
  });

  document.getElementById('toggleSpeedBtn').addEventListener('click', (e) => {
    state.slowSpeech = !state.slowSpeech;
    document.getElementById('speedState').textContent = state.slowSpeech ? '慢速' : '正常';
    e.currentTarget.classList.toggle('active', !state.slowSpeech);
    sfxPop();
    speak(state.slowSpeech ? 'Slow speed' : 'Normal speed');
  });

  // Tabs
  document.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      stopAbcReading();
      sfxPop();
      const target = btn.dataset.tab;
      document.querySelectorAll('.tab-btn').forEach((b) => b.classList.toggle('active', b === btn));
      document.querySelectorAll('.panel').forEach((p) => p.classList.toggle('active', p.id === `tab-${target}`));
      if (target === 'quiz' && !state.quizAnswer) {
        generateQuestion();
      } else if (target === 'spelling' && !state.spellCurrent) {
        loadSpellingWord();
      } else if (target === 'sentence' && !state.sentCurrent) {
        loadSentence();
      } else if (target === 'book') {
        renderBookPage();
      }
    });
  });

  renderAlphabet();
  renderCategories();
  renderWords();
  initModal();
  initQuiz();
  initSpelling();
  initSentence();
  initBook();
  initTracingCanvas();
  initPwa();
}

// PWA Support (Service Worker + Install Prompt)
let deferredInstallPrompt = null;

function initPwa() {
  const installBtn = document.getElementById('installAppBtn');

  if ('serviceWorker' in navigator && (location.protocol === 'http:' || location.protocol === 'https:')) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    if (installBtn) installBtn.classList.remove('hidden');
  });

  if (installBtn) {
    installBtn.addEventListener('click', async () => {
      if (!deferredInstallPrompt) return;
      sfxPop();
      deferredInstallPrompt.prompt();
      try {
        await deferredInstallPrompt.userChoice;
      } catch (_) {}
      deferredInstallPrompt = null;
      installBtn.classList.add('hidden');
    });
  }

  window.addEventListener('appinstalled', () => {
    deferredInstallPrompt = null;
    if (installBtn) installBtn.classList.add('hidden');
  });
}

// Alphabet Section
function renderAlphabet() {
  const grid = document.getElementById('alphabetGrid');
  grid.innerHTML = '';
  ALPHABET.forEach((item, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'letter-card';
    btn.style.setProperty('--accent', item.color);
    btn.innerHTML = `
      <span class="pair">${item.letter}${item.lower}</span>
      <span class="emoji">${item.emoji}</span>
      <span class="word">${item.word}</span>
      <span class="zh zh-hint">${item.zh}</span>
    `;
    btn.addEventListener('click', () => {
      stopAbcReading();
      sfxPop();
      openLetterModal(idx);
    });
    grid.appendChild(btn);
  });

  document.getElementById('singAbcBtn').addEventListener('click', () => {
    if (state.abcReading) {
      stopAbcReading();
    } else {
      startAbcReading();
    }
  });
}

function startAbcReading() {
  state.abcReading = true;
  const btn = document.getElementById('singAbcBtn');
  btn.textContent = '⏹️ 停止朗读';
  let idx = 0;

  const step = () => {
    if (!state.abcReading || idx >= ALPHABET.length) {
      stopAbcReading();
      return;
    }
    const cards = document.querySelectorAll('.letter-card');
    cards.forEach((c) => c.classList.remove('bounce'));
    const card = cards[idx];
    if (card) {
      card.classList.add('bounce');
      card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
    const item = ALPHABET[idx];
    idx += 1;
    speak(`${item.letter}. ${item.word}`, () => {
      if (state.abcReading) setTimeout(step, 320);
    });
  };
  step();
}

function stopAbcReading() {
  state.abcReading = false;
  if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  const btn = document.getElementById('singAbcBtn');
  if (btn) btn.textContent = '🔊 依次朗读 A–Z';
}

// Words Section
function renderCategories() {
  const bar = document.getElementById('categoryBar');
  bar.innerHTML = '';
  CATEGORIES.forEach((cat) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `cat-btn ${cat.id === state.activeCategory ? 'active' : ''}`;
    btn.textContent = `${cat.icon} ${cat.name}`;
    btn.addEventListener('click', () => {
      state.activeCategory = cat.id;
      sfxPop();
      renderCategories();
      renderWords();
    });
    bar.appendChild(btn);
  });
}

function renderWords() {
  const grid = document.getElementById('wordsGrid');
  grid.innerHTML = '';
  const cat = CATEGORIES.find((c) => c.id === state.activeCategory);
  if (!cat) return;

  cat.items.forEach((item) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'word-card';
    const visual = item.colorHex
      ? `<span class="color-blob" style="background:${item.colorHex}"></span>`
      : `<span class="word-visual">${item.emoji}</span>`;
    btn.innerHTML = `
      ${visual}
      <span class="word-en">${item.word}</span>
      <span class="word-zh zh-hint">${item.zh}</span>
      <span class="speak-tag">🔊 点我发音</span>
    `;
    btn.addEventListener('click', () => {
      btn.classList.remove('bounce');
      void btn.offsetWidth;
      btn.classList.add('bounce');
      sfxPop();
      speak(item.word);
    });
    grid.appendChild(btn);
  });
}

// Modal + Letter Details
function initModal() {
  document.getElementById('closeModalBtn').addEventListener('click', closeLetterModal);
  document.getElementById('modalBackdrop').addEventListener('click', closeLetterModal);
  document.getElementById('prevLetterBtn').addEventListener('click', () => {
    const nextIdx = (state.currentLetterIndex - 1 + ALPHABET.length) % ALPHABET.length;
    openLetterModal(nextIdx);
  });
  document.getElementById('nextLetterBtn').addEventListener('click', () => {
    const nextIdx = (state.currentLetterIndex + 1) % ALPHABET.length;
    openLetterModal(nextIdx);
  });
  document.getElementById('modalSpeakLetterBtn').addEventListener('click', () => {
    const item = ALPHABET[state.currentLetterIndex];
    speak(`${item.letter}`);
  });
  document.getElementById('modalSpeakWordBtn').addEventListener('click', () => {
    const item = ALPHABET[state.currentLetterIndex];
    speak(`${item.letter} is for ${item.word}`);
  });
  document.getElementById('modalWordCard').addEventListener('click', () => {
    const item = ALPHABET[state.currentLetterIndex];
    speak(`${item.word}`);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLetterModal();
  });
}

function openLetterModal(idx) {
  state.currentLetterIndex = idx;
  const item = ALPHABET[idx];
  const title = document.getElementById('modalLetterTitle');
  title.textContent = `${item.letter}${item.lower}`;
  title.style.color = item.color;
  document.getElementById('modalEmoji').textContent = item.emoji;
  document.getElementById('modalWord').textContent = item.word;
  document.getElementById('modalPhonics').textContent = `发音提示 ${item.phonics}`;
  document.getElementById('modalZh').textContent = item.zh;
  document.getElementById('letterModal').classList.remove('hidden');

  drawTraceGuide(item.letter, item.lower);
  speak(`${item.letter}. ${item.word}`);
}

function closeLetterModal() {
  document.getElementById('letterModal').classList.add('hidden');
}

// Tracing Canvas (Touch + Mouse)
let traceCtx = null;
let isDrawing = false;

function initTracingCanvas() {
  const canvas = document.getElementById('traceCanvas');
  traceCtx = canvas.getContext('2d');

  const getPos = (e) => {
    const rect = canvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return {
      x: ((clientX - rect.left) / rect.width) * canvas.width,
      y: ((clientY - rect.top) / rect.height) * canvas.height
    };
  };

  const start = (e) => {
    e.preventDefault();
    isDrawing = true;
    const pos = getPos(e);
    traceCtx.beginPath();
    traceCtx.moveTo(pos.x, pos.y);
  };

  const move = (e) => {
    if (!isDrawing) return;
    e.preventDefault();
    const pos = getPos(e);
    traceCtx.lineWidth = 14;
    traceCtx.lineCap = 'round';
    traceCtx.lineJoin = 'round';
    traceCtx.strokeStyle = '#ff7a59';
    traceCtx.lineTo(pos.x, pos.y);
    traceCtx.stroke();
  };

  const end = () => {
    isDrawing = false;
  };

  canvas.addEventListener('mousedown', start);
  canvas.addEventListener('mousemove', move);
  window.addEventListener('mouseup', end);

  canvas.addEventListener('touchstart', start, { passive: false });
  canvas.addEventListener('touchmove', move, { passive: false });
  window.addEventListener('touchend', end);

  document.getElementById('clearTraceBtn').addEventListener('click', () => {
    sfxPop();
    const item = ALPHABET[state.currentLetterIndex];
    drawTraceGuide(item.letter, item.lower);
  });

  document.getElementById('cheerTraceBtn').addEventListener('click', () => {
    sfxCorrect();
    addStars(1);
    launchConfetti();
    const praise = PRAISE_WORDS[Math.floor(Math.random() * PRAISE_WORDS.length)];
    speak(praise);
  });
}

function drawTraceGuide(upper, lower) {
  const canvas = document.getElementById('traceCanvas');
  if (!traceCtx) traceCtx = canvas.getContext('2d');
  traceCtx.clearRect(0, 0, canvas.width, canvas.height);

  // Subtle horizontal notebook guide lines
  traceCtx.save();
  traceCtx.strokeStyle = '#e5eef6';
  traceCtx.lineWidth = 2;
  [65, 130, 190].forEach((y) => {
    traceCtx.beginPath();
    traceCtx.setLineDash([6, 6]);
    traceCtx.moveTo(16, y);
    traceCtx.lineTo(canvas.width - 16, y);
    traceCtx.stroke();
  });

  // Big dotted letters
  traceCtx.font = '900 132px "Fredoka", "Arial Rounded MT Bold", sans-serif';
  traceCtx.textAlign = 'center';
  traceCtx.textBaseline = 'middle';
  traceCtx.fillStyle = '#edf2f7';
  traceCtx.fillText(`${upper}${lower}`, canvas.width / 2, 132);

  traceCtx.lineWidth = 3;
  traceCtx.setLineDash([8, 8]);
  traceCtx.strokeStyle = '#94a3b8';
  traceCtx.strokeText(`${upper}${lower}`, canvas.width / 2, 132);
  traceCtx.restore();
}

// Quiz Mini-Games
function initQuiz() {
  document.querySelectorAll('.mode-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.quizMode = btn.dataset.mode;
      document.querySelectorAll('.mode-btn').forEach((b) => b.classList.toggle('active', b === btn));
      sfxPop();
      generateQuestion();
    });
  });

  document.getElementById('quizSpeakBtn').addEventListener('click', () => {
    if (!state.quizAnswer) return;
    if (state.quizMode === 'listen') {
      speak(state.quizAnswer.word);
    } else {
      speak(`${state.quizAnswer.word}`);
    }
  });

  document.getElementById('nextQuestionBtn').addEventListener('click', () => {
    sfxPop();
    generateQuestion();
  });
}

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function getAllWordItems() {
  const list = [];
  CATEGORIES.forEach((cat) => {
    if (cat.id !== 'colors') {
      cat.items.forEach((it) => list.push(it));
    }
  });
  return list;
}

function generateQuestion() {
  state.quizLocked = false;
  const feedback = document.getElementById('quizFeedback');
  feedback.textContent = '';
  feedback.className = 'quiz-feedback';

  const optionsEl = document.getElementById('quizOptions');
  optionsEl.innerHTML = '';

  const pictureBox = document.getElementById('quizWordPicture');
  const promptText = document.getElementById('quizPromptText');
  const speakLabel = document.getElementById('quizSpeakLabel');

  if (state.quizMode === 'listen') {
    const pool = getAllWordItems();
    const answer = pool[Math.floor(Math.random() * pool.length)];
    const distractors = shuffle(pool.filter((x) => x.word !== answer.word)).slice(0, 3);
    const choices = shuffle([answer, ...distractors]);

    state.quizAnswer = answer;
    pictureBox.classList.add('hidden');
    promptText.textContent = '听一听，是哪一个呢？';
    speakLabel.textContent = '听声音';

    choices.forEach((item) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'quiz-option';
      btn.innerHTML = `
        <span class="opt-emoji">${item.emoji}</span>
        <span class="opt-label zh-hint">${item.zh}</span>
      `;
      btn.addEventListener('click', () => handleAnswer(btn, item.word === answer.word, answer.word));
      optionsEl.appendChild(btn);
    });

    setTimeout(() => speak(answer.word), 220);
  } else {
    const answer = ALPHABET[Math.floor(Math.random() * ALPHABET.length)];
    const distractors = shuffle(ALPHABET.filter((x) => x.letter !== answer.letter)).slice(0, 3);
    const choices = shuffle([answer, ...distractors]);

    state.quizAnswer = answer;
    pictureBox.classList.remove('hidden');
    pictureBox.innerHTML = `
      <span class="pic-emoji">${answer.emoji}</span>
      <span class="pic-hint">${answer.word.replace(/^./, '_')}</span>
      <span class="zh-hint" style="color:#64748b;font-weight:700">${answer.zh}</span>
    `;
    promptText.textContent = '这个单词是以哪个字母开头的？';
    speakLabel.textContent = '读单词';

    choices.forEach((item) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'quiz-option';
      btn.innerHTML = `
        <span class="opt-letter" style="color:${item.color}">${item.letter}${item.lower}</span>
      `;
      btn.addEventListener('click', () =>
        handleAnswer(btn, item.letter === answer.letter, `${answer.letter} for ${answer.word}`)
      );
      optionsEl.appendChild(btn);
    });

    setTimeout(() => speak(answer.word), 220);
  }
}

function handleAnswer(btn, isRight, praiseWord) {
  if (state.quizLocked) return;
  const feedback = document.getElementById('quizFeedback');

  if (isRight) {
    state.quizLocked = true;
    state.streak += 1;
    btn.classList.add('correct');
    sfxCorrect();
    addStars(1);
    launchConfetti();
    document.getElementById('quizStreak').textContent = `连对: ${state.streak}`;
    const praise = PRAISE_WORDS[Math.floor(Math.random() * PRAISE_WORDS.length)];
    feedback.textContent = `🌟 ${praise} +1 星星`;
    feedback.className = 'quiz-feedback good';
    speak(`${praise} ${praiseWord}`);
  } else {
    state.streak = 0;
    document.getElementById('quizStreak').textContent = `连对: ${state.streak}`;
    btn.classList.add('wrong');
    sfxWrong();
    feedback.textContent = '再试一次哦，加油！💪';
    feedback.className = 'quiz-feedback try';
    speak('Try again');
    setTimeout(() => btn.classList.remove('wrong'), 450);
  }
}

// Spelling Builder (Grades 1-3)
function initSpelling() {
  document.querySelectorAll('.level-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.spellLevel = btn.dataset.level;
      document.querySelectorAll('.level-btn').forEach((b) => b.classList.toggle('active', b === btn));
      sfxPop();
      loadSpellingWord();
    });
  });

  document.getElementById('spellSpeakBtn').addEventListener('click', (e) => {
    sfxPop();
    if (!state.spellCurrent) loadSpellingWord();
    if (state.spellCurrent) {
      speak(state.spellCurrent.word, null, {
        buttonEl: e.currentTarget,
        feedbackEl: document.getElementById('spellFeedback')
      });
    }
  });

  document.getElementById('spellHintBtn').addEventListener('click', () => {
    if (!state.spellCurrent || state.spellLocked) return;
    const word = state.spellCurrent.word;
    const emptyIdx = state.spellSlots.findIndex((s) => !s);
    if (emptyIdx === -1) return;
    const neededChar = word[emptyIdx];
    const bankIdx = state.spellBank.findIndex((t) => !t.used && t.char === neededChar);
    if (bankIdx === -1) return;
    state.spellBank[bankIdx].used = true;
    state.spellSlots[emptyIdx] = { char: neededChar, bankIdx, hinted: true };
    sfxPop();
    renderSpellingBoard();
    checkSpellingCompletion();
  });

  document.getElementById('spellClearBtn').addEventListener('click', () => {
    if (!state.spellCurrent || state.spellLocked) return;
    state.spellSlots = Array(state.spellCurrent.word.length).fill(null);
    state.spellBank.forEach((t) => { t.used = false; });
    document.getElementById('spellFeedback').textContent = '';
    document.getElementById('spellFeedback').className = 'quiz-feedback';
    sfxPop();
    renderSpellingBoard();
  });

  document.getElementById('spellNextBtn').addEventListener('click', () => {
    sfxPop();
    loadSpellingWord();
  });
}

function loadSpellingWord() {
  const pool = SPELLING_WORDS[state.spellLevel] || SPELLING_WORDS.easy;
  const candidates = pool.length > 1 && state.spellCurrent
    ? pool.filter((item) => item.word !== state.spellCurrent.word)
    : pool;
  const current = candidates[Math.floor(Math.random() * candidates.length)];
  state.spellCurrent = current;
  state.spellLocked = false;
  state.spellSlots = Array(current.word.length).fill(null);

  // Add distractors for higher grades
  const extraCount = state.spellLevel === 'hard' ? 3 : 2;
  const alphabetChars = 'abcdefghijklmnopqrstuvwxyz';
  const extras = [];
  for (let i = 0; i < extraCount; i++) {
    extras.push(alphabetChars[Math.floor(Math.random() * alphabetChars.length)]);
  }
  state.spellBank = shuffle([...current.word.split(''), ...extras]).map((char) => ({
    char,
    used: false
  }));

  document.getElementById('spellEmoji').textContent = current.emoji;
  document.getElementById('spellZh').textContent = current.zh;
  const fb = document.getElementById('spellFeedback');
  fb.textContent = '';
  fb.className = 'quiz-feedback';

  renderSpellingBoard();
  setTimeout(() => speak(current.word), 200);
}

function renderSpellingBoard() {
  const slotsEl = document.getElementById('spellSlots');
  const bankEl = document.getElementById('spellBank');
  slotsEl.innerHTML = '';
  bankEl.innerHTML = '';

  state.spellSlots.forEach((slot, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'spell-slot';
    if (slot) {
      btn.textContent = slot.char;
      btn.classList.add(state.spellLocked ? 'correct' : slot.hinted ? 'hinted' : 'filled');
      btn.addEventListener('click', () => {
        if (state.spellLocked) return;
        state.spellBank[slot.bankIdx].used = false;
        state.spellSlots[idx] = null;
        sfxPop();
        renderSpellingBoard();
      });
    }
    slotsEl.appendChild(btn);
  });

  state.spellBank.forEach((tile, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'letter-tile';
    btn.textContent = tile.char;
    btn.disabled = tile.used || state.spellLocked;
    btn.addEventListener('click', () => {
      if (state.spellLocked || tile.used) return;
      const emptyIdx = state.spellSlots.findIndex((s) => !s);
      if (emptyIdx === -1) return;
      tile.used = true;
      state.spellSlots[emptyIdx] = { char: tile.char, bankIdx: idx, hinted: false };
      sfxPop();
      renderSpellingBoard();
      checkSpellingCompletion();
    });
    bankEl.appendChild(btn);
  });
}

function checkSpellingCompletion() {
  if (state.spellSlots.some((s) => !s)) return;
  const guess = state.spellSlots.map((s) => s.char).join('');
  const target = state.spellCurrent.word;
  const fb = document.getElementById('spellFeedback');

  if (guess === target) {
    state.spellLocked = true;
    state.spellDone += 1;
    document.getElementById('spellStreak').textContent = `完成: ${state.spellDone}`;
    sfxCorrect();
    addStars(2);
    launchConfetti();
    const praise = PRAISE_WORDS[Math.floor(Math.random() * PRAISE_WORDS.length)];
    fb.textContent = `🌟 ${praise} 拼对 "${target}"！+2 星星`;
    fb.className = 'quiz-feedback good';
    renderSpellingBoard();
    speak(`${praise} ${target}`);
  } else {
    sfxWrong();
    fb.textContent = '还差一点点，点字母可以重新调整哦！';
    fb.className = 'quiz-feedback try';
    speak('Try again');
  }
}

// Sentence Builder (Grades 1-3)
function initSentence() {
  document.getElementById('sentSpeakBtn').addEventListener('click', (e) => {
    sfxPop();
    if (!state.sentCurrent) {
      loadSentence();
      return;
    }
    speak(state.sentCurrent.text, null, {
      buttonEl: e.currentTarget,
      feedbackEl: document.getElementById('sentFeedback')
    });
  });

  document.getElementById('sentCheckBtn').addEventListener('click', () => {
    if (!state.sentCurrent || state.sentLocked) return;
    const answer = state.sentPicked.map((p) => p.word).join(' ');
    const fb = document.getElementById('sentFeedback');
    if (answer === state.sentCurrent.text) {
      state.sentLocked = true;
      state.sentDone += 1;
      document.getElementById('sentCountBadge').textContent = `已完成: ${state.sentDone}`;
      document.getElementById('sentAnswerArea').classList.add('correct');
      sfxCorrect();
      addStars(2);
      launchConfetti();
      const praise = PRAISE_WORDS[Math.floor(Math.random() * PRAISE_WORDS.length)];
      fb.textContent = `🎉 ${praise} +2 星星`;
      fb.className = 'quiz-feedback good';
      speak(`${praise} ${state.sentCurrent.text}`);
    } else if (state.sentPicked.length < state.sentBank.length) {
      sfxWrong();
      fb.textContent = '还有单词没放上去哦～';
      fb.className = 'quiz-feedback try';
    } else {
      sfxWrong();
      fb.textContent = '顺序不太对，再听一遍试试！';
      fb.className = 'quiz-feedback try';
      speak('Try again');
    }
  });

  document.getElementById('sentClearBtn').addEventListener('click', () => {
    if (!state.sentCurrent || state.sentLocked) return;
    state.sentPicked = [];
    state.sentBank.forEach((b) => { b.used = false; });
    const fb = document.getElementById('sentFeedback');
    fb.textContent = '';
    fb.className = 'quiz-feedback';
    sfxPop();
    renderSentenceBoard();
  });

  document.getElementById('sentNextBtn').addEventListener('click', () => {
    sfxPop();
    loadSentence();
  });
}

function loadSentence() {
  state.sentIndex = (state.sentIndex + 1) % SENTENCES.length;
  const current = SENTENCES[state.sentIndex];
  state.sentCurrent = current;
  state.sentLocked = false;
  state.sentPicked = [];
  state.sentBank = shuffle(current.text.split(' ')).map((word) => ({ word, used: false }));

  document.getElementById('sentEmoji').textContent = current.emoji;
  document.getElementById('sentZh').textContent = current.zh;
  document.getElementById('sentTag').textContent = current.tag;
  const area = document.getElementById('sentAnswerArea');
  area.classList.remove('correct');
  const fb = document.getElementById('sentFeedback');
  fb.textContent = '';
  fb.className = 'quiz-feedback';

  renderSentenceBoard();
  // Speak automatically when loading a sentence (user gesture may be required on first load)
  setTimeout(() => {
    const speakBtn = document.getElementById('sentSpeakBtn');
    speak(current.text, null, { buttonEl: speakBtn });
  }, 150);
}

function renderSentenceBoard() {
  const area = document.getElementById('sentAnswerArea');
  const bank = document.getElementById('sentBank');
  area.innerHTML = '';
  bank.innerHTML = '';

  if (state.sentPicked.length === 0) {
    area.innerHTML = '<span class="sent-placeholder">点下方单词块组合成句子…</span>';
  } else {
    state.sentPicked.forEach((item, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'word-tile placed';
      btn.textContent = item.word;
      btn.addEventListener('click', () => {
        if (state.sentLocked) return;
        state.sentBank[item.bankIdx].used = false;
        state.sentPicked.splice(idx, 1);
        sfxPop();
        renderSentenceBoard();
      });
      area.appendChild(btn);
    });
  }

  state.sentBank.forEach((tile, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'word-tile';
    btn.textContent = tile.word;
    btn.disabled = tile.used || state.sentLocked;
    btn.addEventListener('click', () => {
      if (state.sentLocked || tile.used) return;
      tile.used = true;
      state.sentPicked.push({ word: tile.word, bankIdx: idx });
      sfxPop();
      renderSentenceBoard();
    });
    bank.appendChild(btn);
  });
}

// Picture Book Read-Aloud (with Speech Recognition detection)
let recognition = null;

function getActiveBookSet() {
  return BOOK_SETS.find((s) => s.id === state.bookSetId) || BOOK_SETS[0];
}

function getBookKey(setId, idx) {
  return `${setId}:${idx}`;
}

function saveBookProgress() {
  localStorage.setItem('sunny_kids_book_passed', JSON.stringify(state.bookPassed));
}

function initBook() {
  const setBar = document.getElementById('bookSetBar');
  setBar.innerHTML = '';
  BOOK_SETS.forEach((set) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `cat-btn ${set.id === state.bookSetId ? 'active' : ''}`;
    btn.textContent = `${set.icon} ${set.name}`;
    btn.addEventListener('click', () => {
      stopRecording();
      state.bookSetId = set.id;
      state.bookPageIdx = 0;
      setBar.querySelectorAll('.cat-btn').forEach((b) => b.classList.toggle('active', b === btn));
      sfxPop();
      renderBookPage();
    });
    setBar.appendChild(btn);
  });

  document.getElementById('bookListenBtn').addEventListener('click', (e) => {
    stopRecording();
    sfxPop();
    const page = getActiveBookSet().pages[state.bookPageIdx];
    speak(page.text, null, {
      buttonEl: e.currentTarget,
      feedbackEl: document.getElementById('bookDetectBox')
    });
  });

  document.getElementById('bookWordBtn').addEventListener('click', (e) => {
    stopRecording();
    sfxPop();
    const page = getActiveBookSet().pages[state.bookPageIdx];
    speak(page.word, null, {
      buttonEl: e.currentTarget,
      feedbackEl: document.getElementById('bookDetectBox')
    });
  });

  document.getElementById('bookMicBtn').addEventListener('click', () => {
    if (state.isRecording) {
      stopRecording();
    } else {
      startReadAloudCheck();
    }
  });

  document.getElementById('bookSelfCheckBtn').addEventListener('click', () => {
    markBookPagePassed('self');
  });

  document.getElementById('bookPrevBtn').addEventListener('click', () => {
    stopRecording();
    const set = getActiveBookSet();
    state.bookPageIdx = (state.bookPageIdx - 1 + set.pages.length) % set.pages.length;
    sfxPop();
    renderBookPage();
  });

  document.getElementById('bookNextBtn').addEventListener('click', () => {
    stopRecording();
    const set = getActiveBookSet();
    state.bookPageIdx = (state.bookPageIdx + 1) % set.pages.length;
    sfxPop();
    renderBookPage();
  });
}

function renderBookPage() {
  const set = getActiveBookSet();
  const page = set.pages[state.bookPageIdx];
  const passedCount = set.pages.filter((_, i) => state.bookPassed[getBookKey(set.id, i)]).length;

  document.getElementById('bookSetProgress').textContent = `已通过: ${passedCount} / ${set.pages.length}`;
  document.getElementById('bookPageBadge').textContent = `${state.bookPageIdx + 1} / ${set.pages.length}`;
  document.getElementById('bookArtPanel').style.background = page.bg;
  document.getElementById('bookSceneEmojis').textContent = page.scene;
  document.getElementById('bookWordPill').textContent = `核心词：${page.word}`;

  // Highlight target word in the short sentence
  const escaped = page.word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const highlighted = page.text.replace(new RegExp(`\\b(${escaped}s?)\\b`, 'i'), '<mark>$1</mark>');
  document.getElementById('bookSentence').innerHTML = highlighted;
  document.getElementById('bookZh').textContent = page.zh;

  const box = document.getElementById('bookDetectBox');
  const already = state.bookPassed[getBookKey(set.id, state.bookPageIdx)];
  box.className = `book-detect-box ${already ? 'good' : ''}`;
  box.innerHTML = already
    ? '✅ 这一页已经跟读通过啦！可以再读一遍巩固，或翻到下一页。'
    : '<div class="detect-tip zh-hint">点击「🎤 跟读检测」，大声读出上面的英文短句～</div>';

  // Progress dots 1..10
  const dots = document.getElementById('bookPageDots');
  dots.innerHTML = '';
  set.pages.forEach((_, idx) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'book-dot';
    if (idx === state.bookPageIdx) dot.classList.add('active');
    if (state.bookPassed[getBookKey(set.id, idx)]) dot.classList.add('passed');
    dot.textContent = idx + 1;
    dot.title = set.pages[idx].word;
    dot.addEventListener('click', () => {
      stopRecording();
      state.bookPageIdx = idx;
      sfxPop();
      renderBookPage();
    });
    dots.appendChild(dot);
  });

  document.getElementById('bookSelfCheckBtn').classList.add('hidden');
}

function normalizeWords(str) {
  return (str || '')
    .toLowerCase()
    .replace(/[^a-z\s']/g, ' ')
    .split(/\s+/)
    .filter(Boolean);
}

function startReadAloudCheck() {
  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  const box = document.getElementById('bookDetectBox');
  const micBtn = document.getElementById('bookMicBtn');
  const selfBtn = document.getElementById('bookSelfCheckBtn');
  const page = getActiveBookSet().pages[state.bookPageIdx];

  if (!SpeechRec) {
    box.className = 'book-detect-box mid';
    box.innerHTML = '当前浏览器暂不支持麦克风语音检测（建议使用电脑或安卓的 <b>Chrome / Edge</b>）。你也可以先听示范跟读，再点下方「我读好啦」记录进度！';
    selfBtn.classList.remove('hidden');
    return;
  }

  // Stop any TTS before listening so mic doesn't hear speaker output
  stopAllSpeech();
  sfxPop();

  recognition = new SpeechRec();
  recognition.lang = 'en-US';
  recognition.interimResults = false;
  recognition.maxAlternatives = 3;

  state.isRecording = true;
  micBtn.classList.add('recording');
  micBtn.textContent = '⏹ 正在听...点此停止';
  box.className = 'book-detect-box';
  box.innerHTML = `🎙️ 请大声读出：<b>${page.text}</b>`;

  recognition.onresult = (event) => {
    const alts = Array.from(event.results[0] || []);
    const targetWords = normalizeWords(page.text);
    const targetWordLower = page.word.toLowerCase();

    // Pick the alternative with the highest word overlap
    let bestTranscript = alts[0] ? alts[0].transcript : '';
    let bestScore = -1;
    let bestMatched = new Set();

    alts.forEach((alt) => {
      const spoken = normalizeWords(alt.transcript);
      const spokenSet = new Set(spoken);
      let hits = 0;
      const matched = new Set();
      targetWords.forEach((w) => {
        if (spokenSet.has(w) || (w.endsWith('s') && spokenSet.has(w.slice(0, -1)))) {
          hits += 1;
          matched.add(w);
        }
      });
      const score = hits / Math.max(1, targetWords.length);
      if (score > bestScore) {
        bestScore = score;
        bestTranscript = alt.transcript;
        bestMatched = matched;
      }
    });

    const pct = Math.round(bestScore * 100);
    const hitTargetWord = bestMatched.has(targetWordLower) ||
      normalizeWords(bestTranscript).some((w) => w.startsWith(targetWordLower.slice(0, Math.max(3, targetWordLower.length - 1))));

    const wordChips = targetWords
      .map((w) => `<span class="dw-chip ${bestMatched.has(w) ? 'ok' : 'miss'}">${w}</span>`)
      .join('');

    if (pct >= 70 || (pct >= 50 && hitTargetWord)) {
      box.className = 'book-detect-box good';
      box.innerHTML = `<div>🎉 读得太棒啦！匹配度 <b>${pct}%</b>（听到：${bestTranscript}）</div><div class="detect-words">${wordChips}</div>`;
      markBookPagePassed('mic');
    } else if (hitTargetWord || pct >= 35) {
      box.className = 'book-detect-box mid';
      box.innerHTML = `<div>👍 听到你读出了关键内容（匹配度 <b>${pct}%</b>：${bestTranscript}），再跟读一次试试看！</div><div class="detect-words">${wordChips}</div>`;
      sfxPop();
      selfBtn.classList.remove('hidden');
    } else {
      box.className = 'book-detect-box bad';
      box.innerHTML = `<div>没太听清呢（听到：${bestTranscript || '空'}），先点「听它讲」再读一遍吧！</div><div class="detect-words">${wordChips}</div>`;
      sfxWrong();
      selfBtn.classList.remove('hidden');
    }
  };

  recognition.onerror = (err) => {
    const code = err && err.error;
    box.className = 'book-detect-box mid';
    if (code === 'not-allowed' || code === 'service-not-allowed') {
      box.innerHTML = '没有获得麦克风权限，请在浏览器地址栏允许麦克风后再试。';
    } else if (code === 'no-speech') {
      box.innerHTML = '没有听到声音哦，靠近麦克风大声读试试～';
    } else {
      box.innerHTML = `语音检测暂时不可用（${code || 'error'}），可以点「我读好啦」手动打卡。`;
    }
    selfBtn.classList.remove('hidden');
  };

  recognition.onend = () => {
    stopRecordingUI();
  };

  try {
    recognition.start();
  } catch (_) {
    stopRecordingUI();
  }
}

function stopRecording() {
  if (recognition) {
    try { recognition.stop(); } catch (_) {}
  }
  stopRecordingUI();
}

function stopRecordingUI() {
  state.isRecording = false;
  const micBtn = document.getElementById('bookMicBtn');
  if (micBtn) {
    micBtn.classList.remove('recording');
    micBtn.textContent = '🎤 跟读检测';
  }
}

function markBookPagePassed(source) {
  const set = getActiveBookSet();
  const key = getBookKey(set.id, state.bookPageIdx);
  const firstTime = !state.bookPassed[key];
  state.bookPassed[key] = true;
  saveBookProgress();

  sfxCorrect();
  if (firstTime) {
    addStars(2);
    launchConfetti();
    const praise = PRAISE_WORDS[Math.floor(Math.random() * PRAISE_WORDS.length)];
    speak(praise);
  }
  if (source === 'self') {
    const box = document.getElementById('bookDetectBox');
    box.className = 'book-detect-box good';
    box.innerHTML = firstTime
      ? '⭐ 已打卡完成本页！+2 星星'
      : '✅ 已打卡完成本页！继续下一页吧。';
  }

  const passedCount = set.pages.filter((_, i) => state.bookPassed[getBookKey(set.id, i)]).length;
  document.getElementById('bookSetProgress').textContent = `已通过: ${passedCount} / ${set.pages.length}`;
  const dots = document.querySelectorAll('.book-dot');
  if (dots[state.bookPageIdx]) dots[state.bookPageIdx].classList.add('passed');
  document.getElementById('bookSelfCheckBtn').classList.add('hidden');
}

// Start
window.addEventListener('DOMContentLoaded', init);
if ('speechSynthesis' in window) {
  window.speechSynthesis.onvoiceschanged = () => getEnglishVoice();
}
