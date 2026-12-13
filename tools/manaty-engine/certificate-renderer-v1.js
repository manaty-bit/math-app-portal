'use strict';
(() => {
  const sans = '"Noto Sans JP", "Hiragino Sans", "Yu Gothic", system-ui, sans-serif';
  const translations = {
    ja: {
      title:'課題達成認定書', GOLD:'金認定', SILVER:'銀認定', honor:'さん',
      achieved:'達成日時', time:'所要時間', number:'認定番号', code:'記録照合コード',
      note:'同一記録の再発行では認定番号と照合コードが一致します。',
      minutes:'分', seconds:'秒'
    },
    en: {
      title:'Certificate of Achievement', GOLD:'Gold Achievement', SILVER:'Silver Achievement', honor:'',
      achieved:'Achieved at', time:'Elapsed time', number:'Certificate number', code:'Record match code',
      note:'Reissues of the same achievement share the certificate number and record match code.',
      minutes:' min ', seconds:' s'
    },
    zh: {
      title:'任务达成证书', GOLD:'金级认证', SILVER:'银级认证', honor:'',
      achieved:'达成时间', time:'用时', number:'证书编号', code:'记录核对码',
      note:'补发同一达成记录时，证书编号和记录核对码保持一致。',
      minutes:'分', seconds:'秒'
    }
  };
  function cleanName(value) {
    const name = String(value).trim().normalize('NFC');
    if (!name || Array.from(name).length > 64 || /[\p{Cc}\p{Cs}\p{Bidi_Control}]/u.test(name)) {
      throw new Error('氏名は1〜64文字で入力してください。制御文字は使えません。');
    }
    return name;
  }
  async function image(url) {
    const source = new URL(url, location.href);
    if (source.origin !== location.origin) throw new Error('認定書ロゴは同一サイトの素材を指定してください。');
    const asset = new Image();
    asset.src = source.href;
    await asset.decode();
    return asset;
  }
  async function render(record, nameInput, settings) {
    const name = cleanName(nameInput);
    const copy = {...(translations[settings.lang] || translations.ja),...settings.labels};
    const {formatJst,formatTime} = globalThis.ManatyAchievementV1;
    const time = formatTime(record.elapsedMs);
    const assets = await Promise.all([image(settings.symbol),image(settings.wordmark),
      document.fonts?.load('600 32px ' + sans,name + copy.title),document.fonts?.ready]);
    const [symbol,wordmark] = assets;
    const canvas = document.createElement('canvas');
    canvas.width=2400;
    canvas.height=1600;
    const context=canvas.getContext('2d');
    if (!context) throw new Error('画像を生成できませんでした。');
    context.scale(2,2);
    const gold=record.tier==='GOLD';
    const tone=gold?'#80571b':'#415969';
    const accent=gold?'#ba8a3d':'#7d939f';
    const soft=gold?'#f7edda':'#e9f0f3';
    function line(text,x,y,size,{color='#183641',weight=600,align='center',width=1010,min=15,mono=false,inkBand=null}={}) {
      const style=mono?'ui-monospace, monospace':sans;
      context.font=weight+' '+size+'px '+style;
      let ink=context.measureText(text);
      const fits=()=>ink.width<=width && (!inkBand||ink.actualBoundingBoxAscent+ink.actualBoundingBoxDescent<=inkBand[1]-inkBand[0]);
      while(!fits() && size>min) {
        size--;
        context.font=weight+' '+size+'px '+style;
        ink=context.measureText(text);
      }
      if(!fits())throw new Error('認定書に収まらない項目があります。');
      if(inkBand)y=Math.max(inkBand[0]+ink.actualBoundingBoxAscent,Math.min(y,inkBand[1]-ink.actualBoundingBoxDescent));
      context.fillStyle=color;
      context.textAlign=align;
      context.fillText(text,x,y);
    }
    function border(x,y,w,h,color,weight) {
      context.strokeStyle=color;
      context.lineWidth=weight;
      context.strokeRect(x,y,w,h);
    }

    context.fillStyle='#fdfbf4';context.fillRect(0,0,1200,800);
    border(20,20,1160,760,'#193d43',2);
    border(29,29,1142,742,accent,1);
    context.fillStyle='#193d43';context.fillRect(47,48,1106,7);
    context.drawImage(symbol,437,66,84,50);
    context.drawImage(wordmark,532,81,220,32);
    line(copy.title,600,176,49,{weight:800});
    context.fillStyle=soft;context.fillRect(429,194,342,54);
    border(429,194,342,54,accent,1);
    line((gold?'★  ':'◆  ')+copy[record.tier]+' / '+record.tier,600,229,25,{color:tone,weight:800,width:318});
    const recipient=name+(copy.honor?' '+copy.honor:'');
    context.font='800 27px '+sans;
    if(context.measureText(recipient).width<=1000){
      line(recipient,600,330,59,{min:20,width:1000,weight:800,inkBand:[261,336]});
    } else {
      const glyphs=typeof Intl.Segmenter==='function'
        ? Array.from(new Intl.Segmenter(settings.lang,{granularity:'grapheme'}).segment(recipient),part=>part.segment)
        : Array.from(recipient);
      const split=Math.ceil(glyphs.length/2);
      line(glyphs.slice(0,split).join(''),600,294,36,{width:1000,weight:800,inkBand:[261,298]});
      line(glyphs.slice(split).join(''),600,333,36,{width:1000,weight:800,inkBand:[300,336]});
    }
    context.fillStyle=accent;context.fillRect(137,349,926,2);
    line(settings.appTitle,600,401,35,{weight:800});
    line(settings.scope(record),600,438,23);
    line(settings.condition(record),600,479,22);
    line(settings.results(record),600,518,21);

    context.fillStyle=soft;context.fillRect(72,550,1056,175);
    border(72,550,1056,175,accent,1);
    context.fillStyle=accent;context.fillRect(598,569,1,136);
    const detail=(label,value,x,y,size=22,mono=false)=>{
      line(label,x,y,17,{color:tone,align:'left',width:480,weight:800});
      line(value,x,y+35,size,{align:'left',width:475,mono});
    };
    detail(copy.achieved,formatJst(record.achievedAt),96,580,24,true);
    detail(copy.time,time.minutes+copy.minutes+time.seconds+copy.seconds,621,580,25,true);
    detail(copy.number,record.number,96,654,21,true);
    detail(copy.code,record.code,621,654,23,true);
    line(copy.note,600,751,16,{width:1030});
    return canvas;
  }

  function png(canvas) {
    return new Promise((resolve,reject)=>canvas.toBlob(blob=>blob?resolve(blob):reject(new Error('PNGを作成できませんでした。')),'image/png'));
  }

  function filename(record) {
    const date = new Date(record.achievedAt).toISOString().replace(/[:.]/g,'-');
    return [record.appId,record.tier,date,record.number].join('_')+'.png';
  }

  globalThis.ManatyCertificateRendererV1=Object.freeze({render,png,filename,cleanName});
})();
