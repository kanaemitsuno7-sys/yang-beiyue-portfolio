'use strict';
// Japanese is the original catalogue. These two translations share its images and PDF page references.
const languages = ['ja', 'en', 'zh-CN'];
const requestedLanguage = new URLSearchParams(location.search).get('lang') || document.documentElement.lang;
const language = languages.includes(requestedLanguage) ? requestedLanguage : 'ja';
const languageIndex = languages.indexOf(language);
document.documentElement.lang = language;

const pageCopy = {
  title: ['YANG BEIYUE | Paintings & Illustrations', 'YANG BEIYUE｜绘画与插画作品集'],
  description: ['Paintings and illustrations by Yang Beiyue, an illustration student at Takarazuka University. Explore her work in colored pencil, graphite, oil, acrylic and digital media.', 'YANG BEIYUE 的绘画与插画作品集。就读于宝塚大学，学习插画，作品涵盖彩铅、素描、油画、丙烯与数字插画。'],
  language: ['Display language', '显示语言'], skip: ['Skip to the artworks', '跳至绘画作品'], brand: ['Portfolio', '作品集'],
  navContact: ['Contact', '联系'], pdfLabel: ['Portfolio PDF in Japanese','日文作品集 PDF'],
  backCover:['Previous cover','上一张封面'], nextCover:['Next cover','下一张封面'],
  portraitZoom:['View this stage of the portrait','放大查看这个绘制阶段'],
  riverHeading:['Painting the light again','重画一束光。'],
  riverBody:['I returned to a drawing I found in an old album, this time looking closely at light and shade. Compare the folds of the white dress and how the light falls on the stones under the water.', '翻出相册里的旧画，我重新观察了光与影。可以把两幅画叠在一起，看看白裙上的衣褶和水底的石头是怎样受光的。'],
  riverOne:['Riverside illustration, upper image in the portfolio','河边插画，纸质版上图'],
  riverTwo:['Riverside illustration, lower image in the portfolio','河边插画，纸质版下图'],
  compareLabel:['Slide to compare the two drawings','左右滑动，对照两幅画'],
  fishHeading:['Goldfish colors,<br>tailored into a dress','把金鱼的颜色，<br>穿在身上。'],
  fishBody:['I studied the gold of the scales and the translucent reds of the tail in colored pencil. Those colors found their way into the sleeves and hem of a dress.', '从鳞片的金色到半透明尾鳍的红色，我把画金鱼时观察到的颜色，用在了裙子的袖口和裙摆上。'],
  fishStudy:['Goldfish studies','金鱼习作'], fishDesign:['Costume design','服装设计'],
  openArt:['View artwork details','查看作品详情'],
  navWorks: ['Works', '绘画作品'], navNotes: ['Process', '创作手记'], navProfile: ['About', '关于作者'], navCraft: ['Handcrafts', '手作'],
  navPDF: ['PDF (JP) <span aria-hidden="true">↗</span>', '日文 PDF <span aria-hidden="true">↗</span>'], menu: ['Menu <span aria-hidden="true">☰</span>', '目录 <span aria-hidden="true">☰</span>'],
  hero: ['Hair &amp;<br> feathers<span>.</span>', '发丝的光，<br>孔雀的羽<span>。</span>'],
  intro: ['My ponytail reminded me of a peacock’s feathers. I layered colored pencil to catch the different ways they shine.', '扎起的头发，让我想起了孔雀的羽毛。<br>我用彩铅叠色，画出两种不同的光泽。'],
  school: ['Takarazuka University · Faculty of Tokyo Media Arts<br>Department of Media Arts · Illustration', '宝塚大学　东京媒体艺术学部<br>媒体艺术学科　插画方向'],
  ctaWorks: ['View works', '浏览作品'], ctaNotes: ['Process notes ↗', '看创作手记 ↗'],
  plateTitle: ['<em>Fig. 01</em>　Peacock', '<em>Fig. 01</em>　孔雀'], plateMedium: ['Colored pencil · 8 hours', '彩铅　／　8 小时'],
  feather: ['01　Feather markings', '01　羽毛的纹样'], hair: ['02　Light on hair', '02　发丝的光泽'], pencilMarks: ['Pencil marks', '彩铅笔触'],
  gallery: ['Artworks', '绘画作品'],
  notes: ['Painting a<br> self-portrait', '一幅自画像，<br>是怎样画成的。'], notesSub: ['Four stages in oil', 'Portrait in progress'],
  notesBody: ['I drew the outline on a red ground, then built up light and shadow on the face and color in the hair. These four images trace the three months I spent on the painting.', '在红色底子上勾出轮廓，再逐步画出面部的明暗和头发的色彩。作品集中留下的四个画面，记录了这幅油画自画像历时三个月的变化。'],
  filmTitle: ['Self-Portrait · Oil', '自画像　／　油画'],
  profileCaption: ['Illustration from my portfolio introduction', '选自作品集的个人介绍插画'],
  identity: ['From Shanghai, China<br>Takarazuka University · Faculty of Tokyo Media Arts<br>Department of Media Arts · Illustration', '来自中国上海<br>宝塚大学　东京媒体艺术学部<br>媒体艺术学科　插画方向'],
  bio: ['I draw the light on hair, the folds in a piece of cloth and the color of water. I work with pencils, paint and digital brushes. Drawing people from life is a starting point for me. I like to see where an illustration can take what I first observed.', '落在头发上的光、布料的褶皱、水面的颜色，都是我想画的东西。我习惯用铅笔、颜料和数字画笔记录身边的细节。从观察一个人、画下他的样子开始，我也喜欢把这些观察延伸成插画。'],
  tools: ['Tools　Procreate, Photoshop, Illustrator and InDesign', '使用工具　Procreate、Photoshop、Illustrator、InDesign'],
  craft: ['Handcrafts', '绘画之外的手作'],
  craftIntro: ['Alongside drawing, I work with fabric and stone and paint on three-dimensional forms.', '画画之余，我也用布料、宝石做设计，尝试在立体造型上着色。'],
  contact: ['Get in touch', '联系方式'], thanks: ['Thank you for taking the time to look through my work.', '谢谢你花时间看完我的作品。'],
  openPDF: ['Open portfolio PDF (Japanese)', '打开日文作品集 PDF'], email: ['Email', '邮箱'],
  backTop: ['Back to top ↑', '返回页首 ↑'], close: ['Close ×', '关闭 ×'], prev: ['Previous work', '上一件'], next: ['Next work', '下一件'],
  sourcePDF: ['View in the Japanese PDF', '查看日文 PDF 对应页'],
  heroAlt: ['Detail of Peacock. Blue-green feathers mingle with the figures’ hair.', '彩铅画《孔雀》局部。两人的背影中，束起的头发与蓝绿色孔雀羽毛交叠。'],
  featherAlt: ['Detail of pencil strokes in a peacock feather', '局部：彩铅笔触描绘的孔雀羽毛'], hairAlt: ['Detail of layered pencil strokes in the hair', '局部：发丝上层层叠加的彩铅笔触'],
  stageAlt: ['Outline of the self-portrait on a red ground', '红色底子上的自画像轮廓'], profileAlt: ['Character illustration from the introduction to the printed portfolio', '纸质作品集个人介绍页中的人物插画'],
  expandHero: ['Enlarge Peacock', '放大《孔雀》全图'], heroDetails: ['Details of Peacock', '《孔雀》局部'], filterLabel: ['Filter by medium', '按画材或表现形式筛选'],
  stageLabel: ['Stages of the self-portrait', '自画像的创作阶段'], movieLabel: ['The self-portrait in progress', '油画自画像的创作记录'], closeLabel: ['Close artwork details', '关闭作品详情'], imageLabel: ['Artwork image. Scroll to explore when enlarged.', '作品图像，放大后可以滚动查看。']
};

