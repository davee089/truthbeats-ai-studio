import {test} from 'node:test';import assert from 'node:assert/strict';import {analyzeAudio} from '../src/audio-analysis.mjs';
test('detects synthetic onset',()=>{const samples=new Float32Array(1000);samples.fill(1,400,450);const a=analyzeAudio({sampleRate:1000,length:1000,numberOfChannels:1,duration:1,getChannelData:()=>samples});assert.equal(a.accents[0].time,.4);});
