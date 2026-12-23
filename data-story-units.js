/* STORY-UNITS DATA START */
// 故事化单元数据：每个主题（app.js CATEGORIES 的 id）一个「小故事单元」。
// 结构：{ themeId, title, titleZh, intro: { en, zh }, steps: [...], reward: { emoji, name } }
// steps 固定 4 步，引用现有内容：
//   { type: 'words',     words: [候选英文词...] }        // story-units.js 按年龄档挑选 4 个
//   { type: 'book',      bookIds: [BOOK_SETS id...] }     // 按年龄档挑最合适的一本
//   { type: 'sentences', items: [{ en, zh }, ...] }       // 2 句与本主题相关的简单句
//   { type: 'say',       en, zh, tip }                    // 1 句跟读提示
// 词/绘本缺失时 story-units.js 会显示「跳过」，不会卡住。
(function () {
  'use strict';

  const UNITS = [
    {
      themeId: 'animals',
      title: "The Little Cat's Friends",
      titleZh: '小猫找朋友',
      intro: {
        en: 'A little cat is looking for a friend. It meets a dog, a rabbit and a duck. Everyone wants to play together. Let us join the fun!',
        zh: '小猫在找它的朋友。它遇见了小狗、小兔子和鸭子。大家都想一起玩。我们也来加入吧！'
      },
      steps: [
        { type: 'words', words: ['Cat', 'Dog', 'Rabbit', 'Duck', 'Panda', 'Lion', 'Frog', 'Giraffe'] },
        { type: 'book', bookIds: ['l1-animals', 'zoo', 'more-animals'] },
        {
          type: 'sentences',
          items: [
            { en: 'This is a happy cat.', zh: '这是一只开心的小猫。' },
            { en: 'The dog can run fast.', zh: '小狗跑得很快。' }
          ]
        },
        { type: 'say', en: 'Hello, my friend!', zh: '你好，我的朋友！', tip: '挥挥手，笑着对朋友说' }
      ],
      reward: { emoji: '🐾', name: '小动物脚印贴纸' }
    },
    {
      themeId: 'fruits',
      title: 'The Sweet Fruit Basket',
      titleZh: '甜甜水果篮',
      intro: {
        en: 'Yummy fruits are in the basket. An apple, a banana and a strawberry smile at you. They are sweet and colorful. Which one do you like?',
        zh: '篮子里装着好吃的水果。苹果、香蕉和草莓在对你笑。它们又甜又漂亮。你最喜欢哪一个？'
      },
      steps: [
        { type: 'words', words: ['Apple', 'Banana', 'Orange', 'Strawberry', 'Grape', 'Peach', 'Watermelon', 'Pineapple'] },
        { type: 'book', bookIds: ['fruits'] },
        {
          type: 'sentences',
          items: [
            { en: 'I like red apples.', zh: '我喜欢红苹果。' },
            { en: 'The banana is yellow.', zh: '香蕉是黄色的。' }
          ]
        },
        { type: 'say', en: 'Yummy, I love fruit!', zh: '真好吃，我爱水果！', tip: '摸摸小肚子，开心地说' }
      ],
      reward: { emoji: '🍓', name: '甜甜草莓贴纸' }
    },
    {
      themeId: 'colors',
      title: 'A Rainbow Day',
      titleZh: '彩虹的一天',
      intro: {
        en: 'The sky is blue and the sun is yellow. The apple is red and the grass is green. Let us paint a big rainbow together!',
        zh: '天空是蓝色的，太阳是黄色的。苹果是红色的，小草是绿色的。我们一起画一道大彩虹吧！'
      },
      steps: [
        { type: 'words', words: ['Red', 'Blue', 'Yellow', 'Green', 'Orange', 'Purple', 'Pink', 'Gold'] },
        { type: 'book', bookIds: ['l1-colors', 'colors'] },
        {
          type: 'sentences',
          items: [
            { en: 'The sun is yellow.', zh: '太阳是黄色的。' },
            { en: 'I like blue.', zh: '我喜欢蓝色。' }
          ]
        },
        { type: 'say', en: 'Wow, so many colors!', zh: '哇，好多颜色！', tip: '睁大眼睛，惊喜地说' }
      ],
      reward: { emoji: '🌈', name: '小彩虹贴纸' }
    },
    {
      themeId: 'numbers',
      title: 'Count with Me',
      titleZh: '和我一起数',
      intro: {
        en: 'One little star blinks at night. Two happy birds sing in the tree. Three red apples wait in the basket. Let us count them together!',
        zh: '一颗小星星在夜里眨眼睛。两只快乐的小鸟在树上唱歌。三个红苹果在篮子里等着。我们一起数一数！'
      },
      steps: [
        { type: 'words', words: ['One', 'Two', 'Three', 'Four', 'Six', 'Ten', 'Hundred'] },
        { type: 'book', bookIds: ['l1-count', 'numbers'] },
        {
          type: 'sentences',
          items: [
            { en: 'I can count to ten.', zh: '我能数到十。' },
            { en: 'There are three birds.', zh: '有三只小鸟。' }
          ]
        },
        { type: 'say', en: 'One, two, three, go!', zh: '一、二、三，出发！', tip: '数一个数，跳一下' }
      ],
      reward: { emoji: '🔢', name: '数字小火车贴纸' }
    },
    {
      themeId: 'school',
      title: 'My First School Day',
      titleZh: '上学的第一天',
      intro: {
        en: 'Today I go to school with my big bag. Inside are a book and a pencil. My teacher smiles and says hello. School is fun!',
        zh: '今天我背着大书包去学校。里面有书和铅笔。老师微笑着跟我打招呼。学校真好玩！'
      },
      steps: [
        { type: 'words', words: ['Book', 'Bag', 'Pencil', 'Teacher', 'Desk', 'Ruler', 'Crayon'] },
        { type: 'book', bookIds: ['school'] },
        {
          type: 'sentences',
          items: [
            { en: 'Open your book please.', zh: '请打开你的书。' },
            { en: 'This is my bag.', zh: '这是我的书包。' }
          ]
        },
        { type: 'say', en: 'Good morning, teacher!', zh: '老师早上好！', tip: '站直身体，大声说' }
      ],
      reward: { emoji: '✏️', name: '小铅笔贴纸' }
    },
    {
      themeId: 'actions',
      title: 'Move and Play',
      titleZh: '动一动，玩一玩',
      intro: {
        en: 'Run like a happy horse. Jump like a little rabbit. Dance like a shining star. Let us move our bodies and have fun!',
        zh: '像快乐的小马一样跑。像小兔子一样跳。像闪亮的星星一样跳舞。让我们动起来，玩得开心！'
      },
      steps: [
        { type: 'words', words: ['Run', 'Jump', 'Dance', 'Swim', 'Read', 'Write', 'Clap'] },
        { type: 'book', bookIds: ['more-park', 'park'] },
        {
          type: 'sentences',
          items: [
            { en: 'I can jump high.', zh: '我能跳得很高。' },
            { en: 'Let us run and play.', zh: '我们跑一跑、玩一玩。' }
          ]
        },
        { type: 'say', en: 'I can do it!', zh: '我能做到！', tip: '握紧小拳头给自己加油' }
      ],
      reward: { emoji: '🏃', name: '运动小达人贴纸' }
    },
    {
      themeId: 'food',
      title: 'Time for Lunch',
      titleZh: '午餐时间',
      intro: {
        en: 'I am hungry and my tummy says gulu gulu. I want warm milk and soft bread. The egg is hot and the cake is sweet. Let us eat together!',
        zh: '我饿了，肚子咕噜咕噜叫。我想喝温牛奶、吃软面包。鸡蛋热乎乎的，蛋糕甜甜的。我们一起吃吧！'
      },
      steps: [
        { type: 'words', words: ['Milk', 'Egg', 'Cake', 'Cookie', 'Bread', 'Soup', 'Juice'] },
        { type: 'book', bookIds: ['l1-food', 'food', 'more-market'] },
        {
          type: 'sentences',
          items: [
            { en: 'I like cake.', zh: '我喜欢蛋糕。' },
            { en: 'Milk please, thank you.', zh: '请给我牛奶，谢谢。' }
          ]
        },
        { type: 'say', en: 'It is yummy!', zh: '真好吃！', tip: '吃完擦擦嘴，开心地说' }
      ],
      reward: { emoji: '🍪', name: '小心心饼干贴纸' }
    },
    {
      themeId: 'vehicles',
      title: "Let's Go!",
      titleZh: '出发啦！',
      intro: {
        en: 'A red car goes beep beep on the road. A big yellow bus picks up friends. A little boat sails on the blue water. Where do we go today?',
        zh: '红色小汽车在路上嘀嘀叫。大大的黄色公交车接朋友们。小船在蓝色水面上漂。今天我们坐什么去呢？'
      },
      steps: [
        { type: 'words', words: ['Car', 'Bus', 'Bike', 'Boat', 'Train', 'Plane', 'Truck'] },
        { type: 'book', bookIds: ['l1-vehicles', 'vehicles', 'more-traffic'] },
        {
          type: 'sentences',
          items: [
            { en: 'The bus is big.', zh: '公交车很大。' },
            { en: 'I ride my bike.', zh: '我骑我的自行车。' }
          ]
        },
        { type: 'say', en: 'Let us go now!', zh: '我们出发吧！', tip: '小手向前一指，大声说' }
      ],
      reward: { emoji: '🚗', name: '小汽车贴纸' }
    },
    {
      themeId: 'body',
      title: 'My Happy Body',
      titleZh: '我的身体真棒',
      intro: {
        en: 'I have two eyes to see the world. I have two ears to hear sweet songs. My hands can clap and my feet can jump. This is my amazing body!',
        zh: '我有两只眼睛看世界。我有两只耳朵听好听的歌。我的小手会拍手，我的小脚会跳。这就是我神奇的身体！'
      },
      steps: [
        { type: 'words', words: ['Eye', 'Ear', 'Nose', 'Hand', 'Mouth', 'Foot', 'Head'] },
        { type: 'book', bookIds: ['l1-body', 'body'] },
        {
          type: 'sentences',
          items: [
            { en: 'Touch your nose.', zh: '摸摸你的鼻子。' },
            { en: 'Clap your hands.', zh: '拍拍你的手。' }
          ]
        },
        { type: 'say', en: 'This is me!', zh: '这就是我！', tip: '指一指自己，笑眯眯地说' }
      ],
      reward: { emoji: '😊', name: '笑脸贴纸' }
    },
    {
      themeId: 'family',
      title: 'My Sweet Home',
      titleZh: '我的甜蜜一家',
      intro: {
        en: 'This is my warm family. Mom hugs me and dad lifts me up. Baby laughs at the silly faces we make. I love them so much!',
        zh: '这是我温暖的家。妈妈抱抱我，爸爸把我举高高。宝宝被我们做的鬼脸逗笑啦。我好爱他们！'
      },
      steps: [
        { type: 'words', words: ['Mom', 'Dad', 'Baby', 'Hug', 'Sister', 'Grandma', 'Friend'] },
        { type: 'book', bookIds: ['l1-family', 'family', 'more-family-day'] },
        {
          type: 'sentences',
          items: [
            { en: 'I love my family.', zh: '我爱我的家人。' },
            { en: 'Mom gives me a hug.', zh: '妈妈给我一个拥抱。' }
          ]
        },
        { type: 'say', en: 'I love you, Mom and Dad!', zh: '我爱你们，爸爸妈妈！', tip: '张开手臂，给家人一个大拥抱' }
      ],
      reward: { emoji: '❤️', name: '爱心全家福贴纸' }
    },
    {
      themeId: 'weather',
      title: 'Look at the Sky',
      titleZh: '看看天空',
      intro: {
        en: 'The sun comes out and smiles at us. Then the wind blows and the clouds turn gray. Rain falls down, and a beautiful rainbow appears. What a magic sky!',
        zh: '太阳出来对我们微笑。然后风吹起来，云朵变灰了。雨落下来，一道美丽的彩虹出现了。天空真神奇！'
      },
      steps: [
        { type: 'words', words: ['Sun', 'Rain', 'Wind', 'Cloud', 'Snow', 'Rainbow', 'Moon'] },
        { type: 'book', bookIds: ['l1-weather', 'weather', 'more-weather'] },
        {
          type: 'sentences',
          items: [
            { en: 'It is sunny today.', zh: '今天天气晴朗。' },
            { en: 'I see a rainbow.', zh: '我看见一道彩虹。' }
          ]
        },
        { type: 'say', en: 'What a beautiful day!', zh: '多美好的一天！', tip: '抬头看看天空，开心地说' }
      ],
      reward: { emoji: '⛅', name: '小云朵贴纸' }
    },
    {
      themeId: 'clothes',
      title: 'What to Wear',
      titleZh: '今天穿什么',
      intro: {
        en: 'It is cold outside today. I put on my warm coat, my hat and my socks. My shoes go tap tap on the floor. Now I am warm and ready to go!',
        zh: '今天外面很冷。我穿上暖暖的外套，戴上帽子，穿好袜子。鞋子在地板上嗒嗒响。现在我暖暖的，准备好出门啦！'
      },
      steps: [
        { type: 'words', words: ['Hat', 'Shoe', 'Sock', 'Coat', 'Dress', 'Pants', 'Scarf'] },
        { type: 'book', bookIds: ['clothes'] },
        {
          type: 'sentences',
          items: [
            { en: 'Put on your coat.', zh: '穿上你的外套。' },
            { en: 'This is my hat.', zh: '这是我的帽子。' }
          ]
        },
        { type: 'say', en: 'I am ready!', zh: '我准备好啦！', tip: '转个圈，展示自己的衣服' }
      ],
      reward: { emoji: '👟', name: '小鞋子贴纸' }
    },
    {
      themeId: 'home',
      title: 'Welcome Home',
      titleZh: '欢迎回家',
      intro: {
        en: 'I open the big door and say hello. The lamp is warm and the sofa is soft. My bed is waiting for a cozy nap. Welcome to my lovely home!',
        zh: '我打开大门说一声你好。台灯暖暖的，沙发软软的。我的小床在等一个舒服的午觉。欢迎来到我可爱的家！'
      },
      steps: [
        { type: 'words', words: ['Bed', 'Door', 'Cup', 'Toy', 'Sofa', 'Window', 'Lamp'] },
        { type: 'book', bookIds: ['home', 'l1-family', 'more-family-day'] },
        {
          type: 'sentences',
          items: [
            { en: 'Welcome to my home.', zh: '欢迎来到我家。' },
            { en: 'My bed is soft.', zh: '我的床软软的。' }
          ]
        },
        { type: 'say', en: 'Come in, please!', zh: '请进！', tip: '像小主人一样招待朋友' }
      ],
      reward: { emoji: '🏡', name: '温暖小家贴纸' }
    },
    {
      themeId: 'feelings',
      title: 'How Do I Feel?',
      titleZh: '我是什么感觉',
      intro: {
        en: 'Sometimes I feel happy and want to laugh. Sometimes I feel sad and need a hug. When I am scared, I take a deep breath. All my feelings are okay!',
        zh: '有时我很开心，想大笑。有时我难过，需要一个抱抱。害怕的时候，我深深吸一口气。我的每一种感觉都是可以的！'
      },
      steps: [
        { type: 'words', words: ['Happy', 'Sad', 'Angry', 'Scared', 'Tired', 'Brave', 'Shy'] },
        { type: 'book', bookIds: ['feelings', 'more-feelings'] },
        {
          type: 'sentences',
          items: [
            { en: 'I feel happy today.', zh: '我今天很开心。' },
            { en: 'Can I have a hug?', zh: '可以抱抱我吗？' }
          ]
        },
        { type: 'say', en: 'I can try again!', zh: '我可以再试一次！', tip: '深呼吸，给自己打气' }
      ],
      reward: { emoji: '💛', name: '小太阳心情贴纸' }
    },
    {
      themeId: 'shapes',
      title: 'Shape Magic',
      titleZh: '形状魔法',
      intro: {
        en: 'A circle is round like the sun. A square has four corners like a box. A heart means I love you. Shapes are hiding everywhere - can you find them?',
        zh: '圆形圆圆的，像太阳。正方形有四个角，像盒子。爱心代表我爱你。形状到处都藏着，你能找到吗？'
      },
      steps: [
        { type: 'words', words: ['Circle', 'Square', 'Heart', 'Triangle', 'Diamond', 'Hexagon'] },
        { type: 'book', bookIds: [] },
        {
          type: 'sentences',
          items: [
            { en: 'I see a red circle.', zh: '我看见一个红圆形。' },
            { en: 'This is a big square.', zh: '这是一个大正方形。' }
          ]
        },
        { type: 'say', en: 'Shapes are everywhere!', zh: '形状到处都有！', tip: '用手指在空中画一个圆形' }
      ],
      reward: { emoji: '🔺', name: '形状魔法贴纸' }
    },
    {
      themeId: 'vegetables',
      title: 'In the Garden',
      titleZh: '菜园里',
      intro: {
        en: 'Carrots hide in the brown soil. Tomatoes turn red in the warm sun. Pumpkins grow big and round. Let us pick fresh vegetables from the garden!',
        zh: '胡萝卜藏在棕色泥土里。番茄在暖阳下变红了。南瓜长得又大又圆。我们去菜园里摘新鲜蔬菜吧！'
      },
      steps: [
        { type: 'words', words: ['Carrot', 'Tomato', 'Corn', 'Pumpkin', 'Pea', 'Potato', 'Broccoli'] },
        { type: 'book', bookIds: [] },
        {
          type: 'sentences',
          items: [
            { en: 'I like red tomatoes.', zh: '我喜欢红番茄。' },
            { en: 'The carrot is orange.', zh: '胡萝卜是橙色的。' }
          ]
        },
        { type: 'say', en: 'Veggies make me strong!', zh: '蔬菜让我变强壮！', tip: '弯起手臂，展示小肌肉' }
      ],
      reward: { emoji: '🥕', name: '胡萝卜贴纸' }
    },
    {
      themeId: 'sea',
      title: 'Under the Sea',
      titleZh: '海底世界',
      intro: {
        en: 'The sea is big and blue. A little crab walks on the soft sand. A whale swims by with a big splash. Let us dive in and say hello to the fish!',
        zh: '大海又大又蓝。小螃蟹在软软的沙滩上爬。鲸鱼哗啦一声游过去。我们一起潜进海里，和小鱼打招呼吧！'
      },
      steps: [
        { type: 'words', words: ['Sand', 'Shell', 'Crab', 'Whale', 'Turtle', 'Dolphin', 'Shark'] },
        { type: 'book', bookIds: ['more-ocean'] },
        {
          type: 'sentences',
          items: [
            { en: 'The sea is blue.', zh: '大海是蓝色的。' },
            { en: 'I see a big whale.', zh: '我看见一头大鲸鱼。' }
          ]
        },
        { type: 'say', en: 'Hello, little fish!', zh: '你好，小鱼！', tip: '像小鱼一样游一游，打个招呼' }
      ],
      reward: { emoji: '🐚', name: '小贝壳贴纸' }
    },
    {
      themeId: 'jobs',
      title: 'When I Grow Up',
      titleZh: '长大以后',
      intro: {
        en: 'The doctor helps people who are sick. The chef cooks yummy food for us. The farmer grows vegetables in the field. What do you want to be when you grow up?',
        zh: '医生帮助生病的人。厨师为我们做香喷喷的饭。农夫在田里种蔬菜。你长大以后想做什么呢？'
      },
      steps: [
        { type: 'words', words: ['Police', 'Farmer', 'Chef', 'Doctor', 'Singer', 'Pilot'] },
        { type: 'book', bookIds: ['more-community'] },
        {
          type: 'sentences',
          items: [
            { en: 'I want to be a doctor.', zh: '我想当一名医生。' },
            { en: 'Thank you, teacher!', zh: '谢谢你，老师！' }
          ]
        },
        { type: 'say', en: 'I can help people!', zh: '我可以帮助别人！', tip: '拍拍胸脯，自信地说' }
      ],
      reward: { emoji: '🧑‍🚀', name: '梦想职业贴纸' }
    },
    {
      themeId: 'music',
      title: 'Make Some Music',
      titleZh: '一起玩音乐',
      intro: {
        en: 'Ding ding goes the little bell. Boom boom goes the big drum. We clap our hands and sing a happy song. Let us make music together!',
        zh: '小铃铛叮叮响。大鼓咚咚敲。我们拍拍手，唱起快乐的歌。大家一起玩音乐吧！'
      },
      steps: [
        { type: 'words', words: ['Drum', 'Bell', 'Song', 'Music', 'Piano', 'Guitar', 'Saxophone'] },
        { type: 'book', bookIds: [] },
        {
          type: 'sentences',
          items: [
            { en: 'I like this song.', zh: '我喜欢这首歌。' },
            { en: 'Let us sing together.', zh: '我们一起唱吧。' }
          ]
        },
        { type: 'say', en: 'La la la, I love music!', zh: '啦啦啦，我爱音乐！', tip: '哼一小段最喜欢的歌' }
      ],
      reward: { emoji: '🎵', name: '小音符贴纸' }
    },
    {
      themeId: 'space',
      title: 'Up in Space',
      titleZh: '飞向太空',
      intro: {
        en: 'The rocket goes up, up, up into the dark sky. Stars shine like tiny lights. An astronaut waves at us from the moon. Let us explore space together!',
        zh: '火箭向上、向上、再向上，飞进夜空。星星像小灯一样闪闪发光。宇航员在月亮上向我们挥手。我们一起探索太空吧！'
      },
      steps: [
        { type: 'words', words: ['Rocket', 'Planet', 'Earth', 'Astronaut', 'Alien', 'Telescope', 'Satellite'] },
        { type: 'book', bookIds: ['more-space'] },
        {
          type: 'sentences',
          items: [
            { en: 'The rocket can fly.', zh: '火箭会飞。' },
            { en: 'I see many stars.', zh: '我看见许多星星。' }
          ]
        },
        { type: 'say', en: 'Ready for takeoff?', zh: '准备好起飞了吗？', tip: '数到三，一起跳到空中：三、二、一！' }
      ],
      reward: { emoji: '🚀', name: '小火箭贴纸' }
    }
  ];

  window.SunnyStoryUnitsData = {
    version: 1,
    storageKey: 'sunny_story_units_v1',
    units: UNITS
  };
})();
/* STORY-UNITS DATA END */
