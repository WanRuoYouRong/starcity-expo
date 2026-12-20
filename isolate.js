// Preview documents are untrusted. Keep the sandbox outside student control.
const frames=new WeakMap();
let pausedPreview=new URLSearchParams(location.search).get('safe')==='1';
function sandboxHTML(html){
 const policy="default-src 'none'; connect-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data: blob:; font-src data:; media-src blob: data:; frame-src 'none'; object-src 'none'; worker-src 'none'; base-uri 'none'; form-action 'none'";
 const monitor=`<script>
 (()=>{const send=m=>parent.postMessage({campPreview:String(m).slice(0,300)},'*');
 addEventListener('error',e=>send(e.message+'（行 '+e.lineno+'）'));
 addEventListener('unhandledrejection',e=>send(e.reason));
 addEventListener('securitypolicyviolation',e=>send('预览限制了外部资源或操作：'+e.violatedDirective));
 addEventListener('load',()=>setTimeout(()=>{
  for(const el of Array.from(document.querySelectorAll('button,input,select,textarea')).slice(0,40)){
   if(el.disabled||getComputedStyle(el).visibility==='hidden')continue;
   const r=el.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
   if(!r.width||!r.height||x<0||x>=innerWidth||y<0||y>=innerHeight)continue;
   const top=document.elementFromPoint(x,y);
   if(top&&!el.contains(top)){send('请检查布局：'+(el.id||el.tagName)+' 可能被 '+(top.id||top.tagName)+' 遮住。');break}
  }
 },350));
 document.addEventListener('click',e=>{const a=e.target.closest?.('a');if(a&&!(a.getAttribute('href')||'').startsWith('#'))e.preventDefault()},true);
 document.addEventListener('submit',e=>e.preventDefault(),true);
 })();
 <\/script>`.replaceAll('\n','');
 return `<!doctype html><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="${policy}"><meta name="referrer" content="no-referrer"><meta name="viewport" content="width=device-width,initial-scale=1">${monitor}`+html.replace(/^\s*<!doctype[^>]*>/i,'');
}
function runFrame(host,html,error){
 host.replaceChildren();if(error)error.textContent='';
 if(pausedPreview){
  const run=document.createElement('button');run.textContent='预览已暂停，点击恢复运行';
  run.onclick=()=>{pausedPreview=false;runFrame(host,html,error)};host.append(run);return;
 }
 const iframe=document.createElement('iframe');
 iframe.setAttribute('sandbox','allow-scripts');
 iframe.setAttribute('allow',"camera 'none'; microphone 'none'; geolocation 'none'; clipboard-read 'none'; clipboard-write 'none'");
 iframe.title='隔离运行的作品预览';iframe.referrerPolicy='no-referrer';iframe.srcdoc=sandboxHTML(html);
 host.append(iframe);if(error)frames.set(iframe.contentWindow,error);
}
window.addEventListener('message',e=>{
 let out=frames.get(e.source);
 if(out?.isConnected&&e.origin==='null'&&typeof e.data?.campPreview==='string')out.textContent=e.data.campPreview.slice(0,300);
});
