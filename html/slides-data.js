'use strict';

(function () {
  const TONE_MARKS = {
    a: ['ā', 'á', 'ǎ', 'à'],
    o: ['ō', 'ó', 'ǒ', 'ò'],
    e: ['ē', 'é', 'ě', 'è'],
    i: ['ī', 'í', 'ǐ', 'ì'],
    u: ['ū', 'ú', 'ǔ', 'ù'],
    v: ['ǖ', 'ǘ', 'ǚ', 'ǜ'],
    ü: ['ǖ', 'ǘ', 'ǚ', 'ǜ']
  };

  function markTone(syllable, tone) {
    const d = syllable.replace(/v/g, 'ü');
    const idx = tone - 1;
    for (const v of ['a', 'o', 'e']) {
      if (d.includes(v)) return d.replace(v, TONE_MARKS[v][idx]);
    }
    if (d.includes('iu')) return d.replace('u', TONE_MARKS.u[idx]);
    if (d.includes('ui')) return d.replace('i', TONE_MARKS.i[idx]);
    for (const v of ['i', 'u', 'ü']) {
      if (d.includes(v)) return d.replace(v, TONE_MARKS[v][idx]);
    }
    return d;
  }

  function toWords(val) {
    if (!val) return [];
    return Array.isArray(val) ? val : [val];
  }

  function singleVowel(title, base, examples) {
    const cols = [4.3, 27.5, 50.8, 74.0];
    return {
      title,
      hotspots: cols.map((l, idx) => {
        const words = toWords(examples[idx]);
        const label = markTone(base, idx + 1);
        return {
          l, t: 24.5, w: 21.7, h: 70,
          label,
          mp3: `${base}${idx + 1}.mp3`,
          words,
          title: `第${idx + 1}声 ${label}：${words.join(' / ')}`
        };
      })
    };
  }

  function gridRows(title, rows, topStart = 25.5, rowH = 15.0, rowGap = 1.8, leftStart = 26.0, colW = 16.5, colGap = 1.1) {
    const hotspots = [];
    rows.forEach((r, rIdx) => {
      const t = +(topStart + rIdx * (rowH + rowGap)).toFixed(1);
      for (let tone = 1; tone <= 4; tone++) {
        const l = +(leftStart + (tone - 1) * (colW + colGap)).toFixed(1);
        const words = toWords(r.words ? r.words[tone - 1] : null);
        const label = markTone(r.key, tone);
        hotspots.push({
          l, t, w: colW, h: rowH,
          label,
          mp3: `${r.key}${tone}.mp3`,
          words,
          title: `${label}${words.length ? ' · ' + words.join(' / ') : ''}`
        });
      }
    });
    return { title, hotspots };
  }

  function twoRowStage(title, rows) {
    const hotspots = [];
    const tops = [26.8, 55.8];
    rows.forEach((r, rIdx) => {
      for (let tone = 1; tone <= 4; tone++) {
        const l = +(25.5 + (tone - 1) * 17.4).toFixed(1);
        const words = toWords(r.words ? r.words[tone - 1] : null);
        const label = markTone(r.key, tone);
        hotspots.push({
          l, t: tops[rIdx], w: 16.2, h: 25.0,
          label,
          mp3: `${r.key}${tone}.mp3`,
          words,
          title: `${label}${words.length ? ' · ' + words.join(' / ') : ''}`
        });
      }
    });
    return { title, hotspots };
  }

  function makeSlideB() {
    const hotspots = [];
    const baWords = [['八'], ['拔'], ['靶'], ['爸']];
    for (let tone = 1; tone <= 4; tone++) {
      const label = markTone('ba', tone);
      hotspots.push({
        l: +(40.5 + (tone - 1) * 12.8).toFixed(1),
        t: 27.5, w: 11.8, h: 12.5,
        label,
        mp3: `ba${tone}.mp3`,
        words: baWords[tone - 1],
        title: `${label} · ${baWords[tone - 1][0]}`
      });
    }
    const staff = [
      { key: 'bo', words: [['波'], ['伯'], ['跛'], ['薄荷']] },
      { key: 'bi', words: [[], ['鼻'], ['笔'], ['币']] },
      { key: 'bu', words: [[], ['不'], ['捕'], ['布']] }
    ];
    staff.forEach((r, idx) => {
      const t = +(44.5 + idx * 16.3).toFixed(1);
      for (let tone = 1; tone <= 4; tone++) {
        const words = r.words[tone - 1];
        const label = markTone(r.key, tone);
        hotspots.push({
          l: +(24.5 + (tone - 1) * 17.2).toFixed(1),
          t, w: 15.8, h: 13.5,
          label,
          mp3: `${r.key}${tone}.mp3`,
          words,
          title: `${label}${words.length ? ' · ' + words.join(' / ') : ''}`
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
      note: '💡 点击口诀横幅或四张声调卡片听发音，下方按钮可单独点「读词」。',
      hotspots: [
        { l: 25.5, t: 15.2, w: 49, h: 7, round: true, label: '四声口诀', words: ['一声平，二声扬，三声拐弯，四声降'], title: '声调口诀' },
        { l: 4.3, t: 24.5, w: 21.7, h: 72, label: 'ā（第一声）', mp3: 'a1.mp3', words: ['高高平平', '阿姨'], title: '第一声 ā' },
        { l: 27.5, t: 24.5, w: 21.7, h: 72, label: 'á（第二声）', mp3: 'a2.mp3', words: ['向往上爬', '啊？'], title: '第二声 á' },
        { l: 50.8, t: 24.5, w: 21.7, h: 72, label: 'ǎ（第三声）', mp3: 'a3.mp3', words: ['先降后升', '好的'], title: '第三声 ǎ' },
        { l: 74.0, t: 24.5, w: 21.7, h: 72, label: 'à（第四声）', mp3: 'a4.mp3', words: ['向下落去', '啊！'], title: '第四声 à' }
      ]
    },
    8: singleVowel('四声认读：a', 'a', [['阿姨'], ['啊？'], ['啊！好的', '啊，怎么啦？'], ['啊！原来是这样']]),
    9: singleVowel('四声认读：o', 'o', [['喔喔啼', '喔，知道啦'], ['哦？是吗？'], ['哦，原来如此', '哦，懂了'], ['哦！懂了']]),
    10: singleVowel('四声认读：e', 'e', [['阿哥好'], ['天鹅', '白鹅戏水'], ['恶心', '恶作剧'], ['饥饿', '肚子饿了']]),
    11: singleVowel('四声认读：i', 'i', [['衣服', '穿新衣服'], ['阿姨', '阿姨好'], ['椅子', '坐小椅子'], ['意志坚强', '注意听讲']]),
    12: singleVowel('四声认读：u', 'u', [['乌鸦', '乌黑'], ['没有', '空空无一物'], ['五个', '数字五'], ['大雾', '晨雾弥漫']]),
    13: singleVowel('四声认读：ü', 'v', [['淤泥', '池塘淤泥'], ['小鱼', '小鱼游水'], ['下雨', '雨伞'], ['玉米', '绿玉']]),
    14: {
      title: '大家一起学拼音 · 小星星旋律',
      note: '🎵 点击任意拼音字母听标准声母/韵母呼读音（含注音符号对照），点「▶ 本页连读」按《小星星》节奏连读！',
      hotspots: [
        // Row 1: b p m f d t n l (8 letters, left 25.5%..74.5%)
        { l: 25.5, t: 26.0, w: 6.0, h: 11.5, label: 'b (ㄅ)', mp3: 'bo1.mp3', words: ['波'], title: 'b (ㄅ) · 呼读音 bo' },
        { l: 31.6, t: 26.0, w: 6.0, h: 11.5, label: 'p (ㄆ)', mp3: 'po1.mp3', words: ['坡'], title: 'p (ㄆ) · 呼读音 po' },
        { l: 37.7, t: 26.0, w: 6.0, h: 11.5, label: 'm (ㄇ)', mp3: 'mo1.mp3', words: ['摸'], title: 'm (ㄇ) · 呼读音 mo' },
        { l: 43.8, t: 26.0, w: 6.0, h: 11.5, label: 'f (ㄈ)', mp3: 'fo1.mp3', words: ['佛'], title: 'f (ㄈ) · 呼读音 fo' },
        { l: 49.9, t: 26.0, w: 6.0, h: 11.5, label: 'd (ㄉ)', mp3: 'de1.mp3', words: ['得'], title: 'd (ㄉ) · 呼读音 de' },
        { l: 56.0, t: 26.0, w: 6.0, h: 11.5, label: 't (ㄊ)', mp3: 'te1.mp3', words: ['特'], title: 't (ㄊ) · 呼读音 te' },
        { l: 62.1, t: 26.0, w: 6.0, h: 11.5, label: 'n (ㄋ)', mp3: 'ne1.mp3', words: ['呢'], title: 'n (ㄋ) · 呼读音 ne' },
        { l: 68.2, t: 26.0, w: 6.0, h: 11.5, label: 'l (ㄌ)', mp3: 'le1.mp3', words: ['勒'], title: 'l (ㄌ) · 呼读音 le' },
        // Row 2: g k h j q x (6 letters, left 31.5%..68.5%)
        { l: 31.5, t: 41.5, w: 6.1, h: 11.5, label: 'g (ㄍ)', mp3: 'ge1.mp3', words: ['哥'], title: 'g (ㄍ) · 呼读音 ge' },
        { l: 37.7, t: 41.5, w: 6.1, h: 11.5, label: 'k (ㄎ)', mp3: 'ke1.mp3', words: ['科'], title: 'k (ㄎ) · 呼读音 ke' },
        { l: 43.9, t: 41.5, w: 6.1, h: 11.5, label: 'h (ㄏ)', mp3: 'he1.mp3', words: ['喝'], title: 'h (ㄏ) · 呼读音 he' },
        { l: 50.1, t: 41.5, w: 6.1, h: 11.5, label: 'j (ㄐ)', mp3: 'ji1.mp3', words: ['鸡'], title: 'j (ㄐ) · 呼读音 ji' },
        { l: 56.3, t: 41.5, w: 6.1, h: 11.5, label: 'q (ㄑ)', mp3: 'qi1.mp3', words: ['七'], title: 'q (ㄑ) · 呼读音 qi' },
        { l: 62.5, t: 41.5, w: 6.1, h: 11.5, label: 'x (ㄒ)', mp3: 'xi1.mp3', words: ['西'], title: 'x (ㄒ) · 呼读音 xi' },
        // Row 3: zh ch sh r z c s (7 letters, left 25.5%..74.5%)
        { l: 25.5, t: 56.5, w: 6.9, h: 11.5, label: 'zh (ㄓ)', mp3: 'zhi1.mp3', words: ['知'], title: 'zh (ㄓ) · 呼读音 zhi' },
        { l: 32.5, t: 56.5, w: 6.9, h: 11.5, label: 'ch (ㄔ)', mp3: 'chi1.mp3', words: ['吃'], title: 'ch (ㄔ) · 呼读音 chi' },
        { l: 39.5, t: 56.5, w: 6.9, h: 11.5, label: 'sh (ㄕ)', mp3: 'shi1.mp3', words: ['狮'], title: 'sh (ㄕ) · 呼读音 shi' },
        { l: 46.5, t: 56.5, w: 6.9, h: 11.5, label: 'r (ㄖ)', mp3: 'ri4.mp3', words: ['日'], title: 'r (ㄖ) · 呼读音 ri' },
        { l: 53.5, t: 56.5, w: 6.9, h: 11.5, label: 'z (ㄗ)', mp3: 'zi1.mp3', words: ['资'], title: 'z (ㄗ) · 呼读音 zi' },
        { l: 60.5, t: 56.5, w: 6.9, h: 11.5, label: 'c (ㄘ)', mp3: 'ci1.mp3', words: ['刺'], title: 'c (ㄘ) · 呼读音 ci' },
        { l: 67.5, t: 56.5, w: 6.9, h: 11.5, label: 's (ㄙ)', mp3: 'si1.mp3', words: ['丝'], title: 's (ㄙ) · 呼读音 si' },
        // Row 4: a o e i u ü (6 letters, left 31.5%..68.5%)
        { l: 31.5, t: 71.5, w: 6.1, h: 11.5, label: 'a (ㄚ)', mp3: 'a1.mp3', words: ['啊'], title: 'a (ㄚ)' },
        { l: 37.7, t: 71.5, w: 6.1, h: 11.5, label: 'o (ㄛ)', mp3: 'o1.mp3', words: ['喔'], title: 'o (ㄛ)' },
        { l: 43.9, t: 71.5, w: 6.1, h: 11.5, label: 'e (ㄜ)', mp3: 'e1.mp3', words: ['鹅'], title: 'e (ㄜ)' },
        { l: 50.1, t: 71.5, w: 6.1, h: 11.5, label: 'i (ㄧ)', mp3: 'i1.mp3', words: ['衣'], title: 'i (ㄧ)' },
        { l: 56.3, t: 71.5, w: 6.1, h: 11.5, label: 'u (ㄨ)', mp3: 'u1.mp3', words: ['乌'], title: 'u (ㄨ)' },
        { l: 62.5, t: 71.5, w: 6.1, h: 11.5, label: 'ü (ㄩ)', mp3: 'v1.mp3', words: ['鱼'], title: 'ü (ㄩ)' }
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
      { key: 'pa', words: [['趴'], ['爬'], [], ['怕']] },
      { key: 'po', words: [['坡'], ['婆'], [], ['破']] },
      { key: 'pi', words: [['批'], ['皮'], ['匹'], ['屁']] },
      { key: 'pu', words: [['铺', '扑'], ['葡'], ['谱'], ['瀑']] }
    ], 25.5, 15.2, 1.8, 30.2, 15.6, 1.1),
    19: gridRows('声母 m 的拼读舞台', [
      { key: 'ma', words: [['妈'], ['麻'], ['马'], ['骂']] },
      { key: 'mo', words: [['摸'], ['磨'], ['抹'], ['墨']] },
      { key: 'me', words: [['什么'], [], [], []] },
      { key: 'mi', words: [['眯'], ['迷'], ['米'], ['蜜']] },
      { key: 'mu', words: [[], ['模'], ['母'], ['木']] }
    ], 25.2, 12.0, 1.4, 32.5, 14.8, 1.0),
    20: gridRows('声母 f 的拼读舞台', [
      { key: 'fa', words: [['发'], ['罚'], ['法'], ['发']] },
      { key: 'fo', words: [[], ['佛'], [], []] },
      { key: 'fu', words: [['大夫'], ['福'], ['斧'], ['父']] }
    ], 28.5, 17.0, 4.5, 31.0, 15.2, 1.2),
    21: gridRows('声母 d 的拼读舞台', [
      { key: 'da', words: [['搭'], ['答'], ['打'], ['大']] },
      { key: 'de', words: [[], ['得'], [], ['的']] },
      { key: 'di', words: [['滴'], ['笛'], ['底'], ['地', '弟']] },
      { key: 'du', words: [['嘟'], ['读'], ['堵'], ['肚', '渡']] }
    ], 25.5, 15.2, 1.8, 32.2, 15.0, 1.1),
    22: gridRows('声母 t 的拼读舞台', [
      { key: 'ta', words: [['他'], ['塔'], ['塔'], ['踏']] },
      { key: 'te', words: [[], [], [], ['特']] },
      { key: 'ti', words: [['踢'], ['提', '蹄'], ['体'], ['涕', '剃']] },
      { key: 'tu', words: [['秃', '突'], ['图', '涂'], ['土'], ['兔']] }
    ], 25.5, 15.2, 1.8, 32.2, 15.0, 1.1),
    23: gridRows('声母 n 的拼读舞台', [
      { key: 'na', words: [[], ['拿'], ['哪'], ['那']] },
      { key: 'ne', words: [[], ['哪吒'], [], ['呢']] },
      { key: 'ni', words: [['妮'], ['泥'], ['你'], ['腻']] },
      { key: 'nu', words: [[], ['奴'], ['努力'], ['怒']] },
      { key: 'nv', words: [[], [], ['女'], ['恧']] }
    ], 25.2, 12.0, 1.4, 32.5, 14.8, 1.0),
    24: gridRows('声母 l 的拼读舞台', [
      { key: 'la', words: [['啦', '拉'], [], ['喇'], ['辣']] },
      { key: 'le', words: [[], [], [], ['乐']] },
      { key: 'li', words: [[], ['梨'], ['礼', '李'], ['栗', '力']] },
      { key: 'lu', words: [['撸'], ['炉'], ['卤'], ['路', '鹿']] },
      { key: 'lv', words: [[], ['驴'], ['旅'], ['绿']] }
    ], 25.2, 12.0, 1.4, 32.5, 14.8, 1.0),
    25: gridRows('声母 g 的拼读舞台', [
      { key: 'ga', words: [['嘎'], [], ['旮'], ['尬']] },
      { key: 'ge', words: [['鸽', '哥'], ['阁', '蛤'], [], ['个']] },
      { key: 'gu', words: [['咕', '菇'], [], ['鼓'], ['故']] }
    ], 29.2, 16.5, 4.8, 22.0, 17.5, 1.2),
    26: gridRows('声母 k 的拼读舞台', [
      { key: 'ka', words: [['咖'], [], ['卡'], ['咔']] },
      { key: 'ke', words: [['棵', '颗'], ['咳', '壳'], ['渴'], ['课']] },
      { key: 'ku', words: [['哭'], [], ['苦'], ['裤']] }
    ], 29.2, 16.5, 4.8, 22.0, 17.5, 1.2),
    27: gridRows('声母 h 的拼读舞台', [
      { key: 'ha', words: [['哈'], [], [], ['哈欠']] },
      { key: 'he', words: [['喝'], ['荷', '河'], [], ['贺', '鹤']] },
      { key: 'hu', words: [['呼'], ['壶', '湖'], ['虎'], ['户', '护']] }
    ], 29.2, 16.5, 4.8, 22.0, 17.5, 1.2),
    28: twoRowStage('声母 j 的拼读舞台', [
      { key: 'ji', words: [['鸡'], ['急', '吉'], ['挤', '几'], ['记', '系']] },
      { key: 'ju', words: [['居', '鞠'], ['橘', '菊'], ['举'], ['锯', '句']] }
    ]),
    29: twoRowStage('声母 q 的拼读舞台', [
      { key: 'qi', words: [['七'], ['旗', '骑'], ['起'], ['气']] },
      { key: 'qu', words: [['曲', '屈'], ['渠'], ['取', '曲'], ['去']] }
    ]),
    30: twoRowStage('声母 x 的拼读舞台', [
      { key: 'xi', words: [['西', '西瓜'], ['习', '学习'], ['洗'], ['戏', '细']] },
      { key: 'xu', words: [['嘘'], ['徐'], ['许'], ['旭', '序']] }
    ]),
    31: {
      title: '特别规则：j q x 与 ü 相拼',
      hotspots: [
        { l: 25, t: 25, w: 55, h: 19, label: '脱帽口诀', words: ['小 ü 见到 j q x，擦掉眼泪笑嘻嘻，去掉两点还读 ü！'], title: '小 ü 脱帽歌' },
        { l: 10, t: 48, w: 25, h: 38, label: 'ju', mp3: 'ju1.mp3', words: ['居', '橘', '举', '句'], title: 'j + ü → ju' },
        { l: 37.5, t: 48, w: 25, h: 38, label: 'qu', mp3: 'qu1.mp3', words: ['曲', '渠', '取', '去'], title: 'q + ü → qu' },
        { l: 65, t: 48, w: 25, h: 38, label: 'xu', mp3: 'xu1.mp3', words: ['嘘', '徐', '许', '序'], title: 'x + ü → xu' }
      ]
    },
    32: gridRows('翘舌声母 zh 的拼读教室', [
      { key: 'zha', words: [['扎'], ['炸'], ['眨'], ['炸']] },
      { key: 'zhe', words: [['遮'], ['折'], ['褶'], ['这']] },
      { key: 'zhi', words: [['枝', '蜘蛛'], ['直'], ['纸', '指'], ['智', '治']] },
      { key: 'zhu', words: [['猪'], ['竹'], ['煮'], ['住']] }
    ], 25.5, 15.0, 1.8, 25.2, 16.5, 1.1),
    33: gridRows('翘舌声母 ch 的拼读教室', [
      { key: 'cha', words: [['叉'], ['茶'], [], ['差', '岔']] },
      { key: 'che', words: [['车'], [], ['扯'], ['澈', '撤']] },
      { key: 'chi', words: [['吃'], ['池'], ['尺'], ['翅']] },
      { key: 'chu', words: [['出'], ['厨', '锄'], ['杵', '楚'], ['畜', '触']] }
    ], 25.5, 15.0, 1.8, 25.2, 16.5, 1.1),
    34: gridRows('翘舌声母 sh 的拼读教室', [
      { key: 'sha', words: [['沙'], ['啥'], ['傻'], ['厦']] },
      { key: 'she', words: [['奢'], ['蛇'], ['舍'], ['射']] },
      { key: 'shi', words: [['狮', '师'], ['十', '石'], ['史', '矢'], ['柿', '市']] },
      { key: 'shu', words: [['书'], ['熟'], ['鼠', '数'], ['树']] }
    ], 25.5, 15.0, 1.8, 25.2, 16.5, 1.1),
    35: gridRows('声母 r 的拼读教室', [
      { key: 're', words: [[], [], ['惹'], ['热']] },
      { key: 'ri', words: [[], [], [], ['日']] },
      { key: 'ru', words: [[], ['如'], ['乳'], ['入']] }
    ], 29.2, 16.5, 4.8, 22.0, 17.5, 1.2),
    36: gridRows('平舌声母 z 的拼读教室', [
      { key: 'za', words: [['扎'], ['杂'], ['咋'], []] },
      { key: 'ze', words: [[], ['责', '择'], ['怎'], ['仄']] },
      { key: 'zi', words: [['姿', '滋'], [], ['紫', '子'], ['字']] },
      { key: 'zu', words: [['租'], ['足', '族'], ['祖', '组'], []] }
    ], 25.5, 15.0, 1.8, 25.2, 16.5, 1.1),
    37: gridRows('平舌声母 c 的拼读教室', [
      { key: 'ca', words: [['擦'], [], [], []] },
      { key: 'ce', words: [[], [], [], ['册', '测']] },
      { key: 'ci', words: [[], ['磁', '瓷'], ['此'], ['刺']] },
      { key: 'cu', words: [['粗'], [], [], ['醋']] }
    ], 25.5, 15.0, 1.8, 25.2, 16.5, 1.1),
    38: gridRows('平舌声母 s 的拼读教室', [
      { key: 'sa', words: [['撒'], [], ['洒'], ['飒']] },
      { key: 'se', words: [[], [], [], ['色']] },
      { key: 'si', words: [['丝', '思'], [], ['死'], ['四']] },
      { key: 'su', words: [['苏'], ['俗'], [], ['速', '塑']] }
    ], 25.5, 15.0, 1.8, 25.2, 16.5, 1.1),
    39: gridRows('新朋友 y 的拼读舞台', [
      { key: 'ya', words: [['鸭'], ['牙'], ['哑'], ['亚', '轧']] },
      { key: 'ye', words: [['椰', '耶'], ['爷'], ['野', '也'], ['叶', '夜']] },
      { key: 'yi', words: [['一', '医'], ['姨', '疑'], ['椅', '蚁'], ['亿', '艺']] },
      { key: 'yu', words: [['淤泥'], ['鱼'], ['雨'], ['玉', '芋']] }
    ], 31.5, 13.0, 2.5, 45.2, 11.4, 0.8),
    40: gridRows('新朋友 w 的拼读舞台', [
      { key: 'wa', words: [['蛙'], ['娃'], ['瓦'], ['袜']] },
      { key: 'wo', words: [['窝'], [], ['我'], ['握', '卧']] },
      { key: 'wu', words: [['乌'], ['无', '蜈'], ['五', '舞'], ['雾', '物']] }
    ], 29.2, 16.5, 4.8, 31.2, 15.2, 1.1),
    41: {
      title: '读一读：四是四，十是十',
      hotspots: [
        { l: 25, t: 24, w: 50, h: 14, label: '第一句', words: ['四是四，十是十'], title: '第一句' },
        { l: 25, t: 38, w: 50, h: 14, label: '第二句', words: ['十四是十四，四十是四十'], title: '第二句' },
        { l: 25, t: 52, w: 50, h: 14, label: '第三句', words: ['十不能说成四'], title: '第三句' },
        { l: 25, t: 66, w: 50, h: 14, label: '第四句', words: ['四不能说成十'], title: '第四句' }
      ]
    },
    42: {
      title: '记一记：小 ü 有礼貌',
      hotspots: [
        { l: 25, t: 26, w: 50, h: 48, label: '小 ü 脱帽歌', words: ['小 ü 小 ü 有礼貌，见到 j q x，马上就脱帽。'], title: '小 ü 脱帽歌' },
        { l: 75, t: 24, w: 20, h: 25, label: '拼写规则', words: ['j 加 ü 变成 ju', 'q 加 ü 变成 qu', 'x 加 ü 变成 xu'], title: '拼写规则' }
      ]
    },
    43: {
      title: '一年级汉语拼音：声母表（23 个）',
      hotspots: [
        { l: 10, t: 21, w: 80, h: 13, label: 'b p m f d t n l', words: ['广播 b，泼水 p，摸摸 m，大佛 f', '得 d，特 t，讷 n，勒 l'], title: 'b p m f d t n l' },
        { l: 16, t: 35, w: 68, h: 14, label: 'g k h j q x', words: ['鸽子 g，蝌蚪 k，喝水 h', '公鸡 j，气球 q，西瓜 x'], title: 'g k h j q x' },
        { l: 11, t: 50, w: 78, h: 14, label: 'zh ch sh r z c s', words: ['织毛衣 zh，吃东西 ch，狮子 sh，红日 r', '写字 z，刺猬 c，蚕丝 s'], title: 'zh ch sh r z c s' },
        { l: 25, t: 65, w: 50, h: 10, label: 'y w', words: ['衣服 y，乌鸦 w'], title: 'y w' },
        { l: 12, t: 77, w: 76, h: 13, label: '完整顺口溜', words: ['广播 b 泼水 p，摸摸 m 大佛 f；得 d 特 t 讷 n 勒 l；鸽子 g 蝌蚪 k 喝水 h；公鸡 j 气球 q 西瓜 x；织毛衣 zh 吃东西 ch 狮子 sh 红日 r；写字 z 刺猬 c 蚕丝 s；衣服 y 乌鸦 w。'], title: '完整声母顺口溜' }
      ]
    },
    44: {
      title: '一年级汉语拼音：韵母表（24 个）',
      hotspots: [
        { l: 6, t: 21, w: 36, h: 26, label: '单韵母（6个）', words: ['啊 a，喔 o，鹅 e，衣 i，乌 u，鱼 ü'], title: '单韵母（6个）' },
        { l: 44, t: 21, w: 50, h: 26, label: '复韵母（8个）', words: ['挨 ai，诶 ei，围 ui，熬 ao，鸥 ou，优 iu，耶 ie，约 üe'], title: '复韵母（8个）' },
        { l: 6, t: 50, w: 22, h: 16, label: '特殊韵母 er', mp3: 'er3.mp3', words: ['耳 er'], title: '特殊韵母 er' },
        { l: 30, t: 50, w: 64, h: 16, label: '前鼻韵母（5个）', words: ['安 an，恩 en，因 in，温 un，云 ün'], title: '前鼻韵母（5个）' },
        { l: 22, t: 68, w: 56, h: 16, label: '后鼻韵母（4个）', words: ['昂 ang，哼 eng，英 ing，嗡 weng'], title: '后鼻韵母（4个）' },
        { l: 14, t: 86, w: 72, h: 8, label: '标调口诀', words: ['有 a 不放过，没 a 找 o e，i u 并列标在后，单个韵母标头上！'], title: '标调口诀' }
      ]
    },
    45: {
      title: '结课页 · 感谢支持教材',
      note: '🎉 恭喜完成一年级华文单元 1–3 全部四声与声母课程！点击「🏠 首页 (P6)」可重新开始。',
      hotspots: [
        { l: 44, t: 26, w: 48, h: 26, label: '结课祝福', words: ['感谢支持教材！感谢您的关注与支持，愿我们共同陪伴孩子成长！'], title: '结课祝福' }
      ]
    }
  };
})();
