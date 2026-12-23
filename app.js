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
  },
  {
    id: 'food',
    name: '美味食物',
    icon: '🍰',
    items: [
      { word: 'Milk', zh: '牛奶', emoji: '🥛' },
      { word: 'Bread', zh: '面包', emoji: '🍞' },
      { word: 'Egg', zh: '鸡蛋', emoji: '🥚' },
      { word: 'Cake', zh: '蛋糕', emoji: '🎂' },
      { word: 'Rice', zh: '米饭', emoji: '🍚' },
      { word: 'Soup', zh: '汤', emoji: '🥣' },
      { word: 'Cookie', zh: '饼干', emoji: '🍪' },
      { word: 'Juice', zh: '果汁', emoji: '🧃' }
    ]
  },
  {
    id: 'vehicles',
    name: '交通工具',
    icon: '🚗',
    items: [
      { word: 'Car', zh: '小汽车', emoji: '🚗' },
      { word: 'Bus', zh: '公交车', emoji: '🚌' },
      { word: 'Bike', zh: '自行车', emoji: '🚲' },
      { word: 'Train', zh: '火车', emoji: '🚂' },
      { word: 'Plane', zh: '飞机', emoji: '✈️' },
      { word: 'Boat', zh: '小船', emoji: '⛵' },
      { word: 'Truck', zh: '卡车', emoji: '🚚' },
      { word: 'Taxi', zh: '出租车', emoji: '🚕' }
    ]
  },
  {
    id: 'body',
    name: '身体部位',
    icon: '😊',
    items: [
      { word: 'Eye', zh: '眼睛', emoji: '👀' },
      { word: 'Ear', zh: '耳朵', emoji: '👂' },
      { word: 'Nose', zh: '鼻子', emoji: '👃' },
      { word: 'Mouth', zh: '嘴巴', emoji: '👄' },
      { word: 'Hand', zh: '小手', emoji: '✋' },
      { word: 'Foot', zh: '小脚', emoji: '🦶' },
      { word: 'Arm', zh: '手臂', emoji: '💪' },
      { word: 'Head', zh: '头', emoji: '🙆' }
    ]
  },
  {
    id: 'family',
    name: '幸福家庭',
    icon: '👨‍👩‍👧',
    items: [
      { word: 'Mom', zh: '妈妈', emoji: '👩' },
      { word: 'Dad', zh: '爸爸', emoji: '👨' },
      { word: 'Baby', zh: '宝宝', emoji: '👶' },
      { word: 'Sister', zh: '姐妹', emoji: '👧' },
      { word: 'Brother', zh: '兄弟', emoji: '👦' },
      { word: 'Grandma', zh: '奶奶/外婆', emoji: '👵' },
      { word: 'Grandpa', zh: '爷爷/外公', emoji: '👴' },
      { word: 'Friend', zh: '朋友', emoji: '🤝' }
    ]
  },
  {
    id: 'weather',
    name: '天气自然',
    icon: '☀️',
    items: [
      { word: 'Sun', zh: '太阳', emoji: '☀️' },
      { word: 'Rain', zh: '下雨', emoji: '🌧️' },
      { word: 'Snow', zh: '下雪', emoji: '❄️' },
      { word: 'Wind', zh: '刮风', emoji: '💨' },
      { word: 'Cloud', zh: '云朵', emoji: '☁️' },
      { word: 'Rainbow', zh: '彩虹', emoji: '🌈' },
      { word: 'Moon', zh: '月亮', emoji: '🌙' },
      { word: 'Star', zh: '星星', emoji: '⭐' }
    ]
  },
  {
    id: 'clothes',
    name: '衣服穿搭',
    icon: '👕',
    items: [
      { word: 'Shirt', zh: '衬衫/T恤', emoji: '👕' },
      { word: 'Dress', zh: '连衣裙', emoji: '👗' },
      { word: 'Pants', zh: '裤子', emoji: '👖' },
      { word: 'Coat', zh: '外套', emoji: '🧥' },
      { word: 'Hat', zh: '帽子', emoji: '🧢' },
      { word: 'Shoe', zh: '鞋子', emoji: '👟' },
      { word: 'Sock', zh: '袜子', emoji: '🧦' },
      { word: 'Scarf', zh: '围巾', emoji: '🧣' }
    ]
  },
  {
    id: 'home',
    name: '我爱我家',
    icon: '🏡',
    items: [
      { word: 'Bed', zh: '床', emoji: '🛏️' },
      { word: 'Sofa', zh: '沙发', emoji: '🛋️' },
      { word: 'Door', zh: '门', emoji: '🚪' },
      { word: 'Window', zh: '窗户', emoji: '🪟' },
      { word: 'Lamp', zh: '台灯', emoji: '💡' },
      { word: 'Cup', zh: '杯子', emoji: '🥤' },
      { word: 'Toy', zh: '玩具', emoji: '🧸' },
      { word: 'Bath', zh: '浴缸', emoji: '🛁' }
    ]
  },
  {
    id: 'feelings',
    name: '我的情绪',
    icon: '💛',
    items: [
      { word: 'Happy', zh: '开心', emoji: '😄' },
      { word: 'Sad', zh: '难过', emoji: '😢' },
      { word: 'Angry', zh: '生气', emoji: '😠' },
      { word: 'Scared', zh: '害怕', emoji: '😨' },
      { word: 'Tired', zh: '累了', emoji: '🥱' },
      { word: 'Hungry', zh: '饿了', emoji: '😋' },
      { word: 'Shy', zh: '害羞', emoji: '😳' },
      { word: 'Brave', zh: '勇敢', emoji: '🦸' }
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
    { word: 'swim', zh: '游泳', emoji: '🏊' },
    { word: 'cake', zh: '蛋糕', emoji: '🎂' },
    { word: 'milk', zh: '牛奶', emoji: '🥛' },
    { word: 'rain', zh: '下雨', emoji: '🌧️' },
    { word: 'star', zh: '星星', emoji: '⭐' },
    { word: 'moon', zh: '月亮', emoji: '🌙' },
    { word: 'home', zh: '家', emoji: '🏡' }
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
    { word: 'school', zh: '学校', emoji: '🏫' },
    { word: 'happy', zh: '开心', emoji: '😄' },
    { word: 'train', zh: '火车', emoji: '🚂' },
    { word: 'cloud', zh: '云朵', emoji: '☁️' },
    { word: 'dress', zh: '连衣裙', emoji: '👗' },
    { word: 'smile', zh: '微笑', emoji: '😊' },
    { word: 'heart', zh: '爱心', emoji: '❤️' }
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
  { tag: '礼貌用语', emoji: '🙏', zh: '非常感谢你。', text: 'Thank you very much.' },
  { tag: '起床问候', emoji: '🌞', zh: '早上好，妈妈！', text: 'Good morning mom.' },
  { tag: '睡前道别', emoji: '🌙', zh: '晚安，做个好梦。', text: 'Good night sweet dreams.' },
  { tag: '天气表达', emoji: '☀️', zh: '今天天气晴朗。', text: 'It is sunny today.' },
  { tag: '穿搭建议', emoji: '🧥', zh: '穿上你的外套。', text: 'Put on your coat.' },
  { tag: '情绪表达', emoji: '😄', zh: '我今天很开心。', text: 'I feel happy today.' },
  { tag: '餐桌礼仪', emoji: '🥛', zh: '请给我一些牛奶。', text: 'Milk please thank you.' },
  { tag: '分享友好', emoji: '🧸', zh: '我们一起玩吧！', text: 'Let us play together.' },
  { tag: '家庭表达', emoji: '❤️', zh: '我爱我的家人。', text: 'I love my family.' },
  { tag: '卫生习惯', emoji: '🫧', zh: '先去洗洗手。', text: 'Wash your hands first.' },
  { tag: '生日祝福', emoji: '🎂', zh: '祝你生日快乐！', text: 'Happy birthday to you.' }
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
  },
  {
    id: 'morning',
    name: '起床刷牙',
    icon: '🌞',
    pages: [
      { word: 'sun', scene: '🌞 🪟 😊', bg: 'linear-gradient(145deg,#fff3b0,#ffd166)', text: 'Wake up, good morning.', zh: '醒醒啦，早上好。' },
      { word: 'bed', scene: '🛏️ 🧸 ☀️', bg: 'linear-gradient(145deg,#e0f2fe,#bae6fd)', text: 'I make my bed.', zh: '我整理我的床。' },
      { word: 'face', scene: '💧 😊 🫧', bg: 'linear-gradient(145deg,#caf0f8,#dff5ff)', text: 'I wash my face.', zh: '我洗一洗脸。' },
      { word: 'teeth', scene: '🪥 😁 ✨', bg: 'linear-gradient(145deg,#d8f3dc,#bbf7d0)', text: 'I brush my teeth.', zh: '我刷一刷牙。' },
      { word: 'hair', scene: '🪮 👧 ✨', bg: 'linear-gradient(145deg,#fce7f3,#fbcfe8)', text: 'I comb my hair.', zh: '我梳一梳头发。' },
      { word: 'shirt', scene: '👕 👖 😄', bg: 'linear-gradient(145deg,#e0e7ff,#c7d2fe)', text: 'I put on my shirt.', zh: '我穿上我的衣服。' },
      { word: 'milk', scene: '🥛 🍞 😋', bg: 'linear-gradient(145deg,#fef9c3,#fde68a)', text: 'I drink warm milk.', zh: '我喝温牛奶。' },
      { word: 'bag', scene: '🎒 🚪 👋', bg: 'linear-gradient(145deg,#ffedd5,#fed7aa)', text: 'Ready to go out.', zh: '准备好出门啦。' }
    ]
  },
  {
    id: 'bedtime',
    name: '晚安睡前',
    icon: '🌙',
    pages: [
      { word: 'night', scene: '🌃 🌙 ✨', bg: 'linear-gradient(145deg,#c7d2fe,#a5b4fc)', text: 'Good night, little star.', zh: '晚安，小星星。' },
      { word: 'bath', scene: '🛁 🫧 🦆', bg: 'linear-gradient(145deg,#caf0f8,#bae6fd)', text: 'Take a warm bath.', zh: '洗个暖暖的澡。' },
      { word: 'toy', scene: '🧸 📦 😊', bg: 'linear-gradient(145deg,#fde2e4,#fad2e1)', text: 'Clean up your toy.', zh: '收好你的玩具。' },
      { word: 'book', scene: '📖 👨 👧', bg: 'linear-gradient(145deg,#fef3c7,#fde68a)', text: 'Read a bedtime book.', zh: '读一本睡前绘本。' },
      { word: 'hug', scene: '🤗 ❤️ 😊', bg: 'linear-gradient(145deg,#ffe5ec,#ffc2d1)', text: 'Give a big hug.', zh: '给一个大大的拥抱。' },
      { word: 'lamp', scene: '💡 😴 🌙', bg: 'linear-gradient(145deg,#e0e7ff,#ddd6fe)', text: 'Turn off the lamp.', zh: '关掉小台灯。' },
      { word: 'moon', scene: '🌙 ☁️ 💙', bg: 'linear-gradient(145deg,#dbeafe,#bfdbfe)', text: 'See the bright moon.', zh: '看看亮亮的月亮。' },
      { word: 'sleep', scene: '🛏️ 😴 ⭐', bg: 'linear-gradient(145deg,#e0e7ff,#c7d2fe)', text: 'Go to sleep now.', zh: '现在去睡觉啦。' }
    ]
  },
  {
    id: 'weather',
    name: '今天天气',
    icon: '🌈',
    pages: [
      { word: 'sunny', scene: '☀️ 😎 🌻', bg: 'linear-gradient(145deg,#fef08a,#fde047)', text: 'It is sunny today.', zh: '今天是晴天。' },
      { word: 'cloudy', scene: '☁️ 🌤️ 🌿', bg: 'linear-gradient(145deg,#e2e8f0,#cbd5e1)', text: 'It is cloudy today.', zh: '今天是多云天。' },
      { word: 'rainy', scene: '🌧️ ☂️ 🥾', bg: 'linear-gradient(145deg,#bae6fd,#7dd3fc)', text: 'It is rainy outside.', zh: '外面在下雨。' },
      { word: 'windy', scene: '💨 🪁 🍃', bg: 'linear-gradient(145deg,#cffafe,#a5f3fc)', text: 'It is windy today.', zh: '今天刮风啦。' },
      { word: 'snowy', scene: '❄️ ☃️ 🧤', bg: 'linear-gradient(145deg,#e0f2fe,#f8fafc)', text: 'It is snowy white.', zh: '外面下白雪了。' },
      { word: 'hot', scene: '🥵 🍦 ☀️', bg: 'linear-gradient(145deg,#fed7aa,#fdba74)', text: 'I feel very hot.', zh: '我觉得好热。' },
      { word: 'cold', scene: '🥶 🧣 ☕', bg: 'linear-gradient(145deg,#dbeafe,#bfdbfe)', text: 'It is very cold.', zh: '天气很冷。' },
      { word: 'rainbow', scene: '🌈 ☁️ ✨', bg: 'linear-gradient(145deg,#fce7f3,#bae6fd)', text: 'Look at the rainbow.', zh: '快看那道彩虹！' }
    ]
  },
  {
    id: 'park',
    name: '公园游乐场',
    icon: '🛝',
    pages: [
      { word: 'park', scene: '🌳 🌼 ☀️', bg: 'linear-gradient(145deg,#d8f3dc,#b7e4c7)', text: 'We go to the park.', zh: '我们去公园玩。' },
      { word: 'slide', scene: '🛝 😄 ✨', bg: 'linear-gradient(145deg,#fef3c7,#fde68a)', text: 'I love the slide.', zh: '我喜欢滑滑梯。' },
      { word: 'swing', scene: '🌿 😊 🌤️', bg: 'linear-gradient(145deg,#e0f2fe,#bae6fd)', text: 'Push me on swing.', zh: '推我荡秋千吧。' },
      { word: 'ball', scene: '⚽ 🏃 😄', bg: 'linear-gradient(145deg,#dcfce7,#86efac)', text: 'Kick the red ball.', zh: '踢这个红色的球。' },
      { word: 'kite', scene: '🪁 💨 ☁️', bg: 'linear-gradient(145deg,#dbeafe,#93c5fd)', text: 'Fly a high kite.', zh: '把风筝放高高。' },
      { word: 'run', scene: '🏃 👧 👦', bg: 'linear-gradient(145deg,#ffedd5,#fed7aa)', text: 'We run and jump.', zh: '我们跑跑跳跳。' },
      { word: 'bench', scene: '🪑 🧃 🌳', bg: 'linear-gradient(145deg,#fef9c3,#e9edc9)', text: 'Rest on the bench.', zh: '在长椅上休息。' },
      { word: 'bye', scene: '👋 🌇 😊', bg: 'linear-gradient(145deg,#fde2e4,#fed7aa)', text: 'Time to say bye.', zh: '该说再见回家啦。' }
    ]
  },
  {
    id: 'home',
    name: '我爱我家',
    icon: '🏡',
    pages: [
      { word: 'home', scene: '🏡 ❤️ ☀️', bg: 'linear-gradient(145deg,#ffedd5,#fed7aa)', text: 'Welcome to my home.', zh: '欢迎来到我的家。' },
      { word: 'door', scene: '🚪 🔑 😊', bg: 'linear-gradient(145deg,#f5ebe0,#e3d5ca)', text: 'Open the big door.', zh: '打开大大的门。' },
      { word: 'sofa', scene: '🛋️ 🐱 📺', bg: 'linear-gradient(145deg,#e0f2fe,#bae6fd)', text: 'Sit on the sofa.', zh: '坐在沙发上。' },
      { word: 'window', scene: '🪟 🌳 ☀️', bg: 'linear-gradient(145deg,#caf0f8,#dff5ff)', text: 'Look out the window.', zh: '往窗外看一看。' },
      { word: 'cup', scene: '🥤 💧 ✨', bg: 'linear-gradient(145deg,#dcfce7,#bbf7d0)', text: 'Here is my cup.', zh: '这是我的水杯。' },
      { word: 'table', scene: '🍽️ 🥗 👨‍👩‍👧', bg: 'linear-gradient(145deg,#fef3c7,#fde68a)', text: 'Eat at the table.', zh: '在餐桌上吃饭。' },
      { word: 'bed', scene: '🛏️ 💤 🌙', bg: 'linear-gradient(145deg,#e0e7ff,#ddd6fe)', text: 'My bed is soft.', zh: '我的床软软的。' },
      { word: 'love', scene: '👨‍👩‍👧 ❤️ 🏡', bg: 'linear-gradient(145deg,#ffe5ec,#ffc2d1)', text: 'I love my home.', zh: '我爱我的家。' }
    ]
  },
  {
    id: 'clothes',
    name: '穿什么衣服',
    icon: '👕',
    pages: [
      { word: 'shirt', scene: '👕 💙 😊', bg: 'linear-gradient(145deg,#dbeafe,#bfdbfe)', text: 'I wear a shirt.', zh: '我穿着一件T恤。' },
      { word: 'dress', scene: '👗 🌸 👧', bg: 'linear-gradient(145deg,#fce7f3,#f9a8d4)', text: 'A pretty pink dress.', zh: '一条漂亮的粉裙子。' },
      { word: 'pants', scene: '👖 🏃 ✨', bg: 'linear-gradient(145deg,#e0e7ff,#c7d2fe)', text: 'Put on your pants.', zh: '穿上你的裤子。' },
      { word: 'coat', scene: '🧥 💨 🍁', bg: 'linear-gradient(145deg,#ffedd5,#fed7aa)', text: 'Wear a warm coat.', zh: '穿上暖暖的外套。' },
      { word: 'hat', scene: '🧢 ☀️ 😄', bg: 'linear-gradient(145deg,#fef3c7,#fde68a)', text: 'This is my hat.', zh: '这是我的帽子。' },
      { word: 'shoe', scene: '👟 🦶 🚪', bg: 'linear-gradient(145deg,#dcfce7,#bbf7d0)', text: 'Put on your shoe.', zh: '穿上你的鞋子。' },
      { word: 'sock', scene: '🧦 💛 😊', bg: 'linear-gradient(145deg,#fef9c3,#fde047)', text: 'Two soft yellow socks.', zh: '两只软软的黄袜子。' },
      { word: 'scarf', scene: '🧣 ❄️ ☃️', bg: 'linear-gradient(145deg,#fee2e2,#fecaca)', text: 'A long red scarf.', zh: '一条长长的红围巾。' }
    ]
  },
  {
    id: 'feelings',
    name: '我的小情绪',
    icon: '😄',
    pages: [
      { word: 'happy', scene: '😄 🎉 ☀️', bg: 'linear-gradient(145deg,#fef08a,#fde68a)', text: 'I am happy today.', zh: '我今天很开心。' },
      { word: 'sad', scene: '😢 🫂 💧', bg: 'linear-gradient(145deg,#dbeafe,#bfdbfe)', text: 'Do not feel sad.', zh: '不要难过哦。' },
      { word: 'angry', scene: '😠 🌬️ 🧘', bg: 'linear-gradient(145deg,#fee2e2,#fecaca)', text: 'I feel angry now.', zh: '我现在有点生气。' },
      { word: 'scared', scene: '😨 🤗 💡', bg: 'linear-gradient(145deg,#e0e7ff,#ddd6fe)', text: 'I am not scared.', zh: '我不害怕。' },
      { word: 'tired', scene: '🥱 🛏️ 🌙', bg: 'linear-gradient(145deg,#f3e8ff,#e9d5ff)', text: 'I am so tired.', zh: '我觉得好累。' },
      { word: 'hungry', scene: '😋 🍎 🍽️', bg: 'linear-gradient(145deg,#ffedd5,#fed7aa)', text: 'I am hungry now.', zh: '我现在饿了。' },
      { word: 'shy', scene: '😳 🌸 😊', bg: 'linear-gradient(145deg,#fce7f3,#fbcfe8)', text: 'A little bit shy.', zh: '有一点点害羞。' },
      { word: 'brave', scene: '🦸 ⭐ 💪', bg: 'linear-gradient(145deg,#dcfce7,#86efac)', text: 'I am very brave.', zh: '我非常勇敢！' }
    ]
  },
  {
    id: 'party',
    name: '生日派对',
    icon: '🎂',
    pages: [
      { word: 'party', scene: '🎉 🎈 🎶', bg: 'linear-gradient(145deg,#fce7f3,#fde68a)', text: 'It is a party.', zh: '今天有一场派对。' },
      { word: 'cake', scene: '🎂 🍓 🕯️', bg: 'linear-gradient(145deg,#ffe5ec,#ffc2d1)', text: 'A big birthday cake.', zh: '一个大大的生日蛋糕。' },
      { word: 'balloon', scene: '🎈 🔴 🔵', bg: 'linear-gradient(145deg,#dbeafe,#fecaca)', text: 'I like the balloon.', zh: '我喜欢这个气球。' },
      { word: 'gift', scene: '🎁 🎀 ✨', bg: 'linear-gradient(145deg,#f3e8ff,#ddd6fe)', text: 'Open the nice gift.', zh: '打开漂亮的礼物。' },
      { word: 'sing', scene: '🎤 🎵 😄', bg: 'linear-gradient(145deg,#fef9c3,#fde047)', text: 'Sing the birthday song.', zh: '唱生日快乐歌。' },
      { word: 'wish', scene: '🙏 🕯️ ⭐', bg: 'linear-gradient(145deg,#e0e7ff,#c7d2fe)', text: 'Make a sweet wish.', zh: '许一个甜甜的愿望。' },
      { word: 'juice', scene: '🧃 🍊 😋', bg: 'linear-gradient(145deg,#ffedd5,#fdba74)', text: 'Drink sweet orange juice.', zh: '喝甜甜的橙汁。' },
      { word: 'thank', scene: '🙏 ❤️ 😊', bg: 'linear-gradient(145deg,#dcfce7,#bbf7d0)', text: 'Thank you my friends.', zh: '谢谢我的朋友们！' }
    ]
  }
];

