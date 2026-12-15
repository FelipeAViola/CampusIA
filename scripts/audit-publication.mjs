import {execFileSync} from 'node:child_process';
import {readFileSync,lstatSync} from 'node:fs';
const git=(...args)=>execFileSync('git',args,{maxBuffer:16*1024*1024});
const root=git('rev-parse','--show-toplevel').toString().trim();process.chdir(root);
const findings=[],fixtures=new Set(['sk-unit-test-credential-1234567890']);
const patterns=[
 ['openai-key',/\bsk-(?:proj-|svcacct-)?[A-Za-z0-9_-]{20,}/g],
 ['github-token',/\b(?:gh[pousr]_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{30,})/g],
 ['site-token',/\bart_v\d+_[A-Za-z0-9_-]{20,}/g],
 ['private-key',/-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/g],
 ['aws-access-key',/\b(?:AKIA|ASIA)[A-Z0-9]{16}\b/g],
 ['database-password',/\b(?:postgres(?:ql)?|mysql|mongodb(?:\+srv)?):\/\/[^\s/:]+:[^\s/@]+@/g],
 ['personal-id',/\b(?:cpf|cnpj)\s*[:=]\s*["']?\d[\d.\/-]{9,18}/gi]
];
function inspect(buffer,location){
 const text=buffer.toString('utf8');
 for(const [kind,pattern] of patterns){pattern.lastIndex=0;for(const match of text.matchAll(pattern))if(!fixtures.has(match[0]))findings.push({kind,location});}
}
const current=git('ls-files','-z','--cached','--others','--exclude-standard').toString().split('\0').filter(Boolean);
function inspectPath(file,location){
 if(/(?:^|\/)\.env(?:\.|$)/.test(file)&&!/(?:^|\/)\.env\.example$/.test(file))findings.push({kind:'real-env-file',location});
 if(/\.(?:db|sqlite|sqlite3|p12|pfx|pem|key)$/.test(file))findings.push({kind:'sensitive-file-type',location});
}
for(const file of current){
 inspectPath(file,file);
 if(lstatSync(file).isFile())inspect(readFileSync(file),'worktree:'+file);
}
const objects=git('rev-list','--objects','--all').toString().trim().split('\n').filter(Boolean);
const historicalPaths=new Set(git('log','--all','--format=','--name-only','-z').toString().split('\0').map(p=>p.replace(/^\n+/, '')).filter(Boolean));
for(const path of historicalPaths)inspectPath(path,'history-path:'+path);
let blobs=0;
for(const entry of objects){
 const split=entry.indexOf(' '),oid=split<0?entry:entry.slice(0,split),path=split<0?'':entry.slice(split+1);
 if(path)inspectPath(path,'history:'+oid);
 const type=git('cat-file','-t',oid).toString().trim();
 if(type==='blob'){blobs++;inspect(git('cat-file','blob',oid),'history:'+oid);}
 if(type==='commit'||type==='tag')inspect(git('cat-file',type,oid),'history:'+oid);
}
const unique=Array.from(new Map(findings.map(f=>[f.kind+f.location,f])).values());
console.log(JSON.stringify({ok:unique.length===0,commits:Number(git('rev-list','--all','--count').toString().trim()),historical_blobs:blobs,current_files:current.length,findings:unique},null,2));
if(unique.length)process.exitCode=1;
