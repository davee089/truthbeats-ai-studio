import {test} from 'node:test';import assert from 'node:assert/strict';import {planScenes,sceneAt} from '../src/timeline.mjs';
test('covers full duration',()=>{const s=planScenes(300,25);assert.equal(s[0].start,0);assert.equal(s.at(-1).end,300);s.forEach((v,i)=>{assert.ok(v.end>v.start);if(i)assert.equal(v.start,s[i-1].end)});});
test('uses nearby musical accent',()=>assert.equal(planScenes(20,2,[{time:11,strength:1}])[0].end,11));
test('rejects invalid input',()=>assert.throws(()=>planScenes(0,2)));
test('selects active scene',()=>assert.equal(sceneAt(planScenes(20,2),12).image,1));