// Daily Conversation Shadowing Scenes (6 packs x 7 sentences = 42 sentences)
const SHADOW_SCENES = [
  {
    id: 'greetings',
    name: '打招呼与礼貌',
    icon: '👋',
    desc: '每天见人开口说，做最有礼貌的小太阳',
    items: [
      { emoji: '🌞', text: 'Good morning!', zh: '早上好！', tip: '起床时微笑着大声说' },
      { emoji: '👋', text: 'Hello, my name is Coco.', zh: '你好，我叫可可。', tip: '可以把 Coco 换成自己的英文名' },
      { emoji: '😊', text: 'How are you today?', zh: '你今天好吗？', tip: '问候小朋友或老师' },
      { emoji: '😄', text: 'I am fine, thank you.', zh: '我很好，谢谢你。', tip: '记住礼貌加上 thank you' },
      { emoji: '🙏', text: 'Please help me.', zh: '请帮帮我。', tip: '需要帮忙时用 please 更礼貌' },
      { emoji: '🥺', text: 'I am sorry.', zh: '对不起。', tip: '不小心撞到人时马上说' },
      { emoji: '🌙', text: 'See you tomorrow!', zh: '明天见！', tip: '放学回家挥挥手说再见' }
    ]
  },
  {
    id: 'dining',
    name: '餐桌小礼仪',
    icon: '🍽️',
    desc: '吃饭喝水用得上，开心享用每一餐',
    items: [
      { emoji: '🫧', text: 'Wash your hands first.', zh: '先去洗洗手。', tip: '饭前好习惯' },
      { emoji: '😋', text: 'I am hungry.', zh: '我饿了。', tip: '摸摸小肚子说一遍' },
      { emoji: '🥛', text: 'I want some milk.', zh: '我想要一些牛奶。', tip: '把 milk 换成水或苹果也可以' },
      { emoji: '✨', text: 'Yes, please.', zh: '好的，请给我。', tip: '点头微笑回答' },
      { emoji: '🙅', text: 'No, thank you.', zh: '不用了，谢谢。', tip: '不想要时也礼貌说谢谢' },
      { emoji: '🤤', text: 'This is very yummy!', zh: '这个真好吃！', tip: '夸一夸做饭的爸爸妈妈' },
      { emoji: '😊', text: 'I am full now.', zh: '我吃饱啦。', tip: '吃完饭记得收拾碗筷' }
    ]
  },
  {
    id: 'feelings_talk',
    name: '表达小情绪',
    icon: '💛',
    desc: '把开心难过说出来，爸爸妈妈更懂你',
    items: [
      { emoji: '😄', text: 'I feel happy today.', zh: '我今天很开心。', tip: '张开嘴巴笑出来' },
      { emoji: '😢', text: 'I feel a little sad.', zh: '我有点难过。', tip: '难过可以告诉家人求抱抱' },
      { emoji: '😠', text: 'I need a deep breath.', zh: '我需要深呼吸。', tip: '生气时跟着吸气呼气' },
      { emoji: '😨', text: 'I am scared of the dark.', zh: '我有点怕黑。', tip: '说出来就不那么怕啦' },
      { emoji: '🥱', text: 'I am very tired.', zh: '我觉得很累了。', tip: '困了就去床上休息' },
      { emoji: '🤗', text: 'Can I have a hug?', zh: '可以抱抱我吗？', tip: '最温暖的魔法句子' },
      { emoji: '🦸', text: 'I can try again!', zh: '我可以再试一次！', tip: '遇到困难给自己加油' }
    ]
  },
  {
    id: 'sharing',
    name: '玩具与分享',
    icon: '🧸',
    desc: '和好朋友一起玩，学会轮流与分享',
    items: [
      { emoji: '🤝', text: 'Let us play together.', zh: '我们一起玩吧。', tip: '主动邀请小朋友' },
      { emoji: '🎁', text: 'Here you are.', zh: '给你。', tip: '递玩具给朋友时说' },
      { emoji: '⏳', text: 'It is my turn.', zh: '轮到我啦。', tip: '排好队耐心等待' },
      { emoji: '👉', text: 'It is your turn now.', zh: '现在轮到你啦。', tip: '把机会让给好朋友' },
      { emoji: '🙏', text: 'Thank you for sharing.', zh: '谢谢你的分享。', tip: '学会感谢别人' },
      { emoji: '🚗', text: 'Can I play with that?', zh: '我可以玩那个吗？', tip: '先问一问再拿玩具' },
      { emoji: '📦', text: 'Time to clean up.', zh: '该收玩具啦。', tip: '玩完一起整理房间' }
    ]
  },
  {
    id: 'weather_wear',
    name: '天气与穿搭',
    icon: '🌦️',
    desc: '出门先看天，学会自己穿衣服',
    items: [
      { emoji: '🪟', text: 'Look at the sky.', zh: '看一看天空。', tip: '每天早上看看窗外' },
      { emoji: '☀️', text: 'It is sunny and warm.', zh: '今天晴朗又温暖。', tip: '可以去户外玩耍啦' },
      { emoji: '🌧️', text: 'It is raining outside.', zh: '外面在下雨。', tip: '别忘了带小雨伞' },
      { emoji: '☂️', text: 'Take your umbrella.', zh: '带上你的雨伞。', tip: '下雨出门提醒家人' },
      { emoji: '🧥', text: 'Put on your coat.', zh: '穿上你的外套。', tip: '天气凉了多穿一点' },
      { emoji: '👟', text: 'I put on my shoes.', zh: '我穿好鞋子啦。', tip: '自己的事情自己做' },
      { emoji: '🌈', text: 'I see a big rainbow!', zh: '我看见一道大彩虹！', tip: '雨过天晴最惊喜' }
    ]
  },
  {
    id: 'park_play',
    name: '公园一起玩',
    icon: '🛝',
    desc: '户外撒欢学英语，跑跑跳跳更有趣',
    items: [
      { emoji: '🌳', text: 'Let us go to the park.', zh: '我们去公园吧。', tip: '出发前开心欢呼' },
      { emoji: '🛝', text: 'I like the big slide.', zh: '我喜欢大滑梯。', tip: '滑滑梯注意安全' },
      { emoji: '⚽', text: 'Kick the ball to me!', zh: '把球踢给我！', tip: '和朋友一起传球' },
      { emoji: '🏃', text: 'Run fast like a lion.', zh: '像狮子一样快跑。', tip: '边做动作边跟读' },
      { emoji: '🐦', text: 'Listen to the birds.', zh: '听一听小鸟唱歌。', tip: '闭上眼睛听自然声音' },
      { emoji: '💧', text: 'Drink some water.', zh: '喝一点水吧。', tip: '跑累了记得补充水分' },
      { emoji: '🏠', text: 'It is time to go home.', zh: '该回家啦。', tip: '和公园挥手说拜拜' }
    ]
  }
];

// 16 Redeemable Cute Stickers / Badges
const STICKERS = [
  { id: 'sun', emoji: '🌞', name: '小太阳', cost: 5 },
  { id: 'chick', emoji: '🐥', name: '萌小鸡', cost: 8 },
  { id: 'cat', emoji: '🐱', name: '开心猫', cost: 10 },
  { id: 'dog', emoji: '🐶', name: '摇尾狗', cost: 10 },
  { id: 'rabbit', emoji: '🐰', name: '跳跳兔', cost: 12 },
  { id: 'icecream', emoji: '🍦', name: '甜筒冰', cost: 15 },
  { id: 'cupcake', emoji: '🧁', name: '纸杯糕', cost: 15 },
  { id: 'rainbow', emoji: '🌈', name: '七色彩虹', cost: 18 },
  { id: 'butterfly', emoji: '🦋', name: '彩蝴蝶', cost: 20 },
  { id: 'panda', emoji: '🐼', name: '国宝熊', cost: 22 },
  { id: 'rocket', emoji: '🚀', name: '小火箭', cost: 25 },
  { id: 'dino', emoji: '🦕', name: '乖恐龙', cost: 28 },
  { id: 'unicorn', emoji: '🦄', name: '独角兽', cost: 32 },
  { id: 'dolphin', emoji: '🐬', name: '聪明豚', cost: 35 },
  { id: 'crown', emoji: '👑', name: '英语小王冠', cost: 40 },
  { id: 'trophy', emoji: '🏆', name: '全能奖杯', cost: 50 }
];

const PRAISE_WORDS = ['Great job!', 'Awesome!', 'Super star!', 'Well done!', 'You did it!'];

// App State
function getTodayKey() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function safeJsonParse(raw, fallback) {
  try {
    return raw ? JSON.parse(raw) : fallback;
  } catch (_) {
    return fallback;
  }
}

const state = {
  showZh: true,
  slowSpeech: true,
  stars: Number(localStorage.getItem('sunny_kids_stars') || 0),
  ageLevel: localStorage.getItem('sunny_kids_age_level') || 'starter',
  activeCategory: 'animals',
  currentLetterIndex: 0,
  quizMode: 'map',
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
  bookPassed: safeJsonParse(localStorage.getItem('sunny_kids_book_passed'), {}),
  bookAutoPlaying: false,
  isRecording: false,
  shadowSceneId: 'greetings',
  shadowDone: safeJsonParse(localStorage.getItem('sunny_kids_shadow_done'), {}),
  mapStars: safeJsonParse(localStorage.getItem('sunny_kids_map_stars'), {}),
  activeStage: null, // { catId, name, icon, questions, index, correct }
  stickers: safeJsonParse(localStorage.getItem('sunny_kids_stickers'), []),
  streakDays: safeJsonParse(localStorage.getItem('sunny_kids_streak_days'), []),
  daily: safeJsonParse(localStorage.getItem('sunny_kids_daily'), null),
  srs: safeJsonParse(localStorage.getItem('sunny_kids_srs'), null),
  usage: safeJsonParse(localStorage.getItem('sunny_kids_usage'), null),
  settings: safeJsonParse(localStorage.getItem('sunny_kids_settings'), null),
  memory: { cards: [], flipped: [], matchedPairs: 0, totalPairs: 4, moves: 0, locked: false },
  bubble: { target: null, score: 0, streak: 0, roundLocked: false, items: [] }
};
normalizePhase2State();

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
      currentAudio.currentTime = 0;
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
  state.stars = Math.max(0, state.stars + amount);
  localStorage.setItem('sunny_kids_stars', String(state.stars));
  const starEl = document.getElementById('starCount');
  if (starEl) starEl.textContent = state.stars;
  const stickerStarEl = document.getElementById('stickerStarPill');
  if (stickerStarEl) stickerStarEl.textContent = `可用 ⭐ ${state.stars}`;
  if (window.SunnyFamily) window.SunnyFamily.scheduleAutoPush();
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

// =========================================================
// Phase 2: SRS Review Engine, Parent Center, Eye Protection, Weekly Poster
// =========================================================
const SRS_INTERVALS = [1, 2, 4, 7, 15];
const SRS_DAILY_CAP = 8;
const STUDY_TYPE_LABELS = {
  quiz: '趣味闯关',
  spelling: '拼写工坊',
  sentence: '句型造句',
  review: '复习巩固',
  memory: '翻翻乐',
  bubble: '泡泡游戏'
};

let pendingStudySeconds = 0;
let eyeSessionSeconds = 0;
let studyTickTimer = null;
let eyeRestActive = false;
let eyeRestCountdownTimer = null;
let eyeRestTimer = null;
let reviewSession = null;
let pinModalMode = 'verify';

function defaultPhase2Settings() {
  return {
    parentPin: '',
    dailyLimitMin: 20,
    eyeProtect: true,
    eyeIntervalMin: 15,
    eyeCare: false,
    reportNote: '',
    dailyExtraDate: '',
    dailyExtraMin: 0
  };
}