const interfaceCopy = {
  printed:['ポートフォリオの誌面','Portfolio layout','纸质版排版'],
  feature:['{title}　/　{medium}','{title}  /  {medium}','{title}　/　{medium}'],
  noteLink:['制作ノートを見る','See studio notes','查看创作手记'],
  portraitTab:['自画像','Self-Portrait','自画像'],riverTab:['川辺の光','Riverside','河边的光'],fishTab:['金魚と衣装','Goldfish','金鱼与服装'],
  feather:['羽の模様','Feather markings','羽毛的纹样'],hair:['髪の艶','Light on hair','发丝的光泽'],
  all:['すべて','All','全部'], pencils:['鉛筆・色鉛筆','Pencil','素描与彩铅'],
  paint:['油彩・アクリル','Oil & acrylic','油画与丙烯'], illustration:['イラスト','Illustration','插画'],
  openMenu:['目次を開く','Open menu','打开目录'],closeMenu:['目次を閉じる','Close menu','关闭目录'],
  plateLabel:['{title}の全図と作品解説','View {title} and read the artist’s notes','查看《{title}》全图与作品说明'],
  count:['{n} 点','{n} works','{n} 件作品'], shown:['{total}点中 {n}点を表示','Showing {n} of {total} works','已显示 {n} 件，共 {total} 件'],
  fewer:['選集の3点に戻る ↑','Show the first 3 works ↑','收起，显示精选 3 件 ↑'],more:['残りの{n}点を見る ↓','View {n} more works ↓','查看其余 {n} 件作品 ↓'],
  whole:['作品全図','Full work','作品全图'],medium:['画材・ツール','Medium / tools','画材与工具'],duration:['制作時間・期間','Time spent','创作用时'],
  book:['ポートフォリオ','Printed portfolio','纸质作品集'],pages:['{n}ページ','Pages {n}','第 {n} 页'],
  zoomOut:['全図に戻す −','Fit to view −','查看全图 −'], zoomIn:['細部を拡大 ＋','Enlarge detail +','放大细节 ＋'],
  craftGroup:['手仕事の余白','Handcrafts','绘画之外的手作'], materials:['素材・手法','Materials & process','材料与技法'],
  openCraft:['写真と制作資料を見る','View photos & process','查看照片与制作过程'],
  play:['映像を再生 ▷','Play film ▷','播放短片 ▷'], pause:['一時停止 Ⅱ','Pause Ⅱ','暂停 Ⅱ'],
  playLabel:['自画像の制作記録を再生','Play the self-portrait film','播放自画像创作短片'],
  pauseLabel:['制作記録を一時停止','Pause the self-portrait film','暂停自画像创作短片']
};
function msg(key, values = {}) {
  return interfaceCopy[key][languageIndex].replace(/\{(\w+)\}/g, (_, name) => values[name]);
}
function applyPageLanguage() {
  if (languageIndex > 0) {
    for (const [field, attribute] of [['copy', null], ['alt', 'alt'], ['label', 'aria-label'], ['content', 'content']]) {
      document.querySelectorAll('[data-' + field + ']').forEach(node => {
        const copy = pageCopy[node.dataset[field]][languageIndex - 1];
        if (attribute) node.setAttribute(attribute, copy);
        else node.innerHTML = copy;
      });
    }
  }
  for (const link of document.querySelectorAll('[data-lang]')) {
    const target = link.dataset.lang;
    link.toggleAttribute('aria-current', target === language);
    if (target === language) link.setAttribute('aria-current', 'true');
    function urlFor(section) {
      const path = target === 'en' ? 'en.html' : target === 'zh-CN' ? 'zh-cn.html' : location.protocol === 'file:' ? 'index.html' : './';
      const url = window.EMBEDDED ? new URL(location.href) : new URL(path, location.href);
      if (window.EMBEDDED) {
        if (target === 'ja') url.searchParams.delete('lang');
        else url.searchParams.set('lang', target);
      }
      url.hash = section;
      return url.href;
    }
    link.href = urlFor(location.hash);
    link.addEventListener('click', event => {
      if (target === language && !event.ctrlKey && !event.metaKey) { event.preventDefault(); return; }
      const sections = [...document.querySelectorAll('main > section[id]')];
      const current = sections.filter(s => s.getBoundingClientRect().top < innerHeight * .35).pop();
      link.href = urlFor(location.hash.startsWith('#work-') ? location.hash : current && current.id !== 'top' ? current.id : '');
    });
  }
}

