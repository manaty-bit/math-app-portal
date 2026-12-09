(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const phrases = {
    ja: {
      navApps:'アプリを探す',navAbout:'MANATY LABについて',headerPlay:'遊んでみる',
      heroEyebrow:'FREE MATH PLAYGROUND',heroTitle:'遊びから生まれる、<br>数学の<span class="highlight">「わかった！」</span>',
      heroDesc:'触って、試して、気づいていく。数学がちょっと好きになる、無料の学習ゲームを集めました。',heroExplore:'ゲームを見つける',heroTrust:'登録不要・無料・スマホでもPCでも',
      searchLabel:'アプリを検索',searchPlaceholder:'単元・アプリ名で検索',filterAll:'すべて',kidsGateDesc:'小学生の算数のあそびば',kidsGateOpen:'算数であそぶ',gradeE12:'算数（小1・2）',gradeJ1:'中学1年',gradeJ2:'中学2年',gradeJ3:'中学3年',gradeHigh:'高校数学',
      source:'コード',
      aboutKicker:'ABOUT MANATY LAB',aboutTitle:'数学に、<br><span>遊び心を。</span>',aboutBody:'MANATY LABは、数学をもっと身近に感じるための個人制作の学習アプリプロジェクトです。現役の数学教員の視点をもとに、「おもしろい」と「なるほど」を両立するゲームを少しずつ公開しています。',aboutLink:'ゲームを探してみる',
      connectKicker:'STAY CURIOUS',connectTitle:'遊び方も、新作も。',connectSubtitle:'YouTubeで使い方を、Xで新しいアプリのお知らせを発信していく予定です。',youtubeDesc:'ゲームの使い方や、数学の「なるほど！」を動画で紹介していきます。',xDesc:'新作アプリや、制作の裏側を気軽にお知らせしていきます。',comingSoonSocial:'準備中',visitChannel:'チャンネルを見る ↗',visitX:'Xを見る ↗',footerMessage:'遊びから生まれる、数学の「わかった！」',footerNote:'個人運営の学習アプリサイトです。学校の公式サイトではありません。',termsLink:"利用条件・著作権",backToTop:'ページの先頭へ ↑'
    },
    en: {
      navApps:'Explore games',navAbout:'About MANATY LAB',headerPlay:'Start playing',
      heroEyebrow:'FREE MATH PLAYGROUND',heroTitle:'Play your way to<br>an <span class="highlight">“Aha!” moment.</span>',
      heroDesc:'Touch, experiment, and discover. Find free math games that make learning surprisingly fun.',heroExplore:'Explore games',heroTrust:'Free to play · No account · Phone or desktop',
      searchLabel:'Search games',searchPlaceholder:'Search by game or topic',filterAll:'All',kidsGateDesc:'Math playground for elementary school',kidsGateOpen:'Play arithmetic',gradeE12:'Arithmetic (grades 1–2)',gradeJ1:'Grade 7',gradeJ2:'Grade 8',gradeJ3:'Grade 9',gradeHigh:'High school',
      source:'Code',
      aboutKicker:'ABOUT MANATY LAB',aboutTitle:'A little more<br><span>play in math.</span>',aboutBody:'MANATY LAB is an independent collection of educational math apps. Built from the perspective of an active math teacher, each game aims to bring together fun and genuine understanding.',aboutLink:'Discover the games',
      connectKicker:'STAY CURIOUS',connectTitle:'New games. New ideas.',connectSubtitle:'We plan to share game tutorials on YouTube and new releases on X.',youtubeDesc:'Watch how to play and discover the math behind the games.',xDesc:'Follow upcoming games and behind-the-scenes updates.',comingSoonSocial:'Coming soon',visitChannel:'Visit channel ↗',visitX:'Visit X ↗',footerMessage:'Play your way to an “Aha!” moment.',footerNote:'An independent learning site, not an official school website.',termsLink:"Terms of use & copyright",backToTop:'Back to top ↑'
    },
    zh: {
      navApps:'探索游戏',navAbout:'关于 MANATY LAB',headerPlay:'开始体验',
      heroEyebrow:'FREE MATH PLAYGROUND',heroTitle:'在游戏中探索，<br>发现数学的<span class="highlight">“原来如此！”</span>',
      heroDesc:'动手操作、反复尝试、主动发现。这里有让数学变得更有趣的免费学习游戏。',heroExplore:'探索数学游戏',heroTrust:'免费体验 · 无需注册 · 手机电脑皆可',
      searchLabel:'搜索游戏',searchPlaceholder:'按游戏或数学主题搜索',filterAll:'全部',kidsGateDesc:'小学生的算术乐园',kidsGateOpen:'玩算术游戏',gradeE12:'小学算术（1–2年级）',gradeJ1:'初一',gradeJ2:'初二',gradeJ3:'初三',gradeHigh:'高中数学',
      source:'代码',
      aboutKicker:'ABOUT MANATY LAB',aboutTitle:'让数学多一点<br><span>游戏的乐趣。</span>',aboutBody:'MANATY LAB 是独立制作的数学学习应用项目。我们以一线数学教师的教学经验为基础，陆续推出既有趣又能帮助理解数学概念的小游戏。',aboutLink:'探索游戏',
      connectKicker:'STAY CURIOUS',connectTitle:'新玩法，新作品。',connectSubtitle:'我们计划通过 YouTube 介绍玩法，并在 X 发布新应用动态。',youtubeDesc:'通过视频学习游戏玩法和背后的数学原理。',xDesc:'了解最新作品与制作过程。',comingSoonSocial:'筹备中',visitChannel:'访问频道 ↗',visitX:'访问 X ↗',footerMessage:'在游戏中发现数学的“原来如此！”',footerNote:'本网站为独立运营的学习平台，并非学校官方网站。',termsLink:"使用条款与著作权",backToTop:'返回顶部 ↑'
    }
  };

  // Editorial copy; existing translation and catalog mechanisms remain unchanged.
  const editorialCopy = {
  "ja": {
    "bookNav": "著書のご案内",
    "bookKicker": "BOOK NEWS / 著書のご案内",
    "bookMeta": "鈴木真人 著 · くろしお出版 · 2026年12月25日発売予定",
    "bookAction": "書籍の詳細 ↗",
    "heroTitle": "数学に、<br><span class=\"highlight\">遊び心を。</span>",
    "heroDesc": "現役数学教員がつくる、無料の学習教材。授業の導入から日々の復習まで、数学の「わかった！」を教室に。",
    "heroExplore": "教材を探す",
    "heroEyebrow": "PLAY. LEARN. DISCOVER."
  },
  "en": {
    "bookNav": "Books",
    "bookKicker": "BOOK NEWS",
    "bookMeta": "Masato Suzuki · Kuroshio Publishers · Scheduled for December 25, 2026 · Japanese edition",
    "bookAction": "Book details ↗",
    "heroTitle": "A little more<br><span class=\"highlight\">play in math.</span>",
    "heroDesc": "Free math resources created by a practicing teacher, for classroom introductions, daily practice and independent learning.",
    "heroExplore": "Explore resources",
    "heroEyebrow": "PLAY. LEARN. DISCOVER."
  },
  "zh": {
    "bookNav": "图书介绍",
    "bookKicker": "BOOK NEWS / 图书介绍",
    "bookMeta": "铃木真人 著 · Kuroshio 出版社 · 预计2026年12月25日发售（日文版）",
    "bookAction": "图书详情 ↗",
    "heroTitle": "让数学多一点<br><span class=\"highlight\">游戏的乐趣。</span>",
    "heroDesc": "由一线数学教师制作的免费学习教材，适用于课堂导入、日常练习和自主学习。",
    "heroExplore": "探索教材",
    "heroEyebrow": "PLAY. LEARN. DISCOVER."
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
      filterMore:'絞り込み', news:'新しい教材', noNews:'日付を確認できた新着情報はありません。', newRelease:'新規公開', updated:'アップデート', find:'教材を探す', library:'教材アプリ一覧',
      byGrade:'学年から探す', byUnit:'単元から探す', byPurpose:'学習目的から探す', sortLabel:'表示順', recommended:'掲載順', newest:'新着順', latest:'更新順',
      favorites:'お気に入り', onlyPublished:'公開済みのみ', clear:'条件をクリア', count:'検索結果 {matches}件 / 公開教材 全{total}本',
      retry:'再試行', more:'さらに表示', loading:'教材一覧を読み込み中です。', fetchError:'教材一覧を読み込めませんでした。接続を確認して再試行してください。', noMatches:'条件に合う教材がありません。検索条件を変更してください。',
      available:'公開済み', coming:'準備中', details:'詳細を見る', close:'閉じる', addFavorite:'{name}をお気に入りに追加', removeFavorite:'{name}をお気に入りから削除', storageError:'このブラウザではお気に入りを保存できません。', launch:'教材を開く', openApp:'教材を開く（新しいタブ）',
      teachers:"安心して使うために", teacherBody:"学習内容や入力した名前をMANATY LABのサーバーに収集したり、AI・機械学習の学習データに利用したりしない設計です。認定証対応の教材では、ブラウザで認定証を作成・保存し、課題として提出できます。",
      learning:'学べること', game:'ゲーム内容', stage:'推奨する学習段階', languages:'教材の対応言語', devices:'対応端末', duration:'所要時間の目安', classroom:'授業での活用例', certificate:'賞状・認定証', nameInput:'名前入力', version:'バージョン', history:'更新履歴', variants:'バリエーション',
      unknown:'未確認', yes:'あり', no:'なし', langJa:'日本語', langEn:'英語', langZh:'中国語（簡体字）', reference:'出典'
    },
    en: {
      skip:'Skip to the library', navigation:'Main navigation', home:'MANATY LAB home', language:'Site language',
      filterMore:'Filters', news:'New games', noNews:'No dated announcements are available.', newRelease:'New release', updated:'Update', find:'Find a game', library:'Math game library',
      byGrade:'Browse by grade', byUnit:'Browse by topic', byPurpose:'Browse by goal', sortLabel:'Sort by', recommended:'Catalog order', newest:'Newest releases', latest:'Latest updates',
      favorites:'Favorites', onlyPublished:'Published only', clear:'Clear filters', count:'{matches} results / {total} published games',
      retry:'Try again', more:'Show more', loading:'Loading the game library…', fetchError:'The game library could not load. Check your connection and try again.', noMatches:'No games match these filters. Try changing your selection.',
      available:'Published', coming:'In preparation', details:'View details', close:'Close', addFavorite:'Add {name} to favorites', removeFavorite:'Remove {name} from favorites', storageError:'This browser cannot save favorites.', launch:'Open game', openApp:'Open game (new tab)',
      teachers:"Privacy & certificates", teacherBody:"MANATY LAB is designed not to collect learning activity or entered names on its own servers or use them for AI or machine-learning training. In apps that support certificates, create and save a certificate in your browser to submit as an assignment.",
      learning:'What you’ll learn', game:'How it works', stage:'Recommended learning stage', languages:'Game languages', devices:'Supported devices', duration:'Approximate time', classroom:'Classroom idea', certificate:'Awards and certificates', nameInput:'Name entry', version:'Version', history:'Update history', variants:'Variants',
      unknown:'Unverified', yes:'Yes', no:'No', langJa:'Japanese', langEn:'English', langZh:'Simplified Chinese', reference:'Source'
    },
    zh: {
      skip:'跳转到教材列表', navigation:'主导航', home:'MANATY LAB 首页', language:'网站语言',
      filterMore:'筛选', news:'新上线教材', noNews:'暂无日期已确认的动态。', newRelease:'新上线', updated:'更新', find:'查找教材', library:'数学教材列表',
      byGrade:'按年级查找', byUnit:'按单元查找', byPurpose:'按学习目标查找', sortLabel:'排序', recommended:'目录顺序', newest:'最新发布', latest:'最近更新',
      favorites:'收藏', onlyPublished:'仅显示已发布', clear:'清除筛选', count:'找到 {matches} 项 / 已发布 {total} 项',
      retry:'重试', more:'显示更多', loading:'正在加载教材列表…', fetchError:'无法加载教材列表。请检查网络连接后重试。', noMatches:'没有符合条件的教材，请调整筛选条件。',
      available:'已发布', coming:'筹备中', details:'查看详情', close:'关闭', addFavorite:'收藏{name}', removeFavorite:'取消收藏{name}', storageError:'此浏览器无法保存收藏。', launch:'打开教材', openApp:'打开教材（新标签页）',
      teachers:"隐私与证书", teacherBody:"MANATY LAB 的设计不在自有服务器收集学习活动或输入的姓名，也不将其用于 AI 或机器学习训练。支持证书的教材可在浏览器内生成并保存证书，作为作业提交。",
      learning:'学习内容', game:'玩法', stage:'推荐学习阶段', languages:'教材支持的语言', devices:'支持设备', duration:'预计用时', classroom:'课堂活动建议', certificate:'奖状与证书', nameInput:'姓名输入', version:'版本', history:'更新记录', variants:'版本变体',
      unknown:'尚未确认', yes:'有', no:'无', langJa:'日语', langEn:'英语', langZh:'简体中文', reference:'来源'
    }
  };
  const grades = ['j1','j2','j3','high'];
  const socialUrls = {youtube:null,x:null};
  const languageLabels = {ja:'langJa',en:'langEn',zh:'langZh'};
  const pageSize = 12;
  const state = {
    lang:'ja', status:'loading', apps:[], units:new Map(), purposes:new Map(),
    favorites:new Set(), visible:pageSize
  };
  const filterIds = ['grade','unit','purpose','sort','searchInput','onlyFavorites','onlyPublished','resetFilters'];
  function text(key, values = {}) {
    return (messages[state.lang][key] ?? phrases[state.lang][key] ?? key)
      .replace(/\{(\w+)\}/g, (_, key) => values[key] ?? '');
  }
  function esc(value) {
    const entities = {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'};
    return String(value ?? '').replace(/[&<>"']/g, character => entities[character]);
  }
  function local(value) { return value?.[state.lang] ?? value?.ja ?? ''; }
  function gradeLabel(grade) { return text(grade === 'high' ? 'gradeHigh' : 'grade' + grade.toUpperCase()); }
  function normalize(value) { return value.normalize('NFKC').toLowerCase().trim(); }
  function safeUrl(value) {
    try { const url = new URL(value); return url.protocol === 'https:' ? url.href : ''; }
    catch { return ''; }
  }
  function dateLabel(value) {
    return new Intl.DateTimeFormat(document.documentElement.lang, {dateStyle:'medium', timeZone:'UTC'}).format(new Date(value + 'T00:00:00Z'));
  }
  function appLink(url, label, className = '', accessibleLabel = '') {
    const href = safeUrl(url);
    return href ? `<a class="${className}" href="${esc(href)}" target="_blank" rel="noopener noreferrer"${accessibleLabel ? ` aria-label="${esc(accessibleLabel)}"` : ''}>${esc(label)}</a>` : '';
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
  // MANATY LAB thumbnail system v1. See docs/thumbnail-spec.md.
  function libraryThumbnail(app) {
    const ink='#202925', green='#245B4B', orange='#B95B35', blue='#376C86', paper='#FAF9F5';
    const colors={mint:'#E6EEE4',sand:'#F4E9C9',clay:'#F1DFD3',sky:'#DCE8ED',lilac:'#E8E2EF'};
    const line=(d,c=ink,w=2.5,extra='')=>'<path d="'+d+'" stroke="'+c+'" stroke-width="'+w+'" fill="none" stroke-linecap="round" stroke-linejoin="round" '+extra+'/>';
    const dot=(x,y,c=orange,r=5)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
    const rect=(x,y,w,h,fill=paper,stroke=green)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="3" fill="'+fill+'" stroke="'+stroke+'" stroke-width="2"/>';
    const txt=(x,y,s,size=22,c=ink,anchor='middle')=>'<text x="'+x+'" y="'+y+'" fill="'+c+'" font-size="'+size+'" text-anchor="'+anchor+'">'+s+'</text>';
    const math=(x,y,s,size=22,c=ink,anchor='middle')=>txt(x,y,s,size,c,anchor);
    const arrow=(x,y,u,v,c=orange,w=3)=>{const angle=Math.atan2(v-y,u-x), k=8;return line('M'+x+' '+y+'L'+u+' '+v+' M'+(u-k*Math.cos(angle-.55))+' '+(v-k*Math.sin(angle-.55))+'L'+u+' '+v+'L'+(u-k*Math.cos(angle+.55))+' '+(v-k*Math.sin(angle+.55)),c,w);};
    const axes=(x=72,y=90)=>arrow(36,y,280,y,ink,1.6)+arrow(x,112,x,9,ink,1.6)+math(288,y+5,'<tspan font-style="italic">x</tspan>',13)+math(x+10,13,'<tspan font-style="italic">y</tspan>',13);
    const poly=(pts,fill=paper,c=green,w=2.5)=>'<polygon points="'+pts+'" fill="'+fill+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linejoin="round"/>';
    const brace=line('M75 12Q62 12 62 25V39Q62 52 49 54Q62 56 62 69V83Q62 96 75 96',green,2.5);
    const x='<tspan font-style="italic">x</tspan>', y='<tspan font-style="italic">y</tspan>', n='<tspan font-style="italic">n</tspan>', k='<tspan font-style="italic">k</tspan>';
    const sub=s=>'<tspan baseline-shift="sub" font-size="65%">'+s+'</tspan>';
    const supers=s=>'<tspan baseline-shift="super" font-size="65%">'+s+'</tspan>';
    const drawings={
      'math-history': ['sand',()=>line('M40 88H280',green,2)+[55,125,195,265].map((a,i)=>dot(a,88,i===3?orange:green,4)+line('M'+a+' 85V73',green,1.5)).join('')+poly('39,59 55,24 71,59',paper)+line('M107 57L125 23L143 57Z',green,2)+line('M181 22H209M181 57H209M186 22L204 57M204 22L186 57',green,2)+math(265,54,'∫',40,orange)],
      'math-discovery': ['mint',()=>Array.from({length:5},(_,i)=>Array.from({length:6},(_,j)=>'<rect x="'+(35+j*15)+'" y="'+(15+i*15)+'" width="13" height="13" rx="1" fill="'+(j<=i?green:orange)+'"/>').join('')).join('')+math(214,36,'1 + 2 + ⋯ + '+n,20,green)+math(152,92,'=',23)+math(229,76,n+'('+n+' + 1)',22)+line('M180 81H278',ink,1.5)+math(229,104,'2',22)],
      'vector-lab': ['sky',()=>line('M70 100H272M70 100L27 63M70 100V9',ink,1.5)+poly('70,100 154,91 219,33 135,42',colors.mint,green,1.8)+arrow(70,100,154,91,blue,3)+arrow(70,100,135,42,orange,3)+arrow(70,100,219,33,green,4)+line('M154 91L219 33M135 42L219 33',green,1.5,'stroke-dasharray="4 4"')+math(152,108,'a',18,blue)+math(101,56,'b',18,orange)+math(235,28,'a + b',20,green)],
      'calc-studio': ['sky',()=>axes(69,100)+'<path d="M99 100L99 97.75Q164 88 229 36L229 100Z" fill="#F4E9C9"/>'+line('M69 100Q159 100 249 19',green,3)+line('M114 100L249 39.25',orange,3)+dot(159,79.75,orange)+math(254,60,'<tspan font-style="italic">f</tspan>′('+x+')',19,orange)+math(198,94,'∫',28,green)],
      'stat-lab': ['sky',()=>line('M35 99H285',ink,1.5)+'<path d="M45 99C99 99 113 14 160 14C207 14 221 99 275 99Z" fill="#FAF9F5"/><path d="M160 14C207 14 221 99 275 99H160Z" fill="#F4E9C9"/>'+line('M45 99C99 99 113 14 160 14C207 14 221 99 275 99',blue,3)+line('M160 14V99',green,1.5,'stroke-dasharray="4 4"')+math(160,115,'μ',16)+math(226,54,'P',23,orange)],
      'quad-lab': ['sand',()=>math(160,29,x+supers('2')+' − 5'+x+' + 6 = 0',28)+arrow(160,36,160,52,orange,2.5)+math(160,77,'('+x+' − 2)('+x+' − 3) = 0',24,green)+math(160,108,x+' = 2, 3',24,orange)],
      'angle-lab': ['clay',()=>poly('70,97 145,18 249,97',paper)+line('M145 18H269',blue,2,'stroke-dasharray="5 5"')+line('M91 97A21 21 0 0 0 84.5 81.8M124 40A30 30 0 0 0 169 36M226 97A23 23 0 0 1 231 83',orange,2.5)+math(111,87,'α',20,orange)+math(200,87,'β',20,orange)+math(147,58,'?',23,green)],
      'proportion-quest': ['sky',()=>axes(65,92)+line('M65 92L140 17',green,3)+line('M80 10L83 25L89 42L100 56L117 66L140 73L170 78L206 82L255 85',orange,3)+dot(111,46,green)+dot(100,56,orange)+math(184,26,y+' = '+x,22,green)+math(219,68,x+y+' = 6',20,orange)],
      'tashihiki-dash': ['sand',()=>math(160,32,'7 + 3 = 10',30,green)+Array.from({length:10},(_,i)=>dot(48+i*25,72,i<7?green:orange,9)).join('')+line('M35 91V100H285V91',ink,2)],
      'proof-rush': ['mint',()=>poly('45,84 95,17 130,84',paper)+poly('190,84 240,17 275,84',paper)+line('M64 55L74 62M209 55L219 62M82 80V88M227 80V88',orange,3)+math(160,63,'≡',30,green)+math(160,108,'△ABC ≡ △DEF',20)],
      'detective': ['sand',()=>line('M190 75L249 111',ink,10)+ '<circle cx="145" cy="54" r="47" fill="#FAF9F5" stroke="#245B4B" stroke-width="4"/>'+poly('116,76 145,27 178,76',colors.sand)+line('M126 54L136 60',orange,3)+math(206,31,'?',31,orange)],
      'proof-builder': ['clay',()=>math(160,24,'(2'+n+' + 1) + (2'+k+' + 1)',23)+arrow(160,33,160,46,orange,2.5)+rect(51,49,218,28)+math(160,70,'2'+n+' + 2'+k+' + 2',23)+arrow(160,78,160,89,orange,2)+rect(51,90,218,28,colors.mint)+math(160,111,'2('+n+' + '+k+' + 1)',21,green)],
      'trig-bloom': ['sky',()=>'<circle cx="105" cy="60" r="48" fill="#FAF9F5" stroke="#245B4B" stroke-width="2.5"/>'+line('M46 60H164M105 2V118',ink,1.4)+poly('105,60 139,60 139,26',colors.sand,blue,2)+line('M105 60L139 26',green,3)+line('M122 60A17 17 0 0 0 117 48',orange,2)+dot(139,26)+math(126,52,'θ',14,orange)+math(226,46,'sin θ',25,green)+math(226,82,'cos θ',25,blue)],
      'log-lab': ['mint',()=>math(160,24,'2'+supers('3')+' = 8',29,green)+arrow(122,44,198,44,orange,2.5)+arrow(198,55,122,55,green,2.5)+math(160,94,'log'+sub('2')+' 8 = 3',29)],
      'number-line-dash': ['sand',()=>line('M35 82H285',ink,2)+[-3,-2,-1,0,1,2,3].map((v,i)=>line('M'+(55+i*35)+' 76v12',ink,2)+math(55+i*35,106,String(v).replace('-','−'),16)).join('')+dot(90,82,green)+dot(195,82)+line('M90 74V45H195',orange,3)+arrow(165,45,195,45,orange)+math(160,24,'(−2) + 3',25,green)],
      'balance-rescue': ['mint',()=>line('M64 42H256M160 42V109M135 109H185',green,4)+dot(160,42,orange,5)+line('M64 42L37 86L91 86Z M256 42L229 86L283 86Z',ink,2)+rect(48,58,32,26,colors.sky)+math(64,78,x,21)+[0,1,2,3].map((i)=>'<rect x="'+(233+i*12)+'" y="69" width="10" height="15" rx="1" fill="#B95B35"/>').join('')+line('M35 87Q64 104 93 87M227 87Q256 104 285 87',green,3)+math(160,26,x+' = 4',24,green)],
      'line-pilot': ['sky',()=>axes(100,100)+line('M60 100L244 8',green,3.5)+line('M140 60H200V30',orange,2.5,'stroke-dasharray="5 4"')+dot(140,60,blue)+dot(200,30,blue)+math(231,80,y+' = 0.5'+x+' + 1',18,green)+math(169,76,'Δ'+x,15,orange)+math(212,52,'Δ'+y,15,orange)],
      'twin-cipher': ['clay',()=>brace+math(160,31,'2'+x+' + '+y+' = 7',25)+math(160,65,x+' − '+y+' = 2',25)+line('M83 77H241',green,2)+math(160,107,'3'+x+' = 9',25,orange)],
      'proof-steps': ['mint',()=>poly('42,76 91,15 126,76',paper)+poly('194,76 243,15 278,76',paper)+line('M61 52L70 59M213 52L222 59',orange,3)+[75,160,245].map((p,i)=>rect(p-19,91,38,25,i===2?colors.sand:paper)+math(p,109,String(i+1),17,green)).join('')+arrow(98,103,135,103,green,1.6)+arrow(183,103,220,103,orange,1.6)],
      'function-combo': ['lilac',()=>[50,132,214].map((p,i)=>rect(p-6,19,62,69,paper)+line('M'+(p+1)+' 65H'+(p+48)+'M'+(p+23)+' 30V77',ink,1)).join('')+line('M51 55Q61 31 73 55T96 55',blue,2.5)+line('M134 65Q163 65 177 32',green,2.5)+line('M239 76Q242 43 261 36',orange,2.5)+math(78,110,'sin',20,blue)+math(160,110,'2'+supers(x),20,green)+math(242,110,'log',20,orange)],
      'construct-lab': ['mint',()=>line('M50 72H270',ink,3)+dot(95,72,green)+dot(225,72,green)+line('M151 20.62A76 76 0 0 1 151 123.38M169 20.62A76 76 0 0 0 169 123.38',blue,2,'stroke-dasharray="5 4"')+line('M160 7V119',orange,3)+line('M160 62H170V72',orange,2)+math(95,91,'A',17)+math(225,91,'B',17)],
      'sequence-lab': ['sand',()=>[1,2,3,4,5].map((v,i)=>Array.from({length:v},(_,j)=>'<rect x="'+(55+i*47)+'" y="'+(91-j*14)+'" width="27" height="12" fill="'+(i===4?orange:green)+'" rx="1"/>').join('')+math(69+i*47,115,String(v),16)).join('')+math(160,19,'1 + 2 + ⋯ + '+n,23)],
      'recursion-lab': ['lilac',()=>math(160,25,'<tspan font-style="italic">a</tspan>'+sub('n+1')+' = 2<tspan font-style="italic">a</tspan>'+sub('n')+' + 1',25,green)+[43,130,217].map((p,i)=>rect(p,52,60,43,paper)+math(p+30,81,['1','3','7'][i],27,i===2?orange:ink)).join('')+arrow(106,73,127,73,green,2)+arrow(193,73,214,73,orange,2)],
      'probability-flow': ['lilac',()=>'<circle cx="81" cy="59" r="26" fill="#FAF9F5" stroke="#245B4B" stroke-width="2.5"/><circle cx="239" cy="59" r="26" fill="#FAF9F5" stroke="#245B4B" stroke-width="2.5"/>'+line('M108 48Q160 7 212 48',green,2.5)+arrow(197,36,212,48,green,2)+line('M212 71Q160 112 108 71',orange,2.5)+arrow(123,83,108,71,orange,2)+math(81,67,'A',24)+math(239,67,'B',24)+math(160,25,'p',19,green)+math(160,108,'q',19,orange)],
      'induction-lab': ['lilac',()=>line('M48 99H272',ink,2)+[0,1,2,3,4].map((i)=>'<g transform="translate('+(61+i*48)+' 98) rotate('+(i===0?23:i===1?10:0)+')">'+rect(-10,-51,20,51,i===0?colors.sand:paper)+math(0,-20,String(i+1),17,i===0?orange:green)+'</g>').join('')+arrow(66,25,253,25,orange,2.5)+math(160,15,k+' → '+k+' + 1',23,green)]
    };
    const design=drawings[app.id];
    if (!design) return artSvg(app.thumbnail.illustration);
    return '<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false"><rect width="320" height="180" fill="'+colors[design[0]]+'"/><g transform="translate(12.8 61) scale(.92)" font-family="STIX Two Math, Latin Modern Math, Cambria Math, Times New Roman, serif">'+design[1]()+'</g></svg>';
  }
  function card(app) {
    const available = app.status === 'available';
    const favorite = state.favorites.has(app.id);
    return `<article class="app-card" data-app="${esc(app.id)}">
      <div class="app-art art-${esc(app.thumbnail.accent)}">
        ${libraryThumbnail(app)}
        <span class="status-chip ${available ? 'published' : ''}">${esc(text(available ? 'available' : 'coming'))}</span>
        <button type="button" class="favorite" data-favorite="${esc(app.id)}" aria-pressed="${favorite}" aria-label="${esc(text(favorite ? 'removeFavorite' : 'addFavorite',{name:app.title}))}"><span aria-hidden="true">${favorite ? '★' : '☆'}</span></button>
      </div>
      <div class="app-content">
        <div class="app-meta">${esc(app.grades.map(gradeLabel).join(' / '))} · ${esc(app.units.map(id => local(state.units.get(id).label)).join(' / '))}</div>
        <h3>${esc(app.title)}</h3>
        <p class="app-summary">${esc(local(app.description))}</p>
        <ul class="tags">${app.purposes.map(id => `<li>${esc(local(state.purposes.get(id).label))}</li>`).join('')}</ul>
        <p class="game-language">${esc(text('languages'))} · ${esc(languageList(app))}</p>
        <div class="app-actions">
          ${available ? appLink(app.url,text('launch'),'app-play',text('openApp')) : ''}
          <button type="button" class="quiet" data-detail="${esc(app.id)}">${esc(text('details'))}</button>
        </div>
      </div>
    </article>`;
  }
  function matchApps() {
    const grade = $('grade').value;
    const unit = $('unit').value;
    const purpose = $('purpose').value;
    const tokens = normalize($('searchInput').value).split(/\s+/).filter(Boolean);
    const dateKey = {newest:'publishedAt',latest:'updatedAt'}[$('sort').value];
    return state.apps.filter(app =>
      (!$('onlyPublished').checked || app.status === 'available') &&
      (!$('onlyFavorites').checked || state.favorites.has(app.id)) &&
      (!grade || app.grades.includes(grade)) && (!unit || app.units.includes(unit)) &&
      (!purpose || app.purposes.includes(purpose)) &&
      tokens.every(token => app.search.includes(token))
    ).sort((a,b) => Number(b.status === 'available') - Number(a.status === 'available') ||
      (dateKey ? (b[dateKey] ?? '').localeCompare(a[dateKey] ?? '') : 0));
  }
  function renderCatalog({append = false} = {}) {
    const ready = state.status === 'ready';
    const matches = ready ? matchApps() : [];
    const status = ready ? (matches.length ? '' : text('noMatches')) : text(state.status === 'error' ? 'fetchError' : 'loading');
    filterIds.forEach(id => $(id).disabled = !ready);
    $('catalogStatus').textContent = status;
    $('catalogStatus').hidden = !status;
    $('retry').hidden = state.status !== 'error';
    $('appCount').hidden = !ready;
    $('appCount').textContent = ready ? text('count',{matches:matches.length,total:state.apps.filter(app => app.status === 'available').length}) : '';
    const offset = append ? $('appGrid').children.length : 0;
    const markup = matches.slice(offset,state.visible).map(card).join('');
    if (append) $('appGrid').insertAdjacentHTML('beforeend',markup);
    else $('appGrid').innerHTML = markup;
    $('more').hidden = matches.length <= state.visible;
    const fallback = $('catalogFallback');
    if (fallback) fallback.hidden = ready;
    if (append && matches.length > offset) $('appGrid').children[offset].querySelector('button').focus();
  }
  function renderNews() {
    const events = state.apps.filter(app => app.status === 'available').map(app => ({app, date:app.publishedAt, label:'newRelease'})).filter(event => event.date).sort((a,b) => b.date.localeCompare(a.date)).slice(0,3);
    $('newsList').innerHTML = events.length ? events.map(({app,date,label}) =>
      `<button type="button" class="news-card" data-detail="${esc(app.id)}"><span><time datetime="${esc(date)}">${esc(dateLabel(date))}</time> · <span class="news-label">${esc(text(label))}</span></span><strong>${esc(app.title)}</strong></button>`
    ).join('') : `<p>${esc(text(state.status === 'loading' ? 'loading' : state.status === 'error' ? 'fetchError' : 'noNews'))}</p>`;
  }
  function renderDetail(app) {
    $('detailTitle').textContent = app.title;
    const details = ['learning','game','stage','languages','devices','duration','classroom','certificate','nameInput'];
    const values = {...app.details,languages:languageList(app),version:app.version};
    const row = key => {
      const value = values[key];
      const label = typeof value === 'boolean' ? text(value ? 'yes' : 'no') : (typeof value === 'string' ? value : local(value));
      return `<div><dt>${esc(text(key))}</dt><dd>${esc(label || text('unknown'))}</dd></div>`;
    };
    const available = app.status === 'available';
    const variants = (available ? app.variants : []).map(variant => `<li>${appLink(variant.url,local(variant.label))}</li>`).join('');
    $('detailBody').innerHTML = `<dl class="detail-grid">${details.map(row).join('')}</dl>
      ${variants ? `<h3>${esc(text('variants'))}</h3><ul>${variants}</ul>` : ''}
      ${available ? `<div class="detail-actions">${appLink(app.url,text('launch'),'app-play',text('openApp'))} ${appLink(app.sourceUrl,text('source'))}</div>` : ''}`;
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
      ($('appGrid').querySelector('.favorite') ?? $('onlyFavorites')).focus();
      return;
    }
    const favorite = state.favorites.has(app.id);
    button.setAttribute('aria-pressed',String(favorite));
    button.setAttribute('aria-label',text(favorite ? 'removeFavorite' : 'addFavorite',{name:app.title}));
    button.firstElementChild.textContent = favorite ? '★' : '☆';
  }
  function installEvents() {
    const banner = $('bookBannerImage');
    if (banner) {
      const reveal = () => { banner.hidden = !banner.naturalWidth; };
      banner.addEventListener('load', reveal);
      banner.addEventListener('error', () => { banner.hidden = true; });
      if (banner.complete) reveal();
    }
    document.querySelectorAll('[data-quick-grade]').forEach(button => button.addEventListener('click', () => {
      if (state.status !== 'ready') return;
      $('grade').value = $('grade').value === button.dataset.quickGrade ? '' : button.dataset.quickGrade;
      $('unit').value = '';
      $('grade').dispatchEvent(new Event('input', {bubbles:true}));
      $('apps-title').scrollIntoView({block:'start'});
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
  installEvents();
  renderTranslations();
  loadCatalog();
})();
