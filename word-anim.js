// Sunny Kids 英语乐园 - P1 词义动画化（Word meaning animations）
// 独立模块：window.SunnyWordAnim
// 约定：不改 app.js 的渲染逻辑，只用事件委托给词卡 / 听音选图加动画类名。
// 动画本身全部在 word-anim.css 里，纯 CSS + emoji，无图片、无网络请求。
(function () {
  'use strict';

  // ---------- 动画映射表 ----------
  // key 为单词展示文本（大小写、空格会被规范化），value 对应 word-anim.css 的 .swa-<name>。
  // 没有映射的词统一退化为 DEFAULT_ANIM（柔和的弹跳）。
  const ANIM_MAP = {
    // 动物 animals
    Cat: 'wiggle',
    Dog: 'hop',
    Rabbit: 'hop',
    Panda: 'hug',
    Lion: 'shake',
    Duck: 'wiggle',
    Frog: 'hop',
    Bird: 'fly',
    Fish: 'swim',
    Bear: 'hop',
    Elephant: 'hop',

    // 水果 fruits
    Apple: 'grow',
    Banana: 'grow',
    Orange: 'splash', // Orange 同时是水果和颜色，共用同名映射
    Strawberry: 'grow',
    Grape: 'grow',
    Watermelon: 'grow',
    Peach: 'grow',
    Cherry: 'grow',
    Pear: 'grow',
    Lemon: 'grow',
    Mango: 'grow',
    Melon: 'grow',

    // 颜色 colors
    Red: 'splash',
    Blue: 'splash',
    Yellow: 'splash',
    Green: 'splash',
    Purple: 'splash',
    Pink: 'splash',
    Black: 'splash',
    White: 'splash',
    Brown: 'splash',

    // 数字 numbers
    One: 'count',
    Two: 'count',
    Three: 'count',
    Four: 'count',
    Five: 'count',
    Six: 'count',
    Seven: 'count',
    Eight: 'count',
    Nine: 'count',
    Ten: 'count',

    // 文具校园 school
    Book: 'read',
    Pencil: 'wiggle',
    Ruler: 'wiggle',
    Bag: 'hop',
    Desk: 'pop',
    Clock: 'tick',
    School: 'pop',
    Teacher: 'wave',

    // 日常动作 actions
    Run: 'run',
    Jump: 'hop',
    Read: 'read',
    Write: 'wiggle',
    Sing: 'sing',
    Dance: 'dance',
    Swim: 'swim',
    Sleep: 'sleep',
    'Wake up': 'wave',
    Wash: 'wash',
    Brush: 'wash',
    Eat: 'eat',

    // 美味食物 food
    Milk: 'drink',
    Bread: 'eat',
    Egg: 'pop',
    Cake: 'bounce',
    Rice: 'eat',
    Soup: 'stir',
    Cookie: 'eat',
    Juice: 'drink',
    Water: 'drink',
    Tea: 'drink',

    // 交通工具 vehicles
    Car: 'drive',
    Bus: 'drive',
    Bike: 'drive',
    Train: 'drive',
    Plane: 'fly',
    Boat: 'float',
    Truck: 'drive',
    Taxi: 'drive',
    Van: 'drive',
    Kite: 'fly',

    // 身体部位 body
    Eye: 'blink',
    Ear: 'wiggle',
    Nose: 'wiggle',
    Mouth: 'eat',
    Hand: 'wave',
    Foot: 'hop',
    Arm: 'grow',
    Head: 'hop',

    // 幸福家庭 family
    Mom: 'hug',
    Dad: 'hug',
    Baby: 'bounce',
    Hug: 'hug',
    Sister: 'hug',
    Brother: 'hug',
    Grandma: 'hug',
    Grandpa: 'hug',
    Friend: 'hug',

    // 天气自然 weather
    Sun: 'shine',
    Rain: 'rain',
    Snow: 'snow',
    Wind: 'blow',
    Cloud: 'float',
    Rainbow: 'shine',
    Moon: 'sleep',
    Star: 'shine',

    // 衣服穿搭 clothes
    Shirt: 'pop',
    Dress: 'pop',
    Pants: 'pop',
    Coat: 'pop',
    Hat: 'pop',
    Shoe: 'hop',
    Sock: 'wiggle',
    Scarf: 'pop',

    // 我爱我家 home
    Bed: 'sleep',
    Sofa: 'pop',
    Door: 'wiggle',
    Window: 'pop',
    Lamp: 'shine',
    Cup: 'drink',
    Toy: 'bounce',
    Bath: 'wash',

    // 我的情绪 feelings
    Happy: 'bounce',
    Sad: 'droop',
    Angry: 'shake',
    Scared: 'shake',
    Tired: 'sleep',
    Hungry: 'eat',
    Shy: 'peek',
    Brave: 'grow',

    // 字母表 / 绘本 / 拼写里常见的补充词
    'Ice cream': 'eat',
    Umbrella: 'pop',
    Queen: 'wave',
    'Yo-yo': 'bounce',
    Xylophone: 'sing',
    Smile: 'bounce',
    Heart: 'bounce',
    Home: 'pop'
  };

  const DEFAULT_ANIM = 'pop';
  const FADE_ANIM = 'fade';
  const CLASS_PREFIX = 'swa-';
  const PLAYING_CLASS = 'swa-playing';
  const BASE_CLASS = 'swa-anim';

  function normalize(word) {
    return String(word == null ? '' : word).trim().replace(/\s+/g, ' ').toLowerCase();
  }

  const ANIM_INDEX = {};
  Object.keys(ANIM_MAP).forEach((word) => {
    ANIM_INDEX[normalize(word)] = ANIM_MAP[word];
  });

  // 所有可能出现的动画类，用于每次播放前清理上一次的类名。
  const ANIM_NAMES = [];
  Object.keys(ANIM_INDEX).forEach((key) => {
    const name = ANIM_INDEX[key];
    if (ANIM_NAMES.indexOf(name) === -1) ANIM_NAMES.push(name);
  });
  [DEFAULT_ANIM, FADE_ANIM].forEach((name) => {
    if (ANIM_NAMES.indexOf(name) === -1) ANIM_NAMES.push(name);
  });

  let reducedMotionQuery = null;
  function prefersReducedMotion() {
    if (!window.matchMedia) return false;
    if (!reducedMotionQuery) {
      reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    }
    return !!reducedMotionQuery.matches;
  }

  function animFor(word) {
    return ANIM_INDEX[normalize(word)] || DEFAULT_ANIM;
  }

  function hasAnim(word) {
    return Object.prototype.hasOwnProperty.call(ANIM_INDEX, normalize(word));
  }

  function clearAnimation(el) {
    ANIM_NAMES.forEach((name) => el.classList.remove(CLASS_PREFIX + name));
    el.classList.remove(PLAYING_CLASS, BASE_CLASS);
  }

  // 在元素上播放一个词义动画；返回实际使用的动画名。
  function play(target, word) {
    if (!target || !target.classList) return null;
    const anim = prefersReducedMotion() ? FADE_ANIM : animFor(word);
    clearAnimation(target);
    // 同一元素快速连点：先摘掉上一次的监听，避免旧回调误删新动画的类。
    if (target.__swaOnEnd) {
      target.removeEventListener('animationend', target.__swaOnEnd);
      target.__swaOnEnd = null;
    }
    // 读取一次布局，强制浏览器重新开始同一个动画。
    void target.offsetWidth;
    target.classList.add(BASE_CLASS, CLASS_PREFIX + anim, PLAYING_CLASS);

    const onEnd = (event) => {
      if (event && event.target !== target) return;
      target.classList.remove(PLAYING_CLASS, CLASS_PREFIX + anim);
      target.removeEventListener('animationend', onEnd);
      if (target.__swaOnEnd === onEnd) target.__swaOnEnd = null;
    };
    target.__swaOnEnd = onEnd;
    target.addEventListener('animationend', onEnd);
    return anim;
  }

  function closest(node, selector) {
    let el = node;
    while (el && el !== document) {
      if (el.nodeType === 1 && el.matches && el.matches(selector)) return el;
      el = el.parentNode;
    }
    return null;
  }

  function cardVisual(card) {
    return card.querySelector('.word-visual, .color-blob') || card;
  }

  function cardWord(card) {
    const label = card.querySelector('.word-en');
    return label ? label.textContent : card.getAttribute('data-word') || '';
  }

  // 统一的点击委托：
  // 1) 主题单词页的词卡；
  // 2) 听音选图里「答对」的选项（选择器的 correct 类由 listen2.js 的点击处理先加好）。
  function onClick(event) {
    const card = closest(event.target, '.word-card');
    if (card) {
      play(cardVisual(card), cardWord(card));
      return;
    }

    const option = closest(event.target, '.listen2-option');
    if (option && option.classList.contains('correct')) {
      const label = option.querySelector('.listen2-option-word');
      const emoji = option.querySelector('.listen2-option-emoji') || option;
      play(emoji, label ? label.textContent : '');
    }
  }

  let initialized = false;
  function init() {
    if (initialized || typeof document === 'undefined') return;
    initialized = true;
    document.addEventListener('click', onClick, false);
  }

  window.SunnyWordAnim = {
    ANIM_MAP,
    DEFAULT_ANIM,
    animFor,
    has: hasAnim,
    play,
    init,
    prefersReducedMotion,
    get wordCount() {
      return Object.keys(ANIM_INDEX).length;
    }
  };
})();