const artworkText = {
  rest: {
    en: ['A Moment’s Rest', 'A reclining figure on a bright green slope beside a large sphere that catches the light.', 'Between drawings, I feel most at ease when I sink into my Yogibo beanbag. I drew myself in that familiar position. Once my body relaxes, unexpected images start to come to mind.'],
    zh: ['小憩', '明绿色的斜坡上，人物倚靠休息，身旁的大球映着光。', '画画的间隙，我最放松的姿势就是靠进 Yogibo 懒人沙发里。我把这个姿势画了下来。身体一放松，一些意想不到的画面就会浮现。']
  },
  portrait: {
    en: ['Self-Portrait', 'An oil self-portrait with blue-toned hair against an ochre background.', 'I studied my own face and used classical oil painting techniques to describe its bone structure and expression. Following the flow of my hair, I looked for the changes in color between the strands that catch the light and those in shadow.'],
    zh: ['自画像', '赭黄色背景前的油画自画像，头发泛着蓝色。', '我观察自己的脸，用古典油画技法表现骨骼结构与神态。顺着头发的走向，我分别描绘了受光的发丝和隐入阴影的部分。']
  },
  'still-life': {
    en: ['Still Life', 'A graphite drawing of checked cloth, a bottle on its side and a letter-shaped object.', 'The checks bend with the folds of the cloth beneath a bottle lying on its side. The range of light and dark in graphite brings out the difference between soft fabric and hard glass.'],
    zh: ['静物素描', '铅笔素描中的格纹布、横放的瓶子和字母形立体物。', '格纹随着布料的褶皱转折，一只瓶子横躺其上。我用铅笔的明暗来表现布料的柔软和玻璃的硬度。']
  },
  peacock: {
    en: ['Peacock', 'Two figures seen from behind. Tied hair and the markings of peacock feathers overlap in colored pencil.', 'One day I tied back my grown-out, bleached hair and saw something like peacock feathers in the view from behind. I layered several pencil colors in the same area to catch the different sheens of hair and feathers.'],
    zh: ['孔雀', '两人的背影中，束起的头发与孔雀羽毛的纹样相互交叠。', '有一天，我把漂过、又长长了的头发扎起来，发现自己的背影很像孔雀的羽毛。我在同一处反复叠加不同颜色的彩铅，把发丝和羽毛各自的光泽画出来。']
  },
  classmate: {
    en: ['Figure Study in Color', 'A full-length figure standing with folded arms against a green background.', 'A classmate posed for this painting in class. Along with the expression and stance, I studied the shadows in the folds of the clothes and how they changed from one fabric to another.'],
    zh: ['人物色彩习作', '绿色背景前，一位同学双臂交叠站立的全身像。', '这是一幅以同班同学为模特的课堂写生。除了表情和站姿，我也观察衣褶投下的阴影，用这些差异来画出不同面料的质感。']
  },
  riverside: {
    en: ['Revisited', 'A figure in white wades into a shallow river, with trees and reflections on the water.', 'I found an older drawing in an album and revisited the way I had painted the light. The two versions show how a different balance of light and shade changes the sense of depth in the same scene.'],
    zh: ['重绘', '身穿白衣的人物涉入浅河，树丛与光影映在水面。', '我在相册里翻到一张以前的画，决定从光线入手再画一次。同一个场景有了两种表现，可以对照看明暗和立体感的变化。']
  },
  eye: {
    en: ['An Eye from My Self-Portrait', 'An oil study of an eyelid, iris and the fine blood vessels in the white of the eye.', 'For this study I looked closely at my own eye, down to the tiny blood vessels that show after a sleepless night. At close range I could see the thickness of the lid and the light reflected in the pupil.'],
    zh: ['自画像中的眼睛', '近距离描绘眼睑、虹膜和眼白细小血丝的油画习作。', '这次我只画自己的眼睛，连熬夜后眼白里的血丝也仔细观察。靠近了看，眼睑的厚度和瞳孔里映入的光都变得清晰。']
  },
  goldfish: {
    en: ['Goldfish', 'A figure dressed in the reds and golds of a goldfish beside a fish tank.', 'I studied the colors and sheen of goldfish in colored pencil. Their charm gave me the idea for a costume. The studies of the fish sit alongside the outfit I designed from them.'],
    zh: ['金鱼', '鱼缸旁的人物身着融入金鱼红色与金色的服装。', '我先用彩铅观察和描绘金鱼的色彩与光泽，再从它们可爱的姿态出发设计服装。这里并排放着金鱼习作和由此延伸出的服装设计。']
  },
  summer: {
    en: ['Summer', 'A figure shades herself with a lotus leaf beside two goldfish.', 'I drew this as a Japanese midsummer greeting. I wanted the water, the lotus leaf and the sandals to suggest a moment of coolness even in the glare of the summer sun.'],
    zh: ['夏', '人物以荷叶遮阳，身旁有两条金鱼。', '我以日本夏季问候卡为主题，想画出烈日下的一丝凉意。水、荷叶和凉鞋让我能把阳光的耀眼与盛夏片刻的舒适放在同一张画里。']
  },
  'still-life-2': {
    en: ['Still Life II', 'A graphite still life with a glass and a box arranged on striped cloth.', 'The stripes of the cloth show through the glass, while shadows fall across the flat faces of the box. The drawing brings these different shapes and textures together on one sheet.'],
    zh: ['静物素描之二', '条纹布上的玻璃杯、盒子等静物的铅笔素描。', '布上的条纹透过玻璃杯显现，阴影落在盒子的平面上。不同的形状和质感在同一张画里相遇。']
  }
};

