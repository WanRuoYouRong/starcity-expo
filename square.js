const SQUARE_QR="data:image/png;base64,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";
const el=x=>document.getElementById(x),escapeText=x=>String(x||'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
const args=new URLSearchParams(location.search),mode=args.has('w')?'w':args.has('p')?'p':'',slug=args.get(mode);let rows=[];
let feed,selected,items,category='全部',pageName='学员作品广场',link,app,qrImage,busy=false;
const palettes=[['#193f56','#ffcd62','#66ceb6'],['#f7c35e','#aa442d','#fff5de'],['#afe0d2','#185353','#ffdd8e'],['#d4cff4','#514684','#ffffec'],['#ffb5a2','#8c3444','#ffef9e']];
const types=['趣味游戏','创意工具','故事与艺术','探索与学习','互动网页'];
function illustration(j,wide=false){
 let [bg,ink,pop]=palettes[j];
 const motif=[
 '<path d="M-83 36 Q-68-54-36-40 Q0-30 36-40 Q68-54 83 36 Q80 72 48 48 L27 26H-27L-48 48Q-80 72-83 36Z" fill="currentColor"/><path d="M-48 -24V12M-66-6H-30" stroke="'+bg+'" stroke-width="11"/><circle cx="38" cy="0" r="8" fill="'+bg+'"/><circle cx="56" cy="-16" r="8" fill="'+bg+'"/>',
 '<circle r="55" fill="currentColor"/><circle r="42" fill="'+bg+'"/><path d="M0 -28 V0 L26 10M-12 -66H12" stroke="currentColor" stroke-width="10" stroke-linecap="round" fill="none"/>',
 '<path d="M-83 35L-83 -48Q-33-59 0-36Q33-59 83-48V35Q33 27 0 49Q-33 27-83 35" fill="currentColor"/><path d="M0 -36V49M-60-22L-20-16M-60 -2L-20 4" stroke="'+bg+'" stroke-width="5"/><path d="M38-30L44-10L62-4L44 3L38 22L32 3L15-4L32-10Z" fill="'+pop+'"/>',
 '<circle r="52" fill="currentColor"/><ellipse rx="97" ry="18" stroke="'+pop+'" fill="none" stroke-width="9" transform="rotate(-20)"/><circle cx="-19" cy="-23" r="11" fill="'+pop+'"/>',
 '<rect x="-80" y="-50" width="160" height="105" rx="13" fill="currentColor"/><path d="M-80-23H80M-37-5L-56 13L-37 31M37-5L56 13L37 31M10-12L-10 34" fill="none" stroke="'+bg+'" stroke-width="7"/><circle cx="-65" cy="-37" r="4" fill="'+bg+'"/><circle cx="-51" cy="-37" r="4" fill="'+bg+'"/>'
 ][j];
 return `<svg aria-hidden="true" viewBox="0 0 400 198" preserveAspectRatio="xMidYMid slice"><rect width="400" height="198" fill="${bg}"/><circle cx="50" cy="190" r="80" fill="${pop}" opacity=".35"/><circle cx="345" cy="15" r="60" fill="none" stroke="${ink}" stroke-width="2" opacity=".45"/><path d="M0 62Q70 0 123 109T400 145" stroke="${pop}" opacity=".7" stroke-dasharray="4 7" stroke-width="3" fill="none"/><path d="M68 26L74 46L94 52L74 58L68 78L62 58L42 52L62 46Z M325 114L331 134L351 140L331 146L325 166L319 146L299 140L319 134Z" fill="${pop}"/><g transform="translate(200 99) rotate(-10)" color="${ink}">${motif}</g></svg>`
}
const heroArt=`<svg aria-hidden="true" viewBox="0 0 470 295"><ellipse cx="234" cy="158" rx="205" ry="88" stroke="#80beac" stroke-width="2" fill="none" transform="rotate(-18 234 158)" stroke-dasharray="6 8"/><circle cx="365" cy="65" r="24" fill="#ff9474"/><circle cx="70" cy="221" r="16" fill="#70cfae"/><circle cx="234" cy="145" r="115" fill="#1b4b5d"/><g transform="translate(204 149) rotate(-14)"><rect x="-107" y="-81" height="148" width="209" rx="21" fill="#ffcf62"/><circle cx="-87" cy="-60" r="5" fill="#173748"/><circle cx="-70" cy="-60" r="5" fill="#173748"/><rect x="-90" y="-42" width="176" height="92" rx="8" fill="#fff6db"/><path d="M-42 -20L-65 4L-42 28 M-8-23L-21 31 M17-20L39 4L17 28" fill="none" stroke="#15394a" stroke-width="10" stroke-linecap="round"/></g><g transform="translate(307 186) rotate(12)"><rect x="-63" y="-63" width="126" height="126" rx="27" fill="#8cd7bf" stroke="#13394a" stroke-width="7"/><path d="M-15-29L32 0L-15 29Z" fill="#13394a" stroke="#13394a" stroke-width="12" stroke-linejoin="round"/></g><g font-size="44" fill="#ffda81"><text x="59" y="80">✦</text><text x="387" y="180">✦</text></g></svg>`;
function card(x){
 let path='?w='+x.slug;
 return `<article class="card"><a href="${path}" aria-label="试玩 ${escapeText(x.title)}">${illustration(Math.max(0,types.indexOf(x.category)))}<div class="desc"><span class="tag">${x.category}</span><h3>${escapeText(x.title)}</h3><p>${escapeText(x.description||'打开作品，亲手试一试。')}</p></div></a><div class="meta"><a href="?p=${x.artist}"><i>${x.alias[0]}</i>　${x.alias}</a><a href="${path}">开始体验 →</a></div></article>`
}
function renderCards(){
 const q=el('search').value.toLowerCase().trim();
 const arr=items.filter(x=>(category==='全部'||category===x.category)&&[x.title,x.description,x.alias].join(' ').toLowerCase().includes(q));
 el('resultCount').textContent=arr.length+' 件';
 el('cards').innerHTML=arr.map(card).join('')||`<div class="empty"><div class="glyph">✦</div><h2>${items.length?'没找到符合条件的作品':'等待第一件作品亮相'}</h2><p class="muted">${items.length?'换个关键词或看看其他类别。':'老师审核通过后，作品会出现在这里。'}</p>${items.length?'<button onclick="resetFilters()">清除筛选</button>':'<button onclick="location.reload()">刷新广场</button>'}</div>`;
}
function resetFilters(){el('search').value='';choose('全部')}
function choose(k){category=k;for(let x of el('filters').children)x.classList.toggle('on',x.textContent===k);renderCards()}
function browse(){
 items=feed.items.filter(x=>mode!=='p'||x.artist===slug);
 if(mode==='p'&&!items.length)return missing();
 let profile=mode==='p';
 if(profile)pageName=items[0].alias+'的作品集';
 el('main').innerHTML=(profile?`<section class="folio"><div class="avatar">${items[0].alias[0]}</div><div><small>个人作品集</small><h1>${items[0].alias}</h1><p>已发布 ${items.length} 件作品</p></div><button class="fill" onclick="sharePage()">分享作品集 ↗</button></section>`:`<section class="hero"><article><div class="label">星城造物社　 /　 学员作品展</div><h1>把想法做成作品</h1><p>打开孩子亲手设计的网页、小游戏和工具。<br>点开作品就能玩，无需注册。</p>${items.length?'<button onclick="surprise()">随机试玩　↗</button>':'<button onclick="sharePage()">分享广场　↗</button>'}</article>${heroArt}</section>`)+`<div class="row discover"><h2>${profile?'我的作品':'探索作品'}</h2><span id="resultCount"></span><input id="search" type="search" aria-label="搜索作品" placeholder="搜索作品或作者化名" oninput="renderCards()"></div><div id="filters"></div><div class="grid" id="cards"></div>`;
 for(let k of ['全部',...types]){let b=document.createElement('button');b.textContent=k;b.onclick=()=>choose(k);el('filters').append(b)}choose('全部')
}
function surprise(){location.href='?w='+items[Math.floor(Math.random()*items.length)].slug}
function start(){if(app.kind==='html')runFrame(el('experience'),app.html,el('error'));else{el('experience').className='legacy';play(el('experience'),app)}}
function expand(){let box=el('board');box.classList.toggle('expanded');let on=box.classList.contains('expanded');el('expand').textContent=on?'收起':'放大';document.body.style.overflow=on?'hidden':''}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&el('board')?.classList.contains('expanded'))expand()});
function missing(){el('main').innerHTML='<section class="empty"><h1>暂时无法打开</h1><p>作品可能已下架，或网络暂时无法读取作品。请稍后刷新。</p><a href="./" class="button fill">浏览其他作品</a></section>';document.querySelector('.share').hidden=true}
async function get(path){
 if(path==='/feed'){
 const request=async(url,headers={})=>{
 const r=await fetch(url,{headers,cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(9000)});
 if(!r.ok)throw Error();return (await r.json()).rows
 };
 try{rows=await request('https://raw.githubusercontent.com/WanRuoYouRong/starcity-expo/exhibits/showcase.json?v='+Math.floor(Date.now()/30000))}
 catch{rows=await request('https://api.github.com/repos/WanRuoYouRong/starcity-expo/contents/showcase.json?ref=exhibits',{Accept:'application/vnd.github.raw+json'})}
 return {base:'https://wanruoyourong.github.io/starcity-expo',scope:'公网作品展示 · 化名发布',items:rows.map(x=>x.item)}
 }
 if(path==='/qr-square')return {png:SQUARE_QR};
 const row=rows.find(x=>x.item[mode==='w'?'slug':'artist']===slug);if(!row)throw Error();
 return path.startsWith('/play/')?row:{png:mode==='w'?row.workQR:row.portfolioQR}
}
async function view(){
 let data=await get('/play/'+slug);selected=data.item;app=data.app;pageName=selected.title;
 let more=feed.items.filter(x=>x.artist===selected.artist&&x.slug!==slug);
 el('main').innerHTML=`<section class="worktitle"><span class="tag">${selected.category}</span><h1>${escapeText(pageName)}</h1><a class="author" href="?p=${selected.artist}">${selected.alias}　/　查看个人作品集 ↗</a><p>${escapeText(selected.description)}</p></section>
 <section class="board" id="board"><div class="bar"><b>作品体验</b><button class="push" onclick="start()">重玩</button><button id="expand" onclick="expand()">放大</button><button class="fill" onclick="sharePage()">分享</button></div><div id="experience"></div><div id="error" role="status"></div></section>
 <div class="panel row"><div><b>喜欢这个作品？</b><br><small>把体验链接或二维码发给家人。请勿在作品中输入个人信息。</small></div><button class="push fill" onclick="sharePage()">生成分享卡</button></div>${more.length?'<h2>同一作者的其他作品</h2><div class="grid">'+more.map(card).join('')+'</div>':''}`;
 start()
}
async function sharePage(){
 let path=mode==='w'?'/qr-work/'+slug:mode==='p'?'/qr-artist/'+slug:'/qr-square';
 el('shareContent').innerHTML='<b>准备分享卡…</b>';el('sheet').showModal();
 try{
 let res=await get(path);qrImage=res.png;
 el('shareContent').innerHTML=`<b>扫码${mode==='w'?'试玩':'浏览'}</b><img class="qr" alt="分享二维码" src="${qrImage}"><h3>${escapeText(pageName)}</h3><small>${feed.scope==='同一局域网'?'请连接与教师机可互通的 Wi-Fi。链接离开该网络后不可用。':feed.scope==='仅本机'?'当前仅本机可用，请连接机房网络后重启。':'扫码或打开链接直接访问。'}</small><input aria-label="分享链接" id="link" readonly value="${escapeText(link)}"><div class="actions"><button onclick="copyLink()">复制链接</button><button class="fill" onclick="savePoster()">保存分享卡</button>${navigator.share?'<button onclick="systemShare()">系统分享</button>':''}</div><small id="status" role="status"></small>`
 }catch{el('shareContent').textContent='暂时无法获取二维码，请刷新页面。'}
}
async function copyLink(){el('link').select();let ok=false;try{await navigator.clipboard.writeText(link);ok=true}catch{try{ok=document.execCommand('copy')}catch{}}el('status').textContent=ok?'已复制链接':'请长按上方地址复制'}
async function systemShare(){try{await navigator.share({title:pageName,text:pageName+' · 星城造物社',url:link})}catch(e){if(e.name!=='AbortError')copyLink()}}
async function savePoster(){
 const canvas=document.createElement('canvas');canvas.width=900;canvas.height=1200;let c=canvas.getContext('2d');
 c.fillStyle='#143c4a';c.fillRect(0,0,900,1200);c.fillStyle='#ffda77';c.fillRect(0,0,900,18);
 c.font='bold 36px sans-serif';c.fillText('✦　星城造物社　 /　 学员作品展',60,95);
 c.fillStyle='white';c.font='bold 52px sans-serif';let lines=[''];for(let ch of pageName){if(c.measureText(lines.at(-1)+ch).width>775)lines.push('');lines[lines.length-1]+=ch}lines.slice(0,3).forEach((s,k)=>c.fillText(s,60,194+k*68));
 c.font='32px sans-serif';c.fillStyle='#bde9db';c.fillText(selected?.alias||'青少年 AI 创作营',60,395);
 const img=new Image();img.src=qrImage;await img.decode();c.imageSmoothingEnabled=false;c.drawImage(img,170,458,560,560);
 c.fillStyle='#ffda77';c.font='bold 36px sans-serif';c.textAlign='center';c.fillText(mode==='w'?'扫码直接体验作品':'扫码查看更多作品',450,1094);
 c.fillStyle='white';c.font='26px sans-serif';c.fillText(feed.scope==='同一局域网'?'请在同一局域网内打开':feed.scope==='仅本机'?'仅本机可用':'打开相机扫描二维码',450,1154);
 let a=document.createElement('a');a.href=canvas.toDataURL('image/png');a.download='星城造物社-'+pageName+'.png';a.click();
 el('status').textContent='如未下载，可长按下方图片保存。';let old=el('poster');if(old)old.remove();let pic=new Image();pic.id='poster';pic.src=a.href;pic.style.width='100%';el('shareContent').append(pic)
}
(async()=>{try{feed=await get('/feed');link=feed.base+'/'+(mode?'?'+mode+'='+slug:'');el('scope').textContent=feed.scope==='同一局域网'?'仅限同一局域网访问':feed.scope;if(mode==='w')await view();else browse();document.querySelector("header .share").disabled=false;document.title=pageName+' · 星城造物社'}catch{missing()}})()

