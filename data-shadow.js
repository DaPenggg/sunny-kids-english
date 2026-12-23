/* CONTENT-SHADOW START */
// 场景跟读扩充包：13 个新场景（L1 ×4 / L2 ×6 / L3 ×3），覆盖起床、刷牙洗脸、穿衣、
// 吃饭、收拾玩具、公园、超市、看医生、过马路、睡前、感谢与道歉、问路、自然观察。
// 字段与 app.js 的 SHADOW_SCENES 完全一致：
// { id, name, icon, desc, level, items: [{ emoji, text, zh, tip }] }。
// 本文件必须在 app.js 之后加载：向全局 SHADOW_SCENES 追加（参考 books-l1.js 追加 BOOK_SETS）。
// 内容全部原创，主题正向；句子音频由 scripts/generate-audio.mjs 统一生成，缺失时走系统 TTS 朗读。
(function () {
  'use strict';

  const SHADOW_SCENES_EXT = [
    // ---------- L1：每句 ≤4 词，亲子跟读 ----------
    {
      id: 'wake_up',
      name: '起床啦',
      icon: '🌅',
      desc: '伸个懒腰，开心迎接新的一天',
      level: 1,
      items: [
        { emoji: '🌞', text: 'Good morning!', zh: '早上好！', tip: '拉开窗帘时微笑着大声说' },
        { emoji: '🛏️', text: 'Time to wake up.', zh: '该起床啦。', tip: '轻轻拍拍枕头，叫醒自己' },
        { emoji: '🪟', text: 'Open the curtains.', zh: '拉开窗帘。', tip: '让阳光照进房间' },
        { emoji: '🙆', text: 'Let me stretch.', zh: '让我伸个懒腰。', tip: '学着小猫伸伸胳膊' },
        { emoji: '🧸', text: 'Good morning, teddy!', zh: '早上好，小熊！', tip: '跟心爱的玩偶打招呼' },
        { emoji: '👣', text: 'Feet on the floor.', zh: '小脚踩到地上。', tip: '数一二三，下床穿鞋' },
        { emoji: '🚿', text: 'I can wash myself.', zh: '我会自己洗脸。', tip: '鼓励孩子自己动手' },
        { emoji: '😄', text: 'I am ready now.', zh: '我准备好啦。', tip: '拍拍胸脯说一遍' },
        { emoji: '👪', text: 'Good morning, family!', zh: '家人们早上好！', tip: '给爸爸妈妈一个拥抱' }
      ]
    },
    {
      id: 'brush_wash',
      name: '刷牙洗脸',
      icon: '🪥',
      desc: '泡泡香香的，做干净小宝贝',
      level: 1,
      items: [
        { emoji: '🦷', text: 'Brush your teeth.', zh: '刷刷你的牙齿。', tip: '上上下下都刷到' },
        { emoji: '⭕', text: 'Brush in circles.', zh: '转圈圈刷。', tip: '画小圆圈更干净' },
        { emoji: '🪥', text: 'Brush the back too.', zh: '后面也要刷。', tip: '别忘了里面的大牙' },
        { emoji: '💦', text: 'Rinse your mouth.', zh: '漱漱口。', tip: '咕噜咕噜吐出来' },
        { emoji: '🧼', text: 'Wash your face.', zh: '洗洗脸。', tip: '从额头洗到下巴' },
        { emoji: '🫧', text: 'Use some soap.', zh: '用一点香皂。', tip: '手心手背搓一搓' },
        { emoji: '🧽', text: 'Dry your hands.', zh: '擦干小手。', tip: '毛巾用完挂回原处' },
        { emoji: '🪞', text: 'Look in the mirror.', zh: '照照镜子。', tip: '对镜子里的自己微笑' },
        { emoji: '✨', text: 'So clean and fresh!', zh: '又干净又清爽！', tip: '闻闻香香的小手' }
      ]
    },
    {
      id: 'dress_up',
      name: '自己穿衣服',
      icon: '👕',
      desc: '一件一件穿好，自己的事情自己做',
      level: 1,
      items: [
        { emoji: '👕', text: 'Put on your shirt.', zh: '穿上上衣。', tip: '先找到领口再套头' },
        { emoji: '👖', text: 'Slow and steady.', zh: '慢慢来，不着急。', tip: '一条腿一条腿穿裤子' },
        { emoji: '🧦', text: 'Where is my sock?', zh: '我的袜子在哪？', tip: '一起找一找另一只' },
        { emoji: '👟', text: 'I need my shoes.', zh: '我需要鞋子。', tip: '左右鞋摆摆好' },
        { emoji: '🔒', text: 'Zip up your jacket.', zh: '拉好外套拉链。', tip: '慢慢拉，不着急' },
        { emoji: '🎩', text: 'My hat is on.', zh: '帽子戴好啦。', tip: '出门前照照镜子' },
        { emoji: '🪞', text: 'I look great!', zh: '我看起来真棒！', tip: '转个圈夸夸自己' },
        { emoji: '🚪', text: 'Let us go outside.', zh: '我们出门吧。', tip: '自己开门，轻轻关上' }
      ]
    },
    {
      id: 'tidy_toys',
      name: '收拾玩具',
      icon: '🧺',
      desc: '玩完收好，房间整洁心情好',
      level: 1,
      items: [
        { emoji: '🧸', text: 'Put the toys away.', zh: '把玩具收起来。', tip: '先收最喜欢的那个' },
        { emoji: '📦', text: 'Clean up, please.', zh: '请收拾一下。', tip: '需要帮忙时说 please' },
        { emoji: '🚗', text: 'Cars in the box.', zh: '小汽车放进盒子。', tip: '按种类分一分' },
        { emoji: '🧩', text: 'One piece, two pieces.', zh: '一块，两块。', tip: '边数边收拼图' },
        { emoji: '📚', text: 'Books on the shelf.', zh: '书本放回书架。', tip: '一本一本摆整齐' },
        { emoji: '🧹', text: 'Pick up the trash.', zh: '把垃圾捡起来。', tip: '垃圾要丢进垃圾桶' },
        { emoji: '✅', text: 'All done!', zh: '全部收好啦！', tip: '拍手庆祝一下' },
        { emoji: '🌟', text: 'What a tidy room!', zh: '房间真整齐！', tip: '看看干净整洁的成果' },
        { emoji: '🤝', text: 'Thank you for helping.', zh: '谢谢你帮忙。', tip: '对一起收拾的家人道谢' }
      ]
    },
    // ---------- L2：加入形容词、方位与需求表达 ----------
    {
      id: 'breakfast_time',
      name: '好好吃早餐',
      icon: '🥣',
      desc: '慢慢吃、说谢谢，早餐更有味道',
      level: 2,
      items: [
        { emoji: '🍳', text: 'It is time for breakfast.', zh: '早餐时间到啦。', tip: '闻一闻香味再开口' },
        { emoji: '🥛', text: 'Would you like some milk?', zh: '你想喝点牛奶吗？', tip: '用 Yes, please 回答' },
        { emoji: '🍞', text: 'I would like some bread.', zh: '我想要一些面包。', tip: 'I would like 比 I want 更礼貌' },
        { emoji: '🍓', text: 'The strawberries look so fresh.', zh: '草莓看起来真新鲜。', tip: '一起说说颜色和样子' },
        { emoji: '🥄', text: 'Hold your spoon carefully.', zh: '拿稳你的小勺子。', tip: '慢慢吃，不着急' },
        { emoji: '🥚', text: 'This egg is warm and yummy.', zh: '这个鸡蛋又暖又香。', tip: '吹一吹再吃' },
        { emoji: '🧻', text: 'Wipe your mouth, please.', zh: '请擦擦嘴巴。', tip: '吃完用纸巾擦一擦' },
        { emoji: '🍽️', text: 'Thank you for the food.', zh: '谢谢这顿美食。', tip: '感谢做饭的人' },
        { emoji: '🎒', text: 'Now I am ready for school.', zh: '现在我准备去上学啦。', tip: '背好书包说再见' }
      ]
    },
    {
      id: 'supermarket',
      name: '超市购物',
      icon: '🛒',
      desc: '逛超市学英语，认识水果和食物',
      level: 2,
      items: [
        { emoji: '🛒', text: 'Let us get a shopping cart.', zh: '我们推一辆购物车吧。', tip: '帮大人推小车' },
        { emoji: '📝', text: 'Can we find the apples?', zh: '我们能找到苹果吗？', tip: '一起看购物清单' },
        { emoji: '🍎', text: 'I see red apples over there.', zh: '我看见那边有红苹果。', tip: '先指一指再开口说' },
        { emoji: '🧺', text: 'Put the fruit in the basket.', zh: '把水果放进篮子。', tip: '轻拿轻放不摔坏' },
        { emoji: '🥛', text: 'How much is the milk?', zh: '牛奶多少钱？', tip: '练习问价格' },
        { emoji: '🙋', text: 'Excuse me, where is the rice?', zh: '打扰一下，大米在哪里？', tip: '向店员礼貌求助' },
        { emoji: '💳', text: 'Let us pay at the counter.', zh: '我们去柜台付钱吧。', tip: '排队等候结账' },
        { emoji: '🧾', text: 'Here is your receipt.', zh: '这是您的收据。', tip: '收好小票再离开' },
        { emoji: '♻️', text: 'Bring your own bag.', zh: '带上自己的购物袋。', tip: '环保从小事做起' }
      ]
    },
    {
      id: 'doctor_visit',
      name: '勇敢看医生',
      icon: '🩺',
      desc: '说清感受，看医生也可以不害怕',
      level: 2,
      items: [
        { emoji: '🏥', text: 'We are at the clinic.', zh: '我们到了诊所。', tip: '看看周围的环境放松一下' },
        { emoji: '👋', text: 'Hello, doctor. I am a little nervous.', zh: '医生您好，我有点紧张。', tip: '诚实地把感受说出来' },
        { emoji: '🌡️', text: 'Open your mouth for the thermometer.', zh: '张开嘴量体温。', tip: '像小河马一样张开嘴' },
        { emoji: '🫁', text: 'Take a deep breath in.', zh: '深吸一口气。', tip: '跟着医生一起深呼吸' },
        { emoji: '🩹', text: 'This bandage is for you.', zh: '这个创可贴给你。', tip: '谢谢护士姐姐' },
        { emoji: '💊', text: 'Take your medicine after dinner.', zh: '晚饭后吃药。', tip: '吃药要听大人的话' },
        { emoji: '😴', text: 'Rest a little bit.', zh: '休息一下。', tip: '生病就好好睡一觉' },
        { emoji: '💪', text: 'I feel better now.', zh: '我现在感觉好多了。', tip: '康复了给自己点个赞' },
        { emoji: '🙏', text: 'Thank you, doctor.', zh: '谢谢医生。', tip: '离开前挥挥手说再见' }
      ]
    },
    {
      id: 'crossing_road',
      name: '安全过马路',
      icon: '🚦',
      desc: '红灯停，绿灯走，牵手慢慢过',
      level: 2,
      items: [
        { emoji: '🚦', text: 'Look at the traffic light.', zh: '看红绿灯。', tip: '先停下脚步观察' },
        { emoji: '🔴', text: 'Red means stop.', zh: '红灯表示停下。', tip: '红灯亮时站在路边等' },
        { emoji: '🟢', text: 'Green means go.', zh: '绿灯表示可以走。', tip: '绿灯亮了再迈步' },
        { emoji: '✋', text: 'Hold my hand tightly.', zh: '握紧我的手。', tip: '大手牵小手不松开' },
        { emoji: '↔️', text: 'Look left and right.', zh: '左右看一看。', tip: '转头看看有没有车' },
        { emoji: '🚗', text: 'Wait for the car to pass.', zh: '等汽车过去。', tip: '耐心等一等' },
        { emoji: '🚶', text: 'Walk, do not run.', zh: '走路，不要跑。', tip: '慢慢走最安全' },
        { emoji: '🦓', text: 'Walk on the zebra crossing.', zh: '走斑马线。', tip: '踩在白色条纹上' },
        { emoji: '👏', text: 'We made it safely!', zh: '我们安全到达啦！', tip: '和大人击掌庆祝' }
      ]
    },
    {
      id: 'bedtime',
      name: '睡前时光',
      icon: '🌙',
      desc: '洗澡、听故事，对月亮说晚安',
      level: 2,
      items: [
        { emoji: '🛁', text: 'It is time for a bath.', zh: '该洗澡啦。', tip: '试试水温再下浴缸' },
        { emoji: '🫧', text: 'Make some bubbles.', zh: '弄一些泡泡。', tip: '玩泡泡放松心情' },
        { emoji: '🧴', text: 'Put on your pajamas.', zh: '穿好睡衣。', tip: '自己扣好小纽扣' },
        { emoji: '📖', text: 'Pick one bedtime story.', zh: '挑一本睡前故事。', tip: '读读封面猜猜内容' },
        { emoji: '🦷', text: 'Brush your teeth one more time.', zh: '再刷一次牙。', tip: '睡前刷牙不能忘' },
        { emoji: '🛏️', text: 'Tuck yourself in.', zh: '盖好被子。', tip: '抱抱你的小毛毯' },
        { emoji: '🌙', text: 'The moon is watching over you.', zh: '月亮守护着你。', tip: '看看窗外的月亮' },
        { emoji: '😴', text: 'Close your eyes slowly.', zh: '慢慢闭上眼睛。', tip: '深呼吸三次再闭眼' },
        { emoji: '💤', text: 'Sweet dreams, my love.', zh: '做个好梦，宝贝。', tip: '轻声说完晚安' }
      ]
    },
    {
      id: 'garden_nature',
      name: '花园里发现',
      icon: '🌷',
      desc: '观察花草小虫，温柔对待大自然',
      level: 2,
      items: [
        { emoji: '🌷', text: 'Look at the pretty flowers.', zh: '看这些漂亮的花。', tip: '凑近闻一闻花香' },
        { emoji: '🐝', text: 'A bee is buzzing around.', zh: '一只蜜蜂嗡嗡地飞。', tip: '听一听嗡嗡的声音' },
        { emoji: '🦋', text: 'The butterfly is very colorful.', zh: '蝴蝶五颜六色。', tip: '数数有几种颜色' },
        { emoji: '🐜', text: 'Ants are carrying food.', zh: '蚂蚁在搬运食物。', tip: '蹲下来悄悄观察' },
        { emoji: '🌱', text: 'This plant is growing tall.', zh: '这株植物长得真高。', tip: '比一比它有多高' },
        { emoji: '💧', text: 'Plants need water and sun.', zh: '植物需要水和阳光。', tip: '帮花草浇浇水' },
        { emoji: '🐌', text: 'The snail moves slowly.', zh: '蜗牛爬得慢慢的。', tip: '学着蜗牛慢慢走两步' },
        { emoji: '🌈', text: 'I see a rainbow in the sky.', zh: '我看见天上有彩虹。', tip: '一起数数彩虹的颜色' },
        { emoji: '🤲', text: 'Be gentle with nature.', zh: '温柔对待大自然。', tip: '只看不摘小花' }
      ]
    },
    // ---------- L3：可问答、可连接的进阶表达 ----------
    {
      id: 'thank_sorry',
      name: '感谢与道歉',
      icon: '💛',
      desc: '谢谢要真心，对不起也要勇敢',
      level: 3,
      items: [
        { emoji: '🙏', text: 'Thank you for helping me with my bag.', zh: '谢谢你帮我拿书包。', tip: '说清楚感谢的原因' },
        { emoji: '💐', text: 'These flowers are for you.', zh: '这些花送给你。', tip: '送礼物时加一句祝福' },
        { emoji: '🥺', text: 'I am sorry that I broke your toy.', zh: '对不起，我弄坏了你的玩具。', tip: '道歉要看着对方的眼睛' },
        { emoji: '🤝', text: 'Can we fix it together?', zh: '我们能一起修好吗？', tip: '主动提出弥补的办法' },
        { emoji: '😌', text: 'That is okay. Let us be friends.', zh: '没关系，我们还是好朋友。', tip: '学会原谅别人' },
        { emoji: '💛', text: 'I really appreciate your help.', zh: '我真的很感谢你的帮助。', tip: 'appreciate 是更郑重的谢谢' },
        { emoji: '🗣️', text: 'Excuse me, I did not mean it.', zh: '对不起，我不是故意的。', tip: '解释清楚自己的心意' },
        { emoji: '🤗', text: 'A hug makes it better.', zh: '一个拥抱让一切变好。', tip: '道歉后给个温暖的拥抱' },
        { emoji: '🌟', text: 'Being kind feels good.', zh: '友善让人感觉很好。', tip: '分享做完好事的感受' }
      ]
    },
    {
      id: 'asking_way',
      name: '问路小达人',
      icon: '🗺️',
      desc: '礼貌开口，问清楚方向和路线',
      level: 3,
      items: [
        { emoji: '👋', text: 'Excuse me, can you help me?', zh: '打扰一下，您能帮我吗？', tip: '先礼貌打招呼' },
        { emoji: '🗺️', text: 'I am looking for the library.', zh: '我在找图书馆。', tip: '说清楚要去哪里' },
        { emoji: '🧭', text: 'Which way should I go?', zh: '我应该走哪条路？', tip: '用手指出方向' },
        { emoji: '➡️', text: 'Go straight and turn right.', zh: '直走然后右转。', tip: '用动作配合方向词' },
        { emoji: '🏛️', text: 'Is it near the big park?', zh: '它在大公园附近吗？', tip: '用 near 问距离' },
        { emoji: '⏱️', text: 'How long will it take?', zh: '要走多久？', tip: '练习问需要的时间' },
        { emoji: '🚌', text: 'You can take the bus, too.', zh: '你也可以坐公交车。', tip: '了解其他交通方式' },
        { emoji: '🙏', text: 'Thank you for showing me the way.', zh: '谢谢你给我指路。', tip: '得到帮助一定道谢' },
        { emoji: '😊', text: 'Now I know where to go!', zh: '现在我知道怎么走啦！', tip: '把路线复述一遍' }
      ]
    },
    {
      id: 'park_friends',
      name: '公园新朋友',
      icon: '🛝',
      desc: '主动邀请、轮流分享，交到新朋友',
      level: 3,
      items: [
        { emoji: '👋', text: 'Hi, I am new here. What is your name?', zh: '你好，我是新来的。你叫什么名字？', tip: '主动介绍自己' },
        { emoji: '🎈', text: 'Would you like to play with us?', zh: '你想和我们一起玩吗？', tip: '用 would you like 发出邀请' },
        { emoji: '⏳', text: 'Can I have a turn on the swing?', zh: '我可以荡一会儿秋千吗？', tip: '轮流玩要先商量' },
        { emoji: '🛝', text: 'Let us slide down together.', zh: '我们一起滑下去吧。', tip: '注意排队和保持距离' },
        { emoji: '🏃', text: 'You run so fast! How do you do it?', zh: '你跑得真快！怎么做到的？', tip: '真诚地夸奖别人' },
        { emoji: '🤝', text: 'Sharing makes the game more fun.', zh: '分享让游戏更有趣。', tip: '试试交换玩具' },
        { emoji: '😢', text: 'Are you okay? That looked like a fall.', zh: '你还好吗？看起来摔了一下。', tip: '关心受伤的小伙伴' },
        { emoji: '🩹', text: 'Let me call your mom for help.', zh: '我去叫你妈妈来帮忙。', tip: '遇到危险先找大人' },
        { emoji: '🌇', text: 'It is getting late. See you next time!', zh: '天晚了。下次见！', tip: '约定下次再一起玩' }
      ]
    }
  ];

  // 合并进现有场景数据（SHADOW_SCENES 在 app.js 中是全局词法常量，本文件须在其后加载）。
  if (typeof SHADOW_SCENES !== 'undefined' && Array.isArray(SHADOW_SCENES)) {
    SHADOW_SCENES_EXT.forEach((scene) => {
      if (!SHADOW_SCENES.some((item) => item.id === scene.id)) SHADOW_SCENES.push(scene);
    });
  }

  window.SunnyShadowScenes = {
    scenes: SHADOW_SCENES_EXT
  };
})();
/* CONTENT-SHADOW END */