function normalizePhase2State() {
  if (!state.srs || typeof state.srs !== 'object') state.srs = {};
  if (!state.srs.items || typeof state.srs.items !== 'object') state.srs.items = {};
  if (!state.srs.reviewsByDate || typeof state.srs.reviewsByDate !== 'object') state.srs.reviewsByDate = {};
  if (typeof state.srs.totalReviewed !== 'number') state.srs.totalReviewed = 0;
  if (!state.usage || typeof state.usage !== 'object') state.usage = {};
  if (!state.usage.byDate || typeof state.usage.byDate !== 'object') state.usage.byDate = {};
  if (!state.usage.byType || typeof state.usage.byType !== 'object') state.usage.byType = {};
  state.settings = { ...defaultPhase2Settings(), ...(state.settings && typeof state.settings === 'object' ? state.settings : {}) };
  state.settings.dailyLimitMin = Number(state.settings.dailyLimitMin) || 0;
  state.settings.eyeIntervalMin = Math.max(5, Number(state.settings.eyeIntervalMin) || 15);
  if (state.settings.eyeProtect === undefined) state.settings.eyeProtect = true;
}

function formatDateKey(d) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function addDaysKey(dateKey, days) {
  const parts = String(dateKey || getTodayKey()).split('-').map(Number);
  const d = new Date(parts[0], (parts[1] || 1) - 1, parts[2] || 1);
  d.setDate(d.getDate() + days);
  return formatDateKey(d);
}

function saveSrs() {
  localStorage.setItem('sunny_kids_srs', JSON.stringify(state.srs));
  if (window.SunnyFamily) window.SunnyFamily.scheduleAutoPush();
}

function saveUsage() {
  localStorage.setItem('sunny_kids_usage', JSON.stringify(state.usage));
  if (window.SunnyFamily) window.SunnyFamily.scheduleAutoPush();
}

function saveSettings() {
  localStorage.setItem('sunny_kids_settings', JSON.stringify(state.settings));
  if (window.SunnyFamily) window.SunnyFamily.scheduleAutoPush();
}

function getTodayUsage() {
  const today = getTodayKey();
  if (!state.usage.byDate[today]) {
    state.usage.byDate[today] = { seconds: 0, correct: 0, total: 0, reviews: 0 };
  }
  return state.usage.byDate[today];
}

function trackAnswer(type, isCorrect) {
  const day = getTodayUsage();
  day.total = (day.total || 0) + 1;
  if (isCorrect) day.correct = (day.correct || 0) + 1;
  if (!state.usage.byType[type]) state.usage.byType[type] = { correct: 0, total: 0 };
  state.usage.byType[type].total += 1;
  if (isCorrect) state.usage.byType[type].correct += 1;
  saveUsage();
}

// ---------- SRS (Ebbinghaus spaced repetition) ----------
function wordSrsKey(word) {
  return `word:${String(word || '').trim().toLowerCase()}`;
}

function sentenceSrsKey(text) {
  return `sentence:${String(text || '').trim()}`;
}

function registerSrsPractice(payload, isCorrect) {
  if (!payload || !payload.key) return null;
  const today = getTodayKey();
  let item = state.srs.items[payload.key];
  if (!item) {
    item = {
      key: payload.key,
      type: payload.type,
      word: payload.word,
      zh: payload.zh || '',
      emoji: payload.emoji || '📘',
      step: 0,
      due: addDaysKey(today, 1),
      reps: 0,
      lapses: 0,
      createdAt: new Date().toISOString(),
      lastAt: new Date().toISOString(),
      lastResult: isCorrect ? 'correct' : 'wrong'
    };
    state.srs.items[payload.key] = item;
    if (!isCorrect) item.lapses = 1;
  } else {
    item.word = payload.word || item.word;
    item.zh = payload.zh || item.zh;
    item.emoji = payload.emoji || item.emoji;
    item.lastAt = new Date().toISOString();
    item.lastResult = isCorrect ? 'correct' : 'wrong';
    if (!isCorrect) {
      item.step = 0;
      item.lapses = (item.lapses || 0) + 1;
      item.due = addDaysKey(today, 1);
    }
  }
  saveSrs();
  renderReviewCard();
  return item;
}

function registerPracticeWord(item, isCorrect) {
  if (!item || !item.word) return null;
  return registerSrsPractice({
    key: wordSrsKey(item.word),
    type: 'word',
    word: item.word,
    zh: item.zh || '',
    emoji: item.emoji || '📘'
  }, isCorrect);
}

function registerPracticeSentence(sentence, isCorrect) {
  if (!sentence || !sentence.text) return null;
  return registerSrsPractice({
    key: sentenceSrsKey(sentence.text),
    type: 'sentence',
    word: sentence.text,
    zh: sentence.zh || '',
    emoji: sentence.emoji || '💬'
  }, isCorrect);
}

function getSrsDueItems() {
  const today = getTodayKey();
  return Object.values(state.srs.items || {})
    .filter((it) => it && it.due && it.due <= today)
    .sort((a, b) => String(a.due || '').localeCompare(String(b.due || '')) || (a.step || 0) - (b.step || 0));
}

function getSrsReviewQueue() {
  const due = getSrsDueItems();
  if (due.length > 0) return due.slice(0, SRS_DAILY_CAP);
  const all = Object.values(state.srs.items || {}).filter(Boolean);
  if (all.length === 0) return [];
  return shuffle(all).slice(0, Math.min(4, all.length));
}

function renderReviewCard() {
  const pill = document.getElementById('reviewDuePill');
  const sub = document.getElementById('reviewCardSub');
  const btn = document.getElementById('startReviewBtn');
  if (!pill || !sub || !btn) return;
  const dueCount = getSrsDueItems().length;
  const total = Object.keys(state.srs.items || {}).length;
  pill.textContent = `今日复习 ${dueCount} 个`;
  if (dueCount > 0) {
    sub.textContent = `有 ${dueCount} 个学过的内容到复习时间啦，快去巩固拿星星！`;
    btn.textContent = '开始复习 →';
    btn.dataset.mode = 'review';
  } else if (total > 0) {
    sub.textContent = `今天没有到期复习，也可以点右侧提前巩固学过的 ${total} 个单词 / 句子。`;
    btn.textContent = '提前复习 →';
    btn.dataset.mode = 'review';
  } else {
    sub.textContent = '先去学几个新单词，明天这里就会出现你的第一个复习任务哦！';
    btn.textContent = '去学新词 →';
    btn.dataset.mode = 'learn';
  }
}

function startReviewSession() {
  const queue = getSrsReviewQueue();
  if (queue.length === 0) {
    switchTab('words');
    return;
  }
  reviewSession = { queue, index: 0, correct: 0, answered: false };
  document.getElementById('reviewModal').classList.remove('hidden');
  renderReviewQuestion();
}

function closeReviewModal() {
  const modal = document.getElementById('reviewModal');
  if (modal) modal.classList.add('hidden');
  stopAllSpeech();
  reviewSession = null;
  renderReviewCard();
}

function renderReviewQuestion() {
  const s = reviewSession;
  if (!s) return;
  const body = document.getElementById('reviewBody');
  const fb = document.getElementById('reviewFeedback');
  if (!body || !fb) return;
  fb.textContent = '';
  fb.className = 'quiz-feedback';
  const pill = document.getElementById('reviewProgressPill');
  if (s.index >= s.queue.length) {
    renderReviewSummary();
    return;
  }
  pill.textContent = `${s.index + 1} / ${s.queue.length}`;
  const item = s.queue[s.index];
  s.answered = false;

  const answerText = item.word;
  const peers = Object.values(state.srs.items || {}).filter((x) => x && x.type === item.type && x.key !== item.key);
  const pool = item.type === 'word'
    ? getAllWordItems().map((w) => w.word)
    : SENTENCES.map((x) => x.text);
  const candidates = [...new Set([...peers.map((p) => p.word), ...pool])]
    .filter((t) => t && t.toLowerCase() !== String(answerText).toLowerCase());
  const distractors = shuffle(candidates).slice(0, item.type === 'word' ? 3 : 2);
  const options = shuffle([answerText, ...distractors]);

  body.innerHTML = `
    <div class="review-prompt-emoji">${item.emoji || '📘'}</div>
    <div class="review-prompt-zh">${item.zh || ''}</div>
    <span class="review-prompt-tag">${item.type === 'word' ? '选出正确的英文单词' : '选出正确的英文句子'}</span>
    <div class="review-options" id="reviewOptions"></div>
    <div style="margin-top:12px">
      <button id="reviewSpeakBtn" class="action-btn secondary small" type="button">🔊 再听一听</button>
    </div>
  `;
  document.getElementById('reviewSpeakBtn').addEventListener('click', () => {
    sfxPop();
    speak(answerText);
  });
  const optionsEl = document.getElementById('reviewOptions');
  options.forEach((text) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'review-option';
    btn.textContent = text;
    btn.addEventListener('click', () => answerReview(btn, text, answerText, item));
    optionsEl.appendChild(btn);
  });
}

function answerReview(btn, picked, answerText, item) {
  const s = reviewSession;
  if (!s || s.answered) return;
  s.answered = true;
  const isRight = picked === answerText;
  const today = getTodayKey();
  const day = getTodayUsage();
  day.reviews = (day.reviews || 0) + 1;

  document.querySelectorAll('#reviewOptions .review-option').forEach((b) => {
    b.disabled = true;
    if (b.textContent === answerText) b.classList.add('correct');
  });

  const fb = document.getElementById('reviewFeedback');
  if (isRight) {
    s.correct += 1;
    item.step = Math.min((item.step || 0) + 1, SRS_INTERVALS.length - 1);
    const interval = SRS_INTERVALS[item.step] || 15;
    item.due = addDaysKey(today, interval);
    item.reps = (item.reps || 0) + 1;
    item.lastAt = new Date().toISOString();
    item.lastResult = 'correct';
    state.srs.totalReviewed += 1;
    state.srs.reviewsByDate[today] = (state.srs.reviewsByDate[today] || 0) + 1;
    addStars(1);
    sfxCorrect();
    launchConfetti();
    fb.textContent = `🌟 太棒了！答对了，+1 星星（${interval} 天后再复习）`;
    fb.className = 'quiz-feedback good';
    speak('Great job!');
  } else {
    btn.classList.add('wrong');
    item.step = 0;
    item.due = addDaysKey(today, 1);
    item.lapses = (item.lapses || 0) + 1;
    item.lastAt = new Date().toISOString();
    item.lastResult = 'wrong';
    state.srs.totalReviewed += 1;
    state.srs.reviewsByDate[today] = (state.srs.reviewsByDate[today] || 0) + 1;
    sfxWrong();
    fb.textContent = `正确答案是「${answerText}」，明天我们再复习一次吧～`;
    fb.className = 'quiz-feedback try';
    speak(answerText);
  }
  trackAnswer('review', isRight);
  saveSrs();
  s.index += 1;
  setTimeout(() => {
    if (reviewSession === s) renderReviewQuestion();
  }, isRight ? 900 : 1800);
}

function renderReviewSummary() {
  const s = reviewSession;
  if (!s) return;
  document.getElementById('reviewProgressPill').textContent = `${s.queue.length} / ${s.queue.length}`;
  const body = document.getElementById('reviewBody');
  const fb = document.getElementById('reviewFeedback');
  if (fb) {
    fb.textContent = '';
    fb.className = 'quiz-feedback';
  }
  body.innerHTML = `
    <div class="review-done">
      <div class="review-done-emoji">🎉</div>
      <h4>复习完成！答对 ${s.correct} / ${s.queue.length}</h4>
      <p>每天复习一点点，记忆更牢固～</p>
      <button id="reviewDoneBtn" class="action-btn primary" type="button">太棒啦 ✓</button>
    </div>
  `;
  document.getElementById('reviewDoneBtn').addEventListener('click', closeReviewModal);
  launchConfetti();
  sfxCorrect();
  renderReviewCard();
  const planTab = document.getElementById('tab-plan');
  if (planTab && planTab.classList.contains('active')) renderPlanPanel();
}

// ---------- PIN & Parent Center ----------
function hashPin(pin) {
  const str = `sunny_kids_pin_salt_${String(pin || '')}`;
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(16).padStart(8, '0');
}

function openParentCenter() {
  if (!state.settings.parentPin) openPinModal('setup');
  else openPinModal('verify');
}

function openPinModal(mode) {
  pinModalMode = mode;
  const modal = document.getElementById('parentPinModal');
  if (!modal) return;
  document.getElementById('pinSetupFields').classList.toggle('hidden', mode !== 'setup');
  document.getElementById('pinVerifyFields').classList.toggle('hidden', mode !== 'verify');
  document.getElementById('parentPinTitle').textContent = mode === 'setup' ? '🔐 设置家长 PIN' : '🔐 家长验证';
  document.getElementById('parentPinSub').textContent = mode === 'setup'
    ? '首次使用家长中心，请设置 4 位数字 PIN 码'
    : '请输入 4 位家长 PIN 码';
  document.getElementById('forgotPinBtn').classList.toggle('hidden', mode === 'setup');
  const msg = document.getElementById('pinMsg');
  msg.textContent = '';
  msg.className = 'profile-msg';
  document.getElementById('pinNewInput').value = '';
  document.getElementById('pinConfirmInput').value = '';
  document.getElementById('pinInput').value = '';
  modal.classList.remove('hidden');
  setTimeout(() => {
    const el = document.getElementById(mode === 'setup' ? 'pinNewInput' : 'pinInput');
    if (el) el.focus();
  }, 50);
}

function closePinModal() {
  const modal = document.getElementById('parentPinModal');
  if (modal) modal.classList.add('hidden');
}

function submitPinModal() {
  const msg = document.getElementById('pinMsg');
  msg.className = 'profile-msg err';
  if (pinModalMode === 'setup') {
    const pin = document.getElementById('pinNewInput').value.trim();
    const confirm = document.getElementById('pinConfirmInput').value.trim();
    if (!/^\d{4}$/.test(pin)) {
      msg.textContent = '请输入 4 位数字 PIN';
      return;
    }
    if (pin !== confirm) {
      msg.textContent = '两次输入的 PIN 不一致';
      return;
    }
    state.settings.parentPin = hashPin(pin);
    saveSettings();
    sfxCorrect();
    closePinModal();
    openParentModal();
  } else {
    const pin = document.getElementById('pinInput').value.trim();
    if (!/^\d{4}$/.test(pin) || hashPin(pin) !== state.settings.parentPin) {
      msg.textContent = 'PIN 不正确，请再试一次';
      sfxWrong();
      return;
    }
    sfxCorrect();
    closePinModal();
    openParentModal();
  }
}

function forgotParentPin() {
  if (!window.confirm('忘记家长 PIN？将重置 PIN 码（不会删除宝宝的学习数据）。')) return;
  state.settings.parentPin = '';
  saveSettings();
  openPinModal('setup');
}

function openParentModal() {
  flushStudyTime();
  const modal = document.getElementById('parentModal');
  if (!modal) return;
  document.getElementById('parentDailyLimit').value = state.settings.dailyLimitMin;
  document.getElementById('parentEyeInterval').value = state.settings.eyeIntervalMin;
  document.getElementById('parentEyeProtect').checked = state.settings.eyeProtect !== false;
  document.getElementById('parentEyeCare').checked = !!state.settings.eyeCare;
  document.getElementById('parentReportNote').value = state.settings.reportNote || '';
  document.getElementById('parentSettingsMsg').textContent = '';
  document.getElementById('parentSettingsMsg').className = 'profile-msg';
  document.getElementById('parentPosterMsg').textContent = '';
  renderParentStats();
  renderWeeklyPoster();
  modal.classList.remove('hidden');
}

function closeParentModal() {
  const modal = document.getElementById('parentModal');
  if (modal) modal.classList.add('hidden');
}

function getWeekRangeInfo() {
  const today = new Date();
  const day = today.getDay();
  const diffToMon = (day + 6) % 7;
  const start = new Date(today);
  start.setDate(today.getDate() - diffToMon);
  const keys = [];
  for (let i = 0; i < 7; i++) {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    keys.push(formatDateKey(d));
  }
  const end = new Date(start);
  end.setDate(start.getDate() + 6);
  return { start: formatDateKey(start), end: formatDateKey(end), keys };
}

