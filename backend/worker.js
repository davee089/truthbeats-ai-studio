export default {
 async fetch(request, env) {
 const headers = {"Content-Type":"application/json","Access-Control-Allow-Origin":"https://davee089.github.io","Access-Control-Allow-Methods":"GET, POST, OPTIONS","Access-Control-Allow-Headers":"Content-Type, Authorization, X-Studio-Token","Cache-Control":"no-store"};
 if(request.method==="OPTIONS") return new Response(null,{status:204,headers});
 if(request.method==="GET") return new Response(JSON.stringify({studio:"TRUTHBEATS AI DIRECTOR",version:"1.5-bootstrap",status:"online",geminiConfigured:!!env.GEMINI_API_KEY,accessTokenConfigured:!!env.STUDIO_ACCESS_TOKEN,alignmentReady:false}),{headers});
 return new Response(JSON.stringify({error:"Audio and storyboard endpoints not yet enabled"}),{status:503,headers});
 }
};