/* Sunny Songs · 儿歌数据 (B1-SONGS)
 * 只收公版（public domain）英文传统儿歌歌词，旋律与歌词均为公有领域。
 * 字段：
 *   id       唯一标识（同时用于 sunny_songs_v1 的听过次数记录）
 *   title    英文歌名
 *   titleZh  中文歌名
 *   cover    封面 emoji
 *   level    内容分级 1|2|3（L1 = 3–4 岁，L2 = 4–5 岁，L3 = 5–6 岁）
 *   lyrics   逐行歌词 [{ en, zh }]
 *   actions  TPR 动作提示字符串，与 lyrics 行一一对应
 */
window.SONGS = [
  {
    id: 'twinkle',
    title: 'Twinkle, Twinkle, Little Star',
    titleZh: '一闪一闪小星星',
    cover: '✨',
    level: 1,
    lyrics: [
      { en: 'Twinkle, twinkle, little star,', zh: '一闪一闪小星星，' },
      { en: 'How I wonder what you are!', zh: '我多想知道你是什么！' },
      { en: 'Up above the world so high,', zh: '高高挂在世界之上，' },
      { en: 'Like a diamond in the sky.', zh: '像天空里的小钻石。' },
      { en: 'Twinkle, twinkle, little star,', zh: '一闪一闪小星星，' },
      { en: 'How I wonder what you are!', zh: '我多想知道你是什么！' }
    ],
    actions: [
      '✨ 手指一张一合，像星星眨眼 · Twinkle with your fingers',
      '🤔 摸摸脑袋，想一想 · Tap your head',
      '☁️ 双手举高高 · Reach up high',
      '💎 小手比一颗钻石 · Make a diamond with your hands',
      '✨ 再眨一次小星星 · Twinkle again',
      '🤗 抱抱自己 · Hug yourself'
    ]
  },
  {
    id: 'abc-song',
    title: 'The ABC Song',
    titleZh: '字母歌',
    cover: '🔤',
    level: 1,
    lyrics: [
      { en: 'A B C D E F G,', zh: 'A B C D E F G，' },
      { en: 'H I J K L M N,', zh: 'H I J K L M N，' },
      { en: 'O P Q R S,', zh: 'O P Q R S，' },
      { en: 'T U V,', zh: 'T U V，' },
      { en: 'W X Y and Z.', zh: 'W X Y 和 Z。' },
      { en: 'Now I know my ABCs,', zh: '现在我会背字母啦，' },
      { en: 'Next time won\'t you sing with me?', zh: '下次和我一起唱好吗？' }
    ],
    actions: [
      '👏 跟着节奏拍手 · Clap the beat',
      '🦶 跺跺小脚 · Stamp your feet',
      '🙌 双手转一圈 · Wave your hands',
      '👆 点一点鼻子 · Tap your nose',
      '🎉 举起双手欢呼 · Hands up, hooray',
      '🧠 点点脑袋，记住啦 · Tap your head',
      '🤝 拉起旁边的手一起唱 · Hold hands and sing'
    ]
  },
  {
    id: 'head-shoulders',
    title: 'Head, Shoulders, Knees and Toes',
    titleZh: '头儿肩膀膝盖脚',
    cover: '🧍',
    level: 1,
    lyrics: [
      { en: 'Head, shoulders, knees and toes, knees and toes.', zh: '头、肩膀、膝盖、脚趾，膝盖、脚趾。' },
      { en: 'Head, shoulders, knees and toes, knees and toes.', zh: '再来一遍：头、肩膀、膝盖、脚趾。' },
      { en: 'And eyes and ears and mouth and nose.', zh: '还有眼睛、耳朵、嘴巴和鼻子。' },
      { en: 'Head, shoulders, knees and toes, knees and toes!', zh: '最后一遍，加快速度！' }
    ],
    actions: [
      '🙋 从头顶摸到脚趾 · Touch head down to toes',
      '🔁 再来一遍，快一点点 · Again, a little faster',
      '👀 指眼睛、耳朵、嘴巴、鼻子 · Point to eyes, ears, mouth, nose',
      '⚡ 最后一遍，超级快 · One more, super fast'
    ]
  },
  {
    id: 'happy-clap',
    title: 'If You\'re Happy and You Know It',
    titleZh: '如果感到幸福你就拍拍手',
    cover: '😊',
    level: 1,
    lyrics: [
      { en: 'If you\'re happy and you know it, clap your hands. (clap clap)', zh: '如果感到开心，你就拍拍手。（拍拍）' },
      { en: 'If you\'re happy and you know it, clap your hands. (clap clap)', zh: '如果感到开心，你就拍拍手。（拍拍）' },
      { en: 'If you\'re happy and you know it, and you really want to show it,', zh: '如果感到开心，还想让大家看见，' },
      { en: 'If you\'re happy and you know it, clap your hands. (clap clap)', zh: '如果感到开心，你就拍拍手。（拍拍）' },
      { en: 'If you\'re happy and you know it, stamp your feet. (stamp stamp)', zh: '如果感到开心，你就跺跺脚。（咚咚）' },
      { en: 'If you\'re happy and you know it, shout hooray! (hooray!)', zh: '如果感到开心，你就大声喊：好耶！' }
    ],
    actions: [
      '👏 拍拍手 · Clap your hands',
      '👏 再拍一次 · Clap again',
      '🌟 露出大大的笑容 · Show a big smile',
      '👏 拍拍手收尾 · Clap to finish',
      '🦶 跺跺脚 · Stamp your feet',
      '🙌 大声喊：好耶！ · Shout hooray'
    ]
  },
  {
    id: 'row-boat',
    title: 'Row, Row, Row Your Boat',
    titleZh: '划呀划呀划小船',
    cover: '🚣',
    level: 1,
    lyrics: [
      { en: 'Row, row, row your boat,', zh: '划呀划呀划小船，' },
      { en: 'Gently down the stream.', zh: '轻轻顺着小溪漂。' },
      { en: 'Merrily, merrily, merrily, merrily,', zh: '快快乐乐，快快乐乐，' },
      { en: 'Life is but a dream.', zh: '生活就像一场美梦。' }
    ],
    actions: [
      '🚣 双手做划船动作 · Row with your arms',
      '🌊 轻轻摇一摇 · Sway gently',
      '😄 笑着摇船 · Smile and sway',
      '💤 假装睡觉做梦 · Pretend to sleep'
    ]
  },
  {
    id: 'itsy-spider',
    title: 'The Itsy Bitsy Spider',
    titleZh: '小小蜘蛛',
    cover: '🕷️',
    level: 1,
    lyrics: [
      { en: 'The itsy bitsy spider went up the water spout.', zh: '小蜘蛛爬上了水管。' },
      { en: 'Down came the rain and washed the spider out.', zh: '大雨哗啦啦，把它冲下来。' },
      { en: 'Out came the sun and dried up all the rain,', zh: '太阳出来了，雨水晒干了，' },
      { en: 'And the itsy bitsy spider went up the spout again.', zh: '小蜘蛛又爬上了水管。' }
    ],
    actions: [
      '🕷️ 手指当蜘蛛往上爬 · Fingers climb up',
      '🌧️ 手指像雨点落下 · Fingers fall like rain',
      '☀️ 双手打开像太阳 · Open hands like the sun',
      '🕷️ 小蜘蛛再爬一次 · Climb up again'
    ]
  },
  {
    id: 'old-macdonald',
    title: 'Old MacDonald Had a Farm',
    titleZh: '老麦克唐纳有个农场',
    cover: '🐮',
    level: 2,
    lyrics: [
      { en: 'Old MacDonald had a farm, E-I-E-I-O.', zh: '老麦克唐纳有个农场，咿呀咿呀哟。' },
      { en: 'And on his farm he had a cow, E-I-E-I-O.', zh: '农场里有头小奶牛，咿呀咿呀哟。' },
      { en: 'With a moo moo here and a moo moo there,', zh: '这里哞哞，那里哞哞，' },
      { en: 'Here a moo, there a moo, everywhere a moo moo.', zh: '哞哞叫个不停。' },
      { en: 'Old MacDonald had a farm, E-I-E-I-O.', zh: '老麦克唐纳有个农场，咿呀咿呀哟。' }
    ],
    actions: [
      '👨‍🌾 假装戴草帽 · Pretend to wear a hat',
      '🐮 双手比牛角 · Make cow horns',
      '📣 学牛叫：哞哞 · Moo like a cow',
      '👂 这边听听，那边听听 · Listen here and there',
      '🎶 拍手收尾 · Clap to finish'
    ]
  },
  {
    id: 'five-ducks',
    title: 'Five Little Ducks',
    titleZh: '五只小鸭子',
    cover: '🦆',
    level: 2,
    lyrics: [
      { en: 'Five little ducks went out one day, over the hill and far away.', zh: '五只小鸭出门去，翻过小山走远了。' },
      { en: 'Mother duck said, "Quack, quack, quack, quack."', zh: '鸭妈妈喊：“嘎嘎嘎嘎。”' },
      { en: 'But only four little ducks came back.', zh: '可只有四只小鸭回来了。' },
      { en: 'Four little ducks went out one day, over the hill and far away.', zh: '四只小鸭出门去，翻过小山走远了。' },
      { en: 'Mother duck said, "Quack, quack, quack, quack."', zh: '鸭妈妈喊：“嘎嘎嘎嘎。”' },
      { en: 'But only three little ducks came back.', zh: '可只有三只小鸭回来了。' },
      { en: 'Sad mother duck went out one day, and all five little ducks came back!', zh: '伤心的鸭妈妈出去找，五只小鸭全回来啦！' }
    ],
    actions: [
      '🦆 手指当小鸭，摇摇摆摆 · Waddle your fingers',
      '📣 学鸭妈妈：嘎嘎嘎 · Quack like mama duck',
      '🖐️ 比出四根手指 · Show four fingers',
      '🦆 小鸭又出发 · Fingers waddle again',
      '📣 再喊一次：嘎嘎 · Quack again',
      '🖐️ 比出三根手指 · Show three fingers',
      '🤗 张开双手迎接小鸭 · Open arms wide'
    ]
  },
  {
    id: 'wheels-bus',
    title: 'The Wheels on the Bus',
    titleZh: '公交车的轮子',
    cover: '🚌',
    level: 2,
    lyrics: [
      { en: 'The wheels on the bus go round and round,', zh: '公交车的轮子转呀转，' },
      { en: 'Round and round, round and round.', zh: '转呀转，转呀转。' },
      { en: 'The wheels on the bus go round and round,', zh: '公交车的轮子转呀转，' },
      { en: 'All through the town.', zh: '跑遍整个小镇。' },
      { en: 'The wipers on the bus go swish, swish, swish,', zh: '雨刷器刷刷刷，' },
      { en: 'The horn on the bus goes beep, beep, beep,', zh: '小喇叭嘟嘟嘟，' },
      { en: 'The people on the bus go up and down,', zh: '乘客们上上下下，' },
      { en: 'All through the town!', zh: '跑遍整个小镇！' }
    ],
    actions: [
      '🚌 双手握拳转圈圈 · Roll your fists',
      '🔄 继续转呀转 · Keep rolling',
      '🚌 再转一次 · Roll again',
      '🏘️ 双手往前开 · Drive forward',
      '👐 双手左右摆，像雨刷 · Swish like wipers',
      '📣 按喇叭：嘟嘟 · Beep the horn',
      '⬆️⬇️ 身体上下轻轻跳 · Bounce up and down',
      '🎉 张开双手到达啦 · Open arms, we arrived'
    ]
  },
  {
    id: 'mary-lamb',
    title: 'Mary Had a Little Lamb',
    titleZh: '玛丽有只小绵羊',
    cover: '🐑',
    level: 2,
    lyrics: [
      { en: 'Mary had a little lamb,', zh: '玛丽有只小绵羊，' },
      { en: 'Its fleece was white as snow.', zh: '羊毛白得像雪花。' },
      { en: 'And everywhere that Mary went,', zh: '玛丽走到哪里去，' },
      { en: 'The lamb was sure to go.', zh: '小羊一定跟着走。' },
      { en: 'It followed her to school one day,', zh: '有天跟着去学校，' },
      { en: 'Which was against the rule.', zh: '这可不符合校规哦。' },
      { en: 'It made the children laugh and play,', zh: '小朋友们笑哈哈，' },
      { en: 'To see a lamb at school.', zh: '都来看这只小羊羔。' }
    ],
    actions: [
      '🐑 双手做羊毛卷卷 · Fluffy wool hands',
      '❄️ 手指像雪花飘 · Snowflake fingers',
      '👣 边走边拍腿 · March in place',
      '🐑 摸摸你的小羊 · Pat your lamb',
      '🏫 假装背书包 · Pretend to carry a bag',
      '🤫 手指放嘴边：嘘 · Finger to lips',
      '😄 笑得更大声 · Laugh together',
      '🐑 再摸摸小羊 · Pat the lamb again'
    ]
  },
  {
    id: 'london-bridge',
    title: 'London Bridge Is Falling Down',
    titleZh: '伦敦大桥要倒了',
    cover: '🌉',
    level: 3,
    lyrics: [
      { en: 'London Bridge is falling down,', zh: '伦敦大桥要倒了，' },
      { en: 'Falling down, falling down.', zh: '倒下来，倒下来。' },
      { en: 'London Bridge is falling down,', zh: '伦敦大桥要倒了，' },
      { en: 'My fair lady.', zh: '我的好小姐。' },
      { en: 'Build it up with wood and clay,', zh: '用木头和黏土修好它，' },
      { en: 'Wood and clay, wood and clay.', zh: '木头和黏土，木头和黏土。' },
      { en: 'Build it up with wood and clay,', zh: '用木头和黏土修好它，' },
      { en: 'My fair lady.', zh: '我的好小姐。' }
    ],
    actions: [
      '🌉 双手搭一座桥 · Build a bridge with your arms',
      '📉 桥慢慢落下 · Let the bridge fall',
      '🌉 再搭一次桥 · Build it again',
      '👸 行个公主礼 · Take a little bow',
      '🔨 假装敲敲打打 · Pretend to hammer',
      '🧱 搬砖块，垒高高 · Stack the blocks',
      '🔨 再修一次桥 · Fix it again',
      '👸 再行个礼 · Bow again'
    ]
  },
  {
    id: 'ten-in-bed',
    title: 'Ten in the Bed',
    titleZh: '床上十个小朋友',
    cover: '🛏️',
    level: 3,
    lyrics: [
      { en: 'There were ten in the bed and the little one said, "Roll over, roll over!"', zh: '十个人挤在床上，最小的说：“翻个身，翻个身！”' },
      { en: 'So they all rolled over and one fell out.', zh: '大家一起翻，一个掉下床。' },
      { en: 'There were nine in the bed and the little one said, "Roll over, roll over!"', zh: '九个人挤在床上，最小的说：“翻个身，翻个身！”' },
      { en: 'So they all rolled over and one fell out.', zh: '大家一起翻，一个掉下床。' },
      { en: 'There were eight in the bed and the little one said, "Roll over, roll over!"', zh: '八个人挤在床上，最小的说：“翻个身，翻个身！”' },
      { en: 'So they all rolled over and one fell out.', zh: '大家一起翻，一个掉下床。' },
      { en: 'One in the bed and the little one said, "Good night!"', zh: '床上只剩一个，他开心地说：“晚安！”' }
    ],
    actions: [
      '🛏️ 十根手指挤在一起 · Ten fingers together',
      '🔄 大家一起翻身 · Roll over',
      '🛏️ 九根手指 · Nine fingers',
      '🔄 再翻一次身 · Roll again',
      '🛏️ 八根手指 · Eight fingers',
      '🔄 又翻一次 · Roll again',
      '😴 挥挥手说晚安 · Wave good night'
    ]
  },
  {
    id: 'mulberry-bush',
    title: 'Here We Go Round the Mulberry Bush',
    titleZh: '围着桑树转圈圈',
    cover: '🌳',
    level: 3,
    lyrics: [
      { en: 'Here we go round the mulberry bush,', zh: '围着桑树转圈圈，' },
      { en: 'The mulberry bush, the mulberry bush.', zh: '桑树呀桑树，' },
      { en: 'Here we go round the mulberry bush,', zh: '围着桑树转圈圈，' },
      { en: 'So early in the morning.', zh: '大清早起来就转圈。' },
      { en: 'This is the way we wash our face,', zh: '我们这样洗洗脸，' },
      { en: 'Wash our face, wash our face.', zh: '洗洗脸呀洗洗脸。' },
      { en: 'This is the way we wash our face,', zh: '我们这样洗洗脸，' },
      { en: 'So early in the morning.', zh: '大清早起来做一做。' }
    ],
    actions: [
      '🌳 转个圈圈 · Spin around',
      '🌳 再转一圈 · Spin again',
      '🌳 绕着圈走一走 · Walk in a circle',
      '🌅 伸个懒腰，早上好 · Stretch, good morning',
      '🧼 假装洗脸 · Pretend to wash your face',
      '🧼 洗洗洗 · Wash, wash, wash',
      '🧼 再洗一次 · Wash again',
      '🌅 拍拍手，早上好 · Clap, good morning'
    ]
  }
];
