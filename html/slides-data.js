'use strict';

(function () {
  function singleVowel(title, base, examples) {
    const cols = [4.3, 27.5, 50.8, 74.0];
    return {
      title,
      hotspots: cols.map((l, idx) => ({
        l, t: 24.5, w: 21.7, h: 70,
        mp3: `${base}${idx + 1}.mp3`,
        speak: examples[idx],
        title: `第${idx + 1}声：${examples[idx]}`
      }))
    };
  }

  // Standard 4-column grid for 声母拼读舞台 slides
  function gridRows(title, rows, topStart = 24.5, rowH = 16.5, rowGap = 1.5, leftStart = 26.5, colW = 16.8, colGap = 1.1) {
    const hotspots = [];
    rows.forEach((r, rIdx) => {
      const t = +(topStart + rIdx * (rowH + rowGap)).toFixed(1);
      for (let tone = 1; tone <= 4; tone++) {
        const l = +(leftStart + (tone - 1) * (colW + colGap)).toFixed(1);
        const speak = r.words && r.words[tone - 1] ? r.words[tone - 1] : '';
        hotspots.push({
          l, t, w: colW, h: rowH,
          mp3: `${r.key}${tone}.mp3`,
          speak,
          title: `${r.key}${tone}${speak ? ' · ' + speak : ''}`
        });
      }
    });
    return { title, hotspots };
  }

  // 2-row wide cards (j, q, x)
  function twoRowStage(title, rows) {
    const hotspots = [];
    const tops = [27, 56];
    rows.forEach((r, rIdx) => {
      for (let tone = 1; tone <= 4; tone++) {
        const l = +(25.5 + (tone - 1) * 17.5).toFixed(1);
        const speak = r.words && r.words[tone - 1] ? r.words[tone - 1] : '';
        hotspots.push({
          l, t: tops[rIdx], w: 16.2, h: 25,
          mp3: `${r.key}${tone}.mp3`,
          speak,
          title: `${r.key}${tone}${speak ? ' · ' + speak : ''}`
        });
      }
    });
    return { title, hotspots };
  }

  // Slide 16 & 17 (声母 b: top ba row + 3 staff rows bo/bi/bu)
  function makeSlideB() {
    const hotspots = [];
    const baWords = ['八', '拔', '靶', '爸'];
    for (let tone = 1; tone <= 4; tone++) {
      hotspots.push({
        l: +(40.8 + (tone - 1) * 12.8).toFixed(1),
        t: 27.5, w: 11.8, h: 12.5,
        mp3: `ba${tone}.mp3`,
        speak: baWords[tone - 1],
        title: `ba${tone} · ${baWords[tone - 1]}`
      });
    }
    const staff = [
      { key: 'bo', words: ['波', '伯', '跛', '薄荷'] },
      { key: 'bi', words: ['bī', '鼻', '笔', '币'] },
      { key: 'bu', words: ['bū', '不', '捕', '布'] }
    ];
    staff.forEach((r, idx) => {
      const t = +(44 + idx * 16.5).toFixed(1);
      for (let tone = 1; tone <= 4; tone++) {
        hotspots.push({
          l: +(24.5 + (tone - 1) * 17.2).toFixed(1),
          t, w: 15.8, h: 13.5,
          mp3: `${r.key}${tone}.mp3`,
          speak: r.words[tone - 1],
          title: `${r.key}${tone} · ${r.words[tone - 1]}`
        });
      }
    });
    return { title: '声母 b 的拼读舞台', hotspots };
  }

  window.KOSMOS_SLIDES = {
    6: {
      title: '生活中的韵母 · 奇妙的声音（首页）',
      note: '🏠 首页：点击字母 a o e i u ü 听发音并进入四声练习，或点击上方「认识四个声调」。',
      hotspots: [
        { l: 25, t: 21, w: 50, h: 11, href: 'page7.html', pill: '👉 认识四个声调 (P7)', title: '进入第7页：认识四个声调', round: true },
        { l: 14, t: 51, w: 13, h: 22, mp3: 'a1.mp3', href: 'page8.html', pill: '👉 a 四声 (P8)', title: '单韵母 a' },
        { l: 17, t: 74, w: 12, h: 21, mp3: 'o1.mp3', href: 'page9.html', pill: '👉 o 四声 (P9)', title: '单韵母 o' },
        { l: 42, t: 47, w: 11, h: 22, mp3: 'e1.mp3', href: 'page10.html', pill: '👉 e 四声 (P10)', title: '单韵母 e' },
        { l: 53, t: 36, w: 8, h: 25, mp3: 'i1.mp3', href: 'page11.html', pill: '👉 i 四声 (P11)', title: '单韵母 i' },
        { l: 70, t: 35, w: 12, h: 22, mp3: 'u1.mp3', href: 'page12.html', pill: '👉 u 四声 (P12)', title: '单韵母 u' },
        { l: 81, t: 22, w: 14, h: 26, mp3: 'v1.mp3', href: 'page13.html', pill: '👉 ü 四声 (P13)', title: '单韵母 ü' }
      ]
    },
    7: {
      title: '认识四个声调',
      note: '💡 点击口诀横幅或四张声调卡片听发音，点击右下角「🔊 读词」听例词。',
      hotspots: [
        { l: 25.5, t: 15.2, w: 49, h: 7, round: true, speak: '一声平，二声扬，三声拐弯，四声降', title: '声调口诀' },
        { l: 4.3, t: 24.5, w: 21.7, h: 72, mp3: 'a1.mp3', speak: '第一声，高高平平，阿姨', title: '第一声 ā' },
        { l: 27.5, t: 24.5, w: 21.7, h: 72, mp3: 'a2.mp3', speak: '第二声，向往上爬，啊？', title: '第二声 á' },
        { l: 50.8, t: 24.5, w: 21.7, h: 72, mp3: 'a3.mp3', speak: '第三声，先降后升，好的', title: '第三声 ǎ' },
        { l: 74.0, t: 24.5, w: 21.7, h: 72, mp3: 'a4.mp3', speak: '第四声，向下落去，啊！', title: '第四声 à' }
      ]
    },
    8: singleVowel('四声认读：a', 'a', ['阿姨', '啊？', '啊！好的', '啊！原来是这样']),
    9: singleVowel('四声认读：o', 'o', ['喔喔啼', '哦？是吗？', '哦，原来如此', '哦！懂了']),
    10: singleVowel('四声认读：e', 'e', ['阿哥好', '白鹅戏水', '哎呀，恶心', '肚子饿了']),
    11: singleVowel('四声认读：i', 'i', ['穿新衣服', '阿姨好', '坐小椅子', '注意听讲']),
    12: singleVowel('四声认读：u', 'u', ['乌鸦唱歌', '空空无一物', '数字五', '晨雾弥漫']),
    13: singleVowel('四声认读：ü', 'v', ['池塘淤泥', '小鱼游水', '下小雨了', '金黄玉米，碧绿美玉']),
    14: {
      title: '大家一起学拼音 · 小星星旋律',
      hotspots: [
        { l: 20, t: 26, w: 60, h: 12, speak: 'b p m f d t n l', title: '第一行：b p m f d t n l' },
        { l: 24, t: 41, w: 52, h: 12, speak: 'g k h j q x', title: '第二行：g k h j q x' },
        { l: 20, t: 56, w: 60, h: 12, speak: 'zh ch sh r z c s', title: '第三行：zh ch sh r z c s' },
        { l: 24, t: 71, w: 52, h: 12, speak: 'a o e i u ü', title: '第四行：a o e i u ü' }
      ]
    },
    15: {
      title: '声母小镇：b p m f',
      hotspots: [
        { l: 22, t: 52, w: 13, h: 40, href: 'page16.html', pill: '👉 b 舞台', speak: 'b', title: '声母 b' },
        { l: 36, t: 52, w: 13, h: 40, href: 'page18.html', pill: '👉 p 舞台', speak: 'p', title: '声母 p' },
        { l: 50, t: 52, w: 14, h: 40, href: 'page19.html', pill: '👉 m 舞台', speak: 'm', title: '声母 m' },
        { l: 65, t: 52, w: 13, h: 40, href: 'page20.html', pill: '👉 f 舞台', speak: 'f', title: '声母 f' }
      ]
    },
    16: makeSlideB(),
    17: makeSlideB(),
    18: gridRows('声母 p 的拼读舞台', [
      { key: 'pa', words: ['趴', '爬', 'pǎ', '怕'] },
      { key: 'po', words: ['坡', '婆', 'pǒ', '破'] },
      { key: 'pi', words: ['批', '皮', '匹', '屁'] },
      { key: 'pu', words: ['铺', '葡', '谱', '瀑'] }
    ], 25.5, 15.5, 1.8, 30.5, 15.5, 1.2),
    19: gridRows('声母 m 的拼读舞台', [
      { key: 'ma', words: ['妈', '麻', '马', '骂'] },
      { key: 'mo', words: ['摸', '磨', '抹', '墨'] },
      { key: 'me', words: ['么', 'mé', 'mě', 'mè'] },
      { key: 'mi', words: ['眯', '迷', '米', '蜜'] },
      { key: 'mu', words: ['mū', '模', '母', '木'] }
    ], 25.5, 12.2, 1.5, 32.5, 15.0, 1.0),
    20: gridRows('声母 f 的拼读舞台', [
      { key: 'fa', words: ['发', '罚', '法', '发'] },
      { key: 'fo', words: ['fō', '佛', 'fǒ', 'fò'] },
      { key: 'fu', words: ['夫', '福', '斧', '父'] }
    ], 28.5, 17.5, 4.5, 31.0, 15.2, 1.2),
    21: gridRows('声母 d 的拼读舞台', [
      { key: 'da', words: ['搭', '答', '打', '大'] },
      { key: 'de', words: ['dē', '得', 'dě', '的'] },
      { key: 'di', words: ['滴', '笛', '底', '地'] },
      { key: 'du', words: ['嘟', '读', '堵', '肚'] }
    ], 25.5, 15.5, 1.8, 32.5, 15.0, 1.1),
    22: gridRows('声母 t 的拼读舞台', [
      { key: 'ta', words: ['他', 'tá', '塔', '踏'] },
      { key: 'te', words: ['tē', 'té', 'tě', '特'] },
      { key: 'ti', words: ['踢', '提', '体', '剃'] },
      { key: 'tu', words: ['秃', '图', '土', '兔'] }
    ], 25.5, 15.5, 1.8, 32.5, 15.0, 1.1),
    23: gridRows('声母 n 的拼读舞台', [
      { key: 'na', words: ['nā', '拿', '哪', '那'] },
      { key: 'ne', words: ['nē', '哪吒', 'ně', '呢'] },
      { key: 'ni', words: ['妮', '泥', '你', '腻'] },
      { key: 'nu', words: ['nū', '奴', '努力', '怒'] },
      { key: 'nv', words: ['女', '恧', '女', '恧'] }
    ], 25.5, 12.2, 1.4, 32.5, 15.0, 1.0),
    24: gridRows('声母 l 的拼读舞台', [
      { key: 'la', words: ['拉', 'lá', '喇', '辣'] },
      { key: 'le', words: ['lē', 'lé', 'lě', '乐'] },
      { key: 'li', words: ['lī', '梨', '礼', '力'] },
      { key: 'lu', words: ['撸', '炉', '卤', '路'] },
      { key: 'lv', words: ['lǖ', '驴', '旅', '绿'] }
    ], 25.5, 12.2, 1.4, 32.5, 15.0, 1.0),
    25: gridRows('声母 g 的拼读舞台', [
      { key: 'ga', words: ['嘎', 'gá', '旮', '尬'] },
      { key: 'ge', words: ['鸽', '阁', 'gě', '个'] },
      { key: 'gu', words: ['菇', 'gú', '鼓', '故'] }
    ], 29.5, 16.5, 4.8, 22.0, 17.5, 1.2),
    26: gridRows('声母 k 的拼读舞台', [
      { key: 'ka', words: ['咖', 'ká', '卡', '咔'] },
      { key: 'ke', words: ['棵', '咳', '渴', '课'] },
      { key: 'ku', words: ['哭', 'kú', '苦', '裤'] }
    ], 29.5, 16.5, 4.8, 22.0, 17.5, 1.2),
    27: gridRows('声母 h 的拼读舞台', [
      { key: 'ha', words: ['哈', 'há', 'hǎ', '哈'] },
      { key: 'he', words: ['喝', '荷', 'hě', '贺'] },
      { key: 'hu', words: ['呼', '壶', '虎', '护'] }
    ], 29.5, 16.5, 4.8, 22.0, 17.5, 1.2),
    28: twoRowStage('声母 j 的拼读舞台', [
      { key: 'ji', words: ['鸡', '急', '挤', '记'] },
      { key: 'ju', words: ['居', '橘', '举', '句'] }
    ]),
    29: twoRowStage('声母 q 的拼读舞台', [
      { key: 'qi', words: ['七', '旗', '起', '气'] },
      { key: 'qu', words: ['曲', '渠', '取', '去'] }
    ]),
    30: twoRowStage('声母 x 的拼读舞台', [
      { key: 'xi', words: ['西瓜', '学习', '洗', '戏'] },
      { key: 'xu', words: ['嘘', '徐', '许', '序'] }
    ]),
    31: {
      title: '特别规则：j q x 与 ü 相拼',
      hotspots: [
        { l: 25, t: 25, w: 55, h: 19, speak: '小 ü 见到 j q x，擦掉眼泪笑嘻嘻，去掉两点还读 ü！', title: '小 ü 脱帽歌' },
        { l: 10, t: 48, w: 25, h: 38, mp3: 'ju1.mp3', speak: 'j 加 ü 读作 ju，居，橘，举，句', title: 'j + ü → ju' },
        { l: 37.5, t: 48, w: 25, h: 38, mp3: 'qu1.mp3', speak: 'q 加 ü 读作 qu，曲，渠，取，去', title: 'q + ü → qu' },
        { l: 65, t: 48, w: 25, h: 38, mp3: 'xu1.mp3', speak: 'x 加 ü 读作 xu，嘘，徐，许，序', title: 'x + ü → xu' }
      ]
    },
    32: gridRows('翘舌声母 zh 的拼读教室', [
      { key: 'zha', words: ['扎', '炸', '眨', '炸'] },
      { key: 'zhe', words: ['遮', '折', '褶', '这'] },
      { key: 'zhi', words: ['枝', '直', '纸', '智'] },
      { key: 'zhu', words: ['猪', '竹', '煮', '住'] }
    ], 25.5, 15.2, 1.8, 25.5, 16.5, 1.1),
    33: gridRows('翘舌声母 ch 的拼读教室', [
      { key: 'cha', words: ['叉', '茶', 'chǎ', '差'] },
      { key: 'che', words: ['车', 'ché', '扯', '澈'] },
      { key: 'chi', words: ['吃', '池', '尺', '翅'] },
      { key: 'chu', words: ['出', '厨', '楚', '触'] }
    ], 25.5, 15.2, 1.8, 25.5, 16.5, 1.1),
    34: gridRows('翘舌声母 sh 的拼读教室', [
      { key: 'sha', words: ['沙', '啥', '傻', '厦'] },
      { key: 'she', words: ['奢', '蛇', '舍', '射'] },
      { key: 'shi', words: ['狮', '十', '史', '柿'] },
      { key: 'shu', words: ['书', '熟', '鼠', '树'] }
    ], 25.5, 15.2, 1.8, 25.5, 16.5, 1.1),
    35: gridRows('声母 r 的拼读教室', [
      { key: 're', words: ['rē', 'ré', '惹', '热'] },
      { key: 'ri', words: ['rī', 'rí', 'rǐ', '日'] },
      { key: 'ru', words: ['rū', '如', '乳', '入'] }
    ], 29.5, 16.5, 4.8, 22.0, 17.5, 1.2),
    36: gridRows('平舌声母 z 的拼读教室', [
      { key: 'za', words: ['扎', '杂', '咋', 'zà'] },
      { key: 'ze', words: ['zē', '责', '怎', '仄'] },
      { key: 'zi', words: ['姿', 'zí', '紫', '字'] },
      { key: 'zu', words: ['租', '足', '祖', 'zù'] }
    ], 25.5, 15.2, 1.8, 25.5, 16.5, 1.1),
    37: gridRows('平舌声母 c 的拼读教室', [
      { key: 'ca', words: ['擦', 'cá', 'cǎ', 'cà'] },
      { key: 'ce', words: ['cē', 'cé', 'cě', '册'] },
      { key: 'ci', words: ['cī', '磁', '此', '刺'] },
      { key: 'cu', words: ['粗', 'cú', 'cǔ', '醋'] }
    ], 25.5, 15.2, 1.8, 25.5, 16.5, 1.1),
    38: gridRows('平舌声母 s 的拼读教室', [
      { key: 'sa', words: ['撒', 'sá', '洒', '飒'] },
      { key: 'se', words: ['sē', 'sé', 'sě', '色'] },
      { key: 'si', words: ['丝', 'sí', '死', '四'] },
      { key: 'su', words: ['苏', '俗', 'sǔ', '速'] }
    ], 25.5, 15.2, 1.8, 25.5, 16.5, 1.1),
    39: gridRows('新朋友 y 的拼读舞台', [
      { key: 'ya', words: ['鸭', '牙', '哑', '亚'] },
      { key: 'ye', words: ['椰', '爷', '野', '叶'] },
      { key: 'yi', words: ['一', '姨', '椅', '亿'] },
      { key: 'yu', words: ['淤泥', '鱼', '雨', '玉'] }
    ], 31.5, 13.0, 2.5, 45.5, 11.2, 0.8),
    40: gridRows('新朋友 w 的拼读舞台', [
      { key: 'wa', words: ['蛙', '娃', '瓦', '袜'] },
      { key: 'wo', words: ['窝', 'wó', '我', '握'] },
      { key: 'wu', words: ['乌', '无', '五', '雾'] }
    ], 29.5, 16.5, 4.8, 31.5, 15.0, 1.1),
    41: {
      title: '读一读：四是四，十是十',
      hotspots: [
        { l: 25, t: 24, w: 50, h: 14, speak: '四是四，十是十', title: '第一句' },
        { l: 25, t: 38, w: 50, h: 14, speak: '十四是十四，四十是四十', title: '第二句' },
        { l: 25, t: 52, w: 50, h: 14, speak: '十不能说成四', title: '第三句' },
        { l: 25, t: 66, w: 50, h: 14, speak: '四不能说成十', title: '第四句' }
      ]
    },
    42: {
      title: '记一记：小 ü 有礼貌',
      hotspots: [
        { l: 25, t: 26, w: 50, h: 48, speak: '小 ü 小 ü 有礼貌，见到 j q x，马上就脱帽。', title: '小 ü 脱帽歌' },
        { l: 75, t: 24, w: 20, h: 25, speak: 'j 加 ü 变成 ju，q 加 ü 变成 qu，x 加 ü 变成 xu，去掉两点还读 ü！', title: '拼写规则' }
      ]
    },
    43: {
      title: '一年级汉语拼音：声母表（23 个）',
      hotspots: [
        { l: 10, t: 21, w: 80, h: 13, speak: '广播 b，泼水 p，摸摸 m，大佛 f；得 d，特 t，讷 n，勒 l', title: 'b p m f d t n l' },
        { l: 16, t: 35, w: 68, h: 14, speak: '鸽子 g，蝌蚪 k，喝水 h；公鸡 j，气球 q，西瓜 x', title: 'g k h j q x' },
        { l: 11, t: 50, w: 78, h: 14, speak: '织毛衣 zh，吃东西 ch，狮子 sh，红日 r；写字 z，刺猬 c，蚕丝 s', title: 'zh ch sh r z c s' },
        { l: 25, t: 65, w: 50, h: 10, speak: '衣服 y，乌鸦 w', title: 'y w' },
        { l: 12, t: 77, w: 76, h: 13, speak: '广播 b 泼水 p，摸摸 m 大佛 f；得 d 特 t 讷 n 勒 l；鸽子 g 蝌蚪 k 喝水 h；公鸡 j 气球 q 西瓜 x；织毛衣 zh 吃东西 ch 狮子 sh 红日 r；写字 z 刺猬 c 蚕丝 s；衣服 y 乌鸦 w。', title: '完整声母顺口溜' }
      ]
    },
    44: {
      title: '一年级汉语拼音：韵母表（24 个）',
      hotspots: [
        { l: 6, t: 21, w: 36, h: 26, speak: '单韵母六个：啊 a，喔 o，鹅 e，衣 i，乌 u，鱼 ü', title: '单韵母（6个）' },
        { l: 44, t: 21, w: 50, h: 26, speak: '复韵母八个：挨 ai，诶 ei，围 ui，熬 ao，鸥 ou，优 iu，耶 ie，约 üe', title: '复韵母（8个）' },
        { l: 6, t: 50, w: 22, h: 16, mp3: 'er3.mp3', speak: '特殊韵母：耳 er', title: '特殊韵母 er' },
        { l: 30, t: 50, w: 64, h: 16, speak: '前鼻韵母五个：安 an，恩 en，因 in，温 un，云 ün', title: '前鼻韵母（5个）' },
        { l: 22, t: 68, w: 56, h: 16, speak: '后鼻韵母四个：昂 ang，哼 eng，英 ing，嗡 weng', title: '后鼻韵母（4个）' },
        { l: 14, t: 86, w: 72, h: 8, speak: '标调口诀：有 a 不放过，没 a 找 o e，i u 并列标在后，单个韵母标头上！', title: '标调口诀' }
      ]
    },
    45: {
      title: '结课页 · 感谢支持教材',
      note: '🎉 恭喜完成一年级华文单元 1–3 全部四声与声母课程！点击「🏠 首页 (P6)」可重新开始。',
      hotspots: [
        { l: 44, t: 26, w: 48, h: 26, speak: '感谢支持教材！感谢您的关注与支持，愿我们共同陪伴孩子成长！', title: '结课祝福' }
      ]
    }
  };
})();
