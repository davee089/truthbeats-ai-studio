export function planScenes(duration, count, energy = []) {
 if (!Number.isFinite(duration)||duration<=0||!Number.isInteger(count)||count<1) throw Error("Invalid duration or count");
 const cuts=[0]; const step=duration/count;
 for(let i=1;i<count;i++){const target=i*step; const candidates=energy.filter(x=>Math.abs(x.time-target)<step*.22 && x.time>cuts.at(-1)); candidates.sort((a,b)=>b.strength-a.strength); cuts.push(candidates[0]?.time??target);}
 cuts.push(duration); return cuts.slice(0,-1).map((start,i)=>({image:i,start,end:cuts[i+1]}));
}
export function sceneAt(scenes,t){return scenes.find(s=>t>=s.start&&t<s.end)??scenes.at(-1);}
