// Sunny Kids 英语乐园 - TPR 动作指令数据（Module M5）
// 3–6 岁全身反应法（Total Physical Response）指令库。
// level: 1 = 3–4 岁 seed（最短最好做）；2 = 4–5 岁 starter；3 = 5–6 岁 explorer。
// category: body | move | family | daily | animal
// 该文件只提供数据，逻辑在 tpr.js（window.SunnyTPR）。
window.TPR_COMMANDS = [
  // ---------- Level 1 · 3–4 岁（单动作，指认身体 + 模仿） ----------
  { id: 'touch-nose', en: 'Touch your nose.', zh: '摸摸小鼻子。', level: 1, category: 'body', emoji: '👃' },
  { id: 'clap-hands', en: 'Clap your hands.', zh: '拍拍小手。', level: 1, category: 'body', emoji: '👏' },
  { id: 'stomp-feet', en: 'Stomp your feet.', zh: '跺跺小脚。', level: 1, category: 'body', emoji: '🦶' },
  { id: 'touch-head', en: 'Touch your head.', zh: '摸摸头。', level: 1, category: 'body', emoji: '🙆' },
  { id: 'touch-eyes', en: 'Touch your eyes.', zh: '摸摸眼睛。', level: 1, category: 'body', emoji: '👀' },
  { id: 'touch-ears', en: 'Touch your ears.', zh: '摸摸耳朵。', level: 1, category: 'body', emoji: '👂' },
  { id: 'touch-mouth', en: 'Touch your mouth.', zh: '摸摸嘴巴。', level: 1, category: 'body', emoji: '👄' },
  { id: 'wave-hello', en: 'Wave hello.', zh: '挥挥手，说你好。', level: 1, category: 'family', emoji: '👋' },
  { id: 'hug', en: 'Give me a hug.', zh: '抱一抱。', level: 1, category: 'family', emoji: '🤗' },
  { id: 'stand-up', en: 'Stand up.', zh: '站起来。', level: 1, category: 'move', emoji: '🧍' },
  { id: 'sit-down', en: 'Sit down.', zh: '坐下来。', level: 1, category: 'move', emoji: '🪑' },
  { id: 'jump', en: 'Jump!', zh: '跳一跳！', level: 1, category: 'move', emoji: '🤸' },
  { id: 'turn-around', en: 'Turn around.', zh: '转个圈。', level: 1, category: 'move', emoji: '🔄' },
  { id: 'open-mouth', en: 'Open your mouth.', zh: '张开嘴巴。', level: 1, category: 'daily', emoji: '😮' },
  { id: 'wash-hands', en: 'Wash your hands.', zh: '洗洗手。', level: 1, category: 'daily', emoji: '🧼' },
  { id: 'brush-teeth', en: 'Brush your teeth.', zh: '刷刷牙。', level: 1, category: 'daily', emoji: '🪥' },
  { id: 'go-to-sleep', en: 'Go to sleep.', zh: '闭上眼睛睡觉觉。', level: 1, category: 'daily', emoji: '😴' },
  { id: 'wake-up', en: 'Wake up!', zh: '天亮了，醒来啦！', level: 1, category: 'daily', emoji: '🌞' },
  { id: 'fly-bird', en: 'Fly like a bird.', zh: '像小鸟一样飞。', level: 1, category: 'animal', emoji: '🐦' },
  { id: 'hop-rabbit', en: 'Hop like a rabbit.', zh: '像小兔子一样跳。', level: 1, category: 'animal', emoji: '🐰' },

  // ---------- Level 2 · 4–5 岁（两个动作 / 数数 / 角色模仿） ----------
  { id: 'touch-nose-then-clap', en: 'Touch your nose and then clap your hands.', zh: '摸摸鼻子，再拍拍手。', level: 2, category: 'body', emoji: '👃👏' },
  { id: 'touch-head-shoulders', en: 'Touch your head and shoulders.', zh: '摸摸头，摸摸肩膀。', level: 2, category: 'body', emoji: '🙆' },
  { id: 'wave-arms', en: 'Wave your arms.', zh: '挥一挥手臂。', level: 2, category: 'body', emoji: '🙌' },
  { id: 'nod-head', en: 'Nod your head.', zh: '点点头。', level: 2, category: 'body', emoji: '🙂' },
  { id: 'open-close-hands', en: 'Open and close your hands.', zh: '张开手，握握手。', level: 2, category: 'body', emoji: '🤲' },
  { id: 'stand-up-turn', en: 'Stand up and turn around.', zh: '站起来，转个圈。', level: 2, category: 'move', emoji: '🌀' },
  { id: 'jump-three-times', en: 'Jump three times.', zh: '跳三下。', level: 2, category: 'move', emoji: '🦘' },
  { id: 'tiptoe-walk', en: 'Walk on your tiptoes.', zh: '踮起脚尖走。', level: 2, category: 'move', emoji: '🩰' },
  { id: 'march-soldier', en: 'March like a soldier.', zh: '像小士兵一样踏步走。', level: 2, category: 'move', emoji: '🥁' },
  { id: 'swim-fish', en: 'Swim like a fish.', zh: '像小鱼一样游。', level: 2, category: 'animal', emoji: '🐟' },
  { id: 'roar-lion', en: 'Roar like a lion.', zh: '像狮子一样吼一吼。', level: 2, category: 'animal', emoji: '🦁' },
  { id: 'hop-frog', en: 'Hop like a frog.', zh: '像青蛙一样跳。', level: 2, category: 'animal', emoji: '🐸' },
  { id: 'quack-duck', en: 'Quack like a duck.', zh: '像小鸭子一样嘎嘎叫。', level: 2, category: 'animal', emoji: '🦆' },
  { id: 'wash-face', en: 'Wash your face.', zh: '洗洗脸。', level: 2, category: 'daily', emoji: '🧴' },
  { id: 'pretend-drink', en: 'Pretend to drink water.', zh: '假装喝口水。', level: 2, category: 'daily', emoji: '🥛' },
  { id: 'put-on-hat', en: 'Put on your hat.', zh: '戴上帽子。', level: 2, category: 'daily', emoji: '🧢' },
  { id: 'blow-kiss', en: 'Blow me a kiss.', zh: '给我一个飞吻。', level: 2, category: 'family', emoji: '😘' },

  // ---------- Level 3 · 5–6 岁（动作串联 / 想象模仿 / 多步骤） ----------
  { id: 'nose-clap-jump', en: 'Touch your nose, clap your hands, and jump once.', zh: '摸摸鼻子、拍拍手，再跳一下。', level: 3, category: 'body', emoji: '🤹' },
  { id: 'reach-touch-toes', en: 'Reach up high, then touch your toes.', zh: '举高高，再摸摸脚趾。', level: 3, category: 'body', emoji: '🌟' },
  { id: 'stand-sit-slowly', en: 'Stand up, then sit down slowly.', zh: '站起来，再慢慢坐下。', level: 3, category: 'move', emoji: '🪑' },
  { id: 'turn-close-eyes', en: 'Turn around and close your eyes.', zh: '转个圈，闭上眼睛。', level: 3, category: 'move', emoji: '🙈' },
  { id: 'tiptoe-freeze', en: 'Tip toe, tip toe, then freeze!', zh: '踮脚走，踮脚走，然后定住不动！', level: 3, category: 'move', emoji: '🧊' },
  { id: 'hop-rabbit-three', en: 'Hop like a rabbit three times.', zh: '像小兔子一样跳三下。', level: 3, category: 'animal', emoji: '🐰' },
  { id: 'walk-elephant', en: 'Walk like a big elephant.', zh: '像大象一样慢慢走。', level: 3, category: 'animal', emoji: '🐘' },
  { id: 'climb-monkey', en: 'Climb like a monkey.', zh: '像小猴子一样爬。', level: 3, category: 'animal', emoji: '🐒' },
  { id: 'slither-snake', en: 'Slither like a snake.', zh: '像小蛇一样扭来扭去。', level: 3, category: 'animal', emoji: '🐍' },
  { id: 'stand-flamingo', en: 'Stand like a flamingo.', zh: '像火烈鸟一样单脚站。', level: 3, category: 'animal', emoji: '🦩' },
  { id: 'brush-count-five', en: 'Brush your teeth and count to five.', zh: '刷牙，数到五。', level: 3, category: 'daily', emoji: '🪥' },
  { id: 'toys-away', en: 'Put your toys away, one by one.', zh: '把玩具一个一个收好。', level: 3, category: 'daily', emoji: '🧸' },
  { id: 'hug-say-love', en: 'Give a big hug and say "I love you."', zh: '抱一抱，说“我爱你”。', level: 3, category: 'family', emoji: '💖' }
];