function renderParentStats() {
  const today = getTodayKey();
  const week = getWeekRangeInfo();
  const todaySec = (state.usage.byDate[today] && state.usage.byDate[today].seconds) || 0;
  let weekSec = 0;
  week.keys.forEach((k) => {
    const d = state.usage.byDate[k];
    if (d) weekSec += d.seconds || 0;
  });
  const totals = Object.values(state.usage.byType || {}).reduce((acc, t) => {
    acc.correct += t.correct || 0;
    acc.total += t.total || 0;
    return acc;
  }, { correct: 0, total: 0 });
  const accuracy = totals.total > 0 ? `${Math.round((totals.correct / totals.total) * 100)}%` : '--';
  const items = Object.values(state.srs.items || {});
  const mastered = items.filter((it) => it && it.type === 'word' && (it.reps || 0) >= 2).length;
  const due = getSrsDueItems().length;

  const setText = (id, text) => {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  };
  setText('parentStatToday', `${Math.round(todaySec / 60)} 分钟`);
  setText('parentStatWeek', `${Math.round(weekSec / 60)} 分钟`);
  setText('parentStatAccuracy', accuracy);
  setText('parentStatMastered', `${mastered}`);
  setText('parentStatDue', `${due}`);
  setText('parentStatRewards', `${state.stickers.length} / ⭐${state.stars}`);

  const weakList = document.getElementById('parentWeakList');
  if (!weakList) return;
  const weakTypes = Object.entries(state.usage.byType || {})
    .map(([type, t]) => ({ type, wrong: (t.total || 0) - (t.correct || 0), total: t.total || 0 }))
    .filter((x) => x.wrong > 0)
    .sort((a, b) => b.wrong - a.wrong)
    .slice(0, 3);
  const weakWords = items
    .filter((it) => it && (it.lapses || 0) > 0)
    .sort((a, b) => (b.lapses || 0) - (a.lapses || 0))
    .slice(0, 4);
  const parts = [];
  if (weakTypes.length > 0) {
    parts.push(`<div><strong>待加强环节：</strong>${weakTypes.map((x) => `${STUDY_TYPE_LABELS[x.type] || x.type}（错 ${x.wrong} 次）`).join('、')}</div>`);
  } else {
    parts.push('<div><strong>待加强环节：</strong>暂无，表现很棒！</div>');
  }
  if (weakWords.length > 0) {
    parts.push(`<div><strong>容易忘记：</strong>${weakWords.map((w) => `${w.emoji || ''} ${w.word}`).join('、')}</div>`);
  }
  weakList.innerHTML = parts.join('');
}

function saveParentSettings() {
  const limitEl = document.getElementById('parentDailyLimit');
  const intervalEl = document.getElementById('parentEyeInterval');
  const limit = Math.max(0, Math.min(120, Number(limitEl.value) || 0));
  const interval = Math.max(5, Math.min(60, Number(intervalEl.value) || 15));
  state.settings.dailyLimitMin = limit;
  state.settings.eyeIntervalMin = interval;
  state.settings.eyeProtect = document.getElementById('parentEyeProtect').checked;
  state.settings.eyeCare = document.getElementById('parentEyeCare').checked;
  saveSettings();
  applyEyeCareMode();
  eyeSessionSeconds = 0;
  const msg = document.getElementById('parentSettingsMsg');
  msg.className = 'profile-msg ok';
  msg.textContent = '✅ 设置已保存';
  sfxCorrect();
}

function applyEyeCareMode() {
  document.body.classList.toggle('eye-care', !!state.settings.eyeCare);
}

// ---------- Weekly poster ----------
function canvasRoundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function wrapCanvasText(ctx, text, x, y, maxWidth, lineHeight, maxLines) {
  const chars = String(text || '').split('');
  let line = '';
  let lines = [];
  chars.forEach((ch) => {
    if (ch === '\n') {
      lines.push(line);
      line = '';
      return;
    }
    const test = line + ch;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = ch;
    } else {
      line = test;
    }
  });
  if (line) lines.push(line);
  if (lines.length > maxLines) lines = lines.slice(0, maxLines);
  lines.forEach((ln, idx) => ctx.fillText(ln, x, y + idx * lineHeight));
  return lines.length;
}

function computeWeeklyReportData() {
  const week = getWeekRangeInfo();
  let weekSec = 0;
  let weekReviews = 0;
  week.keys.forEach((k) => {
    const d = state.usage.byDate[k];
    if (d) {
      weekSec += d.seconds || 0;
      weekReviews += d.reviews || 0;
    }
  });
  const checkDays = week.keys.filter((k) => state.streakDays.includes(k)).length;
  const items = Object.values(state.srs.items || {}).filter(Boolean);
  const newItems = items.filter((it) => {
    if (!it.createdAt) return false;
    const key = formatDateKey(new Date(it.createdAt));
    return week.keys.includes(key);
  }).length;
  const mastered = items.filter((it) => it.type === 'word' && (it.reps || 0) >= 2).length;
  const profile = window.SunnyFamily ? window.SunnyFamily.getActiveProfile() : { name: '小太阳宝贝', avatar: '🌞' };
  return {
    week,
    minutes: Math.round(weekSec / 60),
    reviews: weekReviews,
    checkDays,
    newItems,
    mastered,
    profile
  };
}

function renderWeeklyPoster() {
  const canvas = document.getElementById('weeklyPosterCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const W = canvas.width;
  const H = canvas.height;
  const data = computeWeeklyReportData();
  const noteEl = document.getElementById('parentReportNote');
  const note = ((noteEl ? noteEl.value : state.settings.reportNote) || '宝贝这周真棒，继续加油！').trim();
  const fontFamily = '"PingFang SC", "Microsoft YaHei", system-ui, -apple-system, sans-serif';

  const grad = ctx.createLinearGradient(0, 0, 0, H);
  grad.addColorStop(0, '#fff7e6');
  grad.addColorStop(1, '#e0f2fe');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  ctx.fillStyle = 'rgba(253, 230, 138, 0.55)';
  ctx.beginPath(); ctx.arc(70, 74, 54, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(191, 219, 254, 0.6)';
  ctx.beginPath(); ctx.arc(W - 58, H - 96, 74, 0, Math.PI * 2); ctx.fill();

  canvasRoundRect(ctx, 26, 26, W - 52, H - 52, 28);
  ctx.fillStyle = '#fffdf7';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#fcd34d';
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.fillStyle = '#1f2d42';
  ctx.font = `bold 28px ${fontFamily}`;
  ctx.fillText('🌞 Sunny Kids', W / 2, 86);
  ctx.font = `bold 21px ${fontFamily}`;
  ctx.fillText('本周学习周报', W / 2, 120);
  ctx.fillStyle = '#ff7a59';
  ctx.font = `bold 20px ${fontFamily}`;
  ctx.fillText(`${data.profile.avatar || '🌞'} ${data.profile.name || '小太阳宝贝'}`, W / 2, 160);
  ctx.fillStyle = '#64748b';
  ctx.font = `13px ${fontFamily}`;
  ctx.fillText(`${data.week.start} ~ ${data.week.end}`, W / 2, 184);

  const tiles = [
    ['📅 本周打卡', `${data.checkDays} 天`],
    ['⏱️ 学习时长', `${data.minutes} 分钟`],
    ['🧠 复习次数', `${data.reviews} 次`],
    ['📚 新学内容', `${data.newItems} 个`],
    ['🏅 已掌握词汇', `${data.mastered} 个`],
    ['⭐ 星星 / 贴纸', `${state.stars} / ${state.stickers.length}`]
  ];
  const tileW = (W - 104 - 16) / 2;
  const tileH = 66;
  const startX = 52;
  const startY = 208;
  tiles.forEach((t, i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const x = startX + col * (tileW + 16);
    const y = startY + row * (tileH + 12);
    canvasRoundRect(ctx, x, y, tileW, tileH, 14);
    ctx.fillStyle = '#f8fafc';
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#e2e8f0';
    ctx.stroke();
    ctx.textAlign = 'left';
    ctx.fillStyle = '#64748b';
    ctx.font = `bold 12px ${fontFamily}`;
    ctx.fillText(t[0], x + 14, y + 24);
    ctx.fillStyle = '#1e293b';
    ctx.font = `bold 19px ${fontFamily}`;
    ctx.fillText(t[1], x + 14, y + 50);
  });

  // Sticker wall
  const stickerY = 466;
  ctx.textAlign = 'left';
  ctx.fillStyle = '#64748b';
  ctx.font = `bold 12px ${fontFamily}`;
  ctx.fillText('🏅 我的贴纸墙', 52, stickerY);
  const owned = new Set(state.stickers || []);
  const ownedStickers = STICKERS.filter((st) => owned.has(st.id));
  ctx.font = `22px ${fontFamily}`;
  if (ownedStickers.length === 0) {
    ctx.fillStyle = '#94a3b8';
    ctx.font = `13px ${fontFamily}`;
    ctx.fillText('还没有贴纸，继续学习攒星星兑换吧～', 52, stickerY + 28);
  } else {
    ctx.fillText(ownedStickers.slice(0, 12).map((st) => st.emoji).join(' '), 52, stickerY + 30);
  }

  // Parent note
  canvasRoundRect(ctx, 52, 512, W - 104, 96, 16);
  ctx.fillStyle = '#fff8e7';
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = '#fcd34d';
  ctx.stroke();
  ctx.textAlign = 'left';
  ctx.fillStyle = '#b45309';
  ctx.font = `bold 12px ${fontFamily}`;
  ctx.fillText('💌 家长寄语', 70, 536);
  ctx.fillStyle = '#334155';
  ctx.font = `15px ${fontFamily}`;
  wrapCanvasText(ctx, note, 70, 560, W - 140, 21, 2);

  ctx.textAlign = 'center';
  ctx.fillStyle = '#94a3b8';
  ctx.font = `11px ${fontFamily}`;
  ctx.fillText(`生成于 ${getTodayKey()} · Sunny Kids 英语乐园`, W / 2, H - 44);
}

function downloadWeeklyPoster() {
  const canvas = document.getElementById('weeklyPosterCanvas');
  if (!canvas) return;
  const msg = document.getElementById('parentPosterMsg');
  const filename = `sunny-kids-report-${getTodayKey()}.png`;
  const triggerDownload = (url) => {
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    msg.className = 'profile-msg ok';
    msg.textContent = '✅ 周报海报已保存！';
  };
  try {
    if (canvas.toBlob) {
      canvas.toBlob((blob) => {
        if (!blob) {
          triggerDownload(canvas.toDataURL('image/png'));
          return;
        }
        const url = URL.createObjectURL(blob);
        triggerDownload(url);
        setTimeout(() => URL.revokeObjectURL(url), 2000);
      }, 'image/png');
    } else {
      triggerDownload(canvas.toDataURL('image/png'));
    }
    sfxCorrect();
  } catch (err) {
    msg.className = 'profile-msg err';
    msg.textContent = '保存失败，请长按海报图片保存';
  }
}

// ---------- Study timer & eye protection ----------
function flushStudyTime() {
  if (pendingStudySeconds <= 0) return;
  const day = getTodayUsage();
  day.seconds = (day.seconds || 0) + pendingStudySeconds;
  pendingStudySeconds = 0;
  saveUsage();
}

function getDailyLimitStatus() {
  const today = getTodayKey();
  const base = Number(state.settings.dailyLimitMin) || 0;
  if (base <= 0) return { limited: false, limitSec: 0, usedSec: 0 };
  const extraMin = state.settings.dailyExtraDate === today ? Number(state.settings.dailyExtraMin || 0) : 0;
  const limitSec = (base + extraMin) * 60;
  const usedSec = ((state.usage.byDate[today] && state.usage.byDate[today].seconds) || 0) + pendingStudySeconds;
  return { limited: usedSec >= limitSec, limitSec, usedSec };
}

function studyTickEverySecond() {
  if (document.hidden || eyeRestActive) return;
  pendingStudySeconds += 1;
  eyeSessionSeconds += 1;
  if (pendingStudySeconds >= 15) flushStudyTime();
  const limit = getDailyLimitStatus();
  if (limit.limited) {
    showDailyLimitModal();
    return;
  }
  if (state.settings.eyeProtect !== false) {
    const intervalSec = Math.max(1, Number(state.settings.eyeIntervalMin) || 15) * 60;
    if (eyeSessionSeconds >= intervalSec) showEyeRestModal();
  }
}

function showEyeRestModal() {
  if (eyeRestActive) return;
  eyeRestActive = true;
  stopAllSpeech();
  const modal = document.getElementById('eyeRestModal');
  if (!modal) return;
  document.getElementById('eyeRestEmoji').textContent = '🌿';
  document.getElementById('eyeRestTitle').textContent = '休息一下眼睛吧～';
  document.getElementById('eyeRestDesc').textContent = '看看远处的绿色，眨眨眼睛，休息 20 秒吧～';
  const cd = document.getElementById('eyeRestCountdown');
  cd.classList.remove('hidden');
  const ok = document.getElementById('eyeRestOkBtn');
  ok.disabled = true;
  ok.textContent = '我休息好啦 ✓';
  document.getElementById('eyeRestParentBtn').classList.add('hidden');
  document.getElementById('eyeRestPinWrap').classList.add('hidden');
  document.getElementById('eyeRestPinMsg').textContent = '';
  modal.classList.remove('hidden');

  let remaining = 20;
  cd.textContent = String(remaining);
  if (eyeRestCountdownTimer) clearInterval(eyeRestCountdownTimer);
  eyeRestCountdownTimer = setInterval(() => {
    remaining -= 1;
    cd.textContent = String(Math.max(0, remaining));
    if (remaining <= 0) {
      clearInterval(eyeRestCountdownTimer);
      eyeRestCountdownTimer = null;
      ok.disabled = false;
      sfxPop();
    }
  }, 1000);
}

function showDailyLimitModal() {
  flushStudyTime();
  if (eyeRestActive) return;
  eyeRestActive = true;
  stopAllSpeech();
  const modal = document.getElementById('eyeRestModal');
  if (!modal) return;
  const limitMin = Number(state.settings.dailyLimitMin) || 20;
  const extraMin = state.settings.dailyExtraDate === getTodayKey() ? Number(state.settings.dailyExtraMin || 0) : 0;
  document.getElementById('eyeRestEmoji').textContent = '⏰';
  document.getElementById('eyeRestTitle').textContent = '今日学习时间到啦！';
  document.getElementById('eyeRestDesc').textContent = `今天已经学习 ${limitMin + extraMin} 分钟啦，休息一下，明天再继续吧～`;
  document.getElementById('eyeRestCountdown').classList.add('hidden');
  const ok = document.getElementById('eyeRestOkBtn');
  ok.disabled = true;
  ok.textContent = '休息一下';
  document.getElementById('eyeRestParentBtn').classList.remove('hidden');
  document.getElementById('eyeRestPinWrap').classList.add('hidden');
  document.getElementById('eyeRestPinMsg').textContent = '';
  modal.classList.remove('hidden');
}

function finishEyeRest() {
  if (eyeRestCountdownTimer) {
    clearInterval(eyeRestCountdownTimer);
    eyeRestCountdownTimer = null;
  }
  const modal = document.getElementById('eyeRestModal');
  if (modal) modal.classList.add('hidden');
  eyeRestActive = false;
  eyeSessionSeconds = 0;
  flushStudyTime();
}

function unlockDailyLimit() {
  const msg = document.getElementById('eyeRestPinMsg');
  const today = getTodayKey();
  if (!state.settings.parentPin) {
    grantDailyExtra(today);
    return;
  }
  const wrap = document.getElementById('eyeRestPinWrap');
  if (wrap.classList.contains('hidden')) {
    wrap.classList.remove('hidden');
    document.getElementById('eyeRestPinInput').value = '';
    msg.textContent = '';
    document.getElementById('eyeRestPinInput').focus();
    return;
  }
  const pin = document.getElementById('eyeRestPinInput').value.trim();
  if (!/^\d{4}$/.test(pin) || hashPin(pin) !== state.settings.parentPin) {
    msg.className = 'profile-msg err';
    msg.textContent = 'PIN 不正确，无法解锁';
    sfxWrong();
    return;
  }
  grantDailyExtra(today);
}

function grantDailyExtra(today) {
  const base = Number(state.settings.dailyExtraDate === today ? state.settings.dailyExtraMin || 0 : 0);
  state.settings.dailyExtraDate = today;
  state.settings.dailyExtraMin = base + 10;
  saveSettings();
  const modal = document.getElementById('eyeRestModal');
  if (modal) modal.classList.add('hidden');
  eyeRestActive = false;
  eyeSessionSeconds = 0;
  sfxCorrect();
}

function initPhase2() {
  normalizePhase2State();
  applyEyeCareMode();

  const safeBind = (id, event, handler) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener(event, handler);
  };

  // Review modal
  safeBind('startReviewBtn', 'click', () => {
    sfxPop();
    const btn = document.getElementById('startReviewBtn');
    if (btn && btn.dataset.mode === 'learn') {
      switchTab('words');
      return;
    }
    startReviewSession();
  });
  safeBind('closeReviewModalBtn', 'click', closeReviewModal);
  safeBind('reviewBackdrop', 'click', closeReviewModal);

  // Parent center
  safeBind('parentBtn', 'click', () => {
    sfxPop();
    openParentCenter();
  });
  safeBind('closePinModalBtn', 'click', closePinModal);
  safeBind('parentPinBackdrop', 'click', closePinModal);
  safeBind('pinSubmitBtn', 'click', submitPinModal);
  safeBind('forgotPinBtn', 'click', forgotParentPin);
  safeBind('pinInput', 'keydown', (e) => { if (e.key === 'Enter') submitPinModal(); });
  safeBind('pinConfirmInput', 'keydown', (e) => { if (e.key === 'Enter') submitPinModal(); });
  safeBind('closeParentModalBtn', 'click', closeParentModal);
  safeBind('parentBackdrop', 'click', closeParentModal);
  safeBind('parentSaveSettingsBtn', 'click', saveParentSettings);
  safeBind('parentChangePinBtn', 'click', () => {
    closeParentModal();
    state.settings.parentPin = '';
    saveSettings();
    openPinModal('setup');
  });
  safeBind('parentReportNote', 'input', () => {
    state.settings.reportNote = document.getElementById('parentReportNote').value;
    renderWeeklyPoster();
  });
  safeBind('parentReportNote', 'change', () => {
    state.settings.reportNote = document.getElementById('parentReportNote').value;
    saveSettings();
  });
  safeBind('parentDownloadPosterBtn', 'click', downloadWeeklyPoster);

  // Eye rest modal
  safeBind('eyeRestOkBtn', 'click', finishEyeRest);
  safeBind('eyeRestParentBtn', 'click', unlockDailyLimit);
  safeBind('eyeRestPinConfirmBtn', 'click', unlockDailyLimit);
  safeBind('eyeRestPinInput', 'keydown', (e) => { if (e.key === 'Enter') unlockDailyLimit(); });

  // Timers
  if (studyTickTimer) clearInterval(studyTickTimer);
  studyTickTimer = setInterval(studyTickEverySecond, 1000);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) flushStudyTime();
  });
  window.addEventListener('beforeunload', flushStudyTime);

  renderReviewCard();
}


