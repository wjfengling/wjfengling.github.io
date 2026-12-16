(() => {
 const {pages}=Fengling;
 const categories = `<div class="cats" role="group" aria-label="作品分类"><button data-cat="0" aria-pressed="true">全部</button><button data-cat="1" aria-pressed="false">实用工具</button><button data-cat="2" aria-pressed="false">趣味互动</button><button data-cat="3" aria-pressed="false">校园整蛊</button></div>`;
 const heading = `<h2>作品集 <small aria-live="polite">12</small></h2>`;
 const links = {
  desktop: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="icon i-open"><path d="M5 19L19 5M6 5h13v13"/></svg>`,
  mobile: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="icon i-forward"><path d="M9 5l7 7-7 7"/></svg>`
 };
 pages.works = {
  render(mobile){
   const arrow = mobile ? links.mobile : links.desktop;
   return `<section class="wrap works" id="works">
    <div class="section-head">${heading}${mobile ? '' : categories}</div>
    ${mobile ? categories : ''}
    <div class="cards ${mobile ? 'list' : 'grid'}">
<a class="work" data-kind="1" href="https://fengling1314ovo.top" target="_blank" rel="noopener noreferrer">
<div class="cover"><img src="assets-feng/art/tools.svg" alt="" width="480" height="260" ></div>
<div class="work-copy"><h3>枫铃工具箱</h3><p>常用在线工具，集中在一个入口。</p></div>${arrow}</a>
<a class="work" data-kind="1" href="#/treeqr">
<div class="cover"><img src="assets-feng/art/treeqr.svg" alt="" width="480" height="260"></div>
<div class="work-copy"><h3>一树一码</h3><p>轻点小树，生成专属二维码。</p></div>${arrow}</a>
<a class="work" data-kind="2" href="#/rwglq" >
<div class="cover"><img src="assets-feng/art/brain.svg" alt="" width="480" height="260" ></div>
<div class="work-copy"><h3>大脑任务管理器</h3><p>打开大脑后台，看看谁占满了内存。</p></div>${arrow}</a>
<a class="work" data-kind="2" href="#/zt" >
<div class="cover"><img src="assets-feng/art/mood.svg" alt="" width="480" height="260" ></div>
<div class="work-copy"><h3>心情状态</h3><p>三个开关，试试能同时打开几个。</p></div>${arrow}</a>
<a class="work" data-kind="3" href="#/leiting/tongzhi" >
<div class="cover"><img src="assets-feng/art/letter.svg" alt="" width="480" height="260" loading="lazy"></div>
<div class="work-copy"><h3>雷霆大学录取通知书</h3><p>选错一个答案，录取通知书就可能飞了。</p></div>${arrow}</a>
<a class="work" data-kind="3" href="#/cjcx" >
<div class="cover"><img src="assets-feng/art/grades.svg" alt="" width="480" height="260" loading="lazy"></div>
<div class="work-copy"><h3>仿真成绩查询系统</h3><p>自定义科目和分数，生成一张趣味成绩单。</p></div>${arrow}</a>
<a class="work" data-kind="3" href="#/zy" >
<div class="cover"><img src="assets-feng/art/school.svg" alt="" width="480" height="260" loading="lazy"></div>
<div class="work-copy"><h3>智慧校园作业查询</h3><p>这学期还有多少作业没交？</p></div>${arrow}</a>
<a class="work" data-kind="3" href="#/wj1" >
<div class="cover"><img src="assets-feng/art/quiz.svg" alt="" width="480" height="260" loading="lazy"></div>
<div class="work-copy"><h3>枫铃整蛊问卷</h3><p>一份藏着小陷阱的校园满意度问卷。</p></div>${arrow}</a>
<a class="work" data-kind="3" href="#/wj2" >
<div class="cover"><img src="assets-feng/art/thought.svg" alt="" width="480" height="260" loading="lazy"></div>
<div class="work-copy"><h3>中小学生精神状况调查问卷</h3><p>一本正经地答题，收获意想不到的结果。</p></div>${arrow}</a>
<a class="work" data-kind="2" href="#/saolei" >
<div class="cover"><img src="assets-feng/art/mines.svg" alt="" width="480" height="260" loading="lazy"></div>
<div class="work-copy"><h3>永远第二次踩雷</h3><p>第一步绝对安全，第二步就难说了。</p></div>${arrow}</a>
<a class="work" data-kind="2" href="#/zhi" >
<div class="cover"><img src="assets-feng/art/sound.svg" alt="" width="480" height="260" loading="lazy"></div>
<div class="work-copy"><h3>支付宝到账语音</h3><p>输入金额，试听一段模拟到账播报。</p></div>${arrow}</a>
<a class="work" data-kind="1" href="#/touxiang" >
<div class="cover"><img src="assets-feng/art/avatar.svg" alt="" width="480" height="260" loading="lazy"></div>
<div class="work-copy"><h3>QQ 头像查询</h3><p>输入 QQ 号，查看高清头像。</p></div>${arrow}</a></div>
   </section>`;
  },
  mount(ctx){
   const {$,all,on,mark,arrive}=ctx;
  const cats=all('[data-cat]'),cards=all('.work');
  function filter(i){
   const el=cats[i];
   ctx.state.category=i;
   mark(cats,i);
   cards.forEach(card=>{card.hidden=i!==0&&card.dataset.kind!==el.dataset.cat});
   const visible=cards.filter(card=>!card.hidden);
   $('#works small').textContent=visible.length;
   visible.forEach((card,j)=>arrive(card,j%3));
  }
  cats.forEach((el,i)=>on(el,'click',()=>filter(i)));
  if(ctx.state.category)filter(ctx.state.category);
  const works=$('#works'),tabs=all('[data-tab]'),bar=$('.bar');
  let lastTab=-1;
  function syncNav(){
    const atEnd=scrollY>0&&scrollY+innerHeight>=document.documentElement.scrollHeight-1;
    const tab=atEnd||works.getBoundingClientRect().top<=bar.offsetHeight+70?2:0;
    if(tab===lastTab)return;
    tabs.forEach(el=>Number(el.dataset.tab)===tab?el.setAttribute('aria-current','page'):el.removeAttribute('aria-current'));
    lastTab=tab;
  }
  on(window,'scroll',syncNav,{passive:true});on(window,'resize',syncNav);syncNav();

  }
 };
})();