const craftText = {
  'ぬいぐるみの服': [
    ['Clothes for a Plush Toy', 'Fabric and embroidered lace · 2 months', 'I chose the fabrics, designed the outfit and sewed it. I wanted the clothes to be easy to change and the colors to bring out the toy’s expression.'],
    ['毛绒玩偶服', '布料、刺绣蕾丝　／　2 个月', '从选料、设计到缝制都由我完成。设计时，我既想让衣服方便穿脱，也希望配色能衬出玩偶的神情。']
  ],
  '指輪': [
    ['Ring', 'Sapphire and platinum · 6 months from design to completion', 'For this wedding ring design, I turned the track of a roller coaster into curves that wrap around the stone. I imagined two people following those lines through joys and difficulties together.'],
    ['戒指', '蓝宝石、铂金　／　设计与制作周期 6 个月', '这枚戒指以婚戒为主题，把过山车的轨道转化为环绕宝石的曲线。我希望这些线条让人想到两个人一同经历喜悦、跨越困难的样子。']
  ],
  'ベーグルのオブジェ': [
    ['Bagel Sculpture', '3D printing and hand painting', 'A tabletop object based on a bagel on a plate. I began with a color drawing, developed it into a three-dimensional form and painted the baked crust onto the printed surface.'],
    ['贝果摆件', '3D 打印、手工上色', '这件桌面装饰的原型是盘中的贝果。我先画下配色方案，再把平面图案做成立体造型，在打印件表面涂出烘烤后的颜色。']
  ],
  '小さなフィギュア': [
    ['Miniature Figure', '3D modeling and figure painting', 'A character study in modeling and painting. I painted the orange hair and blue clothes separately, then worked the outlines and highlights of the eyes into the small face.'],
    ['迷你手办', '3D 建模、手办涂装', '这是一件以角色为题材的造型与涂装习作。我分别为橙色头发和蓝色衣服上色，再在小小的脸上细画眼睛的轮廓与高光。']
  ]
};