// UI Init
function switchTab(target) {
  stopAbcReading();
  stopBookAutoPlay();
  stopRecording();
  if (window.SunnyAnalytics) window.SunnyAnalytics.track('tab_switch', target);
  document.querySelectorAll('.tab-btn').forEach((b) => b.classList.toggle('active', b.dataset.tab === target));
  document.querySelectorAll('.panel').forEach((p) => p.classList.toggle('active', p.id === `tab-${target}`));

  if (target === 'plan') {
    renderPlanPanel();
  } else if (target === 'quiz') {
    setQuizMode(state.quizMode);
  } else if (target === 'spelling' && !state.spellCurrent) {
    loadSpellingWord();
  } else if (target === 'sentence' && !state.sentCurrent) {
    loadSentence();
  } else if (target === 'book') {
    renderBookSetBar();
    renderBookPage();
  } else if (target === 'shadow') {
    renderShadowSceneBar();
    renderShadowScene();
  } else if (target === 'stickers') {
    renderStickerHouse();
  }
}

function init() {
  ensureTodayDaily();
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
      sfxPop();
      switchTab(btn.dataset.tab);
    });
  });

  initPlan();
  renderAlphabet();
  renderCategories();
  renderWords();
  initModal();
  initQuiz();
  initSpelling();
  initSentence();
  initBook();
  initShadow();
  initTracingCanvas();
  initProfilesAndSync();
  initPhase2();
  /* PHASE2-SRS START */
  if (window.SunnySRS) window.SunnySRS.init();
  /* PHASE2-SRS END */
  initPwa();
}

// PWA Support (Service Worker)
function initPwa() {
  if ('serviceWorker' in navigator && (location.protocol === 'http:' || location.protocol === 'https:')) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }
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
      recordDailyWord(cat.id, item.word);
      registerPracticeWord(item, true);
      /* PHASE2-SRS START */
      if (window.SunnySRS) window.SunnySRS.record({ id: `word:${item.word}` });
      /* PHASE2-SRS END */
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

  /* PHASE2-SRS START */
  if (window.SunnySRS) window.SunnySRS.record({ id: `letter:${item.letter}` });
  /* PHASE2-SRS END */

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

// Quiz Mini-Games & Adventure Map
function initQuiz() {
  document.querySelectorAll('.mode-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      sfxPop();
      state.activeStage = null;
      setQuizMode(btn.dataset.mode);
    });
  });

  document.getElementById('quizSpeakBtn').addEventListener('click', () => {
    if (!state.quizAnswer) return;
    speak(state.quizAnswer.word);
  });

  document.getElementById('nextQuestionBtn').addEventListener('click', () => {
    sfxPop();
    if (state.activeStage) {
      advanceStageQuestion();
    } else {
      generateQuestion();
    }
  });

  document.getElementById('backToMapBtn').addEventListener('click', () => {
    sfxPop();
    state.activeStage = null;
    setQuizMode('map');
  });

  document.getElementById('memoryRestartBtn').addEventListener('click', () => {
    sfxPop();
    initMemoryGame();
  });

  document.getElementById('bubbleSpeakBtn').addEventListener('click', () => {
    if (state.bubble.target) {
      sfxPop();
      speak(state.bubble.target.word);
    }
  });

  document.getElementById('bubbleNextBtn').addEventListener('click', () => {
    sfxPop();
    nextBubbleRound();
  });
}

function setQuizMode(mode) {
  state.quizMode = mode;
  document.querySelectorAll('.mode-btn').forEach((b) => b.classList.toggle('active', b.dataset.mode === mode));

  const mapArea = document.getElementById('quizMapArea');
  const classicArea = document.getElementById('quizClassicArea');
  const memArea = document.getElementById('quizMemoryArea');
  const bubArea = document.getElementById('quizBubbleArea');
  const stageBanner = document.getElementById('quizStageBanner');

  mapArea.classList.add('hidden');
  classicArea.classList.add('hidden');
  memArea.classList.add('hidden');
  bubArea.classList.add('hidden');

  if (mode === 'map' && !state.activeStage) {
    mapArea.classList.remove('hidden');
    renderStageMap();
  } else if (mode === 'memory') {
    memArea.classList.remove('hidden');
    if (state.memory.cards.length === 0) initMemoryGame();
  } else if (mode === 'bubble') {
    bubArea.classList.remove('hidden');
    if (!state.bubble.target) nextBubbleRound();
  } else {
    classicArea.classList.remove('hidden');
    stageBanner.classList.toggle('hidden', !state.activeStage);
    if (!state.activeStage && !state.quizAnswer) {
      generateQuestion();
    } else if (!state.activeStage) {
      generateQuestion();
    }
  }
}

function isStageUnlocked(idx) {
  if (idx === 0) return true;
  const prevCat = CATEGORIES[idx - 1];
  return Boolean(prevCat && state.mapStars[prevCat.id] > 0);
}

function renderStageMap() {
  const grid = document.getElementById('stageMapGrid');
  grid.innerHTML = '';

  let clearedCount = 0;
  let totalStars = 0;
  CATEGORIES.forEach((cat, idx) => {
    const stars = state.mapStars[cat.id] || 0;
    if (stars > 0) clearedCount += 1;
    totalStars += stars;
    const unlocked = isStageUnlocked(idx);

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `stage-card ${stars > 0 ? 'cleared' : ''} ${unlocked ? '' : 'locked'}`;
    btn.disabled = !unlocked;
    const starIcons = stars > 0
      ? '⭐'.repeat(stars) + '☆'.repeat(3 - stars)
      : (unlocked ? '☆☆☆' : '🔒');
    btn.innerHTML = `
      <span class="stage-num">第 ${idx + 1} 关</span>
      <span class="stage-icon">${cat.icon}</span>
      <span class="stage-name">${cat.name}${stars === 3 ? ' 🏆' : ''}</span>
      <span class="stage-stars">${starIcons}</span>
    `;
    if (unlocked) {
      btn.addEventListener('click', () => {
        sfxPop();
        startStageQuiz(cat);
      });
    }
    grid.appendChild(btn);
  });

  document.getElementById('mapProgressText').textContent = `已通关: ${clearedCount} / ${CATEGORIES.length} 关`;
  document.getElementById('mapTotalStars').textContent = `地图星星: ${totalStars} / ${CATEGORIES.length * 3}`;
}

function startStageQuiz(cat) {
  const pool = shuffle(cat.items);
  const questions = pool.slice(0, 5);
  state.activeStage = {
    catId: cat.id,
    name: cat.name,
    icon: cat.icon,
    questions,
    index: 0,
    correct: 0
  };
  state.quizMode = 'map';
  const mapArea = document.getElementById('quizMapArea');
  const classicArea = document.getElementById('quizClassicArea');
  const stageBanner = document.getElementById('quizStageBanner');
  mapArea.classList.add('hidden');
  classicArea.classList.remove('hidden');
  stageBanner.classList.remove('hidden');
  renderStageQuestion();
}

function renderStageQuestion() {
  const st = state.activeStage;
  if (!st) return;
  state.quizLocked = false;

  document.getElementById('stageBannerTitle').textContent = `${st.icon} ${st.name}岛`;
  document.getElementById('stageQuestionPill').textContent = `第 ${st.index + 1} / ${st.questions.length} 题`;
  document.getElementById('quizFeedback').textContent = '';
  document.getElementById('quizFeedback').className = 'quiz-feedback';
  document.getElementById('quizWordPicture').classList.add('hidden');
  document.getElementById('quizPromptText').textContent = '听一听，找出这一关的单词！';
  document.getElementById('quizSpeakLabel').textContent = '听发音';
  document.getElementById('nextQuestionBtn').textContent =
    st.index + 1 >= st.questions.length ? '查看成绩 🏆' : '下一题 ➡️';

  const cat = CATEGORIES.find((c) => c.id === st.catId);
  const answer = st.questions[st.index];
  const distractors = shuffle((cat ? cat.items : getAllWordItems()).filter((x) => x.word !== answer.word)).slice(0, 3);
  const choices = shuffle([answer, ...distractors]);
  state.quizAnswer = answer;

  const optionsEl = document.getElementById('quizOptions');
  optionsEl.innerHTML = '';
  choices.forEach((item) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'quiz-option';
    const visual = item.colorHex
      ? `<span class="color-blob" style="background:${item.colorHex};width:52px;height:52px;border-radius:50%;display:inline-block;"></span>`
      : `<span class="opt-emoji">${item.emoji}</span>`;
    btn.innerHTML = `
      ${visual}
      <span class="opt-label zh-hint">${item.zh}</span>
    `;
    btn.addEventListener('click', () => handleAnswer(btn, item.word === answer.word, answer.word));
    optionsEl.appendChild(btn);
  });

  setTimeout(() => speak(answer.word), 200);
}

