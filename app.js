(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const phrases = {
    ja: {
      navApps:'アプリを探す',navAbout:'MANATY LABについて',headerPlay:'遊んでみる',
      heroEyebrow:'FREE MATH PLAYGROUND',heroTitle:'遊びから生まれる、<br>数学の<span class="highlight">「わかった！」</span>',
      heroDesc:'触って、試して、気づいていく。数学がちょっと好きになる、無料の学習ゲームを集めました。',heroExplore:'ゲームを見つける',heroTrust:'登録不要・無料・スマホでもPCでも',
      searchLabel:'アプリを検索',searchPlaceholder:'単元・アプリ名で検索',filterAll:'すべて',shortJ1:'中1',shortJ2:'中2',shortJ3:'中3',shortHigh:'高校',kidsGateDesc:'小学生の算数のあそびば',kidsGateOpen:'算数であそぶ',gradeE12:'算数（小1・2）',gradeJ1:'中学1年',gradeJ2:'中学2年',gradeJ3:'中学3年',gradeHigh:'高校数学',
      source:'コード',
      aboutKicker:'ABOUT MANATY LAB',aboutTitle:'数学に、<span>遊び心を。</span>',aboutBody:'MANATY LABは、数学をもっと身近に感じるための個人制作の学習アプリプロジェクトです。現役の数学教員の視点をもとに、「おもしろい」と「なるほど」を両立するゲームを少しずつ公開しています。',aboutLink:'ゲームを探してみる',
      connectKicker:"RESOURCES & UPDATES",connectTitle:"教材の活用ヒントと最新情報",connectSubtitle:"YouTubeでは教材の活用方法を、Xでは新しい教材や更新情報をお届けします。",youtubeDesc:"授業での活用方法や、理解を深める学習のポイントを動画で紹介していきます。",xDesc:"新しい教材やアップデート、授業での活用アイデアを発信します。",comingSoonSocial:'準備中',visitChannel:'チャンネルを見る ↗',visitX:'Xを見る ↗',footerMessage:"数学の学びに、新しい選択肢を。",footerNote:"個人運営の数学学習教材サイトです。学校の公式サイトではありません。",termsLink:"利用条件・著作権",backToTop:'ページの先頭へ ↑'
    },
    en: {
      navApps:'Explore games',navAbout:'About MANATY LAB',headerPlay:'Start playing',
      heroEyebrow:'FREE MATH PLAYGROUND',heroTitle:'Play your way to<br>an <span class="highlight">“Aha!” moment.</span>',
      heroDesc:'Touch, experiment, and discover. Find free math games that make learning surprisingly fun.',heroExplore:'Explore games',heroTrust:'Free to play · No account · Phone or desktop',
      searchLabel:'Search games',searchPlaceholder:'Search by game or topic',filterAll:'All',shortJ1:'G7',shortJ2:'G8',shortJ3:'G9',shortHigh:'High',kidsGateDesc:'Math playground for elementary school',kidsGateOpen:'Play arithmetic',gradeE12:'Arithmetic (grades 1–2)',gradeJ1:'Grade 7',gradeJ2:'Grade 8',gradeJ3:'Grade 9',gradeHigh:'High school',
      source:'Code',
      aboutKicker:'ABOUT MANATY LAB',aboutTitle:'A little more <span>play in math.</span>',aboutBody:'MANATY LAB is an independent collection of educational math apps. Built from the perspective of an active math teacher, each game aims to bring together fun and genuine understanding.',aboutLink:'Discover the games',
      connectKicker:"RESOURCES & UPDATES",connectTitle:"Teaching ideas and latest updates",connectSubtitle:"YouTube will feature ways to use our resources, while X shares new resources and updates.",youtubeDesc:"Discover classroom ideas and tips for deeper mathematical understanding in our upcoming videos.",xDesc:"Follow new learning resources, updates and ideas for classroom use.",comingSoonSocial:'Coming soon',visitChannel:'Visit channel ↗',visitX:'Visit X ↗',footerMessage:"New possibilities for learning math.",footerNote:"An independent mathematics learning site, not an official school website.",termsLink:"Terms of use & copyright",backToTop:'Back to top ↑'
    },
    zh: {
      navApps:'探索游戏',navAbout:'关于 MANATY LAB',headerPlay:'开始体验',
      heroEyebrow:'FREE MATH PLAYGROUND',heroTitle:'在游戏中探索，<br>发现数学的<span class="highlight">“原来如此！”</span>',
      heroDesc:'动手操作、反复尝试、主动发现。这里有让数学变得更有趣的免费学习游戏。',heroExplore:'探索数学游戏',heroTrust:'免费体验 · 无需注册 · 手机电脑皆可',
      searchLabel:'搜索游戏',searchPlaceholder:'按游戏或数学主题搜索',filterAll:'全部',shortJ1:'初一',shortJ2:'初二',shortJ3:'初三',shortHigh:'高中',kidsGateDesc:'小学生的算术乐园',kidsGateOpen:'玩算术游戏',gradeE12:'小学算术（1–2年级）',gradeJ1:'初一',gradeJ2:'初二',gradeJ3:'初三',gradeHigh:'高中数学',
      source:'代码',
      aboutKicker:'ABOUT MANATY LAB',aboutTitle:'让数学多一点<span>游戏的乐趣。</span>',aboutBody:'MANATY LAB 是独立制作的数学学习应用项目。我们以一线数学教师的教学经验为基础，陆续推出既有趣又能帮助理解数学概念的小游戏。',aboutLink:'探索游戏',
      connectKicker:"RESOURCES & UPDATES",connectTitle:"教材使用建议与最新动态",connectSubtitle:"YouTube 将介绍教材的使用方法，X 将发布新教材及更新动态。",youtubeDesc:"通过视频介绍课堂使用方法和加深数学理解的学习要点。",xDesc:"关注新教材、功能更新和课堂应用思路。",comingSoonSocial:'筹备中',visitChannel:'访问频道 ↗',visitX:'访问 X ↗',footerMessage:"为数学学习带来更多新选择。",footerNote:"本网站为独立运营的数学学习平台，并非学校官方网站。",termsLink:"使用条款与著作权",backToTop:'返回顶部 ↑'
    }
  };

  // Editorial copy; existing translation and catalog mechanisms remain unchanged.
  const editorialCopy = {
  "ja": {
    "bookNav": "著書のご案内",
    "bookKicker": "BOOK NEWS / 著書のご案内",
    "bookMeta": "鈴木真人 著 · くろしお出版 · 発売中",
    "bookAction": "Amazonで見る ↗",
    "heroTitle": "数学の学びに、<span class=\"highlight\">新しい選択肢を。</span>",
    "catalogTrust": "無料・登録不要・学習データの外部送信を行わない設計",
    "heroDesc": "現役数学教員がつくる、無料の学習教材。授業の導入から日々の復習まで、数学の「わかった！」を教室に。",
    "heroExplore": "教材を探す",
    "heroEyebrow": "MATH LEARNING RESOURCES"
  },
  "en": {
    "bookNav": "Books",
    "bookKicker": "BOOK NEWS",
    "bookMeta": "Masato Suzuki · Kuroshio Publishers · Available now · Japanese edition",
    "bookAction": "View on Amazon ↗",
    "heroTitle": "New possibilities for <span class=\"highlight\">learning math.</span>",
    "catalogTrust": "Free · No account · Designed to keep learning data on-device",
    "heroDesc": "Free math resources created by a practicing teacher, for classroom introductions, daily practice and independent learning.",
    "heroExplore": "Explore resources",
    "heroEyebrow": "MATH LEARNING RESOURCES"
  },
  "zh": {
    "bookNav": "图书介绍",
    "bookKicker": "BOOK NEWS / 图书介绍",
    "bookMeta": "铃木真人 著 · Kuroshio 出版社 · 现已发售（日文版）",
    "bookAction": "在 Amazon 查看 ↗",
    "heroTitle": "为数学学习带来<span class=\"highlight\">更多新选择。</span>",
    "catalogTrust": "免费 · 无需注册 · 学习数据按设计保留在本机",
    "heroDesc": "由一线数学教师制作的免费学习教材，适用于课堂导入、日常练习和自主学习。",
    "heroExplore": "探索教材",
    "heroEyebrow": "MATH LEARNING RESOURCES"
  }
};
  for (const lang of Object.keys(editorialCopy)) Object.assign(phrases[lang], editorialCopy[lang]);
  function artSvg(type){
    const base='viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false"';
    if(type==='twincipher')return `<svg ${base}><rect x="24" y="18" width="352" height="184" rx="20" fill="#30275f"/><rect x="44" y="34" width="312" height="152" rx="14" fill="#f9f8ff"/><path d="M78 52q-12 0-12 16v28q0 14-12 14 12 0 12 14v28q0 16 12 16" stroke="#6555d9" stroke-width="4" fill="none"/><g font-family="Cambria,serif" font-size="29" font-weight="700" fill="#25334f"><text x="91" y="78"><tspan fill="#1476cc" font-style="italic">2x</tspan><tspan> + </tspan><tspan fill="#b54477" font-style="italic">y</tspan><tspan> = 7</tspan></text><text x="91" y="116"><tspan fill="#1476cc" font-style="italic">x</tspan><tspan> − </tspan><tspan fill="#b54477" font-style="italic">y</tspan><tspan> = 2</tspan></text><path d="M94 131h191" stroke="#6555d9" stroke-width="2"/><text x="91" y="162">3<tspan font-style="italic" fill="#1476cc">x</tspan> = 9</text></g><circle cx="322" cy="152" r="18" fill="#d4f5e4"/><path d="m313 152 6 6 12-13" stroke="#218466" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><g font-family="sans-serif" font-size="13" fill="#6555d9" font-weight="700"><text x="302" y="78">①</text><text x="302" y="116">②</text></g></svg>`;
    if(type==='proportionquest')return `<svg ${base}><rect x="30" y="14" width="340" height="192" rx="14" fill="#e0f2eb"/><g stroke="#b5d7cb" stroke-width="1"><path d="M40 30H360M40 50H360M40 70H360M40 90H360M40 110H360M40 130H360M40 150H360M40 170H360M40 190H360M60 20V200M80 20V200M100 20V200M120 20V200M140 20V200M160 20V200M180 20V200M200 20V200M220 20V200M240 20V200M260 20V200M280 20V200M300 20V200M320 20V200M340 20V200"/></g><path d="M40 110H360M200 20V200" stroke="#49665e" stroke-width="2"/><path d="M110 200L290 20" stroke="#176c74" stroke-width="4" fill="none"/><path d="M220.0 30.0L221.3 34.9L222.6 39.2L223.9 43.1L225.2 46.5L226.5 49.6L227.8 52.4L229.1 55.0L230.4 57.4L231.7 59.5L233.0 61.5L234.3 63.4L235.6 65.1L236.9 66.6L238.2 68.1L239.5 69.5L240.8 70.8L242.1 72.0L243.4 73.1L244.7 74.2L246.0 75.2L247.3 76.2L248.6 77.1L249.9 77.9L251.2 78.8L252.5 79.5L253.8 80.3L255.1 81.0L256.4 81.6L257.7 82.3L259.0 82.9L260.3 83.5L261.6 84.0L262.9 84.6L264.2 85.1L265.5 85.6L266.8 86.0L268.1 86.5L269.4 86.9L270.7 87.4L272.0 87.8L273.3 88.2L274.6 88.6L275.9 88.9L277.2 89.3L278.5 89.6L279.8 89.9L281.1 90.3L282.4 90.6L283.7 90.9L285.0 91.2L286.3 91.5L287.6 91.7L288.9 92.0L290.2 92.3L291.5 92.5L292.8 92.8L294.1 93.0L295.4 93.2L296.7 93.5L298.0 93.7L299.3 93.9L300.6 94.1L301.9 94.3L303.2 94.5L304.5 94.7L305.8 94.9L307.1 95.1L308.4 95.2L309.7 95.4L311.0 95.6L312.3 95.8L313.6 95.9L314.9 96.1L316.2 96.2L317.5 96.4L318.8 96.5L320.1 96.7L321.4 96.8L322.7 97.0L324.0 97.1L325.3 97.2L326.6 97.4L327.9 97.5L329.2 97.6L330.5 97.7L331.8 97.9L333.1 98.0L334.4 98.1L335.7 98.2L337.0 98.3L338.3 98.4L339.6 98.5L340.9 98.6L342.2 98.7L343.5 98.9L344.8 99.0L346.1 99.0L347.4 99.1L348.7 99.2L350.0 99.3M180.0 190.0L178.7 185.1L177.4 180.8L176.1 176.9L174.8 173.5L173.5 170.4L172.2 167.6L170.9 165.0L169.6 162.6L168.3 160.5L167.0 158.5L165.7 156.6L164.4 154.9L163.1 153.4L161.8 151.9L160.5 150.5L159.2 149.2L157.9 148.0L156.6 146.9L155.3 145.8L154.0 144.8L152.7 143.8L151.4 142.9L150.1 142.1L148.8 141.3L147.5 140.5L146.2 139.7L144.9 139.0L143.6 138.4L142.3 137.7L141.0 137.1L139.7 136.5L138.4 136.0L137.1 135.4L135.8 134.9L134.5 134.4L133.2 134.0L131.9 133.5L130.6 133.1L129.3 132.6L128.0 132.2L126.7 131.8L125.4 131.4L124.1 131.1L122.8 130.7L121.5 130.4L120.2 130.1L118.9 129.7L117.6 129.4L116.3 129.1L115.0 128.8L113.7 128.5L112.4 128.3L111.1 128.0L109.8 127.7L108.5 127.5L107.2 127.2L105.9 127.0L104.6 126.8L103.3 126.5L102.0 126.3L100.7 126.1L99.4 125.9L98.1 125.7L96.8 125.5L95.5 125.3L94.2 125.1L92.9 124.9L91.6 124.8L90.3 124.6L89.0 124.4L87.7 124.2L86.4 124.1L85.1 123.9L83.8 123.8L82.5 123.6L81.2 123.5L79.9 123.3L78.6 123.2L77.3 123.0L76.0 122.9L74.7 122.8L73.4 122.6L72.1 122.5L70.8 122.4L69.5 122.3L68.2 122.1L66.9 122.0L65.6 121.9L64.3 121.8L63.0 121.7L61.7 121.6L60.4 121.5L59.1 121.4L57.8 121.3L56.5 121.1L55.2 121.0L53.9 121.0L52.6 120.9L51.3 120.8L50.0 120.7" stroke="#b26a25" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="240" cy="70" r="5" fill="#b26a25" stroke="#fff" stroke-width="2"/><circle cx="160" cy="150" r="5" fill="#b26a25" stroke="#fff" stroke-width="2"/><text x="346" y="125" font-family="serif" font-style="italic" fill="#49665e" font-size="15">x</text><text x="209" y="31" font-family="serif" font-style="italic" fill="#49665e" font-size="15">y</text><text x="187" y="124" font-family="serif" fill="#49665e" font-size="13">O</text></svg>`;
    if(type==='linepilot')return `<svg ${base}><defs><clipPath id="lp-plot"><rect x="33" y="14" width="334" height="192" rx="14"/></clipPath></defs><rect x="33" y="14" width="334" height="192" rx="14" fill="#112b48"/><g clip-path="url(#lp-plot)"><path d="M40 30H360M40 50H360M40 70H360M40 90H360M40 110H360M40 130H360M40 150H360M40 170H360M40 190H360M60 20V210M80 20V210M100 20V210M120 20V210M140 20V210M160 20V210M180 20V210M200 20V210M220 20V210M240 20V210M260 20V210M280 20V210M300 20V210M320 20V210M340 20V210" stroke="#31506a" stroke-width="1"/><path d="M40 130H360M180 20V210" stroke="#a9c8e0" stroke-width="2"/><path d="M54 200L350 52" stroke="#67e8f9" stroke-width="11" opacity=".2"/><path d="M54 200L350 52" stroke="#67e8f9" stroke-width="4"/><g fill="#112b48" stroke="#ffd17e" stroke-width="3"><circle cx="94" cy="180" r="12"/><circle cx="214" cy="120" r="12"/><circle cx="334" cy="60" r="12"/></g><g fill="#ffd17e"><circle cx="94" cy="180" r="4"/><circle cx="214" cy="120" r="4"/><circle cx="334" cy="60" r="4"/></g><path d="M72 45v38m-6-8 6 8 6-8M298 184h-38m8-6-8 6 8 6" stroke="#fb9b87" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="72" cy="45" r="5" fill="#fb9b87"/><circle cx="298" cy="184" r="5" fill="#fb9b87"/><text x="345" y="122" font-family="serif" font-style="italic" font-size="17" fill="#d9ecf7">x</text><text x="188" y="35" font-family="serif" font-style="italic" font-size="17" fill="#d9ecf7">y</text><text x="168" y="145" font-family="serif" font-style="italic" font-size="13" fill="#d9ecf7">O</text></g></svg>`;
    if(type==='mole')return `<svg ${base}><circle cx="304" cy="104" r="112" fill="#b5e4d0"/><path d="M45 115 112 36 169 115Z M76 186 143 107 200 186Z" fill="none" stroke="#2b6757" stroke-width="7" stroke-linejoin="round"/><path d="M45 115 L76 186 M112 36 L143 107 M169 115 L200 186" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="10 8"/><circle cx="112" cy="36" r="8" fill="#ff995f"/><circle cx="143" cy="107" r="8" fill="#ff995f"/><circle cx="76" cy="186" r="8" fill="#ff995f"/><ellipse cx="291" cy="156" rx="45" ry="28" fill="#ac795b"/><circle cx="292" cy="117" r="40" fill="#bb8b68" stroke="#3d6255" stroke-width="4"/><circle cx="281" cy="112" r="4" fill="#213c35"/><circle cx="305" cy="112" r="4" fill="#213c35"/><path d="M279 128 Q292 141 307 128" stroke="#24433b" stroke-width="4" fill="none" stroke-linecap="round"/><text x="287" y="204" font-family="system-ui" font-size="23" font-weight="900" fill="#1b5949">≅</text><path d="M324 42 342 27" stroke="#ed945c" stroke-width="6" stroke-linecap="round"/></svg>`;
    if(type==='detective')return `<svg ${base}><circle cx="278" cy="95" r="114" fill="#d1c4ed"/><path d="M66 174 172 42 291 174Z" fill="#f8f3ff" stroke="#60518d" stroke-width="6"/><path d="M172 42V174" stroke="#b0a2d5" stroke-width="4" stroke-dasharray="7 7"/><circle cx="172" cy="42" r="7" fill="#ffab79"/><circle cx="66" cy="174" r="7" fill="#ffab79"/><circle cx="291" cy="174" r="7" fill="#ffab79"/><circle cx="284" cy="121" r="50" fill="#fafaff" stroke="#6a5890" stroke-width="12"/><path d="m319 157 49 49" stroke="#6a5890" stroke-width="17" stroke-linecap="round"/><text x="280" y="133" text-anchor="middle" font-family="system-ui" font-weight="950" font-size="45" fill="#e4936f">?</text></svg>`;
    if(type==='blocks')return `<svg ${base}><circle cx="292" cy="94" r="105" fill="#ffd3c1"/><g stroke="#b9624c" stroke-width="4" stroke-linejoin="round"><rect x="66" y="119" width="88" height="65" rx="12" fill="#ffad86"/><rect x="157" y="119" width="88" height="65" rx="12" fill="#fdd8ac"/><rect x="249" y="119" width="88" height="65" rx="12" fill="#ffe6db"/><rect x="112" y="47" width="88" height="65" rx="12" fill="#fff3dc"/><rect x="204" y="47" width="88" height="65" rx="12" fill="#ffc3ad"/></g><g text-anchor="middle" font-family="system-ui" font-weight="950" font-size="35" fill="#9a5946"><text x="110" y="163">a</text><text x="201" y="163">+</text><text x="293" y="163">b</text><text x="155" y="91">=</text><text x="247" y="91">?</text></g><path d="m346 34 9 -18 m13 28 14 -3" stroke="#f29a71" stroke-width="6" stroke-linecap="round"/></svg>`;
    if(type==='trig')return `<svg ${base}><circle cx="260" cy="109" r="99" fill="#c8e5f6"/><circle cx="212" cy="112" r="74" fill="none" stroke="#2c7196" stroke-width="5"/><path d="M49 112H369M212 19V206" stroke="#518eac" stroke-width="3"/><path d="M212 112 271.2 67.6" stroke="#ef986b" stroke-width="8" stroke-linecap="round"/><path d="M212 112 H271.2 V67.6" stroke="#fff" stroke-width="5" fill="none"/><circle cx="271.2" cy="67.6" r="9" fill="#f28c60"/><path d="M237 112 A25 25 0 0 0 232 97" fill="none" stroke="#faaf78" stroke-width="4"/><text x="281" y="99" font-family="system-ui" font-weight="950" font-size="24" fill="#266c91">sin</text><text x="222" y="142" font-family="system-ui" font-weight="950" font-size="24" fill="#266c91">cos</text></svg>`;
    if(type==='log'){
      const curve=Array.from({length:40},(_,i)=>{
        const x=.25+i*.15;
        return `${128+34*x},${145-35*Math.log2(x)}`;
      }).join(' ');
      return `<svg ${base}><circle cx="278" cy="92" r="103" fill="#f9d97a" opacity=".65"/><path d="M71 145H365M128 220V23" stroke="#7f6a32" stroke-width="3"/><polyline points="${curve}" fill="none" stroke="#a85835" stroke-width="6" stroke-linejoin="round"/><circle cx="162" cy="145" r="5" fill="#a85835"/><circle cx="196" cy="110" r="5" fill="#a85835"/><circle cx="264" cy="75" r="5" fill="#a85835"/><text x="198" y="188" font-family="system-ui" font-size="23" font-weight="800" fill="#735423">y = log₂ x</text></svg>`;
    }
    return `<svg ${base}><circle cx="280" cy="98" r="103" fill="#b9e3ca"/><path d="M33 146H370" stroke="#2b6156" stroke-width="6" stroke-linecap="round"/><g font-family="system-ui" font-weight="900" font-size="20" fill="#2e6559" text-anchor="middle"><text x="78" y="181">−4</text><text x="145" y="181">−2</text><text x="212" y="181">0</text><text x="279" y="181">+2</text><text x="346" y="181">+4</text></g><path d="M78 134V158M145 134V158M212 129V163M279 134V158M346 134V158" stroke="#2f695d" stroke-width="4"/><path d="M145 95 Q212 15 279 95" fill="none" stroke="#ed986c" stroke-width="8" stroke-dasharray="10 11" stroke-linecap="round"/><circle cx="146" cy="145" r="30" fill="#ffa46f" stroke="#224943" stroke-width="5"/><circle cx="136" cy="137" r="3.7" fill="#224943"/><circle cx="157" cy="137" r="3.7" fill="#224943"/><path d="M134 152Q146 162 159 151" stroke="#224943" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="m143 112 -11 -15m15 15 12 -14" stroke="#224943" stroke-width="4" stroke-linecap="round"/></svg>`;
  }

  const messages = {
    ja: {
      skip:'教材一覧へスキップ', navigation:'メインナビゲーション', home:'MANATY LAB トップ', language:'表示言語',
      filterMore:'絞り込み', news:'新しい教材', noNews:'日付を確認できた新着情報はありません。', newRelease:'新規公開', updated:'アップデート', find:'教材を探す', library:'演習・学習教材', exploreTitle:'数学を楽しむ・探究する', exploreDescription:'数学の歴史や公式のしくみを、図解やアニメーションで発見する教材です。', exploreCount:'{matches}教材', practiceCount:'{matches}件 / 演習・学習教材 全{total}本',
      byGrade:'学年から探す', byUnit:'単元から探す', byPurpose:'学習目的から探す', sortLabel:'表示順', recommended:'おすすめ順（作り込み重視）', newest:'新着順', latest:'更新順',
      favorites:'お気に入り', onlyPublished:'公開済みのみ', clear:'条件をクリア', count:'検索結果 {matches}件 / 公開教材 全{total}本',
      retry:'再試行', more:'さらに表示', loading:'教材一覧を読み込み中です。', fetchError:'教材一覧を読み込めませんでした。接続を確認して再試行してください。', noMatches:'条件に合う教材がありません。検索条件を変更してください。',
      tierRecommended:'おすすめ', tierBeta:'β版', tierDevelopment:'開発中', tierRecommendedDesc:'比較的作り込みが進んだ教材です。', tierBetaDesc:'試用版です。改善・検証を続けています。', tierDevelopmentDesc:'開発・品質検証中のため、現在は起動できません。', betaLaunch:'β版を試す', tierCount:'{matches}件', available:'公開済み', coming:'開発中', details:'詳細を見る', close:'閉じる', addFavorite:'{name}をお気に入りに追加', removeFavorite:'{name}をお気に入りから削除', storageError:'このブラウザではお気に入りを保存できません。', launch:'教材を開く', openApp:'教材を開く（新しいタブ）',
      feedbackLink:"ご意見・要望", feedbackTitle:"一緒に、数学の学びをよりよく。", feedbackBody:"新しい教材のリクエスト、改善要望、不具合報告をお寄せください。", feedbackAction:"教材リクエスト・改善要望フォーム", feedbackPrivacy:"意見フォームは外部サービスTallyで受け付けます。回答は教材の改善・開発に利用します。氏名・学校名・メールアドレスなど、個人を特定できる情報は入力しないでください。", feedbackDetail:"この教材について意見を送る", feedbackJapanese:"日本語フォーム", seoGuideTitle:"単元別の数学教材ガイド", seoGuideBody:"学習内容・対象学年・授業での活用方法から教材を選べます。", seoGuideLink:"無料の数学教材を単元から探す ↗",recentTitle:"最近使った教材", recentClear:"履歴を消去", recentBeta:"β版", recentClearError:"履歴を削除できませんでした。ブラウザのサイトデータ設定をご確認ください。", recentPrivacy:"最近使った教材は、このブラウザに教材IDのみ最大5件保存します。履歴は外部へ送信せず、いつでも消去できます。", accessTitle:"アクセス状況の集計について", accessBody:"教材の改善・開発のため、Google Search Consoleの検索統計とGoatCounterのポータル訪問数・教材起動クリック数の集計を利用します。GoatCounterはCookieによる追跡を行わず、重複訪問の判定にIPアドレスとブラウザー情報を一時的に処理します。氏名・学校名・解答内容・成績・閲覧履歴の保存内容はアクセス集計に送信しません。広告目的の追跡は行いません。詳細：https://www.goatcounter.com/help/privacy",collectionEntry:"特集｜中学3年間の方程式", teacherGuideEntry:"授業活用ガイド", collectionBookLink:"書籍と一緒に使える無料方程式教材", guideIntro:"ペア学習・クラスでコンボ・認定証を使った宿題など、明日の授業に。",developerKicker:"MESSAGE FROM THE CREATOR", developerTitle:"数学の学びに、新しい選択肢を。", developerBody1:"数学の授業では、答えを出せることだけでなく、なぜそうなるのかを自分の言葉で説明できることを大切にしています。", developerBody2:"MANATY LABは、現役の数学教員の視点から、操作して理解する教材、繰り返し練習できる教材、仲間と学べる教材を制作する個人プロジェクトです。", developerBody3:"ICTを使うこと自体が目的ではありません。生徒が考える時間を増やし、先生方の授業の選択肢を広げたい。そんな思いで、無料の教材を少しずつ公開しています。", developerSign:"開発・運営　鈴木真人（数学教員）", developerGuide:"授業での活用方法を見る", developerFeedback:"教材のリクエスト・改善要望を送る",teachers:"安心して使うために", teacherBody:"学習内容や入力した名前をMANATY LABのサーバーに収集したり、AI・機械学習の学習データに利用したりしない設計です。認定証対応の教材では、ブラウザで認定証を作成・保存し、課題として提出できます。",
      learning:'学べること', game:'ゲーム内容', stage:'推奨する学習段階', languages:'教材の対応言語', devices:'対応端末', duration:'所要時間の目安', classroom:'授業での活用例', certificate:'賞状・認定証', nameInput:'名前入力', version:'バージョン', history:'更新履歴', variants:'バリエーション',
      unknown:'未確認', yes:'あり', no:'なし', langJa:'日本語', langEn:'英語', langZh:'中国語（簡体字）', reference:'出典'
    },
    en: {
      skip:'Skip to the library', navigation:'Main navigation', home:'MANATY LAB home', language:'Site language',
      filterMore:'Filters', news:'New games', noNews:'No dated announcements are available.', newRelease:'New release', updated:'Update', find:'Find a game', library:'Practice & learning', exploreTitle:'Explore mathematics', exploreDescription:'Discover mathematical history and the ideas behind formulas through visual stories and animations.', exploreCount:'{matches} resources', practiceCount:'{matches} results / {total} published practice resources',
      byGrade:'Browse by grade', byUnit:'Browse by topic', byPurpose:'Browse by goal', sortLabel:'Sort by', recommended:'Recommended (development maturity)', newest:'Newest releases', latest:'Latest updates',
      favorites:'Favorites', onlyPublished:'Published only', clear:'Clear filters', count:'{matches} results / {total} published games',
      retry:'Try again', more:'Show more', loading:'Loading the game library…', fetchError:'The game library could not load. Check your connection and try again.', noMatches:'No games match these filters. Try changing your selection.',
      tierRecommended:'Recommended', tierBeta:'Beta', tierDevelopment:'In development', tierRecommendedDesc:'Our more developed learning resources.', tierBetaDesc:'Trial versions undergoing improvement and testing.', tierDevelopmentDesc:'These resources are not currently available to launch.', betaLaunch:'Try beta', tierCount:'{matches} resources', available:'Published', coming:'In development', details:'View details', close:'Close', addFavorite:'Add {name} to favorites', removeFavorite:'Remove {name} from favorites', storageError:'This browser cannot save favorites.', launch:'Open game', openApp:'Open game (new tab)',
      feedbackLink:"Feedback", feedbackTitle:"Help us improve math learning.", feedbackBody:"Request new resources, suggest improvements, or report issues.", feedbackAction:"Send a request or feedback", feedbackPrivacy:"Feedback is submitted through the external service Tally and used to improve and develop resources. Please do not enter names, school names, email addresses or other identifying information.", feedbackDetail:"Give feedback on this resource", feedbackJapanese:"Japanese form", seoGuideTitle:"Math resource guide by topic", seoGuideBody:"Explore learning objectives, grade levels and classroom ideas.", seoGuideLink:"Browse free math resources (Japanese guide) ↗",recentTitle:"Recently used resources", recentClear:"Clear history", recentBeta:"Beta", recentClearError:"Could not clear history. Please check your browser site data settings.", recentPrivacy:"Up to five recently opened resource IDs are stored in this browser only. This history is not sent externally and can be cleared at any time.", accessTitle:"About aggregate usage statistics", accessBody:"To improve resources, we use Google Search Console search statistics and GoatCounter aggregate portal visits and resource launch clicks. GoatCounter does not use tracking cookies and temporarily processes IP addresses and browser information to deduplicate visits. Names, school names, answers, grades and locally saved learning history are not sent as analytics data. We do not track for advertising. Details: https://www.goatcounter.com/help/privacy",collectionEntry:"Featured: junior high equations (Japanese)", teacherGuideEntry:"Teaching guide (Japanese)", collectionBookLink:"Free equation resources alongside the book (Japanese)", guideIntro:"Ideas for pair work, class combo relays and certificate-based homework.",developerKicker:"MESSAGE FROM THE CREATOR", developerTitle:"New possibilities for learning math.", developerBody1:"In math lessons, I value not only finding the answer, but also being able to explain why it is correct in one's own words.", developerBody2:"MANATY LAB is an independent project from the perspective of a practicing math teacher, creating resources for hands-on understanding, repeated practice and learning together.", developerBody3:"Using technology is not the goal in itself. I want to give students more time to think and teachers more choices in their lessons. With that aim, I am gradually sharing these resources for free.", developerSign:"Created and maintained by 鈴木真人, math teacher", developerGuide:"Teaching guide (Japanese)", developerFeedback:"Request resources or suggest improvements (Japanese form)",teachers:"Privacy & certificates", teacherBody:"MANATY LAB is designed not to collect learning activity or entered names on its own servers or use them for AI or machine-learning training. In apps that support certificates, create and save a certificate in your browser to submit as an assignment.",
      learning:'What you’ll learn', game:'How it works', stage:'Recommended learning stage', languages:'Game languages', devices:'Supported devices', duration:'Approximate time', classroom:'Classroom idea', certificate:'Awards and certificates', nameInput:'Name entry', version:'Version', history:'Update history', variants:'Variants',
      unknown:'Unverified', yes:'Yes', no:'No', langJa:'Japanese', langEn:'English', langZh:'Simplified Chinese', reference:'Source'
    },
    zh: {
      skip:'跳转到教材列表', navigation:'主导航', home:'MANATY LAB 首页', language:'网站语言',
      filterMore:'筛选', news:'新上线教材', noNews:'暂无日期已确认的动态。', newRelease:'新上线', updated:'更新', find:'查找教材', library:'练习与学习教材', exploreTitle:'探索数学', exploreDescription:'通过图解和动画探索数学史与公式背后的原理。', exploreCount:'{matches} 项教材', practiceCount:'{matches} 项结果 / 已发布练习教材 {total} 项',
      byGrade:'按年级查找', byUnit:'按单元查找', byPurpose:'按学习目标查找', sortLabel:'排序', recommended:'推荐顺序（教材成熟度）', newest:'最新发布', latest:'最近更新',
      favorites:'收藏', onlyPublished:'仅显示已发布', clear:'清除筛选', count:'找到 {matches} 项 / 已发布 {total} 项',
      retry:'重试', more:'显示更多', loading:'正在加载教材列表…', fetchError:'无法加载教材列表。请检查网络连接后重试。', noMatches:'没有符合条件的教材，请调整筛选条件。',
      tierRecommended:'推荐', tierBeta:'β 测试版', tierDevelopment:'开发中', tierRecommendedDesc:'开发较成熟的学习教材。', tierBetaDesc:'正在改进与验证的试用版本。', tierDevelopmentDesc:'正在开发与验证，暂不可启动。', betaLaunch:'试用 β 版', tierCount:'{matches} 项', available:'已发布', coming:'开发中', details:'查看详情', close:'关闭', addFavorite:'收藏{name}', removeFavorite:'取消收藏{name}', storageError:'此浏览器无法保存收藏。', launch:'打开教材', openApp:'打开教材（新标签页）',
      feedbackLink:"意见反馈", feedbackTitle:"一起改善数学学习。", feedbackBody:"欢迎提出新教材需求、改进建议或报告问题。", feedbackAction:"教材需求与改进建议表单", feedbackPrivacy:"意见通过外部服务 Tally 提交，用于教材的改进与开发。请勿填写姓名、学校名称、电子邮件地址或其他可识别个人身份的信息。", feedbackDetail:"反馈此教材的意见", feedbackJapanese:"日语表单", seoGuideTitle:"按单元查找数学教材", seoGuideBody:"按学习内容、适用年级和课堂使用方法选择教材。", seoGuideLink:"浏览免费数学教材（日语指南）↗",recentTitle:"最近使用的教材", recentClear:"清除历史记录", recentBeta:"测试版", recentClearError:"无法清除历史记录，请检查浏览器的网站数据设置。", recentPrivacy:"仅在当前浏览器保存最近打开的最多5个教材ID，不向外部发送该历史记录，可随时清除。", accessTitle:"关于访问量统计", accessBody:"为改进和开发教材，我们使用 Google Search Console 搜索统计以及 GoatCounter 汇总的门户访问次数和教材启动点击次数。GoatCounter 不使用跟踪 Cookie，会暂时处理 IP 地址和浏览器信息以识别重复访问。访问统计不会发送姓名、学校名称、答题内容、成绩或本地保存的学习历史。不进行广告跟踪。详情：https://www.goatcounter.com/help/privacy",collectionEntry:"专题：初中三年方程（日语）", teacherGuideEntry:"课堂使用指南（日语）", collectionBookLink:"与图书配套使用的免费方程教材（日语）", guideIntro:"双人学习、全班连对挑战、证书作业等课堂实践建议。",developerKicker:"MESSAGE FROM THE CREATOR", developerTitle:"为数学学习带来更多新选择。", developerBody1:"在数学课堂上，我不仅重视得出答案，也重视学生能用自己的语言解释为什么。", developerBody2:"MANATY LAB 是从一线数学教师的视角出发的个人项目，制作帮助学生动手理解、反复练习和合作学习的教材。", developerBody3:"使用信息技术本身并不是目的。我希望为学生增加思考时间，为教师提供更多教学选择。带着这样的想法，我陆续免费公开这些教材。", developerSign:"开发与运营：鈴木真人（数学教师）", developerGuide:"课堂使用指南（日语）", developerFeedback:"提交教材需求或改进建议（日语表单）",teachers:"隐私与证书", teacherBody:"MANATY LAB 的设计不在自有服务器收集学习活动或输入的姓名，也不将其用于 AI 或机器学习训练。支持证书的教材可在浏览器内生成并保存证书，作为作业提交。",
      learning:'学习内容', game:'玩法', stage:'推荐学习阶段', languages:'教材支持的语言', devices:'支持设备', duration:'预计用时', classroom:'课堂活动建议', certificate:'奖状与证书', nameInput:'姓名输入', version:'版本', history:'更新记录', variants:'版本变体',
      unknown:'尚未确认', yes:'有', no:'无', langJa:'日语', langEn:'英语', langZh:'简体中文', reference:'来源'
    }
  };
  const grades = ['e12','j1','j2','j3','high'];
  const feedbackUrl = 'https://tally.so/r/BEGdr4';
  const socialUrls = {youtube:'https://www.youtube.com/channel/UCTXigk7oYFIVi2uEUPpn5LQ',x:'https://x.com/manaty_sensei'};
  const languageLabels = {ja:'langJa',en:'langEn',zh:'langZh'};
  const pageSize = 12;
  const state = {
    lang:'ja', status:'loading', apps:[], units:new Map(), purposes:new Map(),
    favorites:new Set(), recent:[], visible:pageSize
  };
  const recentKey = 'manaty-lab-recent';
  const recentLimit = 5;
  const filterIds = ['grade','unit','purpose','sort','searchInput','onlyFavorites','onlyPublished','resetFilters'];
  const shareMessages = {"ja":{"shareTitle":"共有する","sharePortal":"ポータルを共有","shareApp":"{name}を共有","shareUrl":"共有URL","shareCopy":"URLをコピー","shareSave":"QR画像を保存","shareHint":"QRコードを読み取ると直接開けます。","shareCopied":"URLをコピーしました。","shareManual":"URLを選択しました。手動でコピーしてください。","shareQRFailed":"QRコードを生成できませんでした。URLはコピーできます。","shareQRAlt":"共有用QRコード"},"en":{"shareTitle":"Share","sharePortal":"Share portal","shareApp":"Share {name}","shareUrl":"Share URL","shareCopy":"Copy URL","shareSave":"Save QR image","shareHint":"Scan the QR code to open the resource directly.","shareCopied":"URL copied.","shareManual":"URL selected. Please copy it manually.","shareQRFailed":"Could not create a QR code. You can still copy the URL.","shareQRAlt":"QR code for sharing"},"zh":{"shareTitle":"分享","sharePortal":"分享门户","shareApp":"分享 {name}","shareUrl":"分享链接","shareCopy":"复制链接","shareSave":"保存二维码","shareHint":"扫描二维码即可直接打开。","shareCopied":"链接已复制。","shareManual":"已选中链接，请手动复制。","shareQRFailed":"无法生成二维码，仍可复制链接。","shareQRAlt":"分享二维码"}};
  const detailMessages = {"ja":{"portalBeta":"β版","portalOngoing":"日々、教材の改善・開発を続けています。","portalBetaNote":"MANATY LABは継続改善中のプロジェクトです。公開済みの教材も、内容や使い方が更新されることがあります。","detailLearning":"学べること","detailGame":"教材の内容・使い方","detailClassroom":"授業での活用例","detailStage":"学習ステージ・構成","detailInfo":"教材情報","detailRecommended":"おすすめ · 公開中","detailBeta":"β版 · 試用公開中","detailDev":"開発中 · 公開前","detailRecommendedNote":"比較的作り込みが進んだ教材です。公開後も改善・検証を続けています。","detailBetaNote":"試用公開中です。今後、内容・操作方法が変わることがあります。","detailDevNote":"現在、開発・検証中です。まだ教材を開くことはできません。","detailShare":"共有・QRコード","detailVersion":"バージョン","detailGrades":"対象学年","detailUnits":"単元","detailFeedbackNote":"気づいたことがあれば、改善要望をお寄せください。"},"en":{"portalBeta":"BETA","portalOngoing":"New resources and improvements, ongoing.","portalBetaNote":"MANATY LAB is continually evolving. Published resources may also be updated.","detailLearning":"What you can learn","detailGame":"Activities & how to use","detailClassroom":"Classroom ideas","detailStage":"Learning stages & structure","detailInfo":"Resource information","detailRecommended":"Recommended · Published","detailBeta":"Beta · Available to try","detailDev":"In development · Not yet available","detailRecommendedNote":"A more developed resource. Improvement and testing continue after release.","detailBetaNote":"Available for trial use. Content and controls may change.","detailDevNote":"Currently in development and testing; not available to launch yet.","detailShare":"Share / QR code","detailVersion":"Version","detailGrades":"Grade level","detailUnits":"Topics","detailFeedbackNote":"Share your suggestions to help improve this resource."},"zh":{"portalBeta":"β 测试版","portalOngoing":"持续开发与改进教材。","portalBetaNote":"MANATY LAB 正在持续改进。已发布的教材也可能更新。","detailLearning":"学习目标","detailGame":"教材内容与使用方法","detailClassroom":"课堂应用示例","detailStage":"学习关卡与结构","detailInfo":"教材信息","detailRecommended":"推荐 · 已发布","detailBeta":"β 测试版 · 可试用","detailDev":"开发中 · 尚未发布","detailRecommendedNote":"开发较成熟的教材。发布后仍持续改进和验证。","detailBetaNote":"开放试用，内容和操作方式可能更新。","detailDevNote":"正在开发和验证，暂不可启动。","detailShare":"分享 / 二维码","detailVersion":"版本","detailGrades":"适用年级","detailUnits":"单元","detailFeedbackNote":"欢迎提出建议，帮助我们改进教材。"}};
  const clarityMessages = {"ja":{"privacyLearning":"学習データ・認定証","privacyRecent":"最近使った教材","privacyFeedback":"ご意見フォーム","privacyAnalyticsPurpose":"集計する内容","privacyAnalyticsMethod":"集計の仕組み","privacyAnalyticsLimits":"集計しない情報","privacyAnalyticsA":"教材の改善・開発のため、Google Search Consoleの検索統計とGoatCounterのポータル訪問数・教材起動クリック数を集計します。","privacyAnalyticsB":"GoatCounterはCookieによる追跡を行いません。重複訪問の判定にIPアドレスとブラウザー情報を一時的に処理します。","privacyAnalyticsC":"氏名・学校名・解答内容・成績・保存された閲覧履歴はアクセス集計に送信しません。広告目的の追跡は行いません。","privacyAnalyticsLink":"GoatCounterのプライバシー説明","catalogEnd":"教材一覧はここまで","videoGuide":"動画・SNS","tierRecommendedDesc":"授業・自学自習におすすめの、比較的作り込みが進んだ公開教材。","tierBetaDesc":"試用公開中の教材。使いながら改善・検証を続けています。","tierDevelopmentDesc":"開発・品質検証中の教材。現在は起動できません。"},"en":{"privacyLearning":"Learning data & certificates","privacyRecent":"Recently used resources","privacyFeedback":"Feedback form","privacyAnalyticsPurpose":"What we measure","privacyAnalyticsMethod":"How measurement works","privacyAnalyticsLimits":"What we do not collect","privacyAnalyticsA":"To improve resources, we use Google Search Console search statistics and GoatCounter aggregate portal visits and resource launch clicks.","privacyAnalyticsB":"GoatCounter does not use tracking cookies. It temporarily processes IP addresses and browser information to deduplicate visits.","privacyAnalyticsC":"Names, school names, answers, grades and locally saved browsing history are not sent as analytics data. We do not track for advertising.","privacyAnalyticsLink":"GoatCounter privacy information","catalogEnd":"End of resource catalog","videoGuide":"Videos & social media","tierRecommendedDesc":"Our more developed published resources for teaching and independent study.","tierBetaDesc":"Resources available for trial use; improvement and testing continue.","tierDevelopmentDesc":"Resources in development and testing; not yet available to launch."},"zh":{"privacyLearning":"学习数据与证书","privacyRecent":"最近使用的教材","privacyFeedback":"意见反馈表单","privacyAnalyticsPurpose":"统计内容","privacyAnalyticsMethod":"统计方式","privacyAnalyticsLimits":"不收集的信息","privacyAnalyticsA":"为改进和开发教材，我们使用 Google Search Console 搜索统计及 GoatCounter 汇总的门户访问次数和教材启动点击次数。","privacyAnalyticsB":"GoatCounter 不使用跟踪 Cookie，会暂时处理 IP 地址和浏览器信息以识别重复访问。","privacyAnalyticsC":"访问统计不会发送姓名、学校名称、答题内容、成绩或本地保存的浏览记录。不进行广告跟踪。","privacyAnalyticsLink":"GoatCounter 隐私说明","catalogEnd":"教材目录到此结束","videoGuide":"视频与社交媒体","tierRecommendedDesc":"开发较成熟、适合课堂教学与自主学习的已发布教材。","tierBetaDesc":"开放试用的教材，持续改进与验证。","tierDevelopmentDesc":"正在开发与质量验证的教材，暂不可启动。"}};
  const qualityMessages = {"ja":{"showDevelopment":"開発中の教材を見る","hideDevelopment":"開発中の教材を閉じる","resourceLanguages":"教材言語"},"en":{"showDevelopment":"Show resources in development","hideDevelopment":"Hide resources in development","resourceLanguages":"Resource languages"},"zh":{"showDevelopment":"查看开发中的教材","hideDevelopment":"收起开发中的教材","resourceLanguages":"教材语言"}};
  function text(key, values = {}) {
    return (qualityMessages[state.lang][key] ?? clarityMessages[state.lang][key] ?? detailMessages[state.lang][key] ?? shareMessages[state.lang][key] ?? messages[state.lang][key] ?? phrases[state.lang][key] ?? key)
      .replace(/\{(\w+)\}/g, (_, key) => values[key] ?? '');
  }
  function esc(value) {
    const entities = {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'};
    return String(value ?? '').replace(/[&<>"']/g, character => entities[character]);
  }
  function local(value) { return value?.[state.lang] ?? value?.ja ?? ''; }
  function gradeLabel(grade) { return text(grade === 'high' ? 'gradeHigh' : 'grade' + grade.toUpperCase()); }
  function normalize(value) { return value.normalize('NFKC').replace(/一次(?=方程式|関数)/g,'1次').replace(/二次(?=方程式|関数)/g,'2次').toLowerCase().trim(); }
  function safeUrl(value) {
    try { const url = new URL(value); return url.protocol === 'https:' ? url.href : ''; }
    catch { return ''; }
  }
  function dateLabel(value) {
    return new Intl.DateTimeFormat(document.documentElement.lang, {dateStyle:'medium', timeZone:'UTC'}).format(new Date(value + 'T00:00:00Z'));
  }
  function appLink(url, label, className = '', accessibleLabel = '', launchId = '') {
    const href = safeUrl(url);
    return href ? `<a class="${className}" href="${esc(href)}" target="_blank" rel="noopener noreferrer"${accessibleLabel ? ` aria-label="${esc(accessibleLabel)}"` : ''}${launchId ? ` data-launch-id="${esc(launchId)}"` : ''}>${esc(label)}</a>` : '';
  }
  function shareButton(app) {
    return `<button type="button" class="share-icon" data-share-app="${esc(app.id)}" aria-label="${esc(text('shareApp',{name:app.title}))}" title="${esc(text('shareApp',{name:app.title}))}"><svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 16V3m-5 5 5-5 5 5M5 13v7h14v-7"/></svg></button>`;
  }
  const portalShareURL = 'https://manaty-bit.github.io/math-app-portal/';
  function openShare(url, name) {
    const href=safeUrl(url);
    if(!href)return;
    $('shareName').textContent=name;
    $('shareURL').value=href;
    $('shareQR').replaceChildren();
    $('shareStatus').textContent='';
    const save=$('shareSave');
    save.removeAttribute('href');
    save.hidden=true;
    try {
      const matrix=window.QRCode.getMatrix(href);
      const size=matrix.length, scale=Math.max(6,Math.floor(720/(size+8)));
      const canvas=document.createElement('canvas');
      canvas.width=canvas.height=(size+8)*scale;
      const ctx=canvas.getContext('2d');
      if(!ctx)throw Error('Canvas unavailable');
      ctx.fillStyle='#ffffff';ctx.fillRect(0,0,canvas.width,canvas.height);
      ctx.fillStyle='#000000';
      matrix.forEach((row,y)=>row.forEach((dark,x)=>{if(dark)ctx.fillRect((x+4)*scale,(y+4)*scale,scale,scale);}));
      const png=canvas.toDataURL('image/png');
      const img=document.createElement('img');
      img.src=png;img.alt=text('shareQRAlt');img.width=canvas.width;img.height=canvas.height;
      $('shareQR').appendChild(img);
      save.href=png;
      save.download=(name.toLowerCase().replace(/[^a-z0-9_-]+/g,'-').replace(/^-+|-+$/g,'')||'manaty-lab')+'-qr.png';
      save.hidden=false;
    } catch { $('shareStatus').textContent=text('shareQRFailed'); }
    if(!$('shareDialog').open)$('shareDialog').showModal();
  }
  async function copyShareURL() {
    const field=$('shareURL');
    try {
      if(!navigator.clipboard?.writeText)throw Error('Clipboard unavailable');
      await navigator.clipboard.writeText(field.value);
      $('shareStatus').textContent=text('shareCopied');
    } catch {
      field.focus();field.select();field.setSelectionRange(0,field.value.length);
      let copied=false;
      try {copied=document.execCommand('copy');} catch {}
      $('shareStatus').textContent=text(copied?'shareCopied':'shareManual');
    }
  }
  function languageList(app) {
    return app.languages.map(code => text(languageLabels[code])).join(' / ') || text('unknown');
  }
  function renderTranslations() {
    document.documentElement.lang = state.lang === 'zh' ? 'zh-CN' : state.lang;
    document.querySelectorAll('[data-i18n]').forEach(el => el.textContent = text(el.dataset.i18n));
    document.querySelectorAll('[data-i18n-html]').forEach(el => el.innerHTML = text(el.dataset.i18nHtml));
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => el.placeholder = text(el.dataset.i18nPlaceholder));
    document.querySelectorAll('[data-label]').forEach(el => el.setAttribute('aria-label', text(el.dataset.label)));
    document.querySelectorAll('[data-lang]').forEach(el => el.setAttribute('aria-pressed', String(el.dataset.lang === state.lang)));
    for (const [key,value] of Object.entries(socialUrls)) {
      const href = safeUrl(value);
      $(key + 'Tag').hidden = Boolean(href);
      const link = $(key + 'Link');
      link.hidden = !href;
      if (href) link.href = href;
    }

  }
  function replaceOptions(select, options) {
    const previous = select.value;
    select.replaceChildren(...options);
    if (Array.from(select.options).some(option => option.value === previous)) select.value = previous;
  }
  function renderFilters() {
    replaceOptions($('grade'), [new Option(text('filterAll'),''), ...grades.map(grade => new Option(gradeLabel(grade), grade))]);
    const selectedGrade = $('grade').value;
    document.querySelectorAll('[data-quick-grade]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.quickGrade === selectedGrade)));
    const groups = grades.filter(grade => !selectedGrade || selectedGrade === grade).map(grade => {
      const group = document.createElement('optgroup');
      group.label = gradeLabel(grade);
      for (const unit of state.units.values()) {
        if (unit.grade === grade) group.append(new Option(local(unit.label), unit.id));
      }
      return group;
    });
    replaceOptions($('unit'), [new Option(text('filterAll'),''), ...groups]);
    replaceOptions($('purpose'), [new Option(text('filterAll'),''), ...Array.from(state.purposes.values(), p => new Option(local(p.label), p.id))]);
    replaceOptions($('sort'), ['recommended','newest'].map(key => new Option(text(key), key)));
  }
  // Approved beta library illustrations. Individual silhouettes, shared 16:9 canvas.
  function libraryThumbnail(app) {
    const designs = {
      "pythagoras-lab": ["#D8ECDD", '<g transform="matrix(.8 -.6 .6 .8 -13.2 91.4)" stroke="#182E39" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round"><path d="M70 47H100V77H70Z" fill="#9FD5F2"/><path d="M100 77H140V117H100Z" fill="#80CFB4"/><path d="M100 47L140 77L170 37L130 7Z" fill="#FFD773"/><g fill="none" stroke-width="1.5" stroke-opacity=".42"><path d="M80 47V77M90 47V77M70 57H100M70 67H100M110 77V117M120 77V117M130 77V117M100 87H140M100 97H140M100 107H140"/><path transform="matrix(.8 .6 .6 -.8 100 47)" d="M10 0V50M20 0V50M30 0V50M40 0V50M0 10H50M0 20H50M0 30H50M0 40H50"/></g><path d="M100 47L140 77H100Z" fill="#FFFAF0"/><path d="M100 69H108V77" stroke-width="2.3" fill="none"/></g>'],
      "diff-drill": ["#FFE5B9", '<g transform="translate(42 32) scale(.79)" stroke="#182E39" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="M33 14V100H187" fill="none"/><path d="M39 94Q100 95 137 14" fill="none"/><path d="M55 111L155 18" stroke="#B74B37"/><circle cx="99" cy="70" r="8" fill="#FFE28A"/></g>'],
      "integral-drill": ["#CFEAFB", '<g transform="translate(42 32) scale(.79)" stroke="#182E39" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="M33 14V100H187" fill="none"/><path d="M65 99V69.61Q115 8.39 165 69.61V99Z" fill="#77CDB4"/><path d="M85 50V99M105 40V99M125 40V99M145 50V99" stroke-width="3"/><path d="M45 99Q115 -21 185 99" fill="none"/></g>'],
      "calc-duo": ["#E6DDFF", '<g transform="translate(42 32) scale(.79)" stroke="#182E39" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="M33 14V100H187" fill="none"/><g transform="translate(19 17) scale(.72)"><path d="M39 94Q100 95 137 14" fill="none"/><path d="M55 111L155 18" stroke="#B74B37"/><circle cx="99" cy="70" r="8" fill="#FFE28A"/></g><path d="M135 86C177 110 144 1 188 25" stroke-width="9" fill="none"/></g>'],
      "calc-paper": ["#D2EDE7", '<g transform="translate(21 39) scale(.84)" stroke="#182E39" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"><path fill="#FFF9EB" d="M64 35V3h105v32"/><rect x="35" y="29" width="164" height="62" rx="14" fill="#88ACDC"/><circle cx="178" cy="46" r="4" fill="#FFCF66" stroke-width="3"/><path d="M54 62h126"/><path fill="#FFFBF2" d="M71 62h92l9 47H62Z"/><path d="M85 78h37m-40 15h63" stroke-width="4"/></g>'],
      "poly-calc": ["#FFE6A3", '<g transform="translate(21 39) scale(.84)" stroke="#182E39" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"><rect x="51" y="40" width="57" height="61" rx="12" fill="#FFFEF9"/><rect x="144" y="40" width="57" height="61" rx="12" fill="#C8EBE0"/><path d="M116 70h20m-10 -10v20"/><g stroke="none" fill="#182E39" text-anchor="middle" font-size="37" font-weight="600"><text x="79" y="83">3<tspan font-style="italic">x</tspan></text><text x="172" y="83">2<tspan font-style="italic">x</tspan></text></g></g>'],
      "letter-calc": ["#E7D9EF", '<g transform="translate(23 20) scale(.79)" stroke="#182E39" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"><rect x="47" y="28" width="130" height="82" rx="14" fill="#FFFAF0"/><rect x="142" y="14" width="47" height="46" rx="11" fill="#D8ECDD"/><g stroke="none" fill="#182E39" text-anchor="middle" font-weight="600"><text x="85" y="88" font-size="54">3</text><text x="122" y="88" font-size="54" font-style="italic">x</text><text x="165.5" y="48" font-size="31">2</text></g></g>'],
      "number-calc": ["#DAE8F3", '<g stroke="#182E39" stroke-linecap="round" stroke-linejoin="round" stroke-width="5"><rect x="56" y="18" width="128" height="99" rx="15" fill="#FFFAF0"/><path d="M75 68H165"/><g stroke-width="3"><rect x="79" y="28" width="34" height="31" rx="8" fill="#D8ECDD"/><rect x="127" y="28" width="34" height="31" rx="8" fill="#F9E6BB"/><rect x="103" y="77" width="34" height="31" rx="8" fill="#F9E6BB"/></g><g fill="#182E39" stroke="none" font-size="24" text-anchor="middle"><text x="96" y="52">2</text><text x="144" y="52">3</text><text x="120" y="101">3</text></g><path d="M129 57L159 29M105 106L135 78" stroke="#B8667C" stroke-width="3"/></g>'],
      "inequality-lab": [
        "#C6E6F4",
        '<g stroke="#182E39" stroke-linejoin="round" stroke-linecap="round"><rect x="35" y="40" width="170" height="77" rx="15" fill="#FFF8E8" stroke-width="5"/><path d="M58 96H183M84 90V102M112 90V102M140 90V102M168 90V102" stroke-width="4"/><path d="M112 74H171M161 64L171 74L161 84" fill="none" stroke-width="8"/><path d="M112 86V91" stroke-width="2.5" stroke-dasharray="2 4"/><circle cx="112" cy="74" r="11" fill="#FFF8E8" stroke-width="5"/></g>'
      ],
      "root-lab": ["#E7D9EF","<rect x=\"25\" y=\"22\" width=\"190\" height=\"91\" rx=\"9\" fill=\"#FCF6E9\" stroke=\"#182E39\" stroke-width=\"2.7\"/><g fill=\"none\" stroke=\"#182E39\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M41 69l7-4 7 16 11-32h43\"/><path d=\"M75 60l5-5v24M89 61q0-6 6-6t6 6q0 5-6 9l-6 9h13\"/><path d=\"M118 63h16m-16 10h16\"/></g><g fill=\"none\" stroke=\"#21695C\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M144 61q0-6 6-6t6 6q0 5-6 9l-6 9h13\"/><path d=\"M163 69l6-4 7 16 11-32h20\"/><path d=\"M191 57q9-5 11 1t-6 10q8 0 7 6t-12 4\"/></g><path d=\"M43 94H105M145 94H204\" stroke=\"#76558E\" stroke-width=\"2\" stroke-linecap=\"round\"/>"],
      "math-history": ["#F5E4C2","<rect x=\"24\" y=\"14\" width=\"192\" height=\"107\" rx=\"7\" fill=\"#FCF6E9\" stroke=\"#182E39\" stroke-width=\"2.5\"/><path d=\"M46 99H194\" fill=\"none\" stroke=\"#182E39\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><circle cx=\"51\" cy=\"99\" r=\"4\" fill=\"#B98637\" stroke=\"#B98637\" stroke-width=\"1\"/><circle cx=\"120\" cy=\"99\" r=\"4\" fill=\"#B98637\" stroke=\"#B98637\" stroke-width=\"1\"/><circle cx=\"189\" cy=\"99\" r=\"4\" fill=\"#B98637\" stroke=\"#B98637\" stroke-width=\"1\"/><path d=\"M34 80L51 40L68 80Z\" fill=\"#F2D698\" stroke=\"#B98637\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M92 80V46H148V80M91 46L120 26L149 46M86 82H154M105 49V78M120 49V78M135 49V78\" fill=\"none\" stroke=\"#21695C\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><text x=\"189\" y=\"79\" text-anchor=\"middle\" font-family=\"Arial Rounded MT Bold, Hiragino Maru Gothic ProN, Nunito, Trebuchet MS, Yu Gothic, system-ui, sans-serif\" font-size=\"52\" font-weight=\"600\" fill=\"#427b9c\">∫</text>"],
      "math-discovery": ["#E2EFE5","<rect x=\"22\" y=\"12\" width=\"196\" height=\"111\" rx=\"7\" fill=\"#FCF6E9\" stroke=\"#182E39\" stroke-width=\"2.5\"/><rect x=\"38\" y=\"30\" width=\"11\" height=\"11\" rx=\"1\" fill=\"#76B7A0\" stroke=\"#21695C\" stroke-width=\"1.2\"/><rect x=\"51\" y=\"30\" width=\"11\" height=\"11\" rx=\"1\" fill=\"#F2D698\" stroke=\"#B98637\" stroke-width=\"1.2\"/><rect x=\"64\" y=\"30\" width=\"11\" height=\"11\" rx=\"1\" fill=\"#F2D698\" stroke=\"#B98637\" stroke-width=\"1.2\"/><rect x=\"77\" y=\"30\" width=\"11\" height=\"11\" rx=\"1\" fill=\"#F2D698\" stroke=\"#B98637\" stroke-width=\"1.2\"/><rect x=\"90\" y=\"30\" width=\"11\" height=\"11\" rx=\"1\" fill=\"#F2D698\" stroke=\"#B98637\" stroke-width=\"1.2\"/><rect x=\"103\" y=\"30\" width=\"11\" height=\"11\" rx=\"1\" fill=\"#F2D698\" stroke=\"#B98637\" stroke-width=\"1.2\"/><rect x=\"38\" y=\"43\" width=\"11\" height=\"11\" rx=\"1\" fill=\"#76B7A0\" stroke=\"#21695C\" stroke-width=\"1.2\"/><rect x=\"51\" y=\"43\" width=\"11\" height=\"11\" rx=\"1\" fill=\"#76B7A0\" stroke=\"#21695C\" stroke-width=\"1.2\"/><rect x=\"64\" y=\"43\" width=\"11\" height=\"11\" rx=\"1\" fill=\"#F2D698\" stroke=\"#B98637\" stroke-width=\"1.2\"/><rect x=\"77\" y=\"43\" width=\"11\" height=\"11\" rx=\"1\" fill=\"#F2D698\" stroke=\"#B98637\" stroke-width=\"1.2\"/><rect x=\"90\" y=\"43\" width=\"11\" height=\"11\" rx=\"1\" fill=\"#F2D698\" stroke=\"#B98637\" stroke-width=\"1.2\"/><rect x=\"103\" y=\"43\" width=\"11\" height=\"11\" rx=\"1\" fill=\"#F2D698\" stroke=\"#B98637\" stroke-width=\"1.2\"/><rect x=\"38\" y=\"56\" width=\"11\" height=\"11\" rx=\"1\" fill=\"#76B7A0\" stroke=\"#21695C\" stroke-width=\"1.2\"/><rect x=\"51\" y=\"56\" width=\"11\" height=\"11\" rx=\"1\" fill=\"#76B7A0\" stroke=\"#21695C\" stroke-width=\"1.2\"/><rect x=\"64\" y=\"56\" width=\"11\" height=\"11\" rx=\"1\" fill=\"#76B7A0\" stroke=\"#21695C\" stroke-width=\"1.2\"/><rect x=\"77\" y=\"56\" width=\"11\" height=\"11\" rx=\"1\" fill=\"#F2D698\" stroke=\"#B98637\" stroke-width=\"1.2\"/><rect x=\"90\" y=\"56\" width=\"11\" height=\"11\" rx=\"1\" fill=\"#F2D698\" stroke=\"#B98637\" stroke-width=\"1.2\"/><rect x=\"103\" y=\"56\" width=\"11\" height=\"11\" rx=\"1\" fill=\"#F2D698\" stroke=\"#B98637\" stroke-width=\"1.2\"/><rect x=\"38\" y=\"69\" width=\"11\" height=\"11\" rx=\"1\" fill=\"#76B7A0\" stroke=\"#21695C\" stroke-width=\"1.2\"/><rect x=\"51\" y=\"69\" width=\"11\" height=\"11\" rx=\"1\" fill=\"#76B7A0\" stroke=\"#21695C\" stroke-width=\"1.2\"/><rect x=\"64\" y=\"69\" width=\"11\" height=\"11\" rx=\"1\" fill=\"#76B7A0\" stroke=\"#21695C\" stroke-width=\"1.2\"/><rect x=\"77\" y=\"69\" width=\"11\" height=\"11\" rx=\"1\" fill=\"#76B7A0\" stroke=\"#21695C\" stroke-width=\"1.2\"/><rect x=\"90\" y=\"69\" width=\"11\" height=\"11\" rx=\"1\" fill=\"#F2D698\" stroke=\"#B98637\" stroke-width=\"1.2\"/><rect x=\"103\" y=\"69\" width=\"11\" height=\"11\" rx=\"1\" fill=\"#F2D698\" stroke=\"#B98637\" stroke-width=\"1.2\"/><rect x=\"38\" y=\"82\" width=\"11\" height=\"11\" rx=\"1\" fill=\"#76B7A0\" stroke=\"#21695C\" stroke-width=\"1.2\"/><rect x=\"51\" y=\"82\" width=\"11\" height=\"11\" rx=\"1\" fill=\"#76B7A0\" stroke=\"#21695C\" stroke-width=\"1.2\"/><rect x=\"64\" y=\"82\" width=\"11\" height=\"11\" rx=\"1\" fill=\"#76B7A0\" stroke=\"#21695C\" stroke-width=\"1.2\"/><rect x=\"77\" y=\"82\" width=\"11\" height=\"11\" rx=\"1\" fill=\"#76B7A0\" stroke=\"#21695C\" stroke-width=\"1.2\"/><rect x=\"90\" y=\"82\" width=\"11\" height=\"11\" rx=\"1\" fill=\"#76B7A0\" stroke=\"#21695C\" stroke-width=\"1.2\"/><rect x=\"103\" y=\"82\" width=\"11\" height=\"11\" rx=\"1\" fill=\"#F2D698\" stroke=\"#B98637\" stroke-width=\"1.2\"/><text x=\"161\" y=\"47\" text-anchor=\"middle\" font-family=\"Arial Rounded MT Bold, Hiragino Maru Gothic ProN, Nunito, Trebuchet MS, Yu Gothic, system-ui, sans-serif\" font-size=\"18\" font-weight=\"600\" fill=\"#182E39\"><tspan font-style=\"italic\">n</tspan>(<tspan font-style=\"italic\">n</tspan> + 1)</text><path d=\"M119 53H204\" fill=\"none\" stroke=\"#182E39\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><text x=\"161\" y=\"74\" text-anchor=\"middle\" font-family=\"Arial Rounded MT Bold, Hiragino Maru Gothic ProN, Nunito, Trebuchet MS, Yu Gothic, system-ui, sans-serif\" font-size=\"22\" font-weight=\"600\" fill=\"#182E39\">2</text><text x=\"120\" y=\"115\" text-anchor=\"middle\" font-family=\"Arial Rounded MT Bold, Hiragino Maru Gothic ProN, Nunito, Trebuchet MS, Yu Gothic, system-ui, sans-serif\" font-size=\"19\" font-weight=\"600\" fill=\"#21695C\">1 + 2 + ⋯ + <tspan font-style=\"italic\">n</tspan></text>"],
      "vector-lab": ["#E7D9EF","<rect x=\"19\" y=\"11\" width=\"202\" height=\"113\" rx=\"7\" fill=\"#FCF6E9\" stroke=\"#182E39\" stroke-width=\"2.5\"/><path d=\"M56 101L155 101L188 35L89 35Z\" fill=\"#DCE8F3\" stroke=\"#427b9c\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"5 4\"/><path d=\"M56 101L155 101 M147.32727930146444 105.70418506037593L155 101L147.32727930146444 96.29581493962407\" fill=\"none\" stroke=\"#21695C\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M56 101L89 35 M89.77620601863678 43.966465536465975L89 35L81.36110395964515 39.75891450697016\" fill=\"none\" stroke=\"#427b9c\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M56 101L188 35 M183.24108549302986 42.63889604035485L188 35L179.03353446353404 34.223793981363215\" fill=\"none\" stroke=\"#B98637\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><circle cx=\"56\" cy=\"101\" r=\"4\" fill=\"#182E39\" stroke=\"#182E39\" stroke-width=\"1\"/><text x=\"109\" y=\"120\" font-family=\"Arial Rounded MT Bold, Hiragino Maru Gothic ProN, Nunito, Trebuchet MS, Yu Gothic, system-ui, sans-serif\" font-size=\"15\" font-weight=\"600\" fill=\"#21695C\" text-anchor=\"middle\" font-style=\"italic\">a</text><path d=\"M103 107H115M112 104L115 107L112 110\" stroke=\"#21695C\" stroke-width=\"1.4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"60\" y=\"64\" font-family=\"Arial Rounded MT Bold, Hiragino Maru Gothic ProN, Nunito, Trebuchet MS, Yu Gothic, system-ui, sans-serif\" font-size=\"15\" font-weight=\"600\" fill=\"#427b9c\" text-anchor=\"middle\" font-style=\"italic\">b</text><path d=\"M54 49H66M63 46L66 49L63 52\" stroke=\"#427b9c\" stroke-width=\"1.4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>"],
      "calc-studio": ["#DAE8F3","<rect x=\"17\" y=\"10\" width=\"206\" height=\"115\" rx=\"7\" fill=\"#FCF6E9\" stroke=\"#182E39\" stroke-width=\"2.5\"/><path d=\"M34 105H207M48 20V110\" fill=\"none\" stroke=\"#182E39\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M85 105V67.7Q115 100.1 145 89.3V105Z\" fill=\"#F2D698\"/><path d=\"M60 33.2Q130 150.8 200 33.2\" fill=\"none\" stroke=\"#21695C\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M145 104L210 26\" fill=\"none\" stroke=\"#B98637\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><circle cx=\"180\" cy=\"62\" r=\"4\" fill=\"#B98637\" stroke=\"#B98637\" stroke-width=\"1\"/><text x=\"67\" y=\"96\" text-anchor=\"middle\" font-family=\"Arial Rounded MT Bold, Hiragino Maru Gothic ProN, Nunito, Trebuchet MS, Yu Gothic, system-ui, sans-serif\" font-size=\"25\" font-weight=\"600\" fill=\"#21695C\">∫</text>"],
      "stat-lab": ["#D7E9DB","<rect x=\"17\" y=\"10\" width=\"206\" height=\"115\" rx=\"7\" fill=\"#FCF6E9\" stroke=\"#182E39\" stroke-width=\"2.5\"/><path d=\"M32 102H207\" fill=\"none\" stroke=\"#182E39\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M120 27C149 27 158 102 198 102H120Z\" fill=\"#F2D698\"/><path d=\"M42 102C82 102 91 27 120 27C149 27 158 102 198 102\" fill=\"none\" stroke=\"#21695C\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M120 27V102\" fill=\"none\" stroke=\"#B98637\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"5 4\"/><text x=\"120\" y=\"119\" text-anchor=\"middle\" font-family=\"Arial Rounded MT Bold, Hiragino Maru Gothic ProN, Nunito, Trebuchet MS, Yu Gothic, system-ui, sans-serif\" font-size=\"17\" font-weight=\"600\" fill=\"#B98637\" font-style=\"italic\">μ</text>"],
      "quad-lab": ["#F2CDD3","<rect x=\"24\" y=\"12\" width=\"192\" height=\"111\" rx=\"7\" fill=\"#FCF6E9\" stroke=\"#182E39\" stroke-width=\"2.5\"/><text x=\"120\" y=\"42\" text-anchor=\"middle\" font-family=\"Arial Rounded MT Bold, Hiragino Maru Gothic ProN, Nunito, Trebuchet MS, Yu Gothic, system-ui, sans-serif\" font-size=\"18\" font-weight=\"600\" fill=\"#182E39\"><tspan font-style=\"italic\">x</tspan><tspan baseline-shift=\"super\" font-size=\"65%\">2</tspan> − 5<tspan font-style=\"italic\">x</tspan> + 6 = 0</text><path d=\"M46 52H194\" fill=\"none\" stroke=\"#B8667C\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M120 56L120 71 M115.29581493962407 63.32727930146445L120 71L124.70418506037593 63.32727930146444\" fill=\"none\" stroke=\"#B8667C\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><text x=\"120\" y=\"94\" text-anchor=\"middle\" font-family=\"Arial Rounded MT Bold, Hiragino Maru Gothic ProN, Nunito, Trebuchet MS, Yu Gothic, system-ui, sans-serif\" font-size=\"17\" font-weight=\"600\" fill=\"#21695C\">(<tspan font-style=\"italic\">x</tspan> − 2)(<tspan font-style=\"italic\">x</tspan> − 3) = 0</text><path d=\"M55 105H185\" fill=\"none\" stroke=\"#21695C\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />"],
      "angle-lab": ["#D8ECDD","<g fill=\"none\" stroke=\"#21695C\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M25 24H215 M25 112H215 M62 24L156.358 68L62 112\"/><path d=\"M30 68H156.358 M163.358 68H210\" stroke=\"#AD7950\" stroke-dasharray=\"5 5\"/><path d=\"M178 19l7 5-7 5 M178 107l7 5-7 5\"/><path d=\"M81 24A19 19 0 0 1 79.22 32.03 M79.22 103.97A19 19 0 0 1 81 112 M134.607 57.857A24 24 0 0 0 134.607 78.143\" stroke-width=\"2.4\"/></g><g font-family=\"Arial Rounded MT Bold, Hiragino Maru Gothic ProN, Nunito, Trebuchet MS, Yu Gothic, system-ui, sans-serif\" font-size=\"13.5\" fill=\"#21695C\" text-anchor=\"middle\"><text x=\"113\" y=\"39\">25°</text><text x=\"113\" y=\"108\">25°</text><text x=\"104\" y=\"61\" fill=\"#9B5B20\" font-style=\"italic\" font-size=\"17\">x</text></g>"],
      "proportion-quest": ["#E2F0E6","<rect x=\"14\" y=\"9\" width=\"212\" height=\"117\" rx=\"11\" fill=\"#fffaf0\"/><g stroke=\"#d5e4d9\" stroke-width=\"1\"><path d=\"M24 13V121\"/><path d=\"M48 13V121\"/><path d=\"M72 13V121\"/><path d=\"M96 13V121\"/><path d=\"M120 13V121\"/><path d=\"M144 13V121\"/><path d=\"M168 13V121\"/><path d=\"M192 13V121\"/><path d=\"M216 13V121\"/><path d=\"M17 18H223\"/><path d=\"M17 42H223\"/><path d=\"M17 66H223\"/><path d=\"M17 90H223\"/><path d=\"M17 114H223\"/></g><path d=\"M20 69H220M120 13V121\" stroke=\"#203b45\" stroke-width=\"2\"/><path d=\"M48 117L192 21\" stroke=\"#176b60\" stroke-width=\"4\" stroke-linecap=\"round\"/><path d=\"M110.00 117.00L108.50 110.74L107.00 105.92L105.50 102.10L104.00 99.00L102.50 96.43L101.00 94.26L99.50 92.41L98.00 90.82L96.50 89.43L95.00 88.20L93.50 87.11L92.00 86.14L90.50 85.27L89.00 84.48L87.50 83.77L86.00 83.12L84.50 82.52L83.00 81.97L81.50 81.47L80.00 81.00L78.50 80.57L77.00 80.16L75.50 79.79L74.00 79.43L72.50 79.11L71.00 78.80L69.50 78.50L68.00 78.23L66.50 77.97L65.00 77.73L63.50 77.50L62.00 77.28L60.50 77.07L59.00 76.87L57.50 76.68L56.00 76.50L54.50 76.33L53.00 76.16L51.50 76.01L50.00 75.86L48.50 75.71L47.00 75.58L45.50 75.44L44.00 75.32L42.50 75.19L41.00 75.08L39.50 74.96L38.00 74.85L36.50 74.75L35.00 74.65L33.50 74.55L32.00 74.45L30.50 74.36L29.00 74.27L27.50 74.19L26.00 74.11L24.50 74.03L23.00 73.95L21.50 73.87L20.00 73.80 M130.00 21.00L131.50 27.26L133.00 32.08L134.50 35.90L136.00 39.00L137.50 41.57L139.00 43.74L140.50 45.59L142.00 47.18L143.50 48.57L145.00 49.80L146.50 50.89L148.00 51.86L149.50 52.73L151.00 53.52L152.50 54.23L154.00 54.88L155.50 55.48L157.00 56.03L158.50 56.53L160.00 57.00L161.50 57.43L163.00 57.84L164.50 58.21L166.00 58.57L167.50 58.89L169.00 59.20L170.50 59.50L172.00 59.77L173.50 60.03L175.00 60.27L176.50 60.50L178.00 60.72L179.50 60.93L181.00 61.13L182.50 61.32L184.00 61.50L185.50 61.67L187.00 61.84L188.50 61.99L190.00 62.14L191.50 62.29L193.00 62.42L194.50 62.56L196.00 62.68L197.50 62.81L199.00 62.92L200.50 63.04L202.00 63.15L203.50 63.25L205.00 63.35L206.50 63.45L208.00 63.55L209.50 63.64L211.00 63.73L212.50 63.81L214.00 63.89L215.50 63.97L217.00 64.05L218.50 64.13L220.00 64.20\" stroke=\"#b98637\" stroke-width=\"4\" fill=\"none\" stroke-linecap=\"round\"/><text x=\"188\" y=\"115\" fill=\"#203b45\" font-size=\"14\" font-family=\"Arial Rounded MT Bold, Hiragino Maru Gothic ProN, Nunito, Trebuchet MS, Yu Gothic, system-ui, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" font-style=\"italic\">x</text><text x=\"109\" y=\"26\" fill=\"#203b45\" font-size=\"14\" font-family=\"Arial Rounded MT Bold, Hiragino Maru Gothic ProN, Nunito, Trebuchet MS, Yu Gothic, system-ui, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" font-style=\"italic\">y</text><circle cx=\"150\" cy=\"49\" r=\"4\" fill=\"#176b60\"/>"],
      "proof-steps": ["#DAE8F3","<rect x=\"18\" y=\"10\" width=\"204\" height=\"115\" rx=\"9\" fill=\"#fffaf0\" stroke=\"#203b45\" stroke-width=\"2\"/><path d=\"M33 73L64 30L99 73Z M141 73L176 30L207 73Z\" stroke=\"#427b9c\" stroke-width=\"3.5\" fill=\"#cde5f1\" stroke-linejoin=\"round\"/><path d=\"M52.15 54.132L44.85 48.868 M195.15 48.868L187.85 54.132 M76.59 52.596L83.57 46.914 M79.43 56.086L86.41 50.404 M156.43 46.914L163.41 52.596 M153.59 50.404L160.57 56.086 M61.5 77.5L61.5 68.5 M66 77.5L66 68.5 M70.5 77.5L70.5 68.5 M169.5 77.5L169.5 68.5 M174 77.5L174 68.5 M178.5 77.5L178.5 68.5\" stroke=\"#427b9c\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><text x=\"120\" y=\"56\" fill=\"#427b9c\" font-size=\"26\" font-family=\"Arial Rounded MT Bold, Hiragino Maru Gothic ProN, Nunito, Trebuchet MS, Yu Gothic, system-ui, sans-serif\" font-weight=\"600\" text-anchor=\"middle\">≡</text><path d=\"M47 93H190 M47 106H152\" stroke=\"#aac7d9\" stroke-width=\"5\" stroke-linecap=\"round\"/><path d=\"M32 92l5 5 9 -12 M32 105l5 5 9 -12\" stroke=\"#176b60\" stroke-width=\"2.5\" fill=\"none\" stroke-linecap=\"round\"/>"],
      "function-combo": ["#F5E4C2","<g stroke=\"#203b45\" stroke-width=\"2\" fill=\"#fffaf0\"><rect x=\"14\" y=\"14\" width=\"66\" height=\"107\" rx=\"10\"/><rect x=\"87\" y=\"14\" width=\"66\" height=\"107\" rx=\"10\"/><rect x=\"160\" y=\"14\" width=\"66\" height=\"107\" rx=\"10\"/></g><g stroke=\"#b8c0b7\" stroke-width=\"1.5\"><path d=\"M22 66H72M47 30V102 M95 83H145M105 30V102 M168 83H218M178 30V102\"/></g><path d=\"M22 66Q34 34 47 66T72 66\" stroke=\"#775a98\" stroke-width=\"3.5\" fill=\"none\"/><path d=\"M96 79Q115 78 124 63T145 34\" stroke=\"#176b60\" stroke-width=\"3.5\" fill=\"none\"/><path d=\"M180 101Q184 74 195 63T218 52\" stroke=\"#b98637\" stroke-width=\"3.5\" fill=\"none\"/><text x=\"47\" y=\"114\" fill=\"#775a98\" font-size=\"14\" font-family=\"Arial Rounded MT Bold, Hiragino Maru Gothic ProN, Nunito, Trebuchet MS, Yu Gothic, system-ui, sans-serif\" font-weight=\"600\" text-anchor=\"middle\">sin</text><text x=\"120\" y=\"114\" fill=\"#176b60\" font-size=\"14\" font-family=\"Arial Rounded MT Bold, Hiragino Maru Gothic ProN, Nunito, Trebuchet MS, Yu Gothic, system-ui, sans-serif\" font-weight=\"600\" text-anchor=\"middle\">aˣ</text><text x=\"193\" y=\"114\" fill=\"#b98637\" font-size=\"14\" font-family=\"Arial Rounded MT Bold, Hiragino Maru Gothic ProN, Nunito, Trebuchet MS, Yu Gothic, system-ui, sans-serif\" font-weight=\"600\" text-anchor=\"middle\">log</text>"],
      "construct-lab": ["#D7E9DB","<rect x=\"13\" y=\"10\" width=\"214\" height=\"115\" rx=\"11\" fill=\"#fffaf0\"/><circle cx=\"86\" cy=\"69\" r=\"44\" stroke=\"#176b60\" stroke-width=\"2.8\" fill=\"none\" stroke-dasharray=\"5 3\"/><path d=\"M43 69H129M86 25V113\" stroke=\"#9abda8\" stroke-width=\"1.5\"/><path d=\"M86 69L130 69L108 31Z\" stroke=\"#176b60\" stroke-width=\"2.5\" fill=\"#deeee2\"/><path d=\"M163 26L131 101M163 26L192 101\" stroke=\"#203b45\" stroke-width=\"6\" stroke-linecap=\"round\"/><circle cx=\"163\" cy=\"26\" r=\"8\" fill=\"#d4ac70\" stroke=\"#203b45\" stroke-width=\"2\"/><path d=\"M130 101L128 109M192 101L195 110\" stroke=\"#203b45\" stroke-width=\"3\" stroke-linecap=\"round\"/><g transform=\"rotate(-12 181 111)\"><rect x=\"140\" y=\"105\" width=\"78\" height=\"13\" rx=\"3\" fill=\"#f2d698\" stroke=\"#b98637\" stroke-width=\"2\"/><path d=\"M150 106v6m12 -6v4m12 -4v6m12 -6v4m12 -4v6m12 -6v4\" stroke=\"#b98637\" stroke-width=\"1.5\"/></g>"],
      "sequence-lab": ["#E2EFE5","<path d=\"M22 105H218\" stroke=\"#203b45\" stroke-width=\"2.5\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"30\" y=\"99\" width=\"27\" height=\"6\" rx=\"3\" fill=\"#4e987d\" stroke=\"#176b60\" stroke-width=\"1.5\"/><text x=\"43.5\" y=\"92\" fill=\"#176b60\" font-size=\"15\" font-family=\"Arial Rounded MT Bold, Hiragino Maru Gothic ProN, Nunito, Trebuchet MS, Yu Gothic, system-ui, sans-serif\" font-weight=\"600\" text-anchor=\"middle\">1</text><text x=\"43.5\" y=\"122\" fill=\"#203b45\" font-size=\"13\" font-family=\"Arial Rounded MT Bold, Hiragino Maru Gothic ProN, Nunito, Trebuchet MS, Yu Gothic, system-ui, sans-serif\" font-weight=\"600\" text-anchor=\"middle\">1</text><rect x=\"69\" y=\"87\" width=\"27\" height=\"18\" rx=\"3\" fill=\"#8bbcb0\" stroke=\"#176b60\" stroke-width=\"1.5\"/><text x=\"82.5\" y=\"80\" fill=\"#176b60\" font-size=\"15\" font-family=\"Arial Rounded MT Bold, Hiragino Maru Gothic ProN, Nunito, Trebuchet MS, Yu Gothic, system-ui, sans-serif\" font-weight=\"600\" text-anchor=\"middle\">3</text><text x=\"82.5\" y=\"122\" fill=\"#203b45\" font-size=\"13\" font-family=\"Arial Rounded MT Bold, Hiragino Maru Gothic ProN, Nunito, Trebuchet MS, Yu Gothic, system-ui, sans-serif\" font-weight=\"600\" text-anchor=\"middle\">2</text><rect x=\"108\" y=\"75\" width=\"27\" height=\"30\" rx=\"3\" fill=\"#4e987d\" stroke=\"#176b60\" stroke-width=\"1.5\"/><text x=\"121.5\" y=\"68\" fill=\"#176b60\" font-size=\"15\" font-family=\"Arial Rounded MT Bold, Hiragino Maru Gothic ProN, Nunito, Trebuchet MS, Yu Gothic, system-ui, sans-serif\" font-weight=\"600\" text-anchor=\"middle\">5</text><text x=\"121.5\" y=\"122\" fill=\"#203b45\" font-size=\"13\" font-family=\"Arial Rounded MT Bold, Hiragino Maru Gothic ProN, Nunito, Trebuchet MS, Yu Gothic, system-ui, sans-serif\" font-weight=\"600\" text-anchor=\"middle\">3</text><rect x=\"147\" y=\"63\" width=\"27\" height=\"42\" rx=\"3\" fill=\"#8bbcb0\" stroke=\"#176b60\" stroke-width=\"1.5\"/><text x=\"160.5\" y=\"56\" fill=\"#176b60\" font-size=\"15\" font-family=\"Arial Rounded MT Bold, Hiragino Maru Gothic ProN, Nunito, Trebuchet MS, Yu Gothic, system-ui, sans-serif\" font-weight=\"600\" text-anchor=\"middle\">7</text><text x=\"160.5\" y=\"122\" fill=\"#203b45\" font-size=\"13\" font-family=\"Arial Rounded MT Bold, Hiragino Maru Gothic ProN, Nunito, Trebuchet MS, Yu Gothic, system-ui, sans-serif\" font-weight=\"600\" text-anchor=\"middle\">4</text><rect x=\"186\" y=\"51\" width=\"27\" height=\"54\" rx=\"3\" fill=\"#4e987d\" stroke=\"#176b60\" stroke-width=\"1.5\"/><text x=\"199.5\" y=\"44\" fill=\"#176b60\" font-size=\"15\" font-family=\"Arial Rounded MT Bold, Hiragino Maru Gothic ProN, Nunito, Trebuchet MS, Yu Gothic, system-ui, sans-serif\" font-weight=\"600\" text-anchor=\"middle\">9</text><text x=\"199.5\" y=\"122\" fill=\"#203b45\" font-size=\"13\" font-family=\"Arial Rounded MT Bold, Hiragino Maru Gothic ProN, Nunito, Trebuchet MS, Yu Gothic, system-ui, sans-serif\" font-weight=\"600\" text-anchor=\"middle\">5</text><text x=\"120\" y=\"25\" fill=\"#b98637\" font-size=\"17\" font-family=\"Arial Rounded MT Bold, Hiragino Maru Gothic ProN, Nunito, Trebuchet MS, Yu Gothic, system-ui, sans-serif\" font-weight=\"600\" text-anchor=\"middle\">+2</text><path d=\"M85 32H155M149 27L155 32L149 37\" stroke=\"#b98637\" stroke-width=\"2.7\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>"],
      "recursion-lab": ["#D9E7F4","<rect x=\"18\" y=\"46\" width=\"56\" height=\"42\" rx=\"8\" fill=\"#fffaf0\" stroke=\"#203b45\" stroke-width=\"2.5\"/><text x=\"46\" y=\"72\" fill=\"#427b9c\" font-size=\"23\" font-family=\"Arial Rounded MT Bold, Hiragino Maru Gothic ProN, Nunito, Trebuchet MS, Yu Gothic, system-ui, sans-serif\" font-weight=\"600\" text-anchor=\"middle\"><tspan font-style=\"italic\">a</tspan><tspan baseline-shift=\"sub\" font-size=\"65%\">1</tspan></text><rect x=\"92\" y=\"46\" width=\"56\" height=\"42\" rx=\"8\" fill=\"#fffaf0\" stroke=\"#203b45\" stroke-width=\"2.5\"/><text x=\"120\" y=\"72\" fill=\"#427b9c\" font-size=\"23\" font-family=\"Arial Rounded MT Bold, Hiragino Maru Gothic ProN, Nunito, Trebuchet MS, Yu Gothic, system-ui, sans-serif\" font-weight=\"600\" text-anchor=\"middle\"><tspan font-style=\"italic\">a</tspan><tspan baseline-shift=\"sub\" font-size=\"65%\">2</tspan></text><rect x=\"166\" y=\"46\" width=\"56\" height=\"42\" rx=\"8\" fill=\"#fffaf0\" stroke=\"#203b45\" stroke-width=\"2.5\"/><text x=\"194\" y=\"72\" fill=\"#427b9c\" font-size=\"23\" font-family=\"Arial Rounded MT Bold, Hiragino Maru Gothic ProN, Nunito, Trebuchet MS, Yu Gothic, system-ui, sans-serif\" font-weight=\"600\" text-anchor=\"middle\"><tspan font-style=\"italic\">a</tspan><tspan baseline-shift=\"sub\" font-size=\"65%\">3</tspan></text><path d=\"M46 46V30H120V43M114 37L120 43L126 37\" stroke=\"#427b9c\" stroke-width=\"3\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M120 88V105H194V91M188 97L194 91L200 97\" stroke=\"#427b9c\" stroke-width=\"3\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"83\" y=\"23\" fill=\"#b98637\" font-size=\"17\" font-family=\"Arial Rounded MT Bold, Hiragino Maru Gothic ProN, Nunito, Trebuchet MS, Yu Gothic, system-ui, sans-serif\" font-weight=\"600\" text-anchor=\"middle\">×2</text><text x=\"157\" y=\"124\" fill=\"#b98637\" font-size=\"17\" font-family=\"Arial Rounded MT Bold, Hiragino Maru Gothic ProN, Nunito, Trebuchet MS, Yu Gothic, system-ui, sans-serif\" font-weight=\"600\" text-anchor=\"middle\">×2</text>"],
      "probability-flow": ["#F7E8C7","<path d=\"M45 68L99 39M45 68L99 97M99 39L166 27M99 39L166 51M99 97L166 85M99 97L166 109\" stroke=\"#b98637\" stroke-width=\"3.2\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"45\" cy=\"68\" r=\"15\" fill=\"#fffaf0\" stroke=\"#203b45\" stroke-width=\"2\"/><text x=\"45\" y=\"74\" fill=\"#203b45\" font-size=\"17\" font-family=\"Arial Rounded MT Bold, Hiragino Maru Gothic ProN, Nunito, Trebuchet MS, Yu Gothic, system-ui, sans-serif\" font-weight=\"600\" text-anchor=\"middle\">1</text><circle cx=\"99\" cy=\"39\" r=\"10\" fill=\"#91c2a6\" stroke=\"#203b45\" stroke-width=\"2\"/><circle cx=\"99\" cy=\"97\" r=\"10\" fill=\"#fffaf0\" stroke=\"#203b45\" stroke-width=\"2\"/><circle cx=\"166\" cy=\"27\" r=\"9\" fill=\"#91c2a6\" stroke=\"#203b45\" stroke-width=\"2\"/><text x=\"190\" y=\"32\" fill=\"#203b45\" font-size=\"15\" font-family=\"Arial Rounded MT Bold, Hiragino Maru Gothic ProN, Nunito, Trebuchet MS, Yu Gothic, system-ui, sans-serif\" font-weight=\"600\" text-anchor=\"middle\">¼</text><circle cx=\"166\" cy=\"51\" r=\"9\" fill=\"#fffaf0\" stroke=\"#203b45\" stroke-width=\"2\"/><text x=\"190\" y=\"56\" fill=\"#203b45\" font-size=\"15\" font-family=\"Arial Rounded MT Bold, Hiragino Maru Gothic ProN, Nunito, Trebuchet MS, Yu Gothic, system-ui, sans-serif\" font-weight=\"600\" text-anchor=\"middle\">¼</text><circle cx=\"166\" cy=\"85\" r=\"9\" fill=\"#91c2a6\" stroke=\"#203b45\" stroke-width=\"2\"/><text x=\"190\" y=\"90\" fill=\"#203b45\" font-size=\"15\" font-family=\"Arial Rounded MT Bold, Hiragino Maru Gothic ProN, Nunito, Trebuchet MS, Yu Gothic, system-ui, sans-serif\" font-weight=\"600\" text-anchor=\"middle\">¼</text><circle cx=\"166\" cy=\"109\" r=\"9\" fill=\"#fffaf0\" stroke=\"#203b45\" stroke-width=\"2\"/><text x=\"190\" y=\"114\" fill=\"#203b45\" font-size=\"15\" font-family=\"Arial Rounded MT Bold, Hiragino Maru Gothic ProN, Nunito, Trebuchet MS, Yu Gothic, system-ui, sans-serif\" font-weight=\"600\" text-anchor=\"middle\">¼</text><text x=\"68\" y=\"43\" fill=\"#b98637\" font-size=\"15\" font-family=\"Arial Rounded MT Bold, Hiragino Maru Gothic ProN, Nunito, Trebuchet MS, Yu Gothic, system-ui, sans-serif\" font-weight=\"600\" text-anchor=\"middle\">½</text><text x=\"68\" y=\"103\" fill=\"#b98637\" font-size=\"15\" font-family=\"Arial Rounded MT Bold, Hiragino Maru Gothic ProN, Nunito, Trebuchet MS, Yu Gothic, system-ui, sans-serif\" font-weight=\"600\" text-anchor=\"middle\">½</text>"],
      "induction-lab": ["#E8DDF1","<path d=\"M23 109H217\" stroke=\"#775a98\" stroke-width=\"2.5\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><g transform=\"translate(48 108) rotate(24)\"><rect x=\"-22\" y=\"-60\" width=\"22\" height=\"60\" rx=\"4\" fill=\"#edc57d\" stroke=\"#775a98\" stroke-width=\"2.5\"/><text x=\"-11\" y=\"-34\" fill=\"#775a98\" font-size=\"16\" font-family=\"Arial Rounded MT Bold, Hiragino Maru Gothic ProN, Nunito, Trebuchet MS, Yu Gothic, system-ui, sans-serif\" font-weight=\"600\" text-anchor=\"middle\">1</text><circle cx=\"-11\" cy=\"-13\" r=\"3\" fill=\"#fffaf0\" stroke=\"#fffaf0\" stroke-width=\"0\"/></g><g transform=\"translate(83 108) rotate(12)\"><rect x=\"-22\" y=\"-60\" width=\"22\" height=\"60\" rx=\"4\" fill=\"#bda7d5\" stroke=\"#775a98\" stroke-width=\"2.5\"/><text x=\"-11\" y=\"-34\" fill=\"#775a98\" font-size=\"16\" font-family=\"Arial Rounded MT Bold, Hiragino Maru Gothic ProN, Nunito, Trebuchet MS, Yu Gothic, system-ui, sans-serif\" font-weight=\"600\" text-anchor=\"middle\">2</text><circle cx=\"-11\" cy=\"-13\" r=\"3\" fill=\"#fffaf0\" stroke=\"#fffaf0\" stroke-width=\"0\"/></g><g transform=\"translate(118 108) rotate(0)\"><rect x=\"-22\" y=\"-60\" width=\"22\" height=\"60\" rx=\"4\" fill=\"#bda7d5\" stroke=\"#775a98\" stroke-width=\"2.5\"/><text x=\"-11\" y=\"-34\" fill=\"#775a98\" font-size=\"16\" font-family=\"Arial Rounded MT Bold, Hiragino Maru Gothic ProN, Nunito, Trebuchet MS, Yu Gothic, system-ui, sans-serif\" font-weight=\"600\" text-anchor=\"middle\">3</text><circle cx=\"-11\" cy=\"-13\" r=\"3\" fill=\"#fffaf0\" stroke=\"#fffaf0\" stroke-width=\"0\"/></g><g transform=\"translate(153 108) rotate(0)\"><rect x=\"-22\" y=\"-60\" width=\"22\" height=\"60\" rx=\"4\" fill=\"#bda7d5\" stroke=\"#775a98\" stroke-width=\"2.5\"/><text x=\"-11\" y=\"-34\" fill=\"#775a98\" font-size=\"16\" font-family=\"Arial Rounded MT Bold, Hiragino Maru Gothic ProN, Nunito, Trebuchet MS, Yu Gothic, system-ui, sans-serif\" font-weight=\"600\" text-anchor=\"middle\">4</text><circle cx=\"-11\" cy=\"-13\" r=\"3\" fill=\"#fffaf0\" stroke=\"#fffaf0\" stroke-width=\"0\"/></g><g transform=\"translate(188 108) rotate(0)\"><rect x=\"-22\" y=\"-60\" width=\"22\" height=\"60\" rx=\"4\" fill=\"#bda7d5\" stroke=\"#775a98\" stroke-width=\"2.5\"/><text x=\"-11\" y=\"-34\" fill=\"#775a98\" font-size=\"16\" font-family=\"Arial Rounded MT Bold, Hiragino Maru Gothic ProN, Nunito, Trebuchet MS, Yu Gothic, system-ui, sans-serif\" font-weight=\"600\" text-anchor=\"middle\">5</text><circle cx=\"-11\" cy=\"-13\" r=\"3\" fill=\"#fffaf0\" stroke=\"#fffaf0\" stroke-width=\"0\"/></g><text x=\"120\" y=\"20\" fill=\"#775a98\" font-size=\"16\" font-family=\"Arial Rounded MT Bold, Hiragino Maru Gothic ProN, Nunito, Trebuchet MS, Yu Gothic, system-ui, sans-serif\" font-weight=\"600\" text-anchor=\"middle\"><tspan font-style=\"italic\">k</tspan> → <tspan font-style=\"italic\">k</tspan> + 1</text><path d=\"M57 31H183M177 26L183 31L177 36\" stroke=\"#775a98\" stroke-width=\"2.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"120\" y=\"125\" fill=\"#775a98\" font-size=\"14\" font-family=\"Arial Rounded MT Bold, Hiragino Maru Gothic ProN, Nunito, Trebuchet MS, Yu Gothic, system-ui, sans-serif\" font-weight=\"600\" text-anchor=\"middle\">1 → 2 → 3 → ⋯</text>"],
      "tashihiki-dash": ["#F9E6BB","<g fill=\"none\" stroke=\"#21695C\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M28 94H212M36 88v12M64 88v12M92 86v14M120 88v12M148 88v12M176 86v14M204 88v12\"/><path d=\"M64 76V64H148\" stroke=\"#D96A8C\"/><path d=\"m138 56 10 8-10 8\" stroke=\"#D96A8C\"/></g><g fill=\"#182E39\" font-family=\"Arial Rounded MT Bold, Hiragino Maru Gothic ProN, Nunito, Trebuchet MS, Yu Gothic, system-ui, sans-serif\" font-size=\"24\" font-weight=\"600\" text-anchor=\"middle\"><text x=\"120\" y=\"36\">7 + 3 = 10</text></g><g fill=\"#73C9B5\" stroke=\"#21695C\" stroke-width=\"1.5\"><circle cx=\"45\" cy=\"116\" r=\"7\"/><circle cx=\"64\" cy=\"116\" r=\"7\"/><circle cx=\"83\" cy=\"116\" r=\"7\"/><circle cx=\"102\" cy=\"116\" r=\"7\"/><circle cx=\"121\" cy=\"116\" r=\"7\"/><circle cx=\"140\" cy=\"116\" r=\"7\"/><circle cx=\"159\" cy=\"116\" r=\"7\"/></g><g fill=\"#F0A2B8\" stroke=\"#D96A8C\" stroke-width=\"1.5\"><circle cx=\"178\" cy=\"116\" r=\"7\"/><circle cx=\"197\" cy=\"116\" r=\"7\"/><circle cx=\"216\" cy=\"116\" r=\"7\"/></g>"],
      "proof-rush": [
        "#D8ECDD",
        "<ellipse cx=\"120\" cy=\"116\" rx=\"83\" ry=\"12\" fill=\"#A3CCB3\"/><path d=\"M70 113C65 68 90 48 119 48C148 48 174 72 169 113Z\" fill=\"#A47B60\" stroke=\"#182E39\" stroke-width=\"4\" stroke-linejoin=\"round\"/><ellipse cx=\"119\" cy=\"90\" rx=\"25\" ry=\"21\" fill=\"#E9C9A3\"/><g fill=\"#182E39\"><circle cx=\"101\" cy=\"76\" r=\"3.5\"/><circle cx=\"137\" cy=\"76\" r=\"3.5\"/><ellipse cx=\"119\" cy=\"86\" rx=\"6\" ry=\"4\"/></g><path d=\"M112 96Q119 103 126 96\" stroke=\"#182E39\" stroke-width=\"2.5\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M53 49L78 10L103 49Z M145 49L170 10L195 49Z\" fill=\"#FCF6E9\" stroke=\"#21695C\" stroke-width=\"4\" stroke-linejoin=\"round\"/><path d=\"M61 30L68 35M153 30L160 35\" stroke=\"#21695C\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><g><g transform=\"translate(115.41 17.52) scale(2.1481)\" fill=\"none\" stroke=\"#21695C\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M.5 2H7.5M.5 5H7.5M.5 8H7.5\" transform=\"translate(0 0)\"/></g></g>"
      ],
      "detective": [
        "#F3DFC0",
        "<path d=\"M143 88L181 122\" stroke=\"#182E39\" stroke-width=\"19\" stroke-linecap=\"round\"/><path d=\"M149 94L178 119\" stroke=\"#AD7950\" stroke-width=\"10\" stroke-linecap=\"round\"/><circle cx=\"105\" cy=\"54\" r=\"46\" fill=\"#FFF8E7\" stroke=\"#182E39\" stroke-width=\"7\"/><path d=\"M75 75L105 26L135 75Z\" stroke=\"#AD7950\" stroke-width=\"4\" fill=\"none\" stroke-linejoin=\"round\"/><g><g transform=\"translate(97.48 43.52) scale(2.1481)\" fill=\"none\" stroke=\"#182E39\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M.6 2.5Q.5 0 3.5 0T6.5 2.7Q6.5 4.4 4.2 5.5 3.5 6 3.5 7.3M3.5 10v.01\" transform=\"translate(0 0)\"/></g></g>"
      ],
      "proof-builder": [
        "#BFDDED",
        "<g stroke=\"#182E39\" stroke-width=\"3.5\" stroke-linejoin=\"round\"><rect x=\"44\" y=\"77\" width=\"74\" height=\"45\" rx=\"7\" fill=\"#FCF6E9\"/><rect x=\"122\" y=\"77\" width=\"74\" height=\"45\" rx=\"7\" fill=\"#FCF6E9\"/><rect x=\"65\" y=\"26\" width=\"110\" height=\"45\" rx=\"7\" fill=\"#578CB7\" transform=\"rotate(-7 120 48)\"/></g><g font-family=\"Arial Rounded MT Bold, Hiragino Maru Gothic ProN, Nunito, Trebuchet MS, Yu Gothic, system-ui, sans-serif\" font-weight=\"600\" text-anchor=\"middle\"><g transform=\"rotate(-7 120 48)\"><g transform=\"translate(92.87 38.48) scale(1.8519)\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M.5 2.4Q.5 0 3.5 0T6.5 2.6Q6.5 4.1 4.3 6L.7 10H6.5\" transform=\"translate(0 0)\"/><path d=\"M.8 10 2.2 3.2M1.6 6.3Q3.3 2.8 5 3.4T6 6.1L5.2 10\" transform=\"translate(8.1 0)\"/><path d=\"M.5 5H6.5\" transform=\"translate(16.2 0)\"/><path d=\"M.6 2.1 2.6 0V10\" transform=\"translate(24.299999999999997 0)\"/></g></g><g><g transform=\"translate(73.59 89.48) scale(1.8519)\" fill=\"none\" stroke=\"#182E39\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M.5 3H7.5M.5 7H7.5\" transform=\"translate(0 0)\"/></g></g><g><g transform=\"translate(149.22 86.56) scale(2.4444)\" fill=\"none\" stroke=\"#182E39\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4 1.7v.01M1.1 8v.01M6.9 8v.01\" transform=\"translate(0 0)\" stroke-width=\"2.8\"/></g></g></g>"
      ],
      "trig-bloom": ["#E7D9EF","<rect x=\"18\" y=\"12\" width=\"204\" height=\"111\" rx=\"10\" fill=\"#FCF6E9\" stroke=\"#76558E\" stroke-width=\"2\"/><circle cx=\"83\" cy=\"70\" r=\"43\" fill=\"#fffaf0\" stroke=\"#76558E\" stroke-width=\"3\"/><path d=\"M34 70H132M83 23V117\" stroke=\"#B4A0C3\" stroke-width=\"1.5\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M83 70H113.4056V39.5944Z\" stroke=\"#76558E\" stroke-width=\"1.5\" fill=\"#F4E5B8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M83 70H113.4056\" stroke=\"#21695C\" stroke-width=\"3.2\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M113.4056 70V39.5944\" stroke=\"#B98637\" stroke-width=\"3.2\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M83 70L113.4056 39.5944\" stroke=\"#76558E\" stroke-width=\"2.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M96 70A13 13 0 0 0 92.1924 60.8076\" stroke=\"#76558E\" stroke-width=\"1.7\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M106.4056 70V63H113.4056\" stroke=\"#76558E\" stroke-width=\"1.4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"113.4056\" cy=\"39.5944\" r=\"3.7\" fill=\"#76558E\"/><text x=\"104\" y=\"59\" font-family=\"Arial Rounded MT Bold, Hiragino Maru Gothic ProN, Nunito, Trebuchet MS, Yu Gothic, system-ui, sans-serif\" font-size=\"11\" font-weight=\"600\" fill=\"#76558E\" text-anchor=\"middle\" font-style=\"italic\">θ</text><text x=\"91\" y=\"45\" font-family=\"Arial Rounded MT Bold, Hiragino Maru Gothic ProN, Nunito, Trebuchet MS, Yu Gothic, system-ui, sans-serif\" font-size=\"11\" font-weight=\"600\" fill=\"#76558E\" text-anchor=\"middle\">1</text><path d=\"M139 50H150\" stroke=\"#B98637\" stroke-width=\"3.4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"155\" y=\"55\" font-family=\"Arial Rounded MT Bold, Hiragino Maru Gothic ProN, Nunito, Trebuchet MS, Yu Gothic, system-ui, sans-serif\" font-size=\"15\" font-weight=\"600\" fill=\"#8C6228\" text-anchor=\"start\">sin <tspan font-style=\"italic\">θ</tspan></text><path d=\"M139 82H150\" stroke=\"#21695C\" stroke-width=\"3.4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"155\" y=\"87\" font-family=\"Arial Rounded MT Bold, Hiragino Maru Gothic ProN, Nunito, Trebuchet MS, Yu Gothic, system-ui, sans-serif\" font-size=\"15\" font-weight=\"600\" fill=\"#21695C\" text-anchor=\"start\">cos <tspan font-style=\"italic\">θ</tspan></text>"],
      "log-lab": [
        "#203E50",
        "<path d=\"M28 86H211M65 12V122\" stroke=\"#9CB3BC\" stroke-width=\"2\" stroke-linecap=\"round\"/><polyline points=\"68.24,123.11 69.39,116.53 70.54,111.48 71.70,107.40 72.85,103.96 74.00,101.00 75.15,98.39 76.30,96.07 77.46,93.97 78.61,92.05 79.76,90.29 80.91,88.67 82.06,87.16 83.22,85.74 84.37,84.41 85.52,83.16 86.67,81.98 87.82,80.86 88.98,79.80 90.13,78.78 91.28,77.81 92.43,76.88 93.58,75.99 94.74,75.14 95.89,74.31 97.04,73.52 98.19,72.76 99.34,72.02 100.50,71.31 101.65,70.61 102.80,69.94 103.95,69.29 105.10,68.66 106.26,68.05 107.41,67.45 108.56,66.87 109.71,66.31 110.86,65.76 112.02,65.22 113.17,64.70 114.32,64.19 115.47,63.69 116.62,63.20 117.78,62.72 118.93,62.25 120.08,61.80 121.23,61.35 122.38,60.91 123.54,60.48 124.69,60.06 125.84,59.64 126.99,59.24 128.14,58.84 129.30,58.45 130.45,58.06 131.60,57.69 132.75,57.32 133.90,56.95 135.06,56.59 136.21,56.24 137.36,55.89 138.51,55.55 139.66,55.21 140.82,54.88 141.97,54.56 143.12,54.23 144.27,53.92 145.42,53.61 146.58,53.30 147.73,52.99 148.88,52.70 150.03,52.40 151.18,52.11 152.34,51.82 153.49,51.54 154.64,51.26 155.79,50.98 156.94,50.71 158.10,50.44 159.25,50.17 160.40,49.91 161.55,49.65 162.70,49.39 163.86,49.14 165.01,48.89 166.16,48.64 167.31,48.40 168.46,48.15 169.62,47.91 170.77,47.68 171.92,47.44 173.07,47.21 174.22,46.98 175.38,46.75 176.53,46.53 177.68,46.31 178.83,46.09 179.98,45.87 181.14,45.65 182.29,45.44 183.44,45.23 184.59,45.02 185.74,44.81 186.90,44.61 188.05,44.40 189.20,44.20 190.35,44.00 191.50,43.80 192.66,43.61 193.81,43.41 194.96,43.22 196.11,43.03 197.26,42.84 198.42,42.65 199.57,42.47 200.72,42.28 201.87,42.10 203.02,41.92 204.18,41.74 205.33,41.56\" stroke=\"#9ADCC3\" stroke-width=\"5\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"83\" cy=\"86\" r=\"4.5\" fill=\"#F4BE48\"/><g><g transform=\"translate(145.11 90.78) scale(2.2222)\" fill=\"none\" stroke=\"#FCF6E9\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M1.5 0V10\" transform=\"translate(0 0)\"/><path d=\"M3.5 3C-.6 3-.6 10 3.5 10S7.6 3 3.5 3Z\" transform=\"translate(4.6 0)\"/><path d=\"M6.2 3.4V10.5Q6.2 14 .9 12.8M6.2 5.2C3.9 1.1.5 3.1.5 6.6S4.3 11.5 6.2 8\" transform=\"translate(12.7 0)\"/></g></g>"
      ],
      "number-line-dash": [
        "#FFD5B2",
        "<path d=\"M16 86H224M215 79L224 86L215 93\" stroke=\"#182E39\" stroke-width=\"3.5\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M30 79V93\" stroke=\"#182E39\" stroke-width=\"2.5\"/><g><g transform=\"translate(22.73 101.37) scale(0.9630)\" fill=\"none\" stroke=\"#182E39\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M.5 5H6.5\" transform=\"translate(0 0)\"/><path d=\"M.7 1Q2.2 0 3.5 0 6.5 0 6.5 2.5 6.5 5 3.5 5H2.5M3.5 5Q6.7 5 6.7 7.6T3.3 10Q1.6 10 .5 9\" transform=\"translate(8.1 0)\"/></g></g><path d=\"M60 79V93\" stroke=\"#182E39\" stroke-width=\"2.5\"/><g><g transform=\"translate(52.73 101.37) scale(0.9630)\" fill=\"none\" stroke=\"#182E39\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M.5 5H6.5\" transform=\"translate(0 0)\"/><path d=\"M.5 2.4Q.5 0 3.5 0T6.5 2.6Q6.5 4.1 4.3 6L.7 10H6.5\" transform=\"translate(8.1 0)\"/></g></g><path d=\"M90 79V93\" stroke=\"#182E39\" stroke-width=\"2.5\"/><g><g transform=\"translate(83.69 101.37) scale(0.9630)\" fill=\"none\" stroke=\"#182E39\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M.5 5H6.5\" transform=\"translate(0 0)\"/><path d=\"M.6 2.1 2.6 0V10\" transform=\"translate(8.1 0)\"/></g></g><path d=\"M120 79V93\" stroke=\"#182E39\" stroke-width=\"2.5\"/><g><g transform=\"translate(116.63 101.37) scale(0.9630)\" fill=\"none\" stroke=\"#182E39\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3.5 0C.8 0 .5 2.5 .5 5S.8 10 3.5 10 6.5 7.5 6.5 5 6.2 0 3.5 0Z\" transform=\"translate(0 0)\"/></g></g><path d=\"M150 79V93\" stroke=\"#182E39\" stroke-width=\"2.5\"/><g><g transform=\"translate(147.59 101.37) scale(0.9630)\" fill=\"none\" stroke=\"#182E39\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M.6 2.1 2.6 0V10\" transform=\"translate(0 0)\"/></g></g><path d=\"M180 79V93\" stroke=\"#182E39\" stroke-width=\"2.5\"/><g><g transform=\"translate(176.63 101.37) scale(0.9630)\" fill=\"none\" stroke=\"#182E39\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M.5 2.4Q.5 0 3.5 0T6.5 2.6Q6.5 4.1 4.3 6L.7 10H6.5\" transform=\"translate(0 0)\"/></g></g><path d=\"M210 79V93\" stroke=\"#182E39\" stroke-width=\"2.5\"/><g><g transform=\"translate(206.63 101.37) scale(0.9630)\" fill=\"none\" stroke=\"#182E39\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M.7 1Q2.2 0 3.5 0 6.5 0 6.5 2.5 6.5 5 3.5 5H2.5M3.5 5Q6.7 5 6.7 7.6T3.3 10Q1.6 10 .5 9\" transform=\"translate(0 0)\"/></g></g><path d=\"M60 76Q105 -16 150 76M136 65L150 76L152 59\" stroke=\"#D16D36\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"/><circle cx=\"60\" cy=\"86\" r=\"7\" fill=\"#D16D36\"/><g><g transform=\"translate(91.58 11.22) scale(1.7778)\" fill=\"none\" stroke=\"#B45325\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M.5 5H6.5M3.5 2V8\" transform=\"translate(0 0)\"/><path d=\"M.7 1Q2.2 0 3.5 0 6.5 0 6.5 2.5 6.5 5 3.5 5H2.5M3.5 5Q6.7 5 6.7 7.6T3.3 10Q1.6 10 .5 9\" transform=\"translate(8.1 0)\"/></g></g>"
      ],
      "balance-rescue": [
        "#FBE8A5",
        "<path d=\"M120 25V116M92 116H148M45 35H195\" stroke=\"#182E39\" stroke-width=\"6\" stroke-linecap=\"round\"/><circle cx=\"120\" cy=\"35\" r=\"7\" fill=\"#FCF6E9\" stroke=\"#182E39\" stroke-width=\"3\"/><path d=\"M45 35L20 92M45 35L70 92M195 35L170 92M195 35L220 92\" stroke=\"#182E39\" stroke-width=\"2.5\" fill=\"none\"/><rect x=\"28\" y=\"56\" width=\"34\" height=\"35\" rx=\"5\" fill=\"#73C9B5\" stroke=\"#182E39\" stroke-width=\"2.5\"/><g><g transform=\"translate(38.00 61.00) scale(2.0000)\" fill=\"none\" stroke=\"#182E39\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M1.2 3.3 5.8 10M6.6 3.3.5 10\" transform=\"translate(0 0)\"/></g></g><rect x=\"172\" y=\"74\" width=\"14\" height=\"17\" rx=\"3\" fill=\"#FCF6E9\" stroke=\"#182E39\" stroke-width=\"1.8\"/><rect x=\"188\" y=\"74\" width=\"14\" height=\"17\" rx=\"3\" fill=\"#FCF6E9\" stroke=\"#182E39\" stroke-width=\"1.8\"/><rect x=\"204\" y=\"74\" width=\"14\" height=\"17\" rx=\"3\" fill=\"#FCF6E9\" stroke=\"#182E39\" stroke-width=\"1.8\"/><path d=\"M16 92H74Q69 107 45 107T16 92ZM166 92H224Q219 107 195 107T166 92Z\" fill=\"#D8A53F\" stroke=\"#182E39\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>"
      ],
      "line-pilot": [
        "#C9E6F6",
        "<path d=\"M18 109H220M65 9V124\" stroke=\"#7096AB\" stroke-width=\"2\" stroke-linecap=\"round\"/><circle cx=\"160\" cy=\"44\" r=\"24\" stroke=\"#182E39\" stroke-width=\"3\" fill=\"#FCF6E9\"/><circle cx=\"160\" cy=\"44\" r=\"15\" stroke=\"#E78976\" stroke-width=\"3\" fill=\"none\"/><path d=\"M25 119L205 19\" stroke=\"#2C779E\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"160\" cy=\"44\" r=\"6\" fill=\"#2C779E\"/>"
      ],
      "twin-cipher": [
        "#F2CDD3",
        "<path d=\"M77 59V39C77 -4 163 -4 163 39V59\" stroke=\"#182E39\" stroke-width=\"9\" fill=\"none\" stroke-linecap=\"round\"/><rect x=\"61\" y=\"49\" width=\"118\" height=\"75\" rx=\"17\" fill=\"#FCF6E9\" stroke=\"#182E39\" stroke-width=\"4\"/><g font-size=\"30\" font-family=\"Arial Rounded MT Bold, Hiragino Maru Gothic ProN, Nunito, Trebuchet MS, Yu Gothic, system-ui, sans-serif\" font-style=\"italic\" font-weight=\"600\" fill=\"#182E39\" text-anchor=\"middle\"><g><g transform=\"translate(84.22 61.78) scale(2.2222)\" fill=\"none\" stroke=\"#182E39\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M1.2 3.3 5.8 10M6.6 3.3.5 10\" transform=\"translate(0 0)\"/></g></g><g><g transform=\"translate(140.22 61.78) scale(2.2222)\" fill=\"none\" stroke=\"#182E39\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M1.2 3.3 3.8 9.8M6.6 3.3 2.5 12.5Q1.7 14 .5 13.5\" transform=\"translate(0 0)\"/></g></g></g><circle cx=\"120\" cy=\"99\" r=\"6\" fill=\"#B8667C\"/><path d=\"M120 100V111\" stroke=\"#B8667C\" stroke-width=\"5\" stroke-linecap=\"round\"/>"
      ]
    };
    const design = designs[app.id];
    if (!design) return artSvg(app.thumbnail.illustration);
    return `<svg viewBox="0 0 240 135" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false"><rect width="240" height="135" fill="${design[0]}"/><g transform="translate(9 5.0625) scale(.925)">${design[1]}</g></svg>`;
  }
  const tiers = ['recommended','beta','development'];
  const tierKeys = {recommended:'tierRecommended',beta:'tierBeta',development:'tierDevelopment'};
  function releaseTier(app) {
    return app.status === 'available' && ['recommended','beta'].includes(app.releaseTier) ? app.releaseTier : 'development';
  }
  function canLaunch(app) { return releaseTier(app) !== 'development' && Boolean(safeUrl(app.url)); }
  function launchLabel(app) { return text(releaseTier(app) === 'beta' ? 'betaLaunch' : 'launch'); }
  const cardSubtitles = {
  "pythagoras-lab": {"ja":"三平方の定理を図で証明","en":"Pythagorean proofs","zh":"用图形证明勾股定理"},
  "diff-drill": {"ja":"微分の類題連打","en":"Derivative drills","zh":"微分速练"},
  "integral-drill": {"ja":"積分の類題連打","en":"Integration drills","zh":"积分速练"},
  "calc-duo": {"ja":"微分・積分の類題連打","en":"Calculus drills","zh":"微积分速练"},
  "calc-paper": {"ja":"微積分の小テスト作成","en":"Printable calculus quizzes","zh":"微积分试卷生成与打印"},
  "poly-calc": {"ja":"多項式の加減と同類項","en":"Polynomials and like terms","zh":"多项式加减与合并同类项"},
  "letter-calc": {"ja":"単項式の乗除と累乗","en":"Monomials and powers","zh":"单项式的乘除与乘方"},
  "number-calc": {"ja":"正負の数・分数・累乗の計算","en":"Signs, fractions and powers","zh":"正负数、分数与乘方"},
  "inequality-lab": {"ja":"一次不等式と数直線","en":"Linear inequalities","zh":"一元一次不等式与数轴"},
  "root-lab": {"ja":"平方根の意味・計算・有理化を学ぶ","en":"Learn square roots and rationalization","zh":"学习平方根、运算与有理化"},
  "math-history": {
    "ja": "数学史を物語で学ぶ",
    "en": "Explore the history of mathematics",
    "zh": "通过故事学习数学史"
  },
  "math-discovery": {
    "ja": "図と操作で公式の理由を探究",
    "en": "Discover why formulas work",
    "zh": "通过图形与互动探究公式原理"
  },
  "vector-lab": {
    "ja": "平面・空間ベクトルを操作して学ぶ",
    "en": "Explore plane and 3D vectors",
    "zh": "互动学习平面与空间向量"
  },
  "calc-studio": {
    "ja": "微分・積分を図と演習で学ぶ",
    "en": "Explore derivatives and integrals",
    "zh": "通过图形与练习学习微积分"
  },
  "stat-lab": {
    "ja": "確率分布・推定・検定を学ぶ",
    "en": "Learn distributions and statistical inference",
    "zh": "学习概率分布、估计与检验"
  },
  "quad-lab": {
    "ja": "2次方程式の解き方を練習",
    "en": "Practise solving quadratic equations",
    "zh": "练习解一元二次方程"
  },
  "angle-lab": {
    "ja": "補助線を使って角度を求める",
    "en": "Solve angle problems using auxiliary lines",
    "zh": "利用辅助线求角度"
  },
  "proportion-quest": {
    "ja": "比例・反比例を表・式・グラフで学ぶ",
    "en": "Connect graphs and formulas of proportion",
    "zh": "通过表格、公式与图像学习正反比例"
  },
  "tashihiki-dash": {
    "ja": "たし算・ひき算を楽しく練習",
    "en": "Practise addition and subtraction",
    "zh": "趣味练习加减法"
  },
  "proof-rush": {
    "ja": "三角形の合同の証明に挑戦",
    "en": "Challenge yourself with congruence proofs",
    "zh": "挑战三角形全等证明"
  },
  "detective": {
    "ja": "図形の証明の手がかりを探す",
    "en": "Find clues for geometry proofs",
    "zh": "寻找几何证明的线索"
  },
  "proof-builder": {
    "ja": "整数の性質の証明を組み立てる",
    "en": "Build proofs of integer properties",
    "zh": "构建整数性质的证明"
  },
  "trig-bloom": {
    "ja": "三角比・三角関数の特別角を練習",
    "en": "Practise special-angle trig values",
    "zh": "练习特殊角的三角函数值"
  },
  "log-lab": {
    "ja": "指数・対数の性質と計算を学ぶ",
    "en": "Learn exponent and logarithm rules",
    "zh": "学习指数与对数的性质及运算"
  },
  "number-line-dash": {
    "ja": "点を置いて動かし、正負の数の加減を学ぶ",
    "en": "Place and move a dot to learn signed arithmetic",
    "zh": "在数轴上放置并移动点，学习正负数加减法"
  },
  "balance-rescue": {
    "ja": "てんびんで1次方程式を学ぶ",
    "en": "Solve linear equations with a balance",
    "zh": "利用天平学习一元一次方程"
  },
  "line-pilot": {
    "ja": "傾き・切片から1次関数を学ぶ",
    "en": "Explore linear functions and graphs",
    "zh": "通过斜率与截距学习一次函数"
  },
  "twin-cipher": {
    "ja": "連立方程式の解き方を練習",
    "en": "Practise solving systems of equations",
    "zh": "练习解方程组"
  },
  "proof-steps": {
    "ja": "合同の証明を一歩ずつ組み立てる",
    "en": "Build congruence proofs step by step",
    "zh": "逐步构建三角形全等证明"
  },
  "function-combo": {
    "ja": "三角・指数・対数関数の総合演習",
    "en": "Practise trig, exponential and log functions",
    "zh": "三角、指数与对数函数综合练习"
  },
  "construct-lab": {
    "ja": "定規とコンパスで作図を学ぶ",
    "en": "Practise compass and straightedge constructions",
    "zh": "利用圆规与直尺练习几何作图"
  },
  "sequence-lab": {
    "ja": "数列と数列の和を学ぶ",
    "en": "Explore sequences and series",
    "zh": "学习数列与求和"
  },
  "recursion-lab": {
    "ja": "さまざまな漸化式の解き方を学ぶ",
    "en": "Learn to solve recurrence relations",
    "zh": "学习各种递推关系的解法"
  },
  "probability-flow": {
    "ja": "確率漸化式・状態遷移を学ぶ",
    "en": "Explore probability recurrences",
    "zh": "学习概率递推与状态转移"
  },
  "induction-lab": {
    "ja": "数学的帰納法による証明を練習",
    "en": "Practise proofs by mathematical induction",
    "zh": "练习数学归纳法证明"
  }
};
  function cardSubtitle(app) { return local(cardSubtitles[app.id]) || local(app.description); }
  function card(app) {
    const available = canLaunch(app);
    const favorite = state.favorites.has(app.id);
    return `<article class="app-card tier-${releaseTier(app)}" data-app="${esc(app.id)}">
      <div class="app-art art-${esc(app.thumbnail.accent)}">
        ${libraryThumbnail(app)}
        <span class="status-chip ${releaseTier(app) === 'recommended' ? 'published' : ''} tier-chip-${releaseTier(app)}">${esc(text(tierKeys[releaseTier(app)]))}</span>
        <button type="button" class="favorite" data-favorite="${esc(app.id)}" aria-pressed="${favorite}" aria-label="${esc(text(favorite ? 'removeFavorite' : 'addFavorite',{name:app.title}))}"><span aria-hidden="true">${favorite ? '★' : '☆'}</span></button>
      </div>
      <div class="app-content">
        <div class="app-meta">${esc(app.grades.map(gradeLabel).join(' / '))} · ${esc(app.units.map(id => local(state.units.get(id).label)).join(' / '))}</div>
        <h3>${esc(app.title)}</h3>
        <p class="app-summary">${esc(cardSubtitle(app))}</p>
        <ul class="tags">${app.purposes.map(id => `<li>${esc(local(state.purposes.get(id).label))}</li>`).join('')}</ul>
        <p class="game-language${app.languages.includes(state.lang) ? '' : ' language-mismatch'}">${esc(text('resourceLanguages'))} · ${esc(languageList(app))}</p>
        <div class="app-actions">
          ${available ? appLink(app.url,launchLabel(app),'app-play',releaseTier(app) === 'beta' ? launchLabel(app) : text('openApp'),app.id) : ''}
          <button type="button" class="quiet" data-detail="${esc(app.id)}">${esc(text('details'))}</button>
          ${available ? shareButton(app) : ''}
        </div>
      </div>
    </article>`;
  }
  // Editorial ordering, not a numerical quality rating. Unreviewed entries start at the bottom.
  function catalogPriority(app) { return Number.isInteger(app.displayPriority) && app.displayPriority >= 0 && app.displayPriority <= 100 ? app.displayPriority : 0; }
  function matchApps() {
    const grade = $('grade').value;
    const unit = $('unit').value;
    const purpose = $('purpose').value;
    const tokens = normalize($('searchInput').value).split(/\s+/).filter(Boolean);
    const dateKey = {newest:'publishedAt',latest:'updatedAt'}[$('sort').value];
    return state.apps.filter(app =>
      (!$('onlyPublished').checked || canLaunch(app)) &&
      (!$('onlyFavorites').checked || state.favorites.has(app.id)) &&
      (!grade || app.grades.includes(grade)) && (!unit || app.units.includes(unit)) &&
      (!purpose || app.purposes.includes(purpose)) &&
      tokens.every(token => app.search.includes(token))
    ).sort((a,b) => tiers.indexOf(releaseTier(a)) - tiers.indexOf(releaseTier(b)) ||
      (dateKey ? (b[dateKey] ?? '').localeCompare(a[dateKey] ?? '') : catalogPriority(b)-catalogPriority(a)));
  }
  const explorationIds = new Set(['math-history','math-discovery']);
  function readRecent() {
    try {
      const stored=JSON.parse(localStorage.getItem(recentKey));
      return Array.isArray(stored) ? [...new Set(stored.filter(id=>typeof id==='string'&&/^[a-z0-9-]+$/.test(id)))].slice(0,recentLimit) : [];
    } catch {return [];}
  }
  function saveRecent(ids) {
    try {if(ids.length)localStorage.setItem(recentKey,JSON.stringify(ids));else localStorage.removeItem(recentKey);return true;} catch {return false;}
  }
  function renderRecent() {
    const section=$('recentSection'), list=$('recentList');
    if(state.status!=='ready'){section.hidden=true;list.innerHTML='';return;}
    const apps=state.recent.map(id=>state.apps.find(a=>a.id===id)).filter(a=>a&&canLaunch(a));
    const filtered=Boolean($('searchInput').value.trim()||$('grade').value||$('unit').value||$('purpose').value||$('onlyFavorites').checked);
    section.hidden=!apps.length||filtered;
    list.innerHTML=apps.map(a=>`<a class="recent-item" data-launch-id="${esc(a.id)}" href="${esc(safeUrl(a.url))}" target="_blank" rel="noopener noreferrer">${esc(a.title)}${releaseTier(a)==='beta'?' <small>'+esc(text('recentBeta'))+'</small>':''}</a>`).join('');
  }
  function recordLaunch(id) {
    const app=state.apps.find(a=>a.id===id);
    if(!app||!canLaunch(app))return;
    const next=[id,...readRecent().filter(v=>v!==id)].slice(0,recentLimit);
    if(saveRecent(next)){state.recent=next;setTimeout(renderRecent,0);}
  }
  function clearRecent() {
    if(!saveRecent([])){
      $('recentStatus').textContent=text('recentClearError');$('recentStatus').hidden=false;return;
    }
    state.recent=[];$('recentStatus').hidden=true;renderRecent();$('searchInput').focus();
  }
  let developmentManualOpen=false, lastDevelopmentFilter='';
  function setDevelopmentOpen(open) {
    $('developmentContent').hidden=!open;
    $('developmentToggle').setAttribute('aria-expanded',String(open));
    $('developmentToggle').textContent=text(open?'hideDevelopment':'showDevelopment');
    $('developmentToggle').dataset.i18n=open?'hideDevelopment':'showDevelopment';
  }
  function renderCatalog() {
    renderRecent();
    const ready = state.status === 'ready';
    const matches = ready ? matchApps() : [];
    const status = ready ? (matches.length ? '' : text('noMatches')) : text(state.status === 'error' ? 'fetchError' : 'loading');
    filterIds.forEach(id => $(id).disabled = !ready);
    $('catalogStatus').textContent = status;
    $('catalogStatus').hidden = !status;
    $('retry').hidden = state.status !== 'error';
    $('appCount').hidden = !ready;
    $('appCount').textContent = ready ? text('tierCount',{matches:matches.length}) : '';
    const groups = {recommended:'appGrid',beta:'betaGrid',development:'developmentGrid'};
    for (const tier of tiers) {
      const items = matches.filter(app => releaseTier(app) === tier);
      const practice = items.filter(app => !explorationIds.has(app.id));
      const exploration = items.filter(app => explorationIds.has(app.id));
      const section = $(tier + 'Section');
      section.hidden = !ready || !items.length;
      $(tier + 'Count').textContent = text('tierCount',{matches:items.length});
      $(groups[tier]).innerHTML = practice.map(card).join('');
      const explore = $(tier + 'Explore');
      explore.hidden = !exploration.length;
      $(tier + 'ExploreGrid').innerHTML = exploration.map(card).join('');
    }
    const filterSignature=JSON.stringify([$('searchInput').value,$('grade').value,$('unit').value,$('purpose').value,$('onlyFavorites').checked,$('onlyPublished').checked]);
    if(filterSignature!==lastDevelopmentFilter){
      const explicitFilter=Boolean($('searchInput').value.trim()||$('grade').value||$('unit').value||$('purpose').value||$('onlyFavorites').checked);
      developmentManualOpen=explicitFilter&&matches.length>0&&matches.every(app=>releaseTier(app)==='development');
      lastDevelopmentFilter=filterSignature;
    }
    setDevelopmentOpen(developmentManualOpen);
    $('more').hidden = true;
    const fallback = $('catalogFallback');
    if (fallback) fallback.hidden = ready;
  }
  function renderNews() {
    const events = state.apps.filter(canLaunch).map(app => ({app, date:app.publishedAt, label:'newRelease'})).filter(event => event.date).sort((a,b) => b.date.localeCompare(a.date)).slice(0,3);
    $('newsList').innerHTML = events.length ? events.map(({app,date,label}) =>
      `<button type="button" class="news-card" data-detail="${esc(app.id)}"><span><time datetime="${esc(date)}">${esc(dateLabel(date))}</time> · <span class="news-label">${esc(text(label))}</span></span><strong>${esc(app.title)}</strong></button>`
    ).join('') : `<p>${esc(text(state.status === 'loading' ? 'loading' : state.status === 'error' ? 'fetchError' : 'noNews'))}</p>`;
  }
  function renderDetail(app) {
    $('detailTitle').textContent=app.title;
    const tier=releaseTier(app), available=canLaunch(app);
    const statusKey={recommended:'detailRecommended',beta:'detailBeta',development:'detailDev'}[tier] || 'detailDev';
    const values={...app.details,languages:languageList(app),version:app.version,
      detailGrades:app.grades.map(gradeLabel).join(' / '),
      detailUnits:app.units.map(id=>local(state.units.get(id)?.label)).filter(Boolean).join(' / ')};
    const known=key=>{
      const value=values[key];
      const label=typeof value==='boolean'?text(value?'yes':'no'):(typeof value==='string'?value:local(value));
      const result=String(label||'').trim();
      return result && !/^(?:未確認|不明|unknown|not verified|not confirmed|未确认|未知|未核实|未確認です|—|-)$/i.test(result) && result!==text('unknown') ? result : '';
    };
    const section=(key,title,cls='')=>known(key)?`<section class="detail-section ${cls}"><h3>${esc(text(title))}</h3><p>${esc(known(key))}</p></section>`:'';
    const specs=[['detailGrades','detailGrades'],['detailUnits','detailUnits'],['languages','languages'],['version','detailVersion'],['devices','devices'],['duration','duration'],['certificate','certificate'],['nameInput','nameInput']];
    const metadata=specs.filter(([key])=>known(key)).map(([key,label])=>`<div><dt>${esc(text(label))}</dt><dd>${esc(known(key))}</dd></div>`).join('');
    const variants=(available?(app.variants||[]):[]).map(variant=>`<li>${appLink(variant.url,local(variant.label),'','',app.id)}</li>`).join('');
    const description=local(app.description);
    const share=available?`<button type="button" class="quiet detail-share-action" data-share-app="${esc(app.id)}">${esc(text('detailShare'))}</button>`:'';
    $('detailBody').innerHTML=`
      <div class="detail-intro">
        <div class="detail-status"><span class="detail-state detail-state-${esc(tier)}">${esc(text(statusKey))}</span><span class="detail-version">${known('version')?'v '+esc(known('version')):''}</span></div>
        <p class="detail-description">${esc(description)}</p>
        <p class="detail-status-note">${esc(text(statusKey+'Note'))}</p>
        ${available?`<div class="detail-primary-actions">${appLink(app.url,launchLabel(app),'app-play',text('openApp'),app.id)}${share}</div>`:''}
      </div>
      <div class="detail-content">
        ${section('learning','detailLearning','detail-learning')}
        ${section('game','detailGame')}
        ${section('classroom','detailClassroom','detail-classroom')}
        ${section('stage','detailStage')}
        ${variants?`<section class="detail-section"><h3>${esc(text('variants'))}</h3><ul>${variants}</ul></section>`:''}
        ${metadata?`<section class="detail-section detail-info"><h3>${esc(text('detailInfo'))}</h3><dl>${metadata}</dl></section>`:''}
        <div class="detail-support"><p>${esc(text('detailFeedbackNote'))}</p><div><a href="${feedbackUrl}" target="_blank" rel="noopener noreferrer">${esc(text('feedbackDetail'))} ↗</a> · ${esc(text('feedbackJapanese'))}${available&&safeUrl(app.sourceUrl)?' · '+appLink(app.sourceUrl,text('source')):''}</div></div>
      </div>
      ${available?`<div class="detail-sticky-actions">${appLink(app.url,launchLabel(app),'app-play',text('openApp'),app.id)}${share}</div>`:''}`;
    $('details').scrollTop=0;
  }
  async function loadCatalog() {
    state.status = 'loading';
    renderNews();
    renderCatalog();
    try {
      const response = await fetch('./apps.json', {cache:'no-store'});
      if (!response.ok) throw new Error('Catalog unavailable');
      const {version, units, purposes, apps} = await response.json();
      if (version !== 3 || !Array.isArray(units) || !Array.isArray(purposes) || !Array.isArray(apps)) throw new Error('Invalid catalog');
      const unitMap = new Map(units.map(unit => [unit.id,unit]));
      const purposeMap = new Map(purposes.map(purpose => [purpose.id,purpose]));
      const indexed = apps.map(app => ({
        ...app, search:normalize([app.title,...Object.values(app.description),...app.grades.flatMap(grade =>
          Object.values(phrases).map(dict => dict[grade === 'high' ? 'gradeHigh' : 'grade' + grade.toUpperCase()])),
          ...app.units.flatMap(id => Object.values(unitMap.get(id).label)),
          ...app.purposes.flatMap(id => Object.values(purposeMap.get(id).label)),
          ...Object.values(app.keywords ?? {}).flat()].join(' '))
      }));
      state.units = unitMap;
      state.purposes = purposeMap;
      state.apps = indexed.filter(app => app.grades.some(grade => grades.includes(grade)));
      state.status = 'ready';
      renderFilters();
      renderNews();
      renderCatalog();
    } catch (error) {
      console.error('Unable to load the catalog:',error);
      state.status = 'error';
      renderNews();
      renderCatalog();
    }
  }
  function resetFilters() {
    $('filters').reset();
    for (const id of ['grade','unit','purpose','sort']) $(id).selectedIndex = 0;
    renderFilters();
    state.visible = pageSize;
    renderCatalog();
  }
  function setLang(lang) {
    state.lang = lang;
    try { localStorage.setItem('manaty-lab-lang',lang); } catch {}
    renderTranslations();
    renderFilters();
    renderNews();
    renderCatalog();
  }
  function setFavorite(app, button) {
    if (state.favorites.has(app.id)) state.favorites.delete(app.id);
    else state.favorites.add(app.id);
    try { localStorage.setItem('manaty-lab-favorites',JSON.stringify([...state.favorites])); }
    catch {
      if (state.favorites.has(app.id)) state.favorites.delete(app.id);
      else state.favorites.add(app.id);
      $('catalogStatus').hidden = false;
      $('catalogStatus').textContent = text('storageError');
      return;
    }
    if ($('onlyFavorites').checked) {
      renderCatalog();
      (document.querySelector('#apps .app-grid .favorite') ?? $('onlyFavorites')).focus();
      return;
    }
    const favorite = state.favorites.has(app.id);
    button.setAttribute('aria-pressed',String(favorite));
    button.setAttribute('aria-label',text(favorite ? 'removeFavorite' : 'addFavorite',{name:app.title}));
    button.firstElementChild.textContent = favorite ? '★' : '☆';
  }
  function installEvents() {
    $('developmentToggle').addEventListener('click',()=>{developmentManualOpen=!developmentManualOpen;setDevelopmentOpen(developmentManualOpen);});
    $('shareCopy').addEventListener('click',copyShareURL);
    document.addEventListener('click',event=>{
      const button=event.target.closest('[data-share-portal],[data-share-app]');
      if(!button)return;
      if(button.hasAttribute('data-share-portal'))return openShare(portalShareURL,'MANATY LAB');
      const app=state.apps.find(item=>item.id===button.dataset.shareApp);
      if(app&&canLaunch(app))openShare(app.url,app.title);
    });
    $('recentClear').addEventListener('click',clearRecent);
    const rememberLaunch=event=>{
      if(event.defaultPrevented||event.type==='auxclick'&&event.button!==1||event.type==='click'&&event.button!==0)return;
      const link=event.target.closest('a[data-launch-id]');
      if(link)recordLaunch(link.dataset.launchId);
    };
    document.addEventListener('click',rememberLaunch);
    document.addEventListener('auxclick',rememberLaunch);
    window.addEventListener('storage',event=>{if(event.key===recentKey||event.key===null){state.recent=readRecent();renderRecent();}});

    const banner = $('bookBannerImage');
    if (banner) {
      const reveal = () => { banner.hidden = !banner.naturalWidth; };
      banner.addEventListener('load', reveal);
      banner.addEventListener('error', () => { banner.hidden = true; });
      if (banner.complete) reveal();
    }
    document.querySelectorAll('[data-quick-grade]').forEach(button => button.addEventListener('click', () => {
      if (state.status !== 'ready') return;
      $('grade').value = button.dataset.quickGrade;
      $('unit').value = '';
      $('grade').dispatchEvent(new Event('input', {bubbles:true}));
      // Keep search and grade controls in place when switching grades.
    }));
    document.querySelectorAll('[data-lang]').forEach(button => button.addEventListener('click',() => setLang(button.dataset.lang)));
    const toggle = $('toggleFilters');
    toggle.addEventListener('click', () => {
      const expanded = $('filters').classList.toggle('filters-expanded');
      toggle.setAttribute('aria-expanded', String(expanded));
    });
    $('filters').addEventListener('submit',event => event.preventDefault());
    $('filters').addEventListener('input',event => {
      if (event.target.id === 'grade') renderFilters();
      state.visible = pageSize;
      renderCatalog();
    });
    $('resetFilters').addEventListener('click',resetFilters);
    $('retry').addEventListener('click',async () => {
      await loadCatalog();
      if (state.status === 'ready') $('searchInput').focus();
      else $('retry').focus();
    });
    $('more').addEventListener('click',() => {
      state.visible += pageSize;
      renderCatalog({append:true});
    });
    document.addEventListener('click',event => {
      const button = event.target.closest('[data-detail],[data-favorite]');
      if (!button) return;
      const app = state.apps.find(app => app.id === (button.dataset.detail ?? button.dataset.favorite));
      if (!app) return;
      if (button.dataset.favorite) return setFavorite(app,button);
      renderDetail(app);
      $('details').showModal();
    });
  }
  try {
    const lang = localStorage.getItem('manaty-lab-lang');
    if (Object.hasOwn(messages,lang)) state.lang = lang;
    const saved = JSON.parse(localStorage.getItem('manaty-lab-favorites'));
    if (Array.isArray(saved)) state.favorites = new Set(saved.filter(id => typeof id === 'string'));
  } catch {}
  state.recent=readRecent();
  installEvents();
  renderTranslations();
  loadCatalog();
})();
