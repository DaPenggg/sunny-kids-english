/* CONTENT-BOOKS START */
// 扩充绘本：14 套 × 8 页（L2 8 套、L3 6 套）。
// 页面字段与 app.js 的 BOOK_SETS 完全一致：{ word, scene, bg, text, zh }。
// 分级标准（docs/curriculum-3-6.md）：
//   L2 每页 4–6 词、1–2 个简单句式；
//   L3 每页 6–9 词、可用问答句与连接词。
// 本文件必须在 app.js 之后加载，向全局 BOOK_SETS 追加。
(function () {
  'use strict';

  const MORE_BOOKS = [
    // ===== L2：8 套 =====
    {
      id: 'more-family-day',
      name: '家庭的一天',
      icon: '👨‍👩‍👧',
      level: 2,
      pages: [
        { word: 'wake up', scene: '🌅 👩 👧', bg: 'linear-gradient(145deg,#fff3b0,#ffd166)', text: 'I wake up with mom.', zh: '我和妈妈一起醒来。' },
        { word: 'wash', scene: '🚿 🫧 😊', bg: 'linear-gradient(145deg,#e0f2fe,#bae6fd)', text: 'I wash my face.', zh: '我洗脸。' },
        { word: 'brush', scene: '🪥 🦷 ✨', bg: 'linear-gradient(145deg,#cffafe,#a5f3fc)', text: 'I brush my teeth.', zh: '我刷牙。' },
        { word: 'eat', scene: '🍞 🥛 😋', bg: 'linear-gradient(145deg,#fef3c7,#fde68a)', text: 'We eat bread together.', zh: '我们一起吃面包。' },
        { word: 'cup', scene: '🥤 💧 👨', bg: 'linear-gradient(145deg,#dbeafe,#bfdbfe)', text: 'Dad gives me a cup.', zh: '爸爸给我一个杯子。' },
        { word: 'read', scene: '📖 📚 ❤️', bg: 'linear-gradient(145deg,#fce7f3,#fbcfe8)', text: 'We read a big book.', zh: '我们读一本大书。' },
        { word: 'bath', scene: '🛁 🫧 🦆', bg: 'linear-gradient(145deg,#e0e7ff,#c7d2fe)', text: 'Baby takes a warm bath.', zh: '宝宝洗了个热水澡。' },
        { word: 'sleep', scene: '🛏️ 💤 🌙', bg: 'linear-gradient(145deg,#e0e7ff,#ddd6fe)', text: 'We sleep in our bed.', zh: '我们在自己的床上睡觉。' }
      ]
    },
    {
      id: 'more-park',
      name: '公园真好玩',
      icon: '🛝',
      level: 2,
      pages: [
        { word: 'run', scene: '🏃 🌳 ☀️', bg: 'linear-gradient(145deg,#d8f3dc,#b7e4c7)', text: 'We run to the park.', zh: '我们跑到公园。' },
        { word: 'jump', scene: '🦘 🌿 😄', bg: 'linear-gradient(145deg,#dcfce7,#bbf7d0)', text: 'I jump on the grass.', zh: '我在草地上跳。' },
        { word: 'dance', scene: '💃 🐦 🎵', bg: 'linear-gradient(145deg,#fce7f3,#fbcfe8)', text: 'We dance with the birds.', zh: '我们和小鸟一起跳舞。' },
        { word: 'friend', scene: '👦 👧 🤝', bg: 'linear-gradient(145deg,#fef9c3,#fde68a)', text: 'I meet a new friend.', zh: '我认识了一个新朋友。' },
        { word: 'apple', scene: '🍎 🧺 😋', bg: 'linear-gradient(145deg,#fee2e2,#fecaca)', text: 'We share a red apple.', zh: '我们分享一个红苹果。' },
        { word: 'duck', scene: '🦆 💧 🌼', bg: 'linear-gradient(145deg,#caf0f8,#ade8f4)', text: 'Ducks swim in the pond.', zh: '鸭子在池塘里游泳。' },
        { word: 'dog', scene: '🐶 🦴 🌿', bg: 'linear-gradient(145deg,#ffe5b4,#f8d49a)', text: 'A dog runs to us.', zh: '一只小狗朝我们跑来。' },
        { word: 'sun', scene: '🌇 🌞 💛', bg: 'linear-gradient(145deg,#fff3b0,#ffda85)', text: 'The sun goes down.', zh: '太阳下山了。' }
      ]
    },
    {
      id: 'more-market',
      name: '逛超市',
      icon: '🛒',
      level: 2,
      pages: [
        { word: 'market', scene: '🛒 🏪 👨‍👩‍👧', bg: 'linear-gradient(145deg,#fef3c7,#fde68a)', text: 'We go to the market.', zh: '我们去逛超市。' },
        { word: 'apple', scene: '🍎 🧺 ✨', bg: 'linear-gradient(145deg,#fee2e2,#fca5a5)', text: 'I pick red apples.', zh: '我挑红苹果。' },
        { word: 'banana', scene: '🍌 💛 😋', bg: 'linear-gradient(145deg,#fef9c3,#fde047)', text: 'We buy yellow bananas.', zh: '我们买黄香蕉。' },
        { word: 'milk', scene: '🥛 🍪 🌞', bg: 'linear-gradient(145deg,#e0f2fe,#f8fafc)', text: 'Mom gets some milk.', zh: '妈妈拿了一些牛奶。' },
        { word: 'bread', scene: '🍞 🧈 🥖', bg: 'linear-gradient(145deg,#fae1dd,#fcd5ce)', text: 'Dad holds the bread.', zh: '爸爸拿着面包。' },
        { word: 'egg', scene: '🥚 🍳 🔟', bg: 'linear-gradient(145deg,#fff8db,#ffecb3)', text: 'I count ten eggs.', zh: '我数了十个鸡蛋。' },
        { word: 'bag', scene: '🛍️ 🥕 🍎', bg: 'linear-gradient(145deg,#dcfce7,#bbf7d0)', text: 'The bag is heavy.', zh: '购物袋好重呀。' },
        { word: 'home', scene: '🏡 ❤️ 🌇', bg: 'linear-gradient(145deg,#ffedd5,#fed7aa)', text: 'We carry it home.', zh: '我们把它提回家。' }
      ]
    },
    {
      id: 'more-hospital',
      name: '去医院不怕',
      icon: '🏥',
      level: 2,
      pages: [
        { word: 'doctor', scene: '🧑‍⚕️ 🏥 😊', bg: 'linear-gradient(145deg,#e0f2fe,#bae6fd)', text: 'I visit the doctor today.', zh: '我今天去看医生。' },
        { word: 'ear', scene: '👂 🔍 😊', bg: 'linear-gradient(145deg,#ffe5ec,#ffc2d1)', text: 'She checks my ears.', zh: '她检查我的耳朵。' },
        { word: 'eye', scene: '👀 ✨ 😊', bg: 'linear-gradient(145deg,#e0f2fe,#bae6fd)', text: 'She looks at my eyes.', zh: '她看看我的眼睛。' },
        { word: 'mouth', scene: '👄 😄 🔍', bg: 'linear-gradient(145deg,#fee2e2,#fecaca)', text: 'I open my mouth.', zh: '我张开嘴巴。' },
        { word: 'arm', scene: '💪 🩹 🙂', bg: 'linear-gradient(145deg,#ffedd5,#fed7aa)', text: 'My arm is fine.', zh: '我的手臂没事。' },
        { word: 'brave', scene: '🦁 ❤️ 😌', bg: 'linear-gradient(145deg,#fef9c3,#fde68a)', text: 'I am brave and calm.', zh: '我勇敢又平静。' },
        { word: 'toy', scene: '🧸 🎁 ✨', bg: 'linear-gradient(145deg,#fce7f3,#fbcfe8)', text: 'I get a small toy.', zh: '我得到一个小玩具。' },
        { word: 'happy', scene: '😄 👋 🏡', bg: 'linear-gradient(145deg,#dcfce7,#bbf7d0)', text: 'I am happy to go home.', zh: '我很开心地回家。' }
      ]
    },
    {
      id: 'more-traffic',
      name: '出行小达人',
      icon: '🚗',
      level: 2,
      pages: [
        { word: 'car', scene: '🚗 🛣️ ☀️', bg: 'linear-gradient(145deg,#fee2e2,#fecaca)', text: 'We get in the car.', zh: '我们坐进小汽车。' },
        { word: 'bus', scene: '🚌 🏫 😊', bg: 'linear-gradient(145deg,#fef9c3,#fde047)', text: 'The yellow bus is big.', zh: '黄色的公交车真大。' },
        { word: 'train', scene: '🚆 🛤️ 💨', bg: 'linear-gradient(145deg,#dbeafe,#bfdbfe)', text: 'The train goes fast.', zh: '火车开得飞快。' },
        { word: 'plane', scene: '✈️ ☁️ 🔵', bg: 'linear-gradient(145deg,#e0f2fe,#bae6fd)', text: 'A plane flies high.', zh: '飞机飞得高高的。' },
        { word: 'boat', scene: '⛵ 🌊 ☀️', bg: 'linear-gradient(145deg,#caf0f8,#90e0ef)', text: 'The boat is on water.', zh: '小船在水面上。' },
        { word: 'bike', scene: '🚲 🌳 😄', bg: 'linear-gradient(145deg,#dcfce7,#bbf7d0)', text: 'I ride my bike.', zh: '我骑我的自行车。' },
        { word: 'taxi', scene: '🚕 🏙️ 🚦', bg: 'linear-gradient(145deg,#fef9c3,#fde68a)', text: 'A taxi stops here.', zh: '一辆出租车停在这里。' },
        { word: 'home', scene: '🏡 🌇 ❤️', bg: 'linear-gradient(145deg,#ffedd5,#fed7aa)', text: 'We come back home.', zh: '我们回到家。' }
      ]
    },
    {
      id: 'more-animals',
      name: '动物宝宝',
      icon: '🐾',
      level: 2,
      pages: [
        { word: 'cat', scene: '🐱 🧶 🏠', bg: 'linear-gradient(145deg,#ffe9b8,#ffd1dc)', text: 'The cat says meow.', zh: '小猫喵喵叫。' },
        { word: 'dog', scene: '🐶 🦴 🌿', bg: 'linear-gradient(145deg,#d8f3dc,#b7e4c7)', text: 'The dog wags its tail.', zh: '小狗摇摇尾巴。' },
        { word: 'duck', scene: '🦆 💧 🌼', bg: 'linear-gradient(145deg,#fefae0,#e9edc9)', text: 'The duck says quack.', zh: '鸭子嘎嘎叫。' },
        { word: 'pig', scene: '🐷 🌾 🚜', bg: 'linear-gradient(145deg,#ffe5ec,#ffc2d1)', text: 'The pink pig rolls in mud.', zh: '粉小猪在泥里打滚。' },
        { word: 'cow', scene: '🐮 🌾 🥛', bg: 'linear-gradient(145deg,#e2ece9,#d8e2dc)', text: 'The cow gives us milk.', zh: '奶牛给我们牛奶。' },
        { word: 'rabbit', scene: '🐰 🥕 🌸', bg: 'linear-gradient(145deg,#fde2e4,#fad2e1)', text: 'The rabbit hops away.', zh: '小兔子蹦蹦跳跳地走了。' },
        { word: 'bird', scene: '🐦 🌳 🎵', bg: 'linear-gradient(145deg,#caf0f8,#ade8f4)', text: 'A bird builds a nest.', zh: '小鸟筑了一个窝。' },
        { word: 'frog', scene: '🐸 🪷 💧', bg: 'linear-gradient(145deg,#d8f3dc,#95d5b2)', text: 'The frog jumps high.', zh: '青蛙跳得高高的。' }
      ]
    },
    {
      id: 'more-weather',
      name: '天气变变变',
      icon: '🌦️',
      level: 2,
      pages: [
        { word: 'sun', scene: '☀️ 🌻 😊', bg: 'linear-gradient(145deg,#fef08a,#fde047)', text: 'The sun is warm today.', zh: '今天太阳暖暖的。' },
        { word: 'cloud', scene: '☁️ 🌤️ 💙', bg: 'linear-gradient(145deg,#e0f2fe,#bae6fd)', text: 'A gray cloud comes.', zh: '一朵灰云飘来了。' },
        { word: 'rain', scene: '🌧️ ☂️ 💧', bg: 'linear-gradient(145deg,#cffafe,#bae6fd)', text: 'The rain falls down.', zh: '雨落下来了。' },
        { word: 'wind', scene: '💨 🍃 🪁', bg: 'linear-gradient(145deg,#dbeafe,#bfdbfe)', text: 'The wind blows leaves.', zh: '风吹动树叶。' },
        { word: 'rainbow', scene: '🌈 ☁️ ✨', bg: 'linear-gradient(145deg,#fce7f3,#bae6fd)', text: 'A rainbow appears after rain.', zh: '雨后有彩虹。' },
        { word: 'snow', scene: '❄️ ⛄ 🤍', bg: 'linear-gradient(145deg,#f8fafc,#e2e8f0)', text: 'Snow covers the trees.', zh: '雪盖住了树木。' },
        { word: 'moon', scene: '🌙 ⭐ 🌌', bg: 'linear-gradient(145deg,#e0e7ff,#c7d2fe)', text: 'The moon is bright.', zh: '月亮亮亮的。' },
        { word: 'star', scene: '⭐ ✨ 🌙', bg: 'linear-gradient(145deg,#fef9c3,#fde047)', text: 'Stars shine at night.', zh: '星星在夜里闪呀闪。' }
      ]
    },
    {
      id: 'more-festival',
      name: '节日暖暖',
      icon: '🎉',
      level: 2,
      pages: [
        { word: 'family', scene: '👨‍👩‍👧 🏮 ❤️', bg: 'linear-gradient(145deg,#ffe5ec,#ffc2d1)', text: 'We visit grandma and grandpa.', zh: '我们去看爷爷奶奶。' },
        { word: 'door', scene: '🚪 🧧 🏮', bg: 'linear-gradient(145deg,#fee2e2,#fca5a5)', text: 'Red paper is on the door.', zh: '门上贴着红红的纸。' },
        { word: 'dinner', scene: '🍲 🥟 👨‍👩‍👧', bg: 'linear-gradient(145deg,#ffedd5,#fed7aa)', text: 'We share a big dinner.', zh: '我们一起吃大餐。' },
        { word: 'cake', scene: '🥮 🌕 😋', bg: 'linear-gradient(145deg,#fef3c7,#fde68a)', text: 'We eat sweet moon cakes.', zh: '我们吃甜甜的月饼。' },
        { word: 'lamp', scene: '🏮 ✨ 🌙', bg: 'linear-gradient(145deg,#ffe5ec,#fecaca)', text: 'Little lamps glow bright.', zh: '小灯笼亮亮的。' },
        { word: 'gift', scene: '🧧 🎁 ✨', bg: 'linear-gradient(145deg,#fee2e2,#fecaca)', text: 'I open a red gift.', zh: '我打开一个红色的礼物。' },
        { word: 'dance', scene: '🐉 🎶 😄', bg: 'linear-gradient(145deg,#fef9c3,#fde047)', text: 'We dance with joy.', zh: '我们开心地跳舞。' },
        { word: 'wish', scene: '🙏 🌟 ❤️', bg: 'linear-gradient(145deg,#e0e7ff,#c7d2fe)', text: 'I make a warm wish.', zh: '我许下一个温暖的愿望。' }
      ]
    },

    // ===== L3：6 套 =====
    {
      id: 'more-friends',
      name: '好朋友一起',
      icon: '👫',
      level: 3,
      pages: [
        { word: 'friend', scene: '👧 👧 🏫', bg: 'linear-gradient(145deg,#fce7f3,#fbcfe8)', text: 'Mia is my best friend at school.', zh: '米娅是我在学校最好的朋友。' },
        { word: 'cookie', scene: '🍪 🤝 🌳', bg: 'linear-gradient(145deg,#fef3c7,#fde68a)', text: 'We share our cookies under the tree.', zh: '我们在树下分享饼干。' },
        { word: 'happy', scene: '😄 🎈 ☀️', bg: 'linear-gradient(145deg,#fef9c3,#fde047)', text: 'When I am happy, she laughs with me.', zh: '我开心的时候，她陪我一起笑。' },
        { word: 'sad', scene: '😢 🤗 💛', bg: 'linear-gradient(145deg,#e0e7ff,#c7d2fe)', text: 'When I feel sad, she sits beside me.', zh: '我难过的时候，她坐在我身边。' },
        { word: 'help', scene: '📦 🤝 💪', bg: 'linear-gradient(145deg,#dcfce7,#bbf7d0)', text: 'Can you help me carry this box?', zh: '你能帮我搬这个箱子吗？' },
        { word: 'play', scene: '🛝 🌻 😄', bg: 'linear-gradient(145deg,#d8f3dc,#b7e4c7)', text: 'After class, we play in the garden.', zh: '下课后，我们在花园里玩。' },
        { word: 'talk', scene: '💬 🐼 🐶', bg: 'linear-gradient(145deg,#caf0f8,#ade8f4)', text: 'We talk about our favorite animals.', zh: '我们聊最喜欢的动物。' },
        { word: 'hug', scene: '🤗 ❤️ ✨', bg: 'linear-gradient(145deg,#ffe5ec,#ffc2d1)', text: 'A good friend gives a warm hug.', zh: '好朋友会给你一个温暖的拥抱。' }
      ]
    },
    {
      id: 'more-feelings',
      name: '情绪魔法盒',
      icon: '😊',
      level: 3,
      pages: [
        { word: 'happy', scene: '😄 🌞 🎈', bg: 'linear-gradient(145deg,#fef9c3,#fde047)', text: 'I feel happy when the sun comes out.', zh: '太阳出来时，我感到开心。' },
        { word: 'sad', scene: '😢 🌧️ 🤗', bg: 'linear-gradient(145deg,#e0f2fe,#bae6fd)', text: 'Sometimes I feel sad and want a hug.', zh: '有时我会难过，想要一个拥抱。' },
        { word: 'angry', scene: '😠 🔥 🧘', bg: 'linear-gradient(145deg,#fee2e2,#fca5a5)', text: 'When I am angry, I take a deep breath.', zh: '生气的时候，我深呼吸。' },
        { word: 'scared', scene: '😨 🌑 🛏️', bg: 'linear-gradient(145deg,#e0e7ff,#c7d2fe)', text: 'I feel scared when the room is dark.', zh: '房间黑黑的时候，我会害怕。' },
        { word: 'tired', scene: '🥱 🌙 💤', bg: 'linear-gradient(145deg,#e0e7ff,#ddd6fe)', text: 'After a long day, I feel tired.', zh: '漫长的一天后，我觉得累了。' },
        { word: 'hungry', scene: '😋 🍎 🥣', bg: 'linear-gradient(145deg,#ffedd5,#fed7aa)', text: 'My tummy says I am hungry now.', zh: '我的肚子说，我现在饿了。' },
        { word: 'eye', scene: '👀 🧘 🌿', bg: 'linear-gradient(145deg,#dcfce7,#bbf7d0)', text: 'I close my eyes and feel calm.', zh: '我闭上眼睛，感觉很平静。' },
        { word: 'brave', scene: '🦁 ❤️ 🌈', bg: 'linear-gradient(145deg,#fce7f3,#fbcfe8)', text: 'Every feeling is okay, and I am brave.', zh: '每种情绪都没关系，我很勇敢。' }
      ]
    },
    {
      id: 'more-space',
      name: '太空探险',
      icon: '🚀',
      level: 3,
      pages: [
        { word: 'rocket', scene: '🚀 🔥 ⭐', bg: 'linear-gradient(145deg,#e0e7ff,#c7d2fe)', text: 'Our rocket is ready to fly up.', zh: '我们的火箭准备升空了。' },
        { word: 'moon', scene: '🌕 ✨ 🚀', bg: 'linear-gradient(145deg,#f8fafc,#e2e8f0)', text: 'We fly past the bright white moon.', zh: '我们飞过明亮的白月亮。' },
        { word: 'star', scene: '⭐ ✨ 🌌', bg: 'linear-gradient(145deg,#e0e7ff,#ddd6fe)', text: 'Stars shine like little lights around us.', zh: '星星像小灯一样在我们周围闪。' },
        { word: 'planet', scene: '🪐 🍊 💫', bg: 'linear-gradient(145deg,#ffedd5,#fdba74)', text: 'Which planet has red and orange rings?', zh: '哪颗行星有红橙色的光环呢？' },
        { word: 'astronaut', scene: '🧑‍🚀 🌌 🛰️', bg: 'linear-gradient(145deg,#cffafe,#a5f3fc)', text: 'The astronaut floats slowly in the sky.', zh: '宇航员在太空中慢慢漂浮。' },
        { word: 'sun', scene: '☀️ 🔭 🔥', bg: 'linear-gradient(145deg,#fef9c3,#fde047)', text: 'We stay far away from the hot sun.', zh: '我们离滚烫的太阳远远的。' },
        { word: 'home', scene: '🌍 🏡 💙', bg: 'linear-gradient(145deg,#bde0fe,#a2d2ff)', text: 'I miss my home and my warm bed.', zh: '我想念我的家和温暖的床。' },
        { word: 'brave', scene: '🦸 🚀 🌟', bg: 'linear-gradient(145deg,#fce7f3,#bae6fd)', text: 'Space is big, but we are brave explorers.', zh: '太空很大，但我们是勇敢的探索者。' }
      ]
    },
    {
      id: 'more-ocean',
      name: '海底世界',
      icon: '🐠',
      level: 3,
      pages: [
        { word: 'ocean', scene: '🌊 🐠 💙', bg: 'linear-gradient(145deg,#bde0fe,#a2d2ff)', text: 'The ocean is deep and full of color.', zh: '海洋又深又五彩缤纷。' },
        { word: 'fish', scene: '🐟 🌿 🫧', bg: 'linear-gradient(145deg,#caf0f8,#ade8f4)', text: 'Little fish swim between the green plants.', zh: '小鱼在绿绿的水草间游来游去。' },
        { word: 'turtle', scene: '🐢 🌿 💧', bg: 'linear-gradient(145deg,#d8f3dc,#95d5b2)', text: 'A slow turtle waves its small fins.', zh: '慢吞吞的海龟摆动小鳍。' },
        { word: 'crab', scene: '🦀 🏖️ 🌊', bg: 'linear-gradient(145deg,#ffe5ec,#ffc2d1)', text: 'The red crab walks on the sand.', zh: '红色的螃蟹在沙滩上走。' },
        { word: 'whale', scene: '🐳 🌊 🎵', bg: 'linear-gradient(145deg,#bde0fe,#90e0ef)', text: 'A big whale sings a low song.', zh: '大鲸鱼唱着低低的歌。' },
        { word: 'octopus', scene: '🐙 🫧 🪸', bg: 'linear-gradient(145deg,#f3e8ff,#d8b4fe)', text: "Can you count the octopus's eight arms?", zh: '你能数出章鱼的八条触手吗？' },
        { word: 'shell', scene: '🐚 🪨 ✨', bg: 'linear-gradient(145deg,#fef3c7,#fde68a)', text: 'I find a shell near the rocks.', zh: '我在石头旁找到一个贝壳。' },
        { word: 'bubble', scene: '🫧 🐠 ⬆️', bg: 'linear-gradient(145deg,#cffafe,#a5f3fc)', text: 'We blow bubbles and watch them rise.', zh: '我们吹泡泡，看它们往上升。' }
      ]
    },
    {
      id: 'more-community',
      name: '社区好朋友',
      icon: '🏘️',
      level: 3,
      pages: [
        { word: 'doctor', scene: '🧑‍⚕️ 🏥 ❤️', bg: 'linear-gradient(145deg,#e0f2fe,#bae6fd)', text: 'The doctor helps people feel better.', zh: '医生帮助人们好起来。' },
        { word: 'teacher', scene: '👩‍🏫 📚 😊', bg: 'linear-gradient(145deg,#fef9c3,#fde68a)', text: 'Our teacher reads us a funny story.', zh: '老师给我们读一个有趣的故事。' },
        { word: 'chef', scene: '🧑‍🍳 🍜 🔥', bg: 'linear-gradient(145deg,#ffedd5,#fed7aa)', text: 'The chef cooks noodles in the kitchen.', zh: '厨师在厨房里煮面条。' },
        { word: 'firefighter', scene: '🧑‍🚒 🚒 💪', bg: 'linear-gradient(145deg,#fee2e2,#fca5a5)', text: 'A firefighter is brave and strong.', zh: '消防员又勇敢又强壮。' },
        { word: 'driver', scene: '🚌 🛣️ 😊', bg: 'linear-gradient(145deg,#dbeafe,#bfdbfe)', text: 'The bus driver smiles every morning.', zh: '公交车司机每天早上都微笑。' },
        { word: 'farmer', scene: '🧑‍🌾 🌾 🚜', bg: 'linear-gradient(145deg,#dcfce7,#bbf7d0)', text: 'The farmer grows rice and sweet corn.', zh: '农民种水稻和甜玉米。' },
        { word: 'nurse', scene: '👩‍⚕️ 🩹 ⭐', bg: 'linear-gradient(145deg,#fce7f3,#fbcfe8)', text: 'A kind nurse gives me a sticker.', zh: '温柔的护士给我一枚贴纸。' },
        { word: 'thank', scene: '🙏 ❤️ 🏘️', bg: 'linear-gradient(145deg,#fef3c7,#fde68a)', text: 'We say thank you to all of them.', zh: '我们向他们所有人说谢谢。' }
      ]
    },
    {
      id: 'more-seasons',
      name: '四季变了',
      icon: '🍂',
      level: 3,
      pages: [
        { word: 'spring', scene: '🌸 🐦 🌱', bg: 'linear-gradient(145deg,#fce7f3,#dcfce7)', text: 'In spring, flowers open and birds sing.', zh: '春天，花儿开放，小鸟唱歌。' },
        { word: 'rain', scene: '🌧️ 🌱 💧', bg: 'linear-gradient(145deg,#cffafe,#bae6fd)', text: 'Warm rain wakes up the green grass.', zh: '温暖的雨唤醒绿绿的小草。' },
        { word: 'summer', scene: '🏖️ 🍦 ☀️', bg: 'linear-gradient(145deg,#fef9c3,#fde047)', text: 'In summer, we swim and eat ice cream.', zh: '夏天，我们游泳、吃冰淇淋。' },
        { word: 'sun', scene: '🌞 🌇 😎', bg: 'linear-gradient(145deg,#fff3b0,#ffd166)', text: 'The sun stays up late in the sky.', zh: '夏天太阳很晚才落山。' },
        { word: 'autumn', scene: '🍁 🌰 🍂', bg: 'linear-gradient(145deg,#ffedd5,#fdba74)', text: 'In autumn, leaves turn red and gold.', zh: '秋天，树叶变成红色和金色。' },
        { word: 'wind', scene: '💨 🍂 🪁', bg: 'linear-gradient(145deg,#dbeafe,#bfdbfe)', text: 'The wind takes the leaves far away.', zh: '风把树叶吹得很远。' },
        { word: 'winter', scene: '❄️ 🧣 ⛄', bg: 'linear-gradient(145deg,#f8fafc,#e2e8f0)', text: 'In winter, snow covers the quiet town.', zh: '冬天，雪盖住安静的小镇。' },
        { word: 'snowman', scene: '⛄ 🥛 ☃️', bg: 'linear-gradient(145deg,#e0f2fe,#f8fafc)', text: 'We build a snowman and drink hot milk.', zh: '我们堆雪人，喝热牛奶。' }
      ]
    }
  ];

  // 合并进现有绘本数据（BOOK_SETS 在 app.js 中是全局词法常量，本文件须在其后加载）。
  if (typeof BOOK_SETS !== 'undefined' && Array.isArray(BOOK_SETS)) {
    MORE_BOOKS.forEach((book) => {
      if (!BOOK_SETS.some((set) => set.id === book.id)) BOOK_SETS.push(book);
    });
  }

  window.SunnyMoreBooks = {
    books: MORE_BOOKS
  };
})();
/* CONTENT-BOOKS END */