function advanceStageQuestion() {
  const st = state.activeStage;
  if (!st) return;
  if (!state.quizLocked) {
    const fb = document.getElementById('quizFeedback');
    fb.textContent = '先选一个答案再继续哦～';
    fb.className = 'quiz-feedback try';
    return;
  }
  if (st.index + 1 >= st.questions.length) {
    const earned = st.correct >= 5 ? 3 : st.correct >= 3 ? 2 : 1;
    const prev = state.mapStars[st.catId] || 0;
    if (earned > prev) {
      state.mapStars[st.catId] = earned;
      localStorage.setItem('sunny_kids_map_stars', JSON.stringify(state.mapStars));
    }
    const bonus = earned === 3 ? 4 : earned === 2 ? 2 : 1;
    addStars(bonus);
    sfxCorrect();
    launchConfetti();
    recordDailyQuiz('map', 1);

    const fb = document.getElementById('quizFeedback');
    fb.textContent = `🏆 闯关成功！答对 ${st.correct}/${st.questions.length} 题，获得 ${'⭐'.repeat(earned)} (+${bonus} 星星)`;
    fb.className = 'quiz-feedback good';
    speak('You did it!');

    setTimeout(() => {
      state.activeStage = null;
      document.getElementById('nextQuestionBtn').textContent = '下一题 ➡️';
      setQuizMode('map');
    }, 1500);
  } else {
    st.index += 1;
    renderStageQuestion();
  }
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
  document.getElementById('nextQuestionBtn').textContent = '下一题 ➡️';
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
  if (state.quizAnswer && state.quizAnswer.word) {
    registerPracticeWord(state.quizAnswer, isRight);
    /* PHASE2-SRS START */
    if (window.SunnySRS) window.SunnySRS.record({ id: `word:${state.quizAnswer.word}`, correct: isRight });
    /* PHASE2-SRS END */
  }
  trackAnswer('quiz', isRight);

  if (isRight) {
    state.quizLocked = true;
    state.streak += 1;
    if (state.activeStage) {
      state.activeStage.correct += 1;
    } else {
      recordDailyQuiz('quiz', 1);
    }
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

// Mini-Game: Memory Flip Cards
function initMemoryGame() {
  const pairCount = state.ageLevel === 'explorer' ? 6 : 4;
  const pool = shuffle(getAllWordItems()).slice(0, pairCount);
  const cards = [];
  pool.forEach((item) => {
    cards.push({ id: `${item.word}-word`, key: item.word, type: 'word', text: item.word, emoji: item.emoji, matched: false, flipped: false });
    cards.push({ id: `${item.word}-pic`, key: item.word, type: 'pic', text: item.word, emoji: item.emoji, matched: false, flipped: false });
  });
  state.memory = {
    cards: shuffle(cards),
    flipped: [],
    matchedPairs: 0,
    totalPairs: pairCount,
    moves: 0,
    locked: false
  };
  document.getElementById('memoryFeedback').textContent = '';
  document.getElementById('memoryFeedback').className = 'quiz-feedback';
  renderMemoryGrid();
}

function renderMemoryGrid() {
  const grid = document.getElementById('memoryGrid');
  grid.innerHTML = '';
  document.getElementById('memoryMoves').textContent = `步数: ${state.memory.moves}`;
  document.getElementById('memoryPairs').textContent = `配对: ${state.memory.matchedPairs} / ${state.memory.totalPairs}`;

  state.memory.cards.forEach((card, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `mem-card ${card.flipped ? 'flipped' : ''} ${card.matched ? 'matched' : ''}`;
    btn.innerHTML = `
      <div class="mem-inner">
        <div class="mem-face mem-front">?</div>
        <div class="mem-face mem-back">
          ${card.type === 'pic'
            ? `<span class="mem-emoji">${card.emoji}</span>`
            : `<span class="mem-word">${card.text}</span>`}
        </div>
      </div>
    `;
    btn.addEventListener('click', () => handleMemoryFlip(idx));
    grid.appendChild(btn);
  });
}

function handleMemoryFlip(idx) {
  const m = state.memory;
  if (m.locked) return;
  const card = m.cards[idx];
  if (!card || card.flipped || card.matched) return;

  card.flipped = true;
  m.flipped.push(idx);
  sfxPop();
  speak(card.key);
  renderMemoryGrid();

  if (m.flipped.length < 2) return;
  m.moves += 1;
  m.locked = true;
  const [i1, i2] = m.flipped;
  const c1 = m.cards[i1];
  const c2 = m.cards[i2];

  if (c1.key === c2.key) {
    c1.matched = true;
    c2.matched = true;
    m.matchedPairs += 1;
    m.flipped = [];
    m.locked = false;
    sfxCorrect();
    renderMemoryGrid();
    const matchedWord = getAllWordItems().find((w) => w.word.toLowerCase() === c1.key.toLowerCase());
    registerPracticeWord(matchedWord || { word: c1.key, zh: '', emoji: c1.emoji }, true);
    trackAnswer('memory', true);

    if (m.matchedPairs >= m.totalPairs) {
      addStars(3);
      launchConfetti();
      recordDailyQuiz('memory', 1);
      const fb = document.getElementById('memoryFeedback');
      fb.textContent = `🎉 全部配对成功！用了 ${m.moves} 步，+3 星星`;
      fb.className = 'quiz-feedback good';
      speak('Awesome!');
    }
  } else {
    setTimeout(() => {
      c1.flipped = false;
      c2.flipped = false;
      m.flipped = [];
      m.locked = false;
      sfxWrong();
      renderMemoryGrid();
    }, 850);
  }
}

// Mini-Game: Pop the Bubble
const BUBBLE_COLORS = ['#93c5fd', '#fca5a5', '#fde047', '#86efac', '#d8b4fe', '#fdba74', '#f9a8d4'];

function nextBubbleRound() {
  const count = state.ageLevel === 'explorer' ? 7 : 5;
  const pool = shuffle(getAllWordItems()).slice(0, count);
  const target = pool[Math.floor(Math.random() * pool.length)];
  state.bubble.items = pool;
  state.bubble.target = target;
  state.bubble.roundLocked = false;

  const fb = document.getElementById('bubbleFeedback');
  fb.textContent = '';
  fb.className = 'quiz-feedback';
  document.getElementById('bubbleScore').textContent = `命中: ${state.bubble.score}`;
  document.getElementById('bubbleStreak').textContent = `连中: ${state.bubble.streak}`;

  const arena = document.getElementById('bubbleArena');
  arena.innerHTML = '';
  pool.forEach((item, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'bubble-btn';
    btn.style.setProperty('--bubble-color', BUBBLE_COLORS[idx % BUBBLE_COLORS.length]);
    btn.style.animationDelay = `${(idx * 0.35).toFixed(2)}s`;
    btn.innerHTML = `
      <span class="bub-emoji">${item.emoji}</span>
      <span class="bub-label zh-hint">${item.zh}</span>
    `;
    btn.addEventListener('click', () => handleBubblePop(btn, item));
    arena.appendChild(btn);
  });

  setTimeout(() => speak(target.word), 200);
}

function handleBubblePop(btn, item) {
  const b = state.bubble;
  if (b.roundLocked || !b.target) return;
  const fb = document.getElementById('bubbleFeedback');
  if (item.word === b.target.word) {
    b.roundLocked = true;
    b.score += 1;
    b.streak += 1;
    btn.classList.add('popped');
    sfxCorrect();
    addStars(1);
    launchConfetti();
    registerPracticeWord(item, true);
    trackAnswer('bubble', true);
    recordDailyQuiz('bubble', 1);
    document.getElementById('bubbleScore').textContent = `命中: ${b.score}`;
    document.getElementById('bubbleStreak').textContent = `连中: ${b.streak}`;
    const praise = PRAISE_WORDS[Math.floor(Math.random() * PRAISE_WORDS.length)];
    fb.textContent = `🎈 砰！${praise} 是 ${item.word}！+1 星星`;
    fb.className = 'quiz-feedback good';
    speak(`${praise} ${item.word}`);
    setTimeout(() => {
      if (state.quizMode === 'bubble') nextBubbleRound();
    }, 1250);
  } else {
    b.streak = 0;
    trackAnswer('bubble', false);
    document.getElementById('bubbleStreak').textContent = `连中: ${b.streak}`;
    btn.classList.add('wrong');
    sfxWrong();
    fb.textContent = '不是这个泡泡哦，再听一遍试试～';
    fb.className = 'quiz-feedback try';
    speak(b.target.word);
    setTimeout(() => btn.classList.remove('wrong'), 420);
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
    registerPracticeWord(state.spellCurrent, true);
    /* PHASE2-SRS START */
    if (window.SunnySRS) window.SunnySRS.record({ id: `word:${state.spellCurrent.word}`, correct: true });
    /* PHASE2-SRS END */
    trackAnswer('spelling', true);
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
    registerPracticeWord(state.spellCurrent, false);
    /* PHASE2-SRS START */
    if (window.SunnySRS) window.SunnySRS.record({ id: `word:${state.spellCurrent.word}`, correct: false });
    /* PHASE2-SRS END */
    trackAnswer('spelling', false);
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
    /* PHASE2-SRS START */
    if (window.SunnySRS) window.SunnySRS.record({ id: `sentence:${state.sentCurrent.text}` });
    /* PHASE2-SRS END */
  });

  document.getElementById('sentCheckBtn').addEventListener('click', () => {
    if (!state.sentCurrent || state.sentLocked) return;
    const answer = state.sentPicked.map((p) => p.word).join(' ');
    const fb = document.getElementById('sentFeedback');
    if (answer === state.sentCurrent.text) {
      state.sentLocked = true;
      state.sentDone += 1;
      registerPracticeSentence(state.sentCurrent, true);
      /* PHASE2-SRS START */
      if (window.SunnySRS) window.SunnySRS.record({ id: `sentence:${state.sentCurrent.text}`, correct: true });
      /* PHASE2-SRS END */
      trackAnswer('sentence', true);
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
      registerPracticeSentence(state.sentCurrent, false);
      /* PHASE2-SRS START */
      if (window.SunnySRS) window.SunnySRS.record({ id: `sentence:${state.sentCurrent.text}`, correct: false });
      /* PHASE2-SRS END */
      trackAnswer('sentence', false);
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
  if (window.SunnyFamily) window.SunnyFamily.scheduleAutoPush();
}

function initBook() {
  renderBookSetBar();
  const totalBadge = document.getElementById('bookTotalBadge');
  if (totalBadge) totalBadge.textContent = `共 ${BOOK_SETS.length} 套绘本`;

  document.getElementById('bookListenBtn').addEventListener('click', (e) => {
    stopBookAutoPlay();
    stopRecording();
    sfxPop();
    const page = getActiveBookSet().pages[state.bookPageIdx];
    speak(page.text, null, {
      buttonEl: e.currentTarget,
      feedbackEl: document.getElementById('bookDetectBox')
    });
  });

  document.getElementById('bookAutoBtn').addEventListener('click', () => {
    sfxPop();
    if (state.bookAutoPlaying) {
      stopBookAutoPlay();
    } else {
      startBookAutoPlay();
    }
  });

  document.getElementById('bookWordBtn').addEventListener('click', (e) => {
    stopBookAutoPlay();
    stopRecording();
    sfxPop();
    const page = getActiveBookSet().pages[state.bookPageIdx];
    speak(page.word, null, {
      buttonEl: e.currentTarget,
      feedbackEl: document.getElementById('bookDetectBox')
    });
  });

  document.getElementById('bookMicBtn').addEventListener('click', () => {
    stopBookAutoPlay();
    if (state.isRecording) {
      stopRecording();
    } else {
      startReadAloudCheck();
    }
  });

  document.getElementById('bookSelfCheckBtn').addEventListener('click', () => {
    markBookPagePassed('self');
  });

  const bookRecBtn = document.getElementById('bookRecBtn');
  const bookReplayBtn = document.getElementById('bookReplayBtn');
  const bookCompareBtn = document.getElementById('bookCompareBtn');
  const getBookVoiceKey = () => `book:${state.bookSetId}:${state.bookPageIdx}`;

  if (bookRecBtn) {
    bookRecBtn.addEventListener('click', () => {
      if (!window.SunnyFamily) return;
      stopBookAutoPlay();
      stopRecording();
      const vKey = getBookVoiceKey();
      const detectBox = document.getElementById('bookDetectBox');
      window.SunnyFamily.voice.toggleRecord(vKey, {
        onStart: () => {
          bookRecBtn.classList.add('recording');
          bookRecBtn.textContent = '⏹️ 点我停止';
          if (detectBox) {
            detectBox.className = 'book-detect-box';
            detectBox.textContent = '🎙️ 正在录你的声音（最多 10 秒），读完点「停止」就能回放啦！';
          }
        },
        onStop: (hadAudio) => {
          bookRecBtn.classList.remove('recording');
          bookRecBtn.textContent = hadAudio ? '🎙️ 重录我的声音' : '🎙️ 录我读';
          updateBookReplayButtons();
          if (hadAudio && detectBox) {
            sfxPop();
            detectBox.className = 'book-detect-box good';
            detectBox.textContent = '✨ 录好啦！点「🔁 听我读」或「⚖️ 原声对比」听听看吧（录音仅保存在本机内存，不上传）。';
          }
        },
        onError: () => {
          bookRecBtn.classList.remove('recording');
          bookRecBtn.textContent = '🎙️ 录我读';
          if (detectBox) {
            detectBox.className = 'book-detect-box mid';
            detectBox.textContent = '当前环境无法访问麦克风，请检查浏览器录音权限。';
          }
        }
      });
    });
  }

  if (bookReplayBtn) {
    bookReplayBtn.addEventListener('click', () => {
      if (!window.SunnyFamily) return;
      stopAllSpeech();
      stopBookAutoPlay();
      const vKey = getBookVoiceKey();
      bookReplayBtn.textContent = '🔊 播放中...';
      window.SunnyFamily.voice.playRecording(vKey, () => {
        bookReplayBtn.textContent = '🔁 听我读';
      });
    });
  }

  if (bookCompareBtn) {
    bookCompareBtn.addEventListener('click', () => {
      if (!window.SunnyFamily) return;
      stopBookAutoPlay();
      stopRecording();
      const vKey = getBookVoiceKey();
      const page = getActiveBookSet().pages[state.bookPageIdx];
      bookCompareBtn.textContent = '🔊 播放原声...';
      speak(page.text, () => {
        bookCompareBtn.textContent = '🔁 播放你的...';
        setTimeout(() => {
          window.SunnyFamily.voice.playRecording(vKey, () => {
            bookCompareBtn.textContent = '⚖️ 原声对比';
          });
        }, 260);
      });
    });
  }

  document.getElementById('bookPrevBtn').addEventListener('click', () => {
    stopBookAutoPlay();
    stopRecording();
    const set = getActiveBookSet();
    state.bookPageIdx = (state.bookPageIdx - 1 + set.pages.length) % set.pages.length;
    sfxPop();
    renderBookPage();
  });

  document.getElementById('bookNextBtn').addEventListener('click', () => {
    stopBookAutoPlay();
    stopRecording();
    const set = getActiveBookSet();
    state.bookPageIdx = (state.bookPageIdx + 1) % set.pages.length;
    sfxPop();
    renderBookPage();
  });
}

function renderBookSetBar() {
  const setBar = document.getElementById('bookSetBar');
  if (!setBar) return;
  setBar.innerHTML = '';
  BOOK_SETS.forEach((set) => {
    const passed = set.pages.filter((_, i) => state.bookPassed[getBookKey(set.id, i)]).length;
    const isDone = passed >= set.pages.length;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `cat-btn ${set.id === state.bookSetId ? 'active' : ''} ${isDone ? 'done' : ''}`;
    btn.innerHTML = `${set.icon} ${set.name}${passed > 0 ? `<span class="chip-badge">${isDone ? '✓' : `${passed}/${set.pages.length}`}</span>` : ''}`;
    btn.addEventListener('click', () => {
      stopBookAutoPlay();
      stopRecording();
      state.bookSetId = set.id;
      state.bookPageIdx = 0;
      renderBookSetBar();
      sfxPop();
      renderBookPage();
    });
    setBar.appendChild(btn);
  });
}

let bookAutoTimer = null;

function startBookAutoPlay() {
  stopRecording();
  state.bookAutoPlaying = true;
  const autoBtn = document.getElementById('bookAutoBtn');
  if (autoBtn) {
    autoBtn.classList.add('playing');
    autoBtn.textContent = '⏹ 停止连读';
  }

  const playCurrent = () => {
    if (!state.bookAutoPlaying) return;
    const set = getActiveBookSet();
    const page = set.pages[state.bookPageIdx];
    renderBookPage();
    speak(page.text, () => {
      if (!state.bookAutoPlaying) return;
      bookAutoTimer = setTimeout(() => {
        if (!state.bookAutoPlaying) return;
        if (state.bookPageIdx + 1 >= set.pages.length) {
          stopBookAutoPlay();
          const box = document.getElementById('bookDetectBox');
          if (box) {
            box.className = 'book-detect-box good';
            box.textContent = `🎉 《${set.name}》全套绘本连读完成啦！`;
          }
          launchConfetti();
        } else {
          state.bookPageIdx += 1;
          playCurrent();
        }
      }, 950);
    });
  };
  playCurrent();
}

function stopBookAutoPlay() {
  state.bookAutoPlaying = false;
  if (bookAutoTimer) {
    clearTimeout(bookAutoTimer);
    bookAutoTimer = null;
  }
  const autoBtn = document.getElementById('bookAutoBtn');
  if (autoBtn) {
    autoBtn.classList.remove('playing');
    autoBtn.textContent = '▶️ 自动连读';
  }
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

  // Progress dots 1..N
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
      stopBookAutoPlay();
      stopRecording();
      state.bookPageIdx = idx;
      sfxPop();
      renderBookPage();
    });
    dots.appendChild(dot);
  });

  document.getElementById('bookSelfCheckBtn').classList.add('hidden');
  updateBookReplayButtons();
}

function updateBookReplayButtons() {
  const recBtn = document.getElementById('bookRecBtn');
  const replayBtn = document.getElementById('bookReplayBtn');
  const compareBtn = document.getElementById('bookCompareBtn');
  if (!recBtn || !replayBtn || !compareBtn || !window.SunnyFamily) return;
  const vKey = `book:${state.bookSetId}:${state.bookPageIdx}`;
  const hasRec = window.SunnyFamily.voice.hasRecording(vKey);
  recBtn.classList.remove('recording');
  recBtn.textContent = hasRec ? '🎙️ 重录我的声音' : '🎙️ 录我读';
  replayBtn.classList.toggle('hidden', !hasRec);
  compareBtn.classList.toggle('hidden', !hasRec);
}

function normalizeWords(str) {
  return (str || '')
    .toLowerCase()
    .replace(/[^a-z\s']/g, ' ')
    .split(/\s+/)
    .filter(Boolean);
}

// Shared Speech Recognition Helper (reused by Picture Book & Scene Shadowing)
let activeMicBtn = null;
let activeMicDefaultLabel = '🎤 跟读检测';

function runSpeechCheck({ targetText, targetWord = '', micBtn = null, defaultLabel = '🎤 跟读检测', onNoSupport, onStart, onResult, onError }) {
  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRec) {
    if (onNoSupport) onNoSupport();
    return;
  }

  stopRecording();
  stopAllSpeech();
  sfxPop();

  recognition = new SpeechRec();
  recognition.lang = 'en-US';
  recognition.interimResults = false;
  recognition.maxAlternatives = 3;

  state.isRecording = true;
  activeMicBtn = micBtn;
  activeMicDefaultLabel = defaultLabel;
  if (micBtn) {
    micBtn.classList.add('recording');
    micBtn.textContent = '⏹ 正在听...';
  }
  if (onStart) onStart();

  recognition.onresult = (event) => {
    const alts = Array.from(event.results[0] || []);
    const targetWords = normalizeWords(targetText);
    const targetWordLower = String(targetWord || '').toLowerCase();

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
    const hitTargetWord = targetWordLower
      ? bestMatched.has(targetWordLower) ||
        normalizeWords(bestTranscript).some((w) => w.startsWith(targetWordLower.slice(0, Math.max(3, targetWordLower.length - 1))))
      : pct >= 50;

    const wordChips = targetWords
      .map((w) => `<span class="dw-chip ${bestMatched.has(w) ? 'ok' : 'miss'}">${w}</span>`)
      .join('');

    if (onResult) {
      onResult({ pct, bestTranscript, wordChips, hitTargetWord, passed: pct >= 70 || (pct >= 50 && hitTargetWord) });
    }
  };

  recognition.onerror = (err) => {
    const code = err && err.error;
    if (onError) onError(code);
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

function startReadAloudCheck() {
  const box = document.getElementById('bookDetectBox');
  const micBtn = document.getElementById('bookMicBtn');
  const selfBtn = document.getElementById('bookSelfCheckBtn');
  const page = getActiveBookSet().pages[state.bookPageIdx];

  runSpeechCheck({
    targetText: page.text,
    targetWord: page.word,
    micBtn,
    defaultLabel: '🎤 跟读检测',
    onNoSupport: () => {
      box.className = 'book-detect-box mid';
      box.innerHTML = '当前浏览器暂不支持麦克风语音检测（建议使用 <b>Chrome / Edge</b>）。你也可以先听示范跟读，再点下方「我读好啦」记录进度！';
      selfBtn.classList.remove('hidden');
    },
    onStart: () => {
      box.className = 'book-detect-box';
      box.innerHTML = `🎙️ 请大声读出：<b>${page.text}</b>`;
    },
    onResult: ({ pct, bestTranscript, wordChips, hitTargetWord, passed }) => {
      if (passed) {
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
    },
    onError: (code) => {
      box.className = 'book-detect-box mid';
      if (code === 'not-allowed' || code === 'service-not-allowed') {
        box.innerHTML = '没有获得麦克风权限，请在浏览器地址栏允许麦克风后再试。';
      } else if (code === 'no-speech') {
        box.innerHTML = '没有听到声音哦，靠近麦克风大声读试试～';
      } else {
        box.innerHTML = `语音检测暂时不可用（${code || 'error'}），可以点「我读好啦」手动打卡。`;
      }
      selfBtn.classList.remove('hidden');
    }
  });
}

function stopRecording() {
  if (recognition) {
    try { recognition.stop(); } catch (_) {}
  }
  stopRecordingUI();
}

function stopRecordingUI() {
  state.isRecording = false;
  if (activeMicBtn) {
    activeMicBtn.classList.remove('recording');
    activeMicBtn.textContent = activeMicDefaultLabel;
    activeMicBtn = null;
  }
}

function markBookPagePassed(source) {
  const set = getActiveBookSet();
  const key = getBookKey(set.id, state.bookPageIdx);
  const firstTime = !state.bookPassed[key];
  state.bookPassed[key] = true;
  /* PHASE2-SRS START */
  if (window.SunnySRS) window.SunnySRS.record({ id: `book:${set.id}:${state.bookPageIdx}`, correct: true });
  /* PHASE2-SRS END */
  saveBookProgress();
  recordDailyBook(set.id, state.bookPageIdx);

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
  renderBookSetBar();
}

// =========================================================
// Daily Scene Shadowing Section (tab-shadow)
// =========================================================
function getActiveShadowScene() {
  return SHADOW_SCENES.find((s) => s.id === state.shadowSceneId) || SHADOW_SCENES[0];
}

function getShadowKey(sceneId, idx) {
  return `${sceneId}:${idx}`;
}

function initShadow() {
  renderShadowSceneBar();
  renderShadowScene();
}

function renderShadowSceneBar() {
  const bar = document.getElementById('shadowSceneBar');
  if (!bar) return;
  bar.innerHTML = '';
  SHADOW_SCENES.forEach((sc) => {
    const done = sc.items.filter((_, i) => state.shadowDone[getShadowKey(sc.id, i)]).length;
    const isComplete = done >= sc.items.length;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `cat-btn ${sc.id === state.shadowSceneId ? 'active' : ''} ${isComplete ? 'done' : ''}`;
    btn.innerHTML = `${sc.icon} ${sc.name}${done > 0 ? `<span class="chip-badge">${isComplete ? '✓' : `${done}/${sc.items.length}`}</span>` : ''}`;
    btn.addEventListener('click', () => {
      stopRecording();
      state.shadowSceneId = sc.id;
      sfxPop();
      renderShadowSceneBar();
      renderShadowScene();
    });
    bar.appendChild(btn);
  });
}

function renderShadowScene() {
  const sc = getActiveShadowScene();
  const list = document.getElementById('shadowList');
  if (!list) return;
  list.innerHTML = '';

  const doneCount = sc.items.filter((_, i) => state.shadowDone[getShadowKey(sc.id, i)]).length;
  const pct = Math.round((doneCount / sc.items.length) * 100);
  document.getElementById('shadowProgressPill').textContent = `已跟读: ${doneCount} / ${sc.items.length}`;
  document.getElementById('shadowProgressFill').style.width = `${pct}%`;
  document.getElementById('shadowSceneStars').textContent = `⭐ ${doneCount * 2}`;
  document.getElementById('shadowTipBanner').textContent = `${sc.icon} ${sc.name}：${sc.desc}`;

  const hasSpeechRec = Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);

  sc.items.forEach((item, idx) => {
    const key = getShadowKey(sc.id, idx);
    const isDone = Boolean(state.shadowDone[key]);
    const card = document.createElement('div');
    card.className = `shadow-card ${isDone ? 'done' : ''}`;

    const fbEl = document.createElement('div');
    fbEl.className = `shadow-feedback ${isDone ? 'good' : ''}`;
    fbEl.textContent = isDone ? '✅ 已完成跟读！可以再读一遍更熟练。' : '';

    const listenBtn = document.createElement('button');
    listenBtn.type = 'button';
    listenBtn.className = 'action-btn secondary small';
    listenBtn.textContent = '🔊 听示范';
    listenBtn.addEventListener('click', () => {
      stopRecording();
      sfxPop();
      speak(item.text, null, { buttonEl: listenBtn });
    });

    const micBtn = document.createElement('button');
    micBtn.type = 'button';
    micBtn.className = 'action-btn primary small';
    micBtn.textContent = '🎤 跟读检测';
    micBtn.addEventListener('click', () => {
      if (state.isRecording && activeMicBtn === micBtn) {
        stopRecording();
        return;
      }
      runSpeechCheck({
        targetText: item.text,
        micBtn,
        defaultLabel: '🎤 跟读检测',
        onNoSupport: () => {
          fbEl.className = 'shadow-feedback mid';
          fbEl.textContent = '当前浏览器不支持语音检测，点「我读完啦」也能打卡领星星哦！';
        },
        onStart: () => {
          fbEl.className = 'shadow-feedback';
          fbEl.textContent = `🎙️ 请大声跟读：${item.text}`;
        },
        onResult: ({ pct: scorePct, bestTranscript, passed }) => {
          if (passed) {
            fbEl.className = 'shadow-feedback good';
            fbEl.textContent = `🎉 超棒！匹配度 ${scorePct}%（${bestTranscript}）`;
            markShadowDone(sc.id, idx, card, fbEl);
          } else {
            fbEl.className = 'shadow-feedback mid';
            fbEl.textContent = `听到：${bestTranscript || '空'}（${scorePct}%），再跟读一次或点「我读完啦」！`;
            sfxPop();
          }
        },
        onError: () => {
          fbEl.className = 'shadow-feedback mid';
          fbEl.textContent = '麦克风暂时不可用，可以点「我读完啦」手动打卡哦。';
        }
      });
    });

    const selfBtn = document.createElement('button');
    selfBtn.type = 'button';
    selfBtn.className = 'mini-btn reward';
    selfBtn.textContent = isDone ? '再打一次卡' : '我读完啦 ⭐';
    selfBtn.title = hasSpeechRec ? '也可以直接手动打卡' : '手动打卡领取星星';
    selfBtn.addEventListener('click', () => {
      markShadowDone(sc.id, idx, card, fbEl);
    });

    const vKey = `shadow:${sc.id}:${idx}`;
    const recBtn = document.createElement('button');
    recBtn.type = 'button';
    recBtn.className = 'mini-btn';
    recBtn.textContent = (window.SunnyFamily && window.SunnyFamily.voice.hasRecording(vKey)) ? '🎙️ 重录' : '🎙️ 录我读';

    const replayBtn = document.createElement('button');
    replayBtn.type = 'button';
    replayBtn.className = `mini-btn ${(window.SunnyFamily && window.SunnyFamily.voice.hasRecording(vKey)) ? '' : 'hidden'}`;
    replayBtn.textContent = '🔁 听我读';

    recBtn.addEventListener('click', () => {
      if (!window.SunnyFamily) return;
      stopRecording();
      window.SunnyFamily.voice.toggleRecord(vKey, {
        onStart: () => {
          recBtn.classList.add('recording');
          recBtn.textContent = '⏹️ 停止';
          fbEl.className = 'shadow-feedback';
          fbEl.textContent = '🎙️ 正在录音（仅本机内存回放，不上传）...';
        },
        onStop: (hadAudio) => {
          recBtn.classList.remove('recording');
          recBtn.textContent = hadAudio ? '🎙️ 重录' : '🎙️ 录我读';
          replayBtn.classList.toggle('hidden', !hadAudio);
          if (hadAudio) {
            sfxPop();
            fbEl.className = 'shadow-feedback good';
            fbEl.textContent = '✨ 录好啦！点「🔁 听我读」回放对比原声吧。';
          }
        },
        onError: () => {
          recBtn.classList.remove('recording');
          recBtn.textContent = '🎙️ 录我读';
          fbEl.className = 'shadow-feedback mid';
          fbEl.textContent = '无法使用麦克风，请检查浏览器录音权限。';
        }
      });
    });

    replayBtn.addEventListener('click', () => {
      if (!window.SunnyFamily) return;
      stopAllSpeech();
      replayBtn.textContent = '🔊 播放中...';
      window.SunnyFamily.voice.playRecording(vKey, () => {
        replayBtn.textContent = '🔁 听我读';
      });
    });

    const head = document.createElement('div');
    head.className = 'shadow-card-head';
    head.innerHTML = `
      <span class="shadow-emoji">${item.emoji}</span>
      <div>
        <div class="shadow-en">${item.text}</div>
        <div class="shadow-zh zh-hint">${item.zh}</div>
      </div>
    `;

    const tip = document.createElement('div');
    tip.className = 'shadow-tip zh-hint';
    tip.textContent = `💡 ${item.tip}`;

    const actions = document.createElement('div');
    actions.className = 'shadow-actions';
    actions.appendChild(listenBtn);
    if (hasSpeechRec) actions.appendChild(micBtn);
    actions.appendChild(recBtn);
    actions.appendChild(replayBtn);
    actions.appendChild(selfBtn);

    card.appendChild(head);
    card.appendChild(tip);
    card.appendChild(actions);
    card.appendChild(fbEl);
    list.appendChild(card);
  });
}

function markShadowDone(sceneId, idx, cardEl, fbEl) {
  const key = getShadowKey(sceneId, idx);
  const firstTime = !state.shadowDone[key];
  state.shadowDone[key] = true;
  localStorage.setItem('sunny_kids_shadow_done', JSON.stringify(state.shadowDone));
  if (window.SunnyFamily) window.SunnyFamily.scheduleAutoPush();
  recordDailyShadow(sceneId, idx);

  sfxCorrect();
  if (firstTime) {
    addStars(2);
    launchConfetti();
    const praise = PRAISE_WORDS[Math.floor(Math.random() * PRAISE_WORDS.length)];
    speak(praise);
  }
  if (cardEl) cardEl.classList.add('done');
  if (fbEl) {
    fbEl.className = 'shadow-feedback good';
    fbEl.textContent = firstTime ? '⭐ 跟读打卡成功！+2 星星' : '✅ 太棒了，又巩固了一遍！';
  }
  renderShadowSceneBar();
  const sc = getActiveShadowScene();
  const doneCount = sc.items.filter((_, i) => state.shadowDone[getShadowKey(sc.id, i)]).length;
  document.getElementById('shadowProgressPill').textContent = `已跟读: ${doneCount} / ${sc.items.length}`;
  document.getElementById('shadowProgressFill').style.width = `${Math.round((doneCount / sc.items.length) * 100)}%`;
  document.getElementById('shadowSceneStars').textContent = `⭐ ${doneCount * 2}`;
}

// =========================================================
// Daily Learning Plan, 7-Day Streak & Sticker House
// =========================================================
function getDateSeed(dateKey) {
  return dateKey.split('-').reduce((acc, part) => acc * 31 + Number(part), 7);
}

function getDailyPlanConfig(dateKey = getTodayKey()) {
  const seed = Math.abs(getDateSeed(dateKey));
  const isExplorer = state.ageLevel === 'explorer';

  const cat = CATEGORIES[seed % CATEGORIES.length];
  const wordTarget = isExplorer ? 6 : 4;

  const useShadow = seed % 2 === 1;
  const book = BOOK_SETS[(seed + 3) % BOOK_SETS.length];
  const shadow = SHADOW_SCENES[(seed + 1) % SHADOW_SCENES.length];
  const storyTarget = isExplorer ? 3 : 2;

  const gameTypes = ['map', 'memory', 'bubble', 'quiz'];
  const gameType = gameTypes[(seed + 2) % gameTypes.length];
  const gameConfigMap = {
    map: { title: '完成 1 关闯关地图', desc: '选择任意已解锁小岛，答完 5 题', target: 1, icon: '🗺️' },
    memory: { title: '通关 1 局翻翻乐', desc: isExplorer ? '找出 6 对英文与图片卡片' : '找出 4 对英文与图片卡片', target: 1, icon: '🧩' },
    bubble: { title: `戳破 ${isExplorer ? 5 : 3} 个正确泡泡`, desc: '听单词发音，戳破对应泡泡', target: isExplorer ? 5 : 3, icon: '🎈' },
    quiz: { title: `趣味问答答对 ${isExplorer ? 4 : 3} 题`, desc: '听音选图或首字母配对都可以', target: isExplorer ? 4 : 3, icon: '🎧' }
  };

  return {
    dateKey,
    wordCat: cat,
    wordTarget,
    useShadow,
    book,
    shadow,
    storyTarget,
    gameType,
    game: gameConfigMap[gameType]
  };
}

function ensureTodayDaily() {
  const today = getTodayKey();
  if (!state.daily || state.daily.dateKey !== today) {
    state.daily = {
      dateKey: today,
      words: [],
      bookPages: [],
      shadowItems: [],
      games: { map: 0, memory: 0, bubble: 0, quiz: 0 },
      bonusClaimed: false
    };
    saveDaily();
  }
  if (!state.daily.games) state.daily.games = { map: 0, memory: 0, bubble: 0, quiz: 0 };
  if (!Array.isArray(state.daily.words)) state.daily.words = [];
  if (!Array.isArray(state.daily.bookPages)) state.daily.bookPages = [];
  if (!Array.isArray(state.daily.shadowItems)) state.daily.shadowItems = [];
}

function saveDaily() {
  localStorage.setItem('sunny_kids_daily', JSON.stringify(state.daily));
  if (window.SunnyFamily) window.SunnyFamily.scheduleAutoPush();
}

function getDailyTaskProgress() {
  ensureTodayDaily();
  const cfg = getDailyPlanConfig();
  const wordCount = state.daily.words.length;
  const storyCount = cfg.useShadow
    ? state.daily.shadowItems.length
    : state.daily.bookPages.length;
  const gameCount = state.daily.games[cfg.gameType] || 0;

  const t1Done = wordCount >= cfg.wordTarget;
  const t2Done = storyCount >= cfg.storyTarget;
  const t3Done = gameCount >= cfg.game.target;
  const doneTotal = [t1Done, t2Done, t3Done].filter(Boolean).length;

  return { cfg, wordCount, storyCount, gameCount, t1Done, t2Done, t3Done, doneTotal };
}

function checkDailyCompletionBonus() {
  const p = getDailyTaskProgress();
  if (p.doneTotal === 3 && !state.daily.bonusClaimed) {
    state.daily.bonusClaimed = true;
    saveDaily();

    const today = getTodayKey();
    if (!state.streakDays.includes(today)) {
      state.streakDays.push(today);
      localStorage.setItem('sunny_kids_streak_days', JSON.stringify(state.streakDays));
    }
    addStars(5);
    sfxCorrect();
    launchConfetti();
    speak('Super star!');
    if (window.SunnyAnalytics) window.SunnyAnalytics.track('daily_done', state.ageLevel);
  }
}

function recordDailyWord(catId, word) {
  ensureTodayDaily();
  const key = `${catId}:${word.toLowerCase()}`;
  if (!state.daily.words.includes(key)) {
    state.daily.words.push(key);
    saveDaily();
    if (window.SunnyAnalytics) window.SunnyAnalytics.track('word_click', catId);
    checkDailyCompletionBonus();
  }
}

function recordDailyBook(setId, pageIdx) {
  ensureTodayDaily();
  const key = `${setId}:${pageIdx}`;
  if (!state.daily.bookPages.includes(key)) {
    state.daily.bookPages.push(key);
    saveDaily();
    if (window.SunnyAnalytics) window.SunnyAnalytics.track('book_pass', setId);
    checkDailyCompletionBonus();
  }
}

function recordDailyShadow(sceneId, idx) {
  ensureTodayDaily();
  const key = `${sceneId}:${idx}`;
  if (!state.daily.shadowItems.includes(key)) {
    state.daily.shadowItems.push(key);
    saveDaily();
    if (window.SunnyAnalytics) window.SunnyAnalytics.track('shadow_pass', sceneId);
    checkDailyCompletionBonus();
  }
}

function recordDailyQuiz(type, amount = 1) {
  ensureTodayDaily();
  state.daily.games[type] = (state.daily.games[type] || 0) + amount;
  saveDaily();
  if (window.SunnyAnalytics) window.SunnyAnalytics.track('game_pass', type);
  checkDailyCompletionBonus();
}

function initPlan() {
  document.querySelectorAll('.age-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.age === state.ageLevel);
    btn.addEventListener('click', () => {
      state.ageLevel = btn.dataset.age;
      localStorage.setItem('sunny_kids_age_level', state.ageLevel);
      document.querySelectorAll('.age-btn').forEach((b) => b.classList.toggle('active', b === btn));
      sfxPop();
      state.memory.cards = [];
      renderPlanPanel();
    });
  });
  renderPlanPanel();
}

function renderPlanPanel() {
  const { cfg, wordCount, storyCount, gameCount, t1Done, t2Done, t3Done, doneTotal } = getDailyTaskProgress();
  const now = new Date();
  const weekNames = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
  document.getElementById('planDateLabel').textContent =
    `${now.getFullYear()}年${now.getMonth() + 1}月${now.getDate()}日 · ${weekNames[now.getDay()]} · ${state.ageLevel === 'explorer' ? '5–6岁进阶模式' : '4–5岁启蒙模式'}`;

  document.getElementById('planOverallFill').style.width = `${Math.round((doneTotal / 3) * 100)}%`;
  document.getElementById('planOverallText').textContent = `${doneTotal} / 3`;

  const titleEl = document.getElementById('planStatusTitle');
  const subEl = document.getElementById('planStatusSub');
  if (doneTotal === 3) {
    titleEl.textContent = '🎉 今日计划全部达成！太棒啦！';
    subEl.textContent = '今天已点亮打卡并获得 +5 星星奖励，快去贴纸屋看看吧～';
  } else if (doneTotal > 0) {
    titleEl.textContent = `真棒！已经完成 ${doneTotal} 个小任务啦`;
    subEl.textContent = `还差 ${3 - doneTotal} 个小任务就能点亮今日打卡 +5 星星哦`;
  } else {
    titleEl.textContent = '今天的小冒险开始啦！';
    subEl.textContent = '完成全部 3 个任务即可点亮今日打卡并获得 +5 星星奖励';
  }

  const tasks = [
    {
      step: 1,
      icon: cfg.wordCat.icon,
      title: `学「${cfg.wordCat.name}」主题词`,
      desc: `点读 ${cfg.wordTarget} 张单词卡片（任意主题都算哦）`,
      cur: Math.min(wordCount, cfg.wordTarget),
      target: cfg.wordTarget,
      done: t1Done,
      action: () => {
        state.activeCategory = cfg.wordCat.id;
        renderCategories();
        renderWords();
        switchTab('words');
      }
    },
    {
      step: 2,
      icon: cfg.useShadow ? cfg.shadow.icon : cfg.book.icon,
      title: cfg.useShadow ? `跟读「${cfg.shadow.name}」` : `共读《${cfg.book.name}》`,
      desc: cfg.useShadow
        ? `完成 ${cfg.storyTarget} 句日常场景跟读打卡`
        : `朗读并打卡 ${cfg.storyTarget} 页绘本短句`,
      cur: Math.min(storyCount, cfg.storyTarget),
      target: cfg.storyTarget,
      done: t2Done,
      action: () => {
        if (cfg.useShadow) {
          state.shadowSceneId = cfg.shadow.id;
          switchTab('shadow');
        } else {
          state.bookSetId = cfg.book.id;
          state.bookPageIdx = 0;
          switchTab('book');
        }
      }
    },
    {
      step: 3,
      icon: cfg.game.icon,
      title: cfg.game.title,
      desc: cfg.game.desc,
      cur: Math.min(gameCount, cfg.game.target),
      target: cfg.game.target,
      done: t3Done,
      action: () => {
        state.activeStage = null;
        if (cfg.gameType === 'quiz') state.quizMode = 'listen';
        else state.quizMode = cfg.gameType;
        switchTab('quiz');
      }
    }
  ];

  const grid = document.getElementById('dailyTasksGrid');
  grid.innerHTML = '';
  tasks.forEach((t) => {
    const pct = Math.min(100, Math.round((t.cur / Math.max(1, t.target)) * 100));
    const card = document.createElement('div');
    card.className = `task-card ${t.done ? 'done' : ''}`;
    card.innerHTML = `
      <div>
        <div class="task-top">
          <span class="task-icon">${t.icon}</span>
          <span class="task-step-badge">${t.done ? '已完成 ✓' : `任务 ${t.step}`}</span>
        </div>
        <h3 class="task-title">${t.title}</h3>
        <p class="task-desc zh-hint">${t.desc}</p>
      </div>
      <div>
        <div class="task-progress-row">
          <div class="task-bar"><div class="task-bar-fill" style="width:${pct}%"></div></div>
          <span class="task-num">${t.cur} / ${t.target}</span>
        </div>
      </div>
    `;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'task-go-btn';
    btn.textContent = t.done ? '再去玩一次 →' : '去完成 →';
    btn.addEventListener('click', () => {
      sfxPop();
      t.action();
    });
    card.appendChild(btn);
    grid.appendChild(card);
  });

  renderStreakCalendar();
  renderStickerHouse();
  renderReviewCard();
}

function renderStreakCalendar() {
  const cal = document.getElementById('streakCalendar');
  if (!cal) return;
  cal.innerHTML = '';
  const today = new Date();
  const shortWeek = ['日', '一', '二', '三', '四', '五', '六'];

  for (let i = 6; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    const isToday = i === 0;
    const checked = state.streakDays.includes(key);

    const cell = document.createElement('div');
    cell.className = `streak-day ${isToday ? 'today' : ''} ${checked ? 'checked' : ''}`;
    cell.innerHTML = `
      <span class="streak-day-label">${isToday ? '今天' : `周${shortWeek[d.getDay()]}`}</span>
      <span class="streak-day-icon">${checked ? '⭐' : isToday ? '🎯' : '○'}</span>
      <span class="streak-day-date">${d.getMonth() + 1}/${d.getDate()}</span>
    `;
    cal.appendChild(cell);
  }

  // Compute current consecutive streak ending today (or yesterday)
  let streak = 0;
  for (let i = 0; i < 365; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    if (state.streakDays.includes(key)) {
      streak += 1;
    } else if (i === 0) {
      continue;
    } else {
      break;
    }
  }
  document.getElementById('streakCountPill').textContent = `已连续打卡 ${streak} 天`;
}

function renderStickerHouse() {
  const ownedSet = new Set(state.stickers);
  document.getElementById('stickerOwnedPill').textContent = `已收集 ${ownedSet.size} / ${STICKERS.length}`;
  document.getElementById('stickerStarPill').textContent = `可用 ⭐ ${state.stars}`;

  const board = document.getElementById('stickerBoard');
  board.innerHTML = '';
  if (ownedSet.size === 0) {
    board.innerHTML = '<div class="sticker-board-empty zh-hint">你的贴纸墙还是空的，完成任务攒星星兑换第一枚贴纸吧！</div>';
  } else {
    STICKERS.filter((s) => ownedSet.has(s.id)).forEach((s) => {
      const badge = document.createElement('div');
      badge.className = 'sticker-badge-item';
      badge.innerHTML = `<span>${s.emoji}</span><span>${s.name}</span>`;
      board.appendChild(badge);
    });
  }

  const shop = document.getElementById('stickerShopGrid');
  shop.innerHTML = '';
  const fb = document.getElementById('stickerFeedback');

  STICKERS.forEach((s) => {
    const owned = ownedSet.has(s.id);
    const canAfford = state.stars >= s.cost;
    const card = document.createElement('div');
    card.className = `sticker-card ${owned ? 'owned' : ''}`;
    card.innerHTML = `
      <span class="sticker-emoji">${s.emoji}</span>
      <span class="sticker-name">${s.name}</span>
    `;
    const btn = document.createElement('button');
    btn.type = 'button';
    if (owned) {
      btn.className = 'sticker-buy-btn owned';
      btn.textContent = '已收集 ✓';
      btn.disabled = true;
    } else {
      btn.className = `sticker-buy-btn ${canAfford ? '' : 'disabled'}`;
      btn.textContent = `⭐ ${s.cost} 兑换`;
      btn.addEventListener('click', () => {
        if (state.stars < s.cost) {
          sfxWrong();
          fb.className = 'sticker-feedback try';
          fb.textContent = `还需要 ${s.cost - state.stars} 颗星星就能兑换「${s.name}」啦，加油！`;
          return;
        }
        addStars(-s.cost);
        state.stickers.push(s.id);
        localStorage.setItem('sunny_kids_stickers', JSON.stringify(state.stickers));
        sfxCorrect();
        launchConfetti();
        fb.className = 'sticker-feedback';
        fb.textContent = `🎉 恭喜兑换「${s.emoji} ${s.name}」贴纸！`;
        speak('Super star!');
        renderStickerHouse();
      });
    }
    card.appendChild(btn);
    shop.appendChild(card);
  });
}

// Family Profiles & Sync Code UI (Phase 1)
let selectedNewAvatar = '🐻';

function updateProfilePill() {
  if (!window.SunnyFamily) return;
  const p = window.SunnyFamily.getActiveProfile();
  const av = document.getElementById('profileAvatar');
  const nm = document.getElementById('profileName');
  if (av) av.textContent = p.avatar || '🌞';
  if (nm) nm.textContent = p.name || '小太阳宝贝';
}

function reloadStateFromStorage() {
  state.stars = Number(localStorage.getItem('sunny_kids_stars') || 0);
  state.ageLevel = localStorage.getItem('sunny_kids_age_level') || 'starter';
  state.bookPassed = safeJsonParse(localStorage.getItem('sunny_kids_book_passed'), {});
  state.shadowDone = safeJsonParse(localStorage.getItem('sunny_kids_shadow_done'), {});
  state.mapStars = safeJsonParse(localStorage.getItem('sunny_kids_map_stars'), {});
  state.stickers = safeJsonParse(localStorage.getItem('sunny_kids_stickers'), []);
  state.streakDays = safeJsonParse(localStorage.getItem('sunny_kids_streak_days'), []);
  state.daily = safeJsonParse(localStorage.getItem('sunny_kids_daily'), null);
  state.srs = safeJsonParse(localStorage.getItem('sunny_kids_srs'), null);
  state.usage = safeJsonParse(localStorage.getItem('sunny_kids_usage'), null);
  state.settings = safeJsonParse(localStorage.getItem('sunny_kids_settings'), null);
  normalizePhase2State();
  pendingStudySeconds = 0;
  eyeSessionSeconds = 0;
  applyEyeCareMode();
  ensureTodayDaily();

  const starEl = document.getElementById('starCount');
  if (starEl) starEl.textContent = state.stars;
  document.querySelectorAll('.age-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.age === state.ageLevel);
  });

  updateProfilePill();
  renderPlanPanel();
  renderBookSetBar();
  renderBookPage();
  renderShadowSceneBar();
  renderShadowScene();
  if (typeof renderMapLevels === 'function' && state.quizMode === 'map') {
    renderMapLevels();
  }
}

function renderProfileModal() {
  if (!window.SunnyFamily) return;
  const list = document.getElementById('profileList');
  if (!list) return;
  const profiles = window.SunnyFamily.getProfiles();
  const activeId = window.SunnyFamily.getActiveId();
  list.innerHTML = '';

  profiles.forEach((p) => {
    const stats = window.SunnyFamily.getProfileStats(p.id);
    const card = document.createElement('div');
    card.className = `profile-card ${p.id === activeId ? 'active' : ''}`;
    const levelLabel = p.ageLevel === 'explorer' ? '5–6岁进阶' : '4–5岁启蒙';
    card.innerHTML = `
      <div class="profile-card-avatar">${p.avatar || '🌞'}</div>
      <div class="profile-card-name">${p.name}</div>
      <div class="profile-card-meta">${levelLabel} · ⭐ ${stats.stars || 0}</div>
    `;
    card.addEventListener('click', () => {
      if (p.id === activeId) return;
      sfxPop();
      flushStudyTime();
      window.SunnyFamily.switchProfile(p.id);
      reloadStateFromStorage();
      renderProfileModal();
    });
    if (profiles.length > 1) {
      const del = document.createElement('button');
      del.type = 'button';
      del.className = 'profile-del-btn';
      del.title = '删除档案';
      del.textContent = '✕';
      del.addEventListener('click', (e) => {
        e.stopPropagation();
        if (!window.confirm(`确定删除宝宝档案「${p.name}」吗？（本机记录将清空）`)) return;
        try {
          window.SunnyFamily.deleteProfile(p.id);
          reloadStateFromStorage();
          renderProfileModal();
        } catch (err) {
          const msg = document.getElementById('profileAddMsg');
          if (msg) {
            msg.className = 'profile-msg err';
            msg.textContent = err.message;
          }
        }
      });
      card.appendChild(del);
    }
    list.appendChild(card);
  });

  const picker = document.getElementById('profileAvatarPicker');
  if (picker) {
    picker.innerHTML = '';
    window.SunnyFamily.AVATARS.forEach((emoji) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = `avatar-opt ${emoji === selectedNewAvatar ? 'active' : ''}`;
      b.textContent = emoji;
      b.addEventListener('click', () => {
        selectedNewAvatar = emoji;
        picker.querySelectorAll('.avatar-opt').forEach((x) => x.classList.toggle('active', x === b));
      });
      picker.appendChild(b);
    });
  }

  const syncCode = window.SunnyFamily.getSyncCode();
  const boundBox = document.getElementById('syncBoundBox');
  const unboundBox = document.getElementById('syncUnboundBox');
  if (syncCode) {
    boundBox.classList.remove('hidden');
    unboundBox.classList.add('hidden');
    document.getElementById('syncCodeText').textContent = syncCode;
    const at = window.SunnyFamily.getLastSyncAt();
    document.getElementById('syncTimeText').textContent = at
      ? `最近同步：${new Date(at).toLocaleString('zh-CN', { hour12: false })}`
      : '已绑定，学习进度将自动备份到云端';
  } else {
    boundBox.classList.add('hidden');
    unboundBox.classList.remove('hidden');
  }
}

