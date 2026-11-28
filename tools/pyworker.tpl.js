/* KalkuGraf – Python (Pyodide) w osobnym wątku */
const PYODIDE='https://cdn.jsdelivr.net/pyodide/v0.29.3/full/';
const SHIM=__SHIM__;
const SHIMMODS=new Set(['turtle','matplotlib','kandinsky','casioplot','ti_plotlib','ion']);
let py=null,lines=[];
self.nextLine=()=>lines.length?lines.shift():undefined;
self.postGfx=s=>postMessage({t:'gfx',s});
async function boot(){
 importScripts(PYODIDE+'pyodide.js');
 py=await loadPyodide({indexURL:PYODIDE});
 py.setStdout({batched:s=>postMessage({t:'out',s:s+'\n'})});
 py.setStderr({batched:s=>postMessage({t:'err',s:s+'\n'})});
 py.runPython(SHIM);
 postMessage({t:'ready',v:py.runPython('import sys; sys.version.split()[0]'),pv:py.version});
}
const ready=boot().catch(e=>{postMessage({t:'fatal',s:String(e&&e.message||e)});throw e});
function clean(msg){const L=msg.split('\n');const i=L.findIndex(l=>/File "<(skrypt|stdin)>"/.test(l));return i>0?'Traceback (most recent call last):\n'+L.slice(i).join('\n'):msg}
onmessage=async e=>{
 const {code,stdin,mode,id}=e.data;
 try{await ready}catch(x){postMessage({t:'done',id,ok:false});return}
 lines=(stdin||'').split('\n');if(lines.length&&lines[lines.length-1]==='')lines.pop();
 try{
  let imps=[];try{imps=py.pyodide_py.code.find_imports(code).toJs().filter(m=>!SHIMMODS.has(m.split('.')[0]))}catch(_){}
  if(imps.length)await py.loadPackagesFromImports(imps.map(m=>'import '+m).join('\n'),{messageCallback:m=>postMessage({t:'info',s:m+'\n'}),errorCallback:m=>postMessage({t:'info',s:m+'\n'})});
  const fn=py.globals.get(mode==='repl'?'_repl':'_run');fn(code);fn.destroy();
  postMessage({t:'done',id,ok:true});
 }catch(err){
  postMessage({t:'err',s:clean(String(err&&err.message||err))+'\n'});
  try{const f=py.globals.get('_flush');f();f.destroy()}catch(_){}
  postMessage({t:'done',id,ok:false});
 }
};
