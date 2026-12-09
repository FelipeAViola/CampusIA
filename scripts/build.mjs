import {readFile,writeFile,mkdir,readdir,rm} from 'node:fs/promises';
import path from 'node:path';
const root=path.resolve(import.meta.dirname,'..');
const types={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.svg':'image/svg+xml','.jpg':'image/jpeg','.png':'image/png'};
export async function readAssets() {
  const assets={};
  async function walk(dir) {
    for(const entry of await readdir(dir,{withFileTypes:true})){
      const file=path.join(dir,entry.name);
      if(entry.isDirectory())await walk(file);
      else assets['/'+path.relative(path.join(root,'public'),file).replaceAll(path.sep,'/')]={
        body:(await readFile(file)).toString('base64'),type:types[path.extname(file)]||'application/octet-stream'
      };
    }
  }
  await walk(path.join(root,'public'));return assets;
}
if(process.argv[1]===import.meta.filename){
  const assets=await readAssets(),source=await readFile(path.join(root,'worker/index.mjs'),'utf8');
  await rm(path.join(root,'dist'),{recursive:true,force:true});
  await mkdir(path.join(root,'dist/server'),{recursive:true});
  await mkdir(path.join(root,'dist/.openai'),{recursive:true});
  await writeFile(path.join(root,'dist/server/index.js'),'const ASSETS='+JSON.stringify(assets)+';\n'+source+'\nexport default createWorker(ASSETS);\n');
  await writeFile(path.join(root,'dist/.openai/hosting.json'),await readFile(path.join(root,'.openai/hosting.json')));
  console.log('Built CampusIA Worker with '+Object.keys(assets).length+' assets.');
}
