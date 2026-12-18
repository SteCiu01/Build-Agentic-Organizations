import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {traceSpacing, TRACE_PIXELS_PER_SECOND} from '../src/simulator.js';
assert.equal(TRACE_PIXELS_PER_SECOND,54);
for (const length of [20,36,64,100,170,490]) {
 const offsets=traceSpacing(length);
 assert.ok(offsets.length>=1&&offsets.length<=3);
 if(length<60)assert.equal(offsets.length,1);
 for(let i=1;i<offsets.length;i++)assert.ok(offsets[i]-offsets[i-1]>=30);
 assert.ok(length-offsets.at(-1)>=30||offsets.length===1);
}
assert.ok(!readFileSync(new URL('../src/simulator.js',import.meta.url),'utf8').includes("setAttribute('marker-end'"));
console.log('PASS constant speed and bead spacing; no arrow markers');
