/* E04 Garfield: trapezoid dissection. */
(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory(require('./geometry.js'));else root.PythagorasE04=factory(root.PythagorasGeometry);})(globalThis,function factory(g){
const cases=[[3,4],[4,3],[5,12],[6,8],[8,15]],defaultIndex=0,predictionStep=3,durations=[650,500,500,450,550,500];
const validGuess=x=>['less','equal','greater'].includes(x);
const allowed=(cursor,guess,action)=>validGuess(guess)||cursor<predictionStep-1e-8||!['next','play'].includes(action);
const playTarget=guess=>validGuess(guess)?durations.length:predictionStep;
function build(a,b){
if(![a,b].every(x=>Number.isFinite(x)&&x>0)||!Number.isFinite(a+b))throw RangeError('positive finite legs');
const L=a+b,O=[0,0],P=[a,0],Q=[b,L],R=[0,L],M=[0,b];
return {a,b,L,O,P,Q,R,M,outer:[O,P,Q,R],lower:[O,P,M],upper:[M,Q,R],middle:[M,P,Q],c:Math.hypot(a,b),whole:L*L/2,each:a*b/2,remaining:L*L/2-a*b};
}
function model(index){if(index?.kind==='comparison'){if(!Number.isFinite(index.a)||!Number.isFinite(index.b)||index.a<=0||index.b<=0)throw RangeError('comparison legs');return build(index.a,index.b);}if(!cases[index])throw RangeError('example');return build(...cases[index]);}
return {cases,defaultIndex,predictionStep,durations,validGuess,allowed,playTarget,build,model};
});