const mediaNames = {'色鉛筆':['Colored pencil','彩铅'], '鉛筆':['Graphite','铅笔'], 'アクリル絵の具':['Acrylic','丙烯'], '油彩':['Oil','油画']};
const frameText = {
  'process/portrait-line':['Outline on a red ground','红色底子上的轮廓'], 'process/portrait-warm':['Work in progress I','绘制过程一'], 'process/portrait-colour':['Work in progress II','绘制过程二'],
  'process/riverside-b':['Companion version','作品集中的另一版本'], 'process/eye-board':['Work in progress and reference photo','绘制过程与参考照片'], 'process/fish-studies':['Goldfish color studies','金鱼色彩与光泽习作'],
  'craft/outfit':['On the plush toy','玩偶穿着效果'], 'craft/outfit-plan':['Design drawing','服装设计图'], 'craft/outfit-fabric':['Lace and bodice','刺绣蕾丝与衣身'],
  'craft/ring':['Finished ring','戒指成品'], 'craft/ring-plan':['Design proposal','设计方案'], 'craft/ring-side':['3D modeling','3D 建模'],
  'craft/bagel-paint':['Painting the print','打印后着色'], 'craft/bagel-design':['Color design','配色设计稿'], 'craft/bagel-model':['3D modeling','3D 建模'],
  'craft/figure-front':['Finished figure · front','成品正面'], 'craft/figure-side':['Finished figure · side','成品侧面'], 'craft/figure-gray':['Checking form and dimensions','形体与尺寸核对'],
  'craft/figure-color':['Colors on the digital model','模型配色'], 'craft/figure-paint':['Painting the eyes','描绘眼睛'], 'craft/figure-reference':['Reference image','参考图']
};
const processText = [
  [['Contour','I drew the outline of the face and the direction of the hair on a red ground.'],['轮廓','在红色底子上勾出脸部轮廓和头发的走向。']],
  [['Light & shade','Light and shadow along the cheeks and nose give the face volume.'],['明暗','沿着脸颊和鼻梁塑造明暗，面部的体积逐渐浮现。']],
  [['Color','At this stage the colors in the skin and hair can be seen side by side.'],['调色','中途的画面，可以对照观察皮肤与头发的用色。']],
  [['Finished work','The finished portrait sets the cool blue of the hair against the warmth of the cheeks.'],['完成','完成画中，头发的蓝调与脸颊的暖色清晰可辨。']]
];
function localFrames(frames) {
  return frames.map(([label, image]) => [frameText[image]?.[languageIndex - 1] ?? label, image]);
}
function localWork(work) {
  if (!languageIndex) return work;
  const row = artworkText[work.id]?.[language === 'en' ? 'en' : 'zh'];
  if (!row) return work;
  const [title, alt, text] = row;
  const n = parseInt(work.time, 10);
  const unit = work.time.includes('時間') ? ['hours','小时'] : ['months','个月'];
  return {...work, title, alt, text, medium: mediaNames[work.medium]?.[languageIndex - 1] ?? work.medium,
    time: n + ' ' + unit[languageIndex - 1], extra: localFrames(work.extra || [])};
}
function localCraft(craft) {
  if (!languageIndex) return craft;
  const row = craftText[craft.name]?.[languageIndex - 1];
  if (!row) return craft;
  const [name, medium, text] = row;
  return {...craft, name, medium, text, frames: localFrames(craft.frames)};
}