function initProfilesAndSync() {
  if (!window.SunnyFamily) return;
  updateProfilePill();

  const modal = document.getElementById('profileModal');
  const openBtn = document.getElementById('profileBtn');
  const closeBtn = document.getElementById('closeProfileModalBtn');
  const backdrop = document.getElementById('profileBackdrop');
  const syncMsg = document.getElementById('syncStatusMsg');
  const addMsg = document.getElementById('profileAddMsg');

  const closeModal = () => {
    if (modal) modal.classList.add('hidden');
  };

  const openProfileModal = () => {
    sfxPop();
    if (syncMsg) syncMsg.textContent = '';
    if (addMsg) addMsg.textContent = '';
    renderProfileModal();
    modal.classList.remove('hidden');
  };

  if (openBtn) {
    openBtn.addEventListener('click', openProfileModal);
  }
  const promoBtn = document.getElementById('familyPromoBtn');
  if (promoBtn) {
    promoBtn.addEventListener('click', openProfileModal);
  }
  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (backdrop) backdrop.addEventListener('click', closeModal);

  const addBtn = document.getElementById('addProfileBtn');
  if (addBtn) {
    addBtn.addEventListener('click', () => {
      const nameInput = document.getElementById('newProfileName');
      const ageSelect = document.getElementById('newProfileAge');
      try {
        const p = window.SunnyFamily.addProfile({
          name: nameInput.value,
          avatar: selectedNewAvatar,
          ageLevel: ageSelect.value
        });
        nameInput.value = '';
        window.SunnyFamily.switchProfile(p.id);
        reloadStateFromStorage();
        renderProfileModal();
        sfxCorrect();
        if (addMsg) {
          addMsg.className = 'profile-msg';
          addMsg.textContent = `✅ 已添加并切换到「${p.avatar} ${p.name}」`;
        }
      } catch (err) {
        if (addMsg) {
          addMsg.className = 'profile-msg err';
          addMsg.textContent = err.message;
        }
      }
    });
  }

  const syncCreateBtn = document.getElementById('syncCreateBtn');
  if (syncCreateBtn) {
    syncCreateBtn.addEventListener('click', async () => {
      syncCreateBtn.disabled = true;
      syncMsg.className = 'profile-msg';
      syncMsg.textContent = '正在生成同步码并上传...';
      try {
        const res = await window.SunnyFamily.createAndUpload();
        renderProfileModal();
        sfxCorrect();
        syncMsg.textContent = `✅ 同步码 ${res.code} 已创建并完成备份！其他设备输入此码即可同步。`;
      } catch (err) {
        syncMsg.className = 'profile-msg err';
        syncMsg.textContent = err.message;
      } finally {
        syncCreateBtn.disabled = false;
      }
    });
  }

  const syncJoinBtn = document.getElementById('syncJoinBtn');
  if (syncJoinBtn) {
    syncJoinBtn.addEventListener('click', async () => {
      const code = document.getElementById('syncCodeInput').value;
      syncJoinBtn.disabled = true;
      syncMsg.className = 'profile-msg';
      syncMsg.textContent = '正在从云端拉取家庭档案...';
      try {
        const res = await window.SunnyFamily.pullByCode(code);
        reloadStateFromStorage();
        renderProfileModal();
        sfxCorrect();
        syncMsg.textContent = `✅ 已成功同步 ${res.profiles.length} 个宝宝档案！`;
      } catch (err) {
        syncMsg.className = 'profile-msg err';
        syncMsg.textContent = err.message;
      } finally {
        syncJoinBtn.disabled = false;
      }
    });
  }

  const copyBtn = document.getElementById('copySyncCodeBtn');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const code = window.SunnyFamily.getSyncCode();
      try {
        await navigator.clipboard.writeText(code);
        syncMsg.className = 'profile-msg';
        syncMsg.textContent = '📋 同步码已复制！';
      } catch (_) {
        syncMsg.textContent = `同步码：${code}`;
      }
    });
  }

  const syncNowBtn = document.getElementById('syncNowBtn');
  if (syncNowBtn) {
    syncNowBtn.addEventListener('click', async () => {
      syncNowBtn.disabled = true;
      syncMsg.className = 'profile-msg';
      syncMsg.textContent = '正在上传最新进度...';
      try {
        await window.SunnyFamily.pushNow();
        renderProfileModal();
        sfxCorrect();
        syncMsg.textContent = '✅ 已上传到云端！';
      } catch (err) {
        syncMsg.className = 'profile-msg err';
        syncMsg.textContent = err.message;
      } finally {
        syncNowBtn.disabled = false;
      }
    });
  }

  const syncPullBtn = document.getElementById('syncPullBtn');
  if (syncPullBtn) {
    syncPullBtn.addEventListener('click', async () => {
      syncPullBtn.disabled = true;
      syncMsg.className = 'profile-msg';
      syncMsg.textContent = '正在从云端拉取最新进度...';
      try {
        await window.SunnyFamily.pullByCode(window.SunnyFamily.getSyncCode());
        reloadStateFromStorage();
        renderProfileModal();
        sfxCorrect();
        syncMsg.textContent = '✅ 已更新到云端最新进度！';
      } catch (err) {
        syncMsg.className = 'profile-msg err';
        syncMsg.textContent = err.message;
      } finally {
        syncPullBtn.disabled = false;
      }
    });
  }

  const unbindBtn = document.getElementById('syncUnbindBtn');
  if (unbindBtn) {
    unbindBtn.addEventListener('click', () => {
      window.SunnyFamily.unbindSync();
      renderProfileModal();
      syncMsg.className = 'profile-msg';
      syncMsg.textContent = '已解除同步码绑定，本机进度仍完整保留。';
    });
  }
}

// Start
window.addEventListener('DOMContentLoaded', init);
if ('speechSynthesis' in window) {
  window.speechSynthesis.onvoiceschanged = () => getEnglishVoice();
}

/* PHASE2-EYECARE START */
// eyecare.js 在 app.js 之后加载，因此等到 DOMContentLoaded 再初始化
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    if (window.SunnyEyeCare) window.SunnyEyeCare.init();
  });
} else if (window.SunnyEyeCare) {
  window.SunnyEyeCare.init();
}
/* PHASE2-EYECARE END */
