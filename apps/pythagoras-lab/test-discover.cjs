'use strict';
const assert = require('node:assert/strict');
const {model} = require('./discover.js');

// Recover area and orientation from the drawn vertices independently.
const vector = ([x,y],[u,v])=>[u-x,v-y];
const cross = ([x,y],[u,v])=>x*v-y*u;
const dot = ([x,y],[u,v])=>x*u+y*v;
for (let a=2; a<=8; a++) for (let b=2; b<=8; b++) {
  const {corners,squares,areas,choices} = model(a,b);
  const [origin,top,right] = corners;
  assert.equal(dot(vector(origin,top),vector(origin,right)),0);
  assert.deepEqual(areas,[a**2,b**2,a**2+b**2]);
  assert.equal(new Set(choices).size,3);
  assert.equal(choices[1],areas[2]);
  squares.forEach((square,i)=>{
    const [p,q,r] = square;
    const opposite = [right,top,origin][i];
    const edges = square.map((v,j)=>vector(v,square[(j+1)%4]));
    assert.ok(corners.includes(p) && corners.includes(q));
    assert.ok(cross(edges[0],vector(p,opposite))*cross(edges[0],vector(p,r)) < 0);
    assert.equal(Math.abs(cross(edges[0],edges[1])),areas[i]);
    edges.forEach((u,k)=>{
      assert.equal(dot(u,u),areas[i]);
      assert.equal(Math.abs(dot(u,edges[(k+1)%4])),0);
    });
  });
}
console.log('Discovery: 49 right triangles, 147 outward squares and unique area predictions passed.');
