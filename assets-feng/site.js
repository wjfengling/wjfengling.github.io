// Shared site shell. Classic scripts keep local file previews usable without a server.
const Fengling = (() => {
 'use strict';
 const $ = (s, el=document) => el.querySelector(s);
 const all = (s, el=document) => Array.from(el.querySelectorAll(s));
 const listen = (el, name, fn, opts) => el?.addEventListener(name, fn, opts);
 const mark = (els,i) => els.forEach((el,k)=>el.setAttribute('aria-pressed',k===i));
 let timer;
 function toast(msg) {
  clearTimeout(timer);
  $('.toast').textContent=msg;
  timer=setTimeout(()=>$('.toast').textContent='',3200);
 }
 function swipe(el,change,on) {
  let start=null;
  on(el,'touchstart',ev=>{start=ev.touches.length===1?ev.touches[0]:null},{passive:true});
  on(el,'touchend',ev=>{
   if(!start) return;
   const dx=ev.changedTouches[0].clientX-start.clientX,dy=ev.changedTouches[0].clientY-start.clientY;
   if(Math.abs(dx)>46 && Math.abs(dx)>Math.abs(dy)*1.5) change(dx<0?1:-1);
   start=null;
  },{passive:true});
 }
 const on=listen;
 const search=$('#search'),query=$('input',search),results=all('.results a');
 all('dialog').forEach(d=>{
  on($('.close',d),'click',()=>d.close());
  on(d,'click',ev=>{
   if(ev.target!==d)return;
   const b=d.getBoundingClientRect();
   if(ev.clientX<b.left||ev.clientX>b.right||ev.clientY<b.top||ev.clientY>b.bottom||d.id==='viewer')d.close();
  });
 });
 const norm=str=>str.normalize('NFKC').toLowerCase().replace(/\s+/g,'');
 function filter(){
  const q=norm(query.value);
  results.forEach(el=>{el.hidden=!norm(el.textContent+el.dataset.keys).includes(q)});
  $('.results p').hidden=results.some(el=>!el.hidden);
 }
 function find(){
  query.value='';filter();search.showModal();query.focus();
  $('.results').scrollTop=0;
 }
 on($('.search-open'),'click',find);
 on(query,'input',filter);
 on($('.search-field'),'submit',ev=>{ev.preventDefault();results.find(el=>!el.hidden)?.click()});
 on(search,'keydown',ev=>{
  if(ev.key==='Escape'&&!ev.isComposing){ev.preventDefault();search.close();return}
  if(!['ArrowUp','ArrowDown'].includes(ev.key))return;
  const list=[query,...results.filter(el=>!el.hidden)];
  ev.preventDefault();list[(list.indexOf(document.activeElement)+(ev.key==='ArrowUp'?-1:1)+list.length)%list.length].focus();
 });
 on(document,'keydown',ev=>{
  if(ev.isComposing||$('dialog[open]')||ev.target.matches('input,textarea'))return;
  if(ev.key==='/'||((ev.ctrlKey||ev.metaKey)&&ev.key.toLowerCase()==='k')){ev.preventDefault();find()}
 });

 const reduce = matchMedia('(prefers-reduced-motion: reduce)');
 const pages = Object.create(null);
 const workViews = Object.create(null);
 const tools = {
  "cjcx": {
    "slug": "cjcx",
    "title": "教务管理系统 - 成绩查询"
  },
  "leiting/tongzhi": {
    "slug": "leiting/tongzhi",
    "title": "雷霆大学新生入学须知问卷"
  },
  "rwglq": {
    "slug": "rwglq",
    "title": "任务管理器"
  },
  "saolei": {
    "slug": "saolei",
    "title": "扫雷"
  },
  "treeqr": {
    "slug": "treeqr",
    "title": "一树一码 · 3D 二维码生成器"
  },
  "touxiang": {
    "slug": "touxiang",
    "title": "QQ头像查询"
  },
  "wj1": {
    "slug": "wj1",
    "title": "校园满意度问卷调查"
  },
  "wj2": {
    "slug": "wj2",
    "title": "中小学生精神状况调查问卷"
  },
  "zhi": {
    "slug": "zhi",
    "title": "支付宝到账语音生成器"
  },
  "zt": {
    "slug": "zt",
    "title": "神的状态"
  },
  "zy": {
    "slug": "zy",
    "title": "智慧校园 · 作业完成情况查询"
  }
};
 on(window,'pagehide',()=>{$('#rain').pause();all('dialog[open]').forEach(d=>d.close())});
 function context(signal) {
  // All listeners and observers for the current page expire together on navigation.
  const on=(element,type,handler,opts={})=>listen(element,type,handler,{...opts,signal});
  function motion(){
 const entrances=new WeakMap();
 function arrive(el,order=0){
  if(reduce.matches||!el.animate)return;
  const bounds=el.getBoundingClientRect();
  if(bounds.bottom<0||bounds.top>innerHeight)return;
  entrances.get(el)?.cancel();
  const animation=el.animate(
   [{opacity:.58,transform:'translateY(12px)'},{opacity:1,transform:'translateY(0)'}],
   {duration:435,delay:order*55,fill:'backwards',easing:'cubic-bezier(.18,.72,.26,1)'}
  );
  entrances.set(el,animation);
 }
 if('IntersectionObserver' in window && !reduce.matches){
  const sections=new IntersectionObserver(entries=>{
   if(signal.aborted)return;
   let order=0;
   for(const item of entries){
    if(!item.isIntersecting)continue;
    sections.unobserve(item.target);
    arrive(item.target,(order++)%3);
   }
  },{threshold:.04});
  signal.addEventListener('abort',()=>sections.disconnect(),{once:true});
  all('.work,.story,#gallery,#rules,.faq,#download').forEach(el=>sections.observe(el));
  on(reduce,'change',ev=>{
   if(!ev.matches)return;
   sections.disconnect();
   all('.work,.story,#gallery,#rules,.faq,#download').forEach(el=>entrances.get(el)?.cancel());
  });
 }


   return arrive;
  }
  function activate(){
 const rain=$('#rain'),vol=$('.sound');
 if(rain && vol){
  rain.volume=.45;
 function audio(){
  vol.setAttribute('aria-pressed',!rain.paused);
  vol.title=(rain.paused?'播放':'暂停')+'洗衣房环境音';
  vol.setAttribute('aria-label',vol.title);
 }
 on(rain,'play',audio);on(rain,'pause',audio);
 on(vol,'click',async()=>{
  if(!rain.paused){rain.pause();audio();return}
  try{await rain.play()}catch{audio();toast('环境音暂时无法播放')}
 });
 on(document,'visibilitychange',()=>{if(document.hidden) rain.pause()});
 }

   return motion();
  }
  return {$,all,on,mark,reduce,toast,swipe:(el,fn)=>swipe(el,fn,on),activate,signal};
 }
 function reset(){
  clearTimeout(timer);$('.toast').textContent='';
  all('dialog[open]').forEach(dialog=>dialog.close());
  const rain=$('#rain');
  rain.pause();
  if(rain.readyState)rain.currentTime=0;
 }
 return {$, all, context, reset, pages, tools, workViews};
})();
