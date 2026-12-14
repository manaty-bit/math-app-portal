/* Phase 02 shell state; no mathematical engine yet. */
const levels=[
  {
    "id": "E",
    "ja": "算数",
    "en": "Elementary",
    "stages": [
      [
        "E01",
        "方眼と3つの正方形",
        "Three squares"
      ],
      [
        "E02",
        "4枚の三角形の並べ替え",
        "Rearrange four triangles"
      ],
      [
        "E03",
        "切り貼りパズル",
        "Dissection puzzle"
      ],
      [
        "E04",
        "ガーフィールドの証明",
        "Garfield’s proof"
      ]
    ]
  },
  {
    "id": "J",
    "ja": "中学数学",
    "en": "Junior high",
    "stages": [
      [
        "J01",
        "相似による証明",
        "Similar triangles"
      ],
      [
        "J02",
        "文字式による証明",
        "Algebraic proof"
      ],
      [
        "J03",
        "ユークリッドの証明",
        "Euclid’s proof"
      ],
      [
        "J04",
        "相似図形への一般化",
        "Similar figures"
      ]
    ]
  },
  {
    "id": "H",
    "ja": "高校数学",
    "en": "Senior high",
    "stages": [
      [
        "H01",
        "余弦定理への一般化",
        "Law of cosines"
      ],
      [
        "H02",
        "トレミーの定理",
        "Ptolemy’s theorem"
      ],
      [
        "H03",
        "ベクトルの内積",
        "Dot product"
      ]
    ]
  },
  {
    "id": "U",
    "ja": "大学数学",
    "en": "University",
    "stages": [
      [
        "U01",
        "高次元への拡張",
        "Higher dimensions"
      ],
      [
        "U02",
        "内積空間・直交射影",
        "Inner products and projection"
      ],
      [
        "U03",
        "関数空間の三平方",
        "Orthogonal functions"
      ]
    ]
  },
  {
    "id": "X",
    "ja": "現代数学・証明研究",
    "en": "Modern math & proofs",
    "stages": [
      [
        "X01",
        "証明を組み立てる",
        "Proof search"
      ],
      [
        "X02",
        "証明の根拠を見抜く",
        "Proof checking"
      ],
      ["X03","距離を変える数学","Geometry of norms"]
    ]
  }
];
const stages=[
  {
    "id": "E01",
    "ja": "方眼と3つの正方形",
    "en": "Three squares",
    "level": "E",
    "status": "implemented",
    "modes": ["observe","predict"]
  },
  {
    "id": "E02",
    "ja": "4枚の三角形の並べ替え",
    "en": "Rearrange four triangles",
    "level": "E",
    "status": "implemented",
    "modes": ["observe","predict","explore"]
  },
  {
    "id": "E03",
    "ja": "切り貼りパズル",
    "en": "Dissection puzzle",
    "level": "E",
    "status": "implemented",
    "modes": ["explore","puzzle"]
  },
  {
    "id": "E04",
    "ja": "ガーフィールドの証明",
    "en": "Garfield’s proof",
    "level": "E",
    "status": "implemented",
    "modes": ["observe","predict"]
  },
  {
    "id": "J01",
    "ja": "相似による証明",
    "en": "Similar triangles",
    "level": "J",
    "status": "implemented",
    "modes": ["observe","predict"]
  },
  {
    "id": "J02",
    "ja": "文字式による証明",
    "en": "Algebraic proof",
    "level": "J",
    "status": "implemented",
    "modes": ["observe","predict","explore"]
  },
  {
    "id": "J03",
    "ja": "ユークリッドの証明",
    "en": "Euclid’s proof",
    "level": "J",
    "status": "implemented",
    "modes": ["observe","predict"]
  },
  {
    "id": "J04",
    "ja": "相似図形への一般化",
    "en": "Similar figures",
    "level": "J",
    "status": "implemented",
    "modes": ["observe","predict","explore"]
  },
  {
    "id": "H01",
    "ja": "余弦定理への一般化",
    "en": "Law of cosines",
    "level": "H",
    "status": "implemented",
    "modes": ["observe","predict","explore"]
  },
  {
    "id": "H02",
    "ja": "トレミーの定理",
    "en": "Ptolemy’s theorem",
    "level": "H",
    "status": "implemented",
    "modes": ["observe","predict","explore"]
  },
  {
    "id": "H03",
    "ja": "ベクトルの内積",
    "en": "Dot product",
    "level": "H",
    "status": "implemented",
    "modes": ["observe","predict","explore"]
  },
  {
    "id": "U01",
    "ja": "高次元への拡張",
    "en": "Higher dimensions",
    "level": "U",
    "status": "implemented",
    "modes": ["observe","predict","explore"]
  },
  {
    "id": "U02",
    "ja": "内積空間・直交射影",
    "en": "Inner products and projection",
    "level": "U",
    "status": "implemented",
    "modes": ["observe","predict","explore"]
  },
  {
    "id": "U03",
    "ja": "関数空間の三平方",
    "en": "Orthogonal functions",
    "level": "U",
    "status": "implemented",
    "modes": ["observe","predict","explore"]
  },
  {
    "id": "X01",
    "ja": "証明を組み立てる",
    "en": "Proof search",
    "level": "X",
    "status": "implemented",
    "modes": ["explore","predict"]
  },
  {
    "id": "X02",
    "ja": "証明の根拠を見抜く",
    "en": "Proof checking",
    "level": "X",
    "status": "implemented",
    "modes": ["explore","predict"]
  },
  {"id":"X03","ja":"距離を変える数学","en":"Geometry of norms","level":"X","status":"implemented","modes":["observe","predict","explore"]}
];
function initial(){return {stageId:"E01",stepId:0,progress:0,parameters:{},playback:"idle",mode:null,theme:"simple",locale:"ja",presentation:false,flipped:false};}
function reduce(s,a){switch(a.type){
case "stage": if(!stages.some(x=>x.id===a.id)||s.stageId===a.id)return s;return {...s,stageId:a.id,stepId:0,progress:0,parameters:{},playback:"idle",mode:null};
case "level":{const l=levels.find(x=>x.id===a.id);return l?reduce(s,{type:"stage",id:l.stages[0][0]}):s;}
case "adjacent":{if(![-1,1].includes(a.delta))return s;const i=stages.findIndex(x=>x.id===s.stageId)+a.delta;return stages[i]?reduce(s,{type:"stage",id:stages[i].id}):s;}
case "theme":return {...s,theme:s.theme==="simple"?"fun":"simple"};
case "locale":return ["ja","en"].includes(a.value)?{...s,locale:a.value}:s;
case "presentation":return {...s,presentation:!s.presentation};
case "flip":return {...s,flipped:!s.flipped};
case "home":return {...initial(),theme:s.theme,locale:s.locale,flipped:s.flipped};
default:return s;}}
const api={levels,stages,initial,reduce};
if(typeof module==='object'&&module.exports)module.exports=api;else globalThis.PythagorasCore=api;
