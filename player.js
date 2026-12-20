function play(box,app){
if(app.kind==='html')return codeViewer(box,app);
const el=(tag,str,parent=box)=>{let x=document.createElement(tag);x.textContent=str;parent.append(x);return x};
let pos=0,hits=new Set();
function draw(){
box.replaceChildren();box.style.setProperty('--brand',app.color);
el('small',({rules:'规则挑战',quiz:'趣味问答',draw:'灵感抽签',list:'行动清单'})[app.kind]);el('h2',app.title);el('p',app.intro);
let a=app.items,x=a[pos];const btn=(s,click)=>el('button',s).onclick=click;
if(app.kind==='draw'){let out=el('section','准备好了吗？');btn('抽取一张 →',()=>{let t=a[Math.floor(Math.random()*a.length)];out.textContent=t.q+'　'+t.a+'　'+t.why});return}
if(app.kind==='list'){let result=el('b','');let sum=()=>result.textContent='已完成 '+hits.size+' / '+a.length;sum();a.forEach((t,i)=>{let row=el('label','');let c=el('input','',row);c.type='checkbox';c.checked=hits.has(i);c.onchange=()=>{if(c.checked)hits.add(i);else hits.delete(i);sum()};el('span',t.q+' · '+t.a+' '+t.why,row)});btn('重置',()=>{hits.clear();draw()});return}
let sel=el('select','');a.forEach((t,i)=>{el('option',(i+1)+'　'+t.q,sel)});sel.selectedIndex=pos;sel.onchange=()=>{pos=sel.selectedIndex;draw()};
let card=el('section',x.q);
if(app.kind==='rules'&&/星形|圆形/.test(x.q)){
let blue=x.q.includes('蓝');
let paint=()=>{card.style.color=blue?'#2059a7':'#b73325';card.textContent=(blue?'蓝色':'红色')+x.q.replace(/红色|蓝色/g,'')};
paint();btn('换颜色',()=>{blue=!blue;paint()});
}
let out=document.createElement('p');out.setAttribute('aria-live','polite');
for(let option of [...new Set(a.map(t=>t.a))].sort())btn(option,()=>{if(option===x.a){hits.add(pos);out.textContent='✓ 正确！'+x.why+'　已通过 '+hits.size+'/'+a.length}else out.textContent='还差一步，看看题目再选一次。'});
box.append(out);btn('下一题 →',()=>{pos=(pos+1)%a.length;draw()})}
draw()}
