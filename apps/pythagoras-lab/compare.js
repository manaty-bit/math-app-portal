(function(root,factory){const m=factory();if(typeof module==='object'&&module.exports)module.exports=m;else root.PythagorasCompare=m;})(globalThis,function factory(){
const ids=['E02','E04','J01','J02','J03','J04'],validSide=x=>Number.isFinite(x)&&x>=1&&x<=8&&Number.isInteger(x*2),validPair=(a,b)=>validSide(a)&&validSide(b);
function initial(){return {a:3,b:4,left:'J01',right:'E04'}}
function reduce(s,action){if(action.type==='sides'){return validPair(action.a,action.b)?{...s,a:action.a,b:action.b}:s}if(action.type==='choose'&&['left','right'].includes(action.side)&&ids.includes(action.id)&&s[action.side==='left'?'right':'left']!==action.id)return {...s,[action.side]:action.id};if(action.type==='swap')return {...s,left:s.right,right:s.left};if(action.type==='reset')return initial();return s}
function argument(a,b){if(!validPair(a,b))throw RangeError('comparison legs');return {kind:'comparison',a,b}}
return {ids,validPair,initial,reduce,argument};
});