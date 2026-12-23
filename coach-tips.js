/* B2-PARENTCOACH START */
// 家长共读小贴士数据（3–6 岁分龄）
// 纯数据文件：不读写 DOM、不发网络请求；由 parent.js 在家长中心读取展示。
// 组织方式：
//   tiers  { seed|starter|explorer: { label, style, title, zh, en } }
//   themes { categoryId: { name, icon, tips: { seed|starter|explorer: { zh, en } } } }
//   books  { bookId:    { theme, tips: { seed|starter|explorer: { zh, en } } } }
(function () {
  'use strict';

  if (window.SUNNY_COACH_TIPS) return;

  const TIERS = {
    seed: {
      label: '3–4岁亲子',
      style: '共读 · 动作 · 儿歌',
      title: '陪着看，慢慢说',
      zh: '孩子只要听懂和指认：你指图、说英文、做动作；孩子愿意指一指、动一动就很棒。',
      en: 'Listen, point and move together. No repeating needed.'
    },
    starter: {
      label: '4–5岁启蒙',
      style: '跟读 · 指认',
      title: '你一句，我一句',
      zh: '每个词说两遍，孩子愿意跟读就大声夸；不想说也没关系，指对图片同样算学会。',
      en: 'Say each word twice and let your child echo. Pointing counts too!'
    },
    explorer: {
      label: '5–6岁进阶',
      style: '拼读 · 问答',
      title: '找字母，当小老师',
      zh: '加入首字母和提问：让孩子找一找、拼一拼，再请他当小老师教你读。',
      en: 'Add first letters and questions. Let your child be the little teacher.'
    }
  };

  const THEMES = {
    animals: {
      name: '动物 Animals',
      icon: '🐾',
      tips: {
        seed: {
          zh: '指着图片问：What\'s this? 等孩子指认，不要急着替他说。可以学一声 meow。',
          en: 'Point and ask: "What\'s this?" Wait for your child to point. Make the animal sound together.'
        },
        starter: {
          zh: '你说 Cat，孩子跟读 Cat；再问 Where is the cat? 一起在家里找一找。',
          en: 'Say "Cat", let your child repeat, then ask "Where is the cat?" and search together.'
        },
        explorer: {
          zh: '一起找首字母 c：c-c-cat；再问 Can you hop like a rabbit? 边做动作边回答。',
          en: 'Find the first letter: c-c-cat. Ask "Can you hop like a rabbit?" and act it out.'
        }
      }
    },
    fruits: {
      name: '水果 Fruits',
      icon: '🍓',
      tips: {
        seed: {
          zh: '吃水果时拿出对应的卡片：Apple! 闻一闻、尝一尝，让孩子摸摸图片。',
          en: 'Bring the card to snack time: "Apple!" Smell, taste and touch the picture together.'
        },
        starter: {
          zh: '玩颜色接龙：Red apple, yellow banana。孩子说对一个就拍一下手。',
          en: 'Chain the colors: "Red apple, yellow banana." Clap once for each correct word.'
        },
        explorer: {
          zh: '数音节：ap-ple 两下拍手，ba-na-na 三下；再问 What is your favorite fruit?',
          en: 'Clap the syllables: ap-ple (2), ba-na-na (3). Then ask "What is your favorite fruit?"'
        }
      }
    },
    colors: {
      name: '颜色 Colors',
      icon: '🎨',
      tips: {
        seed: {
          zh: '在屋里找同色的东西：Find something red! 找到就一起欢呼 Red!',
          en: 'Find things in the room: "Find something red!" Cheer "Red!" together.'
        },
        starter: {
          zh: '你说 I like blue，让孩子选一张喜欢的颜色卡并跟读整句。',
          en: 'Say "I like blue" and let your child pick a favorite color card to repeat.'
        },
        explorer: {
          zh: '混合颜色小实验：red + yellow = ? 让孩子猜并说 It is orange!',
          en: 'Mix colors: "red + yellow = ?" Let your child guess: "It is orange!"'
        }
      }
    },
    numbers: {
      name: '数字 Numbers',
      icon: '🔢',
      tips: {
        seed: {
          zh: '边拍手边数：one, two, three。数到几就拍几下，让孩子跟着拍。',
          en: 'Clap and count: "one, two, three." Clap the same number of times together.'
        },
        starter: {
          zh: '数一数桌上的勺子或积木：How many? 孩子数完说 Three!',
          en: 'Count spoons or blocks: "How many?" Let your child answer "Three!"'
        },
        explorer: {
          zh: '用英文做小指令：Clap five times. Jump two times. 让孩子当发令员。',
          en: 'Give English commands: "Clap five times. Jump two times." Let your child be the leader.'
        }
      }
    },
    school: {
      name: '文具校园 School',
      icon: '🎒',
      tips: {
        seed: {
          zh: '收拾书包时一一指认：Bag! Book! 让孩子把东西放进书包。',
          en: 'When packing: "Bag! Book!" Let your child put each thing into the bag.'
        },
        starter: {
          zh: '玩 Simon says：Open your book / Sit on the chair。孩子做动作并跟读。',
          en: 'Play Simon says: "Open your book / Sit on the chair." Act and repeat together.'
        },
        explorer: {
          zh: '让孩子用 This is my… 介绍自己的文具，再说说颜色和数量。',
          en: 'Let your child introduce stationery: "This is my pencil." Add color and number.'
        }
      }
    },
    actions: {
      name: '日常动作 Actions',
      icon: '🏃',
      tips: {
        seed: {
          zh: '把单词变成动作：Run 就跑一跑，Jump 就跳一跳。孩子笑出声就成功啦。',
          en: 'Turn words into moves: run for "Run", jump for "Jump". Laughing counts as success!'
        },
        starter: {
          zh: '玩动作接龙：你说 Run，孩子做动作并说 Run；再换下一个。',
          en: 'Action chain: you say "Run", your child acts and repeats, then choose the next one.'
        },
        explorer: {
          zh: '用完整句表达：I can jump. Can you? 两个人轮流说和做。',
          en: 'Use full sentences: "I can jump. Can you?" Take turns saying and doing.'
        }
      }
    },
    food: {
      name: '美味食物 Food',
      icon: '🍰',
      tips: {
        seed: {
          zh: '吃饭前指一指：Milk! Egg! 让孩子指想要的那一个，再给一点点。',
          en: 'Before eating, point: "Milk! Egg!" Let your child point to what they want.'
        },
        starter: {
          zh: '玩点餐游戏：I want cake, please. 家长扮演服务员回答 Here you are.',
          en: 'Play restaurant: "I want cake, please." Answer "Here you are."'
        },
        explorer: {
          zh: '问偏好：Do you like milk? Yes, I do / No, I don\'t. 让孩子完整回答。',
          en: 'Ask "Do you like milk?" Encourage a full answer: "Yes, I do / No, I don\'t."'
        }
      }
    },
    vehicles: {
      name: '交通工具 Vehicles',
      icon: '🚗',
      tips: {
        seed: {
          zh: '拿小车玩一玩：Car! Beep beep! 让孩子推一推、发出声音。',
          en: 'Play with a toy car: "Car! Beep beep!" Let your child push it and make sounds.'
        },
        starter: {
          zh: '路上指认：I see a bus! 孩子跟读，再说说它是什么颜色。',
          en: 'On the road: "I see a bus!" Repeat together, then name its color.'
        },
        explorer: {
          zh: '比较快慢和大小：The train is fast. The bike is slow. 让孩子判断。',
          en: 'Compare: "The train is fast. The bike is slow." Ask your child to decide.'
        }
      }
    },
    body: {
      name: '身体部位 Body',
      icon: '😊',
      tips: {
        seed: {
          zh: '摸一摸：Touch your nose! 家长先做示范，孩子摸对就抱一抱。',
          en: 'Touch together: "Touch your nose!" Demo first, then hug when your child touches.'
        },
        starter: {
          zh: '加快速度玩 Head, shoulders, knees and toes，边唱边指。',
          en: 'Speed up "Head, shoulders, knees and toes" and point while singing.'
        },
        explorer: {
          zh: '让孩子发指令：Touch your ears and clap your hands. 家长照着做。',
          en: 'Let your child give commands: "Touch your ears and clap your hands." You follow!'
        }
      }
    },
    family: {
      name: '家人 Family',
      icon: '👨‍👩‍👧',
      tips: {
        seed: {
          zh: '翻家庭相册指认：Mom! Dad! Baby! 孩子指到谁就亲一亲。',
          en: 'Look at family photos: "Mom! Dad! Baby!" Give a kiss for each person pointed to.'
        },
        starter: {
          zh: '让孩子说 This is my mom/dad，再给家人一个大大的 hug。',
          en: 'Your child says "This is my mom/dad", then gives a big hug.'
        },
        explorer: {
          zh: '问 Who is she? He is my brother. 让孩子用完整句回答。',
          en: 'Ask "Who is she?" Encourage "She is my sister." in a full sentence.'
        }
      }
    },
    weather: {
      name: '天气自然 Weather',
      icon: '☀️',
      tips: {
        seed: {
          zh: '看看窗外：Sun! Rain! 用手比太阳、用手指下雨，边说边做。',
          en: 'Look outside: "Sun! Rain!" Make a sun with your hands or wiggle rain fingers.'
        },
        starter: {
          zh: '出门前问 How is the weather? 孩子答 It is sunny/rainy.',
          en: 'Before going out ask "How is the weather?" Answer "It is sunny/rainy."'
        },
        explorer: {
          zh: '讨论穿什么：It is rainy, put on your coat. 让孩子自己判断。',
          en: 'Talk about clothes: "It is rainy, put on your coat." Let your child decide.'
        }
      }
    },
    clothes: {
      name: '衣服穿搭 Clothes',
      icon: '👕',
      tips: {
        seed: {
          zh: '穿衣服时一件件说：Shirt on! Socks on! 每穿一件就拍手。',
          en: 'While dressing: "Shirt on! Socks on!" Clap for every piece.'
        },
        starter: {
          zh: '玩穿衣指令：Put on your hat! 孩子做动作并跟读整句。',
          en: 'Dress-up commands: "Put on your hat!" Act it out and repeat the sentence.'
        },
        explorer: {
          zh: '按天气搭配：It is cold, so I wear… 让孩子选并说出理由。',
          en: 'Match the weather: "It is cold, so I wear…" Let your child choose and explain.'
        }
      }
    },
    home: {
      name: '我爱我家 Home',
      icon: '🏡',
      tips: {
        seed: {
          zh: '带孩子在屋里走一圈：Bed! Door! Window! 每样摸一摸。',
          en: 'Walk around the house: "Bed! Door! Window!" Touch each one.'
        },
        starter: {
          zh: '藏一个玩具，用 Where is the toy? 引导孩子回答 On the bed!',
          en: 'Hide a toy and ask "Where is the toy?" Guide the answer: "On the bed!"'
        },
        explorer: {
          zh: '请孩子介绍自己的房间：This is my bed. It is soft. 说 3 句就鼓掌。',
          en: 'Let your child describe the room: "This is my bed. It is soft." Applaud three sentences.'
        }
      }
    },
    feelings: {
      name: '我的情绪 Feelings',
      icon: '💛',
      tips: {
        seed: {
          zh: '做表情让孩子猜：Happy! Sad! 再抱抱说 I love you。',
          en: 'Make faces and let your child guess: "Happy! Sad!" Then hug: "I love you."'
        },
        starter: {
          zh: '读完故事问 How does he feel? 孩子答 He is sad. 再说一句安慰的话。',
          en: 'After a story ask "How does he feel?" Answer "He is sad", then say something kind.'
        },
        explorer: {
          zh: '练习完整表达：I feel happy because… 让孩子说说今天的心情。',
          en: 'Practice "I feel happy because…" Ask about your child\'s day.'
        }
      }
    }
  };

  const BOOKS = {
    'l1-animals': {
      theme: 'animals',
      tips: {
        seed: {
          zh: '每页先学动物叫声，再读句子；读到 mat 就拍拍坐垫。',
          en: 'Make the animal sound first, then read. Pat a mat when you hear "mat".'
        },
        starter: {
          zh: '读完一页问 Where is the cat? 孩子指出来后跟读整句。',
          en: 'After each page ask "Where is the cat?" Then echo the whole sentence.'
        },
        explorer: {
          zh: '找押韵词：cat–mat, dog–fog。问 Which two words sound the same?',
          en: 'Find rhymes: cat–mat, dog–fog. Ask "Which two words sound the same?"'
        }
      }
    },
    'l1-colors': {
      theme: 'colors',
      tips: {
        seed: {
          zh: '读到颜色就去找同色的玩具，孩子找到就大声说 Red!',
          en: 'Find a toy of the same color for each page and shout the color together.'
        },
        starter: {
          zh: '读完一句，让孩子补最后一个词：I see ___.',
          en: 'Pause before the last word and let your child finish: "I see ___."'
        },
        explorer: {
          zh: '问 What else is red? 让孩子说出 2–3 样红色的东西。',
          en: 'Ask "What else is red?" Try to name 2–3 red things.'
        }
      }
    },
    'l1-count': {
      theme: 'numbers',
      tips: {
        seed: {
          zh: '每页数一数图里的东西，边数边用手指点。',
          en: 'Count the pictures on each page and touch each one with a finger.'
        },
        starter: {
          zh: '读完后问 How many birds? 孩子用英文数字回答。',
          en: 'After reading ask "How many birds?" Answer with an English number.'
        },
        explorer: {
          zh: '让孩子找韵律：bright–night, tree–sea。再一起大声读一遍。',
          en: 'Find the rhymes: bright–night, tree–sea. Then read them aloud together.'
        }
      }
    },
    'l1-body': {
      theme: 'body',
      tips: {
        seed: {
          zh: '每读一页就摸对应的身体部位，动作夸张一点更好玩。',
          en: 'Touch the body part on every page. Silly actions are more fun!'
        },
        starter: {
          zh: '关闭声音让孩子自己读，再点播放对比，夸一夸像不像。',
          en: 'Mute the audio and let your child read, then replay and compare kindly.'
        },
        explorer: {
          zh: '问 What can your eyes do? 引导孩子说 My eyes can see.',
          en: 'Ask "What can your eyes do?" Guide: "My eyes can see."'
        }
      }
    },
    'l1-family': {
      theme: 'family',
      tips: {
        seed: {
          zh: '读一句就抱一下对应家人；读到 family 时全家抱在一起。',
          en: 'Hug the person named on each page. At "family", hug everyone together.'
        },
        starter: {
          zh: '让孩子把 mom 换成 real 的家人名字，再跟读整句。',
          en: 'Swap "mom" for a real family name, then repeat the sentence.'
        },
        explorer: {
          zh: '问 Who do you love? 孩子答 I love my… 并说明原因。',
          en: 'Ask "Who do you love?" Answer "I love my…" and say why.'
        }
      }
    },
    'l1-food': {
      theme: 'food',
      tips: {
        seed: {
          zh: '准备真的水果或餐具，读到什么就指什么，闻一闻。',
          en: 'Use real fruit or a cup: point, smell and taste as you read.'
        },
        starter: {
          zh: '问 Do you like cake? 孩子答 Yes, I do / No, I don\'t。',
          en: 'Ask "Do you like cake?" Answer "Yes, I do / No, I don\'t."'
        },
        explorer: {
          zh: '找形容词：yummy, hot, great。让孩子换成自己的词。',
          en: 'Spot describing words: yummy, hot, great. Swap in your own words.'
        }
      }
    },
    'l1-sleep': {
      theme: 'home',
      tips: {
        seed: {
          zh: '睡前读，声音放轻；读到 good night 就挥挥手。',
          en: 'Read at bedtime in a soft voice. Wave at "good night".'
        },
        starter: {
          zh: '让孩子选一页当「睡前任务」，比如 hug your teddy bear。',
          en: 'Let your child pick one page as a bedtime job, like "hug your teddy bear".'
        },
        explorer: {
          zh: '问 What do you do before bed? 引导用英语说 2–3 件事。',
          en: 'Ask "What do you do before bed?" Try 2–3 things in English.'
        }
      }
    },
    'l1-bath': {
      theme: 'body',
      tips: {
        seed: {
          zh: '洗澡时读最合适：读到 bubbles 就吹泡泡，读到 laugh 就笑一笑。',
          en: 'Perfect at bath time: blow bubbles at "bubbles" and laugh at "laugh".'
        },
        starter: {
          zh: '边洗边跟读：Wash my nose / Wash my hair，动作和句子一起做。',
          en: 'Wash and repeat: "Wash my nose / Wash my hair." Match action and words.'
        },
        explorer: {
          zh: '问 What do we wash with? 引导孩子说 soap and water。',
          en: 'Ask "What do we wash with?" Guide: "Soap and water."'
        }
      }
    },
    'l1-weather': {
      theme: 'weather',
      tips: {
        seed: {
          zh: '读一页就看一眼窗外；用手做太阳、下雨和风的动作。',
          en: 'After each page look outside. Make the sun, rain and wind with your hands.'
        },
        starter: {
          zh: '问 What weather do you like? 孩子答 I like sunny days。',
          en: 'Ask "What weather do you like?" Answer "I like sunny days."'
        },
        explorer: {
          zh: '找反义词：warm–cool, bright–dark。再让孩子自己配一对。',
          en: 'Find opposites: warm–cool, bright–dark. Let your child add one pair.'
        }
      }
    },
    'l1-vehicles': {
      theme: 'vehicles',
      tips: {
        seed: {
          zh: '每页配一个声音和动作：car 嘀嘀、train 呜呜、plane 飞飞。',
          en: 'Add a sound and move for each page: beep for car, choo for train, fly for plane.'
        },
        starter: {
          zh: '问 What is fast? What is slow? 孩子用英文词回答。',
          en: 'Ask "What is fast? What is slow?" Answer with the English words.'
        },
        explorer: {
          zh: '找押韵：car–far, bus–us, bike–like。问 Which words rhyme?',
          en: 'Find rhymes: car–far, bus–us, bike–like. Ask "Which words rhyme?"'
        }
      }
    }
  };

  window.SUNNY_COACH_TIPS = {
    version: 1,
    tiers: TIERS,
    themes: THEMES,
    books: BOOKS
  };
})();
/* B2-PARENTCOACH END */
