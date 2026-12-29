// Only loaded in the private preview. Override the first generated question only.
addEventListener('DOMContentLoaded',()=>{
  const param=new URLSearchParams(location.search);
  const example=param.get('example');
  if(param.has('stage')||!['product','square'].includes(example))return;
  const product=example==='product',stage=product?4:2;
  const generate=window.equation;
  let sample;
  for(let i=0;i<3000;i++){
    const q=generate(stage,0);
    if(product?q.q==='(x-3)(x+2)=0':q.extra.b===-6&&q.extra.c===2){
      sample=q;
      break;
    }
  }
  if(!sample)return;
  try {
    window.equation=()=>sample;
    start(stage);
  } finally {window.equation=generate}
});
