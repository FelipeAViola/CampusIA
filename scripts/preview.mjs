import http from 'node:http';
import {readAssets} from './build.mjs';
import {createWorker} from '../worker/index.mjs';
// Preview is anonymous. Identity is only supplied by the hosted Sites boundary.
const worker=createWorker(await readAssets());
const server=http.createServer(async(req,res)=>{
  try {
    const origin='http://'+req.headers.host;
    const body=[];for await(const chunk of req)body.push(chunk);
    const headers=new Headers(req.headers);
    headers.delete('oai-authenticated-user-id');headers.delete('oai-authenticated-user-email');
    const request=new Request(origin+req.url,{method:req.method,headers,body:['GET','HEAD'].includes(req.method)?undefined:Buffer.concat(body)});
    // Reload static bytes for the normal Sites preview as files are edited.
    const url=new URL(request.url);
    let response;
    if(url.pathname==='/__preview/mobile'){res.writeHead(200,{'content-type':'text/html'});res.end('<!doctype html><html><head><title>CampusIA mobile QA</title></head><body style="margin:0;padding:20px;background:#ddd"><iframe title="CampusIA em 390 pixels" src="/" style="width:390px;height:850px;border:0;background:white"></iframe></body></html>');return;}
    if(!url.pathname.startsWith('/api/')&&!url.pathname.includes('..')){
      const assets=await readAssets();response=await createWorker(assets).fetch(request,{});
    }else response=await worker.fetch(request,{});
    res.writeHead(response.status,Object.fromEntries(response.headers));res.end(Buffer.from(await response.arrayBuffer()));
  }catch{res.writeHead(500);res.end('Preview unavailable');}
});
const args=process.argv.slice(2),arg=(name,fallback)=>args.includes(name)?args[args.indexOf(name)+1]:fallback;
const port=Number(arg('--port',process.env.PORT||4173)),host=arg('--host','0.0.0.0');
server.listen(port,host,()=>console.log('CampusIA preview ready on '+host+':'+port));
