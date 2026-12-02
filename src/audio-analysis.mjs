// Local DSP, not a trained AI model.
export function analyzeAudio(buffer, windowSeconds=.05) {
 const rate=buffer.sampleRate, hop=Math.max(1,Math.round(rate*windowSeconds)), channels=Array.from({length:buffer.numberOfChannels},(_,i)=>buffer.getChannelData(i));
 const frames=[]; let previous=0;
 for(let start=0;start<buffer.length;start+=hop){
  const end=Math.min(start+hop,buffer.length);let sum=0;
  for(const channel of channels)for(let i=start;i<end;i++)sum+=channel[i]**2;
  const rms=Math.sqrt(sum/((end-start)*channels.length));
  frames.push({time:start/rate,rms,strength:Math.max(0,rms-previous)});previous=rms;
 }
 const mean=frames.reduce((s,f)=>s+f.strength,0)/Math.max(1,frames.length);
 const accents=frames.filter((f,i)=>i>0&&i<frames.length-1&&f.strength>mean*2&&f.strength>=frames[i-1].strength&&f.strength>=frames[i+1].strength);
 return {duration:buffer.duration,frames,accents};
}
export async function analyzeFile(file){const ctx=new AudioContext();try{return analyzeAudio(await ctx.decodeAudioData(await file.arrayBuffer()));}finally{await ctx.close();}}
