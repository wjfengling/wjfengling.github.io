(() => {
 const {pages} = Fengling;
 const slides = `<div class="slides"><div class="scene wide visible" aria-hidden="false" data-label="深夜洗衣房"><img src="assets-feng/wide-1920.webp" srcset="assets-feng/wide-1152.webp 1152w, assets-feng/wide-1920.webp 1920w" sizes="100vw" alt="整排洗衣机和湿漉漉的过道正对出口" width="1920" height="1080" fetchpriority="high"></div><div class="scene glow" aria-hidden="true" data-label="灯光异变"><img src="assets-feng/glow-1920.webp" srcset="assets-feng/glow-1152.webp 1152w, assets-feng/glow-1920.webp 1920w" sizes="100vw" alt="红色顶灯映在积水里" width="1920" height="1080" loading="lazy"></div><div class="scene glass" aria-hidden="true" data-label="雨夜街景"><img src="assets-feng/glass-1920.webp" srcset="assets-feng/glass-1152.webp 1152w, assets-feng/glass-1920.webp 1920w" sizes="100vw" alt="玻璃窗外的霓虹灯与等候区座椅" width="1920" height="1080" loading="lazy"></div><div class="scene angled" aria-hidden="true" data-label="滚筒之间"><img src="assets-feng/angled-1920.webp" srcset="assets-feng/angled-1152.webp 1152w, assets-feng/angled-1920.webp 1920w" sizes="100vw" alt="洗衣机的面板与舱门" width="1920" height="1080" loading="lazy"></div></div>`;
 const controls = `<div class="controls"><div class="meter"><b>01</b><div class="steps"><button data-go="0" aria-label="切换到深夜洗衣房" aria-pressed="true"></button><button data-go="1" aria-label="切换到灯光异变" aria-pressed="false"></button><button data-go="2" aria-label="切换到雨夜街景" aria-pressed="false"></button><button data-go="3" aria-label="切换到滚筒之间" aria-pressed="false"></button></div><span>04</span></div><button class="round prev" aria-label="上一张场景"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="icon i-left"><path d="M20.5 12h-17M10 5.5L3.5 12l6.5 6.5"/></svg></button><button class="round next" aria-label="下一张场景"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="icon i-right"><path d="M3.5 12h17M14 5.5l6.5 6.5-6.5 6.5"/></svg></button><button class="round sound" aria-label="播放洗衣房环境音" title="播放洗衣房环境音" aria-pressed="false"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="icon i-mute"><path d="M3 9h4l6-5v16l-6-5H3zM17 10l5 5m0-5-5 5"/></svg><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="icon i-listen"><path d="M3 9h4l6-5v16l-6-5H3zM16.5 8a6 6 0 010 8m2.5-11a10 10 0 010 14"/></svg></button></div>`;
 const lead = `<div class="lead">
<div class="kicker"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="icon i-game"><path d="M9 6h6c4-2 5 0 6 4l1 6c.5 4-2 5-4 3l-3-3H9l-3 3c-2 2-4.5 1-4-3l1-6c1-4 2-6 6-4Z"/><path d="M6 11h4m-2-2v4m7-1h.1m2.9-2h.1" stroke-width="2.3"/></svg> 独立游戏 <i></i> <span>LAST WASH</span></div>
<h1><img width="659" height="155" src="assets-feng/last-wash.svg" alt="末班洗衣房 · 雨夜"></h1>
<p>凌晨 02:17，你又回到了这间洗衣房。<br>记住眼前的一切，发现异常就原路返回。</p>
<div class="actions"><a href="#/game" class="btn primary">游戏详情 <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="icon i-right"><path d="M3.5 12h17M14 5.5l6.5 6.5-6.5 6.5"/></svg></a><a class="btn dl" href="https://share.feijipan.com/s/9lhBk8Gy" target="_blank" rel="noopener noreferrer"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="icon i-download"><path d="M12 2v13m-5-5 5 5 5-5M4 15v4a2 2 0 002 2h12a2 2 0 002-2v-4"/></svg>下载游戏</a></div>
</div>`;
 function desktopHome(){
  return `<section class="hero panorama" aria-label="游戏推荐">${slides}<div class="wrap stage">${lead}${controls}</div></section>`;
 }
 function mobileHome(){
  return `<section class="hero poster" aria-label="游戏推荐">${slides}<div class="wrap stage">${controls}${lead}</div></section>`;
 }
 pages.home = {
  title: "枫铃 — 独立游戏与网页作品集",
  description: "这里是枫铃 fengling1314ovo 的作品集。探索独立游戏《末班洗衣房 · 雨夜》、实用小工具和趣味网页。",
  render(mobile){
   return (mobile ? mobileHome() : desktopHome()) + pages.works.render(mobile);
  },
  mount(ctx){
   const {$, all, on, mark, swipe} = ctx;
   const hero = $('.hero');
  const scenes=all('.scene'),steps=all('.steps button');
  let pos=0;
  function go(n){
   ctx.state.slide=pos=(n+scenes.length)%scenes.length;
   scenes.forEach((s,i)=>{
     s.classList.toggle('visible',i===pos);
     s.setAttribute('aria-hidden',i!==pos);
   });
   mark(steps,pos);
   $('.meter b').textContent='0'+(pos+1);
  }
  steps.forEach((el,i)=>on(el,'click',()=>go(i)));
  on($('.prev',hero),'click',()=>go(pos-1));
  on($('.next',hero),'click',()=>go(pos+1));
  swipe(hero,d=>go(pos+d));
  on(hero,'keydown',ev=>{
   if(ev.key==='ArrowLeft'||ev.key==='ArrowRight'){ev.preventDefault();go(pos+(ev.key==='ArrowLeft'?-1:1))}
  });

   if(ctx.state.slide)go(ctx.state.slide);
   pages.works.mount(ctx);
  }
 };
})();
