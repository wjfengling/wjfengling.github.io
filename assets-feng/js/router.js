(() => {
 'use strict';
 const {pages, tools, workViews, $, all, context, reset} = Fengling;
 const main = $('#main');
 const compact = matchMedia('(max-width: 760px)');
 const scripts = new Map();
 const entries = new Map();
 let active = null, lifetime = null, sequence = 0;
 if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

 // Routes are matched against this list, never used directly as filenames.
 function resolve(hash){
  const key = hash.replace(/^#\/?/, '').replace(/\/$/, '');
  switch (key) {
   case '': case 'home': case 'main': return {name:'home',tab:0};
   case 'works': return {name:'home',tab:2,anchor:'works'};
   case 'game': return {name:'game',tab:1};
   case 'game/gallery': case 'gallery': return {name:'game',tab:1,anchor:'gallery'};
   case 'about': return {name:'about',tab:3};
   default:
    if (Object.prototype.hasOwnProperty.call(tools,key)) return {name:'tool',tab:2,work:tools[key]};
    return {name:'unknown'};
  }
 }

 function load(src){
  if(scripts.has(src)) return scripts.get(src);
  const promise = new Promise((ok,fail)=>{
    const el = document.createElement('script');
    el.src = src;
    el.onload = ok;
    el.onerror = ()=>{
     el.remove();
     scripts.delete(src);
     fail(new Error('Could not load '+src));
    };
    document.head.append(el);
  });
  scripts.set(src,promise);
  return promise;
 }

 function stop(){
  lifetime?.abort();
  reset();
  main.replaceChildren();
  main.removeAttribute('aria-busy');
  document.body.className='site-page';
 }
 function notice(message,retry=false){
  main.innerHTML='<section class="route-error"><h1></h1><a class="btn primary" href="#/works">浏览作品集</a></section>';
  $('h1',main).textContent=message;
  if(retry){
    const button=document.createElement('button');
    button.textContent='重新加载';
    button.addEventListener('click',()=>render(true),{once:true});
    $('.route-error',main).append(button);
  }
 }
 function title(name,description){
  document.title=name;
  $('meta[name="description"]').content=description;
 }
 function position(route,smooth){
  const behavior=smooth&&!matchMedia('(prefers-reduced-motion: reduce)').matches?'smooth':'instant';
  if(route.anchor){
   document.getElementById(route.anchor)?.scrollIntoView({block:'start',behavior});
  }else{
   window.scrollTo({top:0,behavior});
  }
 }
 function flag(tab){
  for(const link of all('[data-tab]')){
   if(Number(link.dataset.tab)===tab)link.setAttribute('aria-current','page');
   else link.removeAttribute('aria-current');
  }
 }
 function setEntry(){
  if(history.state?.fengId) return history.state.fengId;
  const id=Date.now().toString(36)+'-'+(++sequence);
  history.replaceState({fengId:id},'');
  return id;
 }
 function remember(){
  if(active)entries.set(active.id,{y:window.scrollY,state:active.state});
  if(entries.size>100) entries.delete(entries.keys().next().value);
 }

 async function render(force=false){
  const route=resolve(location.hash);
  const id=setEntry();
  const prev=active;
  remember();
  const restore=entries.get(id);
  const same=!force&&prev?.name===route.name&&route.name!=='tool'&&route.name!=='unknown';
  active={...route,id,state:same?prev.state:(restore?.state || {})};
  all('dialog[open]').forEach(d=>d.close());
  flag(route.tab);
  if(same){
    if(restore)window.scrollTo({top:restore.y,behavior:'instant'});
    else position(route,true);
    return;
  }
  stop();
  lifetime=new AbortController();
  const ctx=context(lifetime.signal);
  ctx.state=active.state;
  const {signal}=ctx;
  if(prev&&!force)main.focus({preventScroll:true});
  window.scrollTo({top:0,behavior:'instant'});
  try {
   if(route.name==='unknown'){
    title('没有找到页面 · 枫铃','浏览枫铃的独立游戏与网页作品。');
    notice('没有找到这个页面');
    return;
   }
   if(route.name==='about'&&!pages.about){
     main.setAttribute('aria-busy','true');
     await load('assets-feng/js/about.js?v=3');
     if(signal.aborted)return;
   }
   if(route.name==='tool'){
     const {slug,title:workTitle}=route.work;
     title(workTitle+' · 枫铃',workTitle);
     main.setAttribute('aria-busy','true');
     await load('assets-feng/apps/'+slug+'/view.js?v=3');
     if(signal.aborted)return;
     // Each standalone work owns its globals, styles and timers inside an isolated document.
     const frame=document.createElement('iframe');
     frame.className='work-frame';
     frame.title=workTitle;
     frame.srcdoc=workViews[slug];
     document.body.className='tool-page';
     ctx.on(window,'message',e=>{
      if(e.source===frame.contentWindow && e.data==='fengling:home')location.hash='#/';
     });
     main.replaceChildren(frame);
     return;
   }
   const page=pages[route.name];
   document.body.className=(route.name==='home'?(compact.matches?'mobile':'desktop'):route.name)+'-page';
   title(page.title,page.description);
   main.innerHTML=page.render(compact.matches);
   ctx.arrive=ctx.activate();
   page.mount?.(ctx);
   if(force&&route.anchor)position(route,false);
   else if(restore)window.scrollTo({top:restore.y,behavior:'instant'});
   else position(route,false);
  }catch(error){
   if(signal.aborted)return;
   console.error(error);
   stop();
   notice('页面未能加载，请重试',true);
  }finally{
   if(!signal.aborted)main.removeAttribute('aria-busy');
  }
 }

 document.addEventListener('click',event=>{
  const link=event.target.closest('a');
  if(!link||event.defaultPrevented||event.button!==0||event.ctrlKey||event.metaKey||event.altKey||event.shiftKey)return;
  if(link.hasAttribute('data-focus')){
   event.preventDefault();main.focus();return;
  }
  if(link.hasAttribute('data-top')){
   event.preventDefault();
   if(active?.anchor)location.hash=active.name==='game'?'#/game':'#/';
   else window.scrollTo({top:0,behavior:'auto'});
   return;
  }
  const hash=link.getAttribute('href');
  if(!hash?.startsWith('#/'))return;
  if(hash===location.hash){
   event.preventDefault();
   all('dialog[open]').forEach(d=>d.close());
   position(resolve(hash),true);
  }
 });
 compact.addEventListener('change',()=>{if(active?.name==='home')render(true)});
 window.addEventListener('hashchange',()=>render());
 render();
})();
