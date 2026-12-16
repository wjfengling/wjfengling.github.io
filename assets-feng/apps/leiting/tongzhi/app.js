/* ===== 视图切换 + 进度条 ===== */
  let lastQuestion = 'view-survey0';
  let mercyMode = false;
  const QUESTION_FLOW = ['view-survey0','view-survey1','view-survey2','view-survey3','view-survey4','view-survey5','view-survey6','view-survey7','view-survey8','view-survey9'];
  function go(id){
    if(id === 'view-expelled' && mercyMode){
      const idx = QUESTION_FLOW.indexOf(lastQuestion);
      id = QUESTION_FLOW[idx+1] || 'view-pass';
    }
    if(id === 'view-pass') renderPass();
    if(id !== 'view-expelled' && id !== 'view-pass') lastQuestion = id;
    document.querySelectorAll('.view').forEach(v=>v.classList.remove('active'));
    document.getElementById(id).classList.add('active');
    window.scrollTo(0,0);
    document.getElementById('back-btn').style.display = (id === 'view-letter') ? 'none' : 'block';
    // 按当前视图同步进度条
    if(id === 'view-letter') setProgress(0);
    else if(id === 'view-expelled' || id === 'view-pass') setProgress(10);
    else {
      const idx = QUESTION_FLOW.indexOf(id);
      if(idx >= 0) setProgress(idx + 1);
    }
  }
  function goBack(){
    const idx = QUESTION_FLOW.indexOf(lastQuestion);
    if(lastQuestion === 'view-letter' || idx <= 0){
      go('view-letter');
    } else {
      go(QUESTION_FLOW[idx - 1]);
    }
  }

  /* ===== 隐藏设置面板 ===== */
  const THEME_COLORS = ['#d32f2f','#4A90D9','#2e7d32','#7b1fa2','#ef6c00','#00838f','#c2185b','#455a64'];
  function openSettings(){
    const box = document.getElementById('color-swatches');
    box.innerHTML = THEME_COLORS.map(c=>
      `<div onclick="setTheme('${c}')" style="width:32px;height:32px;border-radius:50%;background:${c};cursor:pointer;border:2px solid #fff;box-shadow:0 0 0 1px #ddd;"></div>`
    ).join('');
    document.getElementById('settings-mask').style.display = 'flex';
  }
  function closeSettings(){
    document.getElementById('settings-mask').style.display = 'none';
  }
  function setTheme(c){
    document.documentElement.style.setProperty('--theme', c);
  }
  document.addEventListener('input', e=>{
    if(e.target.id === 'principal-input'){
      document.querySelectorAll('.letter-sign .name').forEach(el=>el.textContent = e.target.value || '熊 大');
    }
  });
  document.addEventListener('change', e=>{
    if(e.target.id === 'mercy-mode') mercyMode = e.target.checked;
  });
  function setProgress(step){
    // step: 0=欢迎, 1..10 答题进度
    document.getElementById('progressFill').style.width = (step/10*100)+'%';
  }
  function closeModal(){
    document.getElementById('modal-mask').classList.remove('show');
    try { localStorage.setItem('leighter_disclaimer_seen', '1'); } catch(e){}
  }
  // 只在第一次打开时弹免责声明
  try {
    if(localStorage.getItem('leighter_disclaimer_seen') === '1'){
      document.getElementById('modal-mask').classList.remove('show');
    }
  } catch(e){}

  /* ===== toast ===== */
  function showToast(msg){
    const t = document.getElementById('toast');
    t.textContent = msg;
    // 移除再添加 class 以重启动画
    t.classList.remove('show');
    void t.offsetWidth; // 强制重排
    t.classList.add('show');
  }

  /* ===== iOS 滚轮（浅色） ===== */
  const ITEM_H = 50;
  const wheelData = {
    tuition: { el:document.getElementById('wheel-tuition'), val:0, offset:0, items:[],
      opts: ['0元还有奖学金','1000元学费','3000元学费','8000元学费','15000元学费','10万元学费','20万元学费'] },
    min: { el:document.getElementById('wheel-min'), val:2, offset:0, items:[],
      opts: Array.from({length:30},(_,i)=>(i+1)+'道') },
    max: { el:document.getElementById('wheel-max'), val:3, offset:0, items:[],
      opts: Array.from({length:70},(_,i)=>(i+1)+'道') }
  };
  function buildWheel(key, defaultIdx){
    const w = wheelData[key];
    let html = '';
    w.opts.forEach(t=>{ html += `<div class="wheel-item">${t}</div>`; });
    w.el.innerHTML = html;
    w.items = w.el.querySelectorAll('.wheel-item');
    setWheelIdx(key, defaultIdx, false);

    let startTouchY=0, startOffset=0, dragging=false;
    const list = w.el;

    list.addEventListener('touchstart', e=>{
      dragging=true; startTouchY=e.touches[0].clientY; startOffset=w.offset;
      list.style.transition='none';
    }, {passive:false});
    list.addEventListener('touchmove', e=>{
      if(!dragging) return;
      e.preventDefault();
      const dy = e.touches[0].clientY - startTouchY;
      w.offset = startOffset - dy;
      list.style.transform = `translateY(${-w.offset}px)`;
    }, {passive:false});
    function endDrag(){
      if(!dragging) return;
      dragging=false;
      let idx = Math.round(w.offset/ITEM_H);
      idx = Math.max(0, Math.min(w.opts.length-1, idx));
      setWheelIdx(key, idx, true);
    }
    list.addEventListener('touchend', endDrag);
    list.addEventListener('touchcancel', endDrag);

    let mDown=false, mStartY=0;
    list.addEventListener('mousedown', e=>{
      mDown=true; dragging=true; mStartY=e.clientY; startOffset=w.offset;
      list.style.transition='none'; e.preventDefault();
    });
    window.addEventListener('mousemove', e=>{
      if(!mDown) return;
      const dy = e.clientY - mStartY;
      w.offset = startOffset - dy;
      list.style.transform = `translateY(${-w.offset}px)`;
    });
    window.addEventListener('mouseup', ()=>{ if(mDown){ mDown=false; endDrag(); }});

    list.addEventListener('wheel', e=>{
      e.preventDefault();
      let idx = Math.round(w.offset/ITEM_H);
      idx += (e.deltaY>0?1:-1);
      setWheelIdx(key, idx, true);
    }, {passive:false});

    list.addEventListener('click', e=>{
      const it = e.target.closest('.wheel-item');
      if(!it) return;
      const idx = Array.from(w.items).indexOf(it);
      setWheelIdx(key, idx, true);
    });
  }
  function setWheelIdx(key, idx, anim){
    const w = wheelData[key];
    idx = Math.max(0, Math.min(w.opts.length-1, idx));
    w.offset = idx*ITEM_H;
    w.el.style.transition = anim?'transform .25s ease':'none';
    w.el.style.transform = `translateY(${-w.offset}px)`;
    w.val = idx;
    if(key === 'tuition'){
      document.getElementById('val-tuition').textContent = w.opts[idx];
    } else {
      document.getElementById(key==='min'?'val-min':'val-max').textContent = (idx+1)+' 道';
    }
  }
  buildWheel('tuition', 0);
  buildWheel('min', 1);
  buildWheel('max', 2);

  /* ===== 第 1 题：学费接受度 ===== */
  function submitTuition(){
    const idx = wheelData.tuition.val;
    const opts = wheelData.tuition.opts;
    if(idx === opts.length - 1){
      // 选 20 万 → 通过
      setProgress(2); go('view-survey1');
    } else {
      const next = opts[idx + 1];
      document.getElementById('expelled-msg').innerHTML =
        `你希望学费是"<span class="hl">${opts[idx]}</span>"？太便宜了。我们雷霆大学一学期学费是"<span class="hl">${next}</span>"，你被开除了。`;
      setProgress(10); go('view-expelled');
    }
  }

  /* ===== 第 2 题：菜品数量 ===== */
  function submitFood(){
    const min = wheelData.min.val + 1;  // val 现在是索引，+1 才是数量
    const max = wheelData.max.val + 1;
    if(max < min){
      showToast('选择错误：最多不能比最少少');
      return;
    }
    if(max > 3){
      document.getElementById('expelled-msg').innerHTML =
        `你希望食堂最多有 <span class="hl">${max} 道菜</span>？我们雷霆大学食堂亘古不变就 ${Math.max(2,max-1)} 个菜，要求这么高，你被开除了。`;
      setProgress(10); go('view-expelled');
    } else {
      setProgress(3); go('view-survey2');
    }
  }

  /* ===== 第 2 题：卫生评级 ===== */
  let pickedGrade = null;
  function pickGrade(cell){
    document.querySelectorAll('#grade-row .radio-col').forEach(c=>c.classList.remove('selected'));
    cell.classList.add('selected');
    pickedGrade = cell.dataset.g;
  }
  function submitGrade(){
    if(!pickedGrade){ showToast('请先选一个卫生等级'); return; }
    if(pickedGrade === 'D'){
      setProgress(4); go('view-survey3');
    } else {
      const downgrade = { S:'A', A:'B', B:'C', C:'D' };
      const actual = downgrade[pickedGrade];
      document.getElementById('expelled-msg').innerHTML =
        `你要求食堂卫生达到 <span class="hl">${pickedGrade} 级</span>？太精致了。我们雷霆大学食堂常年保持 <span class="hl">${actual} 级</span>水准，你被开除了。`;
      setProgress(10); go('view-expelled');
    }
  }

  /* ===== 第 3 题：价格水平 ===== */
  const PRICE_OPTS = ['超高性价比','性价比极高','毫无性价比','不仅贵而且不新鲜','乱扣费阿姨手抖'];
  let pickedPrice = null;
  function pickPrice(cell){
    document.querySelectorAll('#price-list .opt-cell').forEach(c=>c.classList.remove('selected'));
    cell.classList.add('selected');
    pickedPrice = parseInt(cell.dataset.p);
  }
  function submitPrice(){
    if(pickedPrice === null){ showToast('请先选一个价格水平'); return; }
    if(pickedPrice === 4){
      setProgress(5); go('view-survey4');
    } else {
      const next = PRICE_OPTS[pickedPrice+1];
      document.getElementById('expelled-msg').innerHTML =
        `你希望食堂价格是"<span class="hl">${PRICE_OPTS[pickedPrice]}</span>"？太理想了。我们雷霆大学食堂常年保持"<span class="hl">${next}</span>"水准，你被开除了。`;
      setProgress(10); go('view-expelled');
    }
  }

  /* ===== 第 5 题：宿舍几人间 ===== */
  const ROOM_OPTS = ['1人间私密度极高','2人间可以跟好闺蜜一起住','3人间','4人间有概率匹配到雷霆室友','6人间绝对有雷霆舍友','8人间有半夜打游戏的雷霆舍友','10人间有不爱洗澡臭死了的雷霆舍友','20人间全是雷霆人'];
  let pickedRoom = null;
  function pickRoom(cell){
    document.querySelectorAll('#room-list .opt-cell').forEach(c=>c.classList.remove('selected'));
    cell.classList.add('selected');
    pickedRoom = parseInt(cell.dataset.r);
  }
  function submitRoom(){
    if(pickedRoom === null){ showToast('请先选一个宿舍配置'); return; }
    if(pickedRoom === ROOM_OPTS.length - 1){
      setProgress(6); go('view-survey5');
    } else {
      const next = ROOM_OPTS[pickedRoom + 1];
      document.getElementById('expelled-msg').innerHTML =
        `你想要"<span class="hl">${ROOM_OPTS[pickedRoom]}</span>"？太清净了。我们雷霆大学宿舍标配是"<span class="hl">${next}</span>"，你被开除了。`;
      setProgress(10); go('view-expelled');
    }
  }

  /* ===== 第 6 题：宿舍设施（多选） ===== */
  const FACILITY_OPTS = ['热水器','饮水机','空调','电风扇','不限功率的插座','洗衣机','大蟑螂','大蜘蛛','大蚊子','大蜜蜂','大老鼠'];
  const FACILITY_GOOD = ['大蟑螂','大蜘蛛','大蚊子','大蜜蜂','大老鼠'];
  function pickFacility(cell){
    cell.classList.toggle('selected');
    // 更新计数（只数动物）
    const pickedGood = FACILITY_GOOD.filter(g =>
      Array.from(document.querySelectorAll('#facility-list .opt-cell.selected'))
        .some(c => FACILITY_OPTS[parseInt(c.dataset.f)] === g)
    );
    document.getElementById('facility-count').textContent = `已选 ${pickedGood.length} / 5 项`;
  }
  function submitFacility(){
    const picked = Array.from(document.querySelectorAll('#facility-list .opt-cell.selected'))
      .map(c => FACILITY_OPTS[parseInt(c.dataset.f)]);
    if(picked.length === 0){ showToast('请至少选一项'); return; }
    // 选了任何人类设施 → 开除
    const hasBad = picked.some(n => !FACILITY_GOOD.includes(n));
    if(hasBad){
      document.getElementById('expelled-msg').innerHTML =
        `我们雷霆大学宿舍其他没有，只有<span class="hl">大蟑螂、大蜘蛛、大蚊子、大蜜蜂、大老鼠</span>。你被开除了。`;
      setProgress(10); go('view-expelled');
      return;
    }
    // 必须 5 个动物全选
    const allGood = FACILITY_GOOD.every(g => picked.includes(g));
    if(!allGood){
      showToast('必须同时选中大蟑螂、大蜘蛛、大蚊子、大蜜蜂、大老鼠');
      return;
    }
    setProgress(7); go('view-survey6');
  }

  /* ===== 重置 ===== */
  /* ===== 第 7 题：宿舍环境（多选） ===== */
  const ENV_OPTS = ['特别干净空气清新','墙面地板家具特别新','现代化装修风格','特别脏没有扫地阿姨','墙面破损','水泥地地板','没有锁的破门','很脏的破床','厕所没灯而且一股臭味'];
  const ENV_GOOD = ['特别脏没有扫地阿姨','墙面破损','水泥地地板','没有锁的破门','很脏的破床','厕所没灯而且一股臭味'];
  function pickEnv(cell){
    cell.classList.toggle('selected');
    const pickedGood = ENV_GOOD.filter(g =>
      Array.from(document.querySelectorAll('#env-list .opt-cell.selected'))
        .some(c => ENV_OPTS[parseInt(c.dataset.e)] === g)
    );
    document.getElementById('env-count').textContent = `已选 ${pickedGood.length} / 6 项`;
  }
  function submitEnv(){
    const picked = Array.from(document.querySelectorAll('#env-list .opt-cell.selected'))
      .map(c => ENV_OPTS[parseInt(c.dataset.e)]);
    if(picked.length === 0){ showToast('请至少选一项'); return; }
    const hasBad = picked.some(n => !ENV_GOOD.includes(n));
    if(hasBad){
      document.getElementById('expelled-msg').innerHTML =
        `我们雷霆大学宿舍环境只有<span class="hl">特别脏没有扫地阿姨、墙面破损、水泥地地板、没有锁的破门、很脏的破床、厕所没灯而且一股臭味</span>。你被开除了。`;
      setProgress(10); go('view-expelled');
      return;
    }
    const allGood = ENV_GOOD.every(g => picked.includes(g));
    if(!allGood){
      showToast('必须同时选中全部 6 项宿舍环境配置');
      return;
    }
    setProgress(8); go('view-survey7');
  }

  /* ===== 第 8 题：助学金申请（单选） ===== */
  const GRANT_OPTS = ['我不需要','有需要，申请 1000','有需要，申请 2000','留给校长的小孩','全部留给校长'];
  let pickedGrant = null;
  function pickGrant(cell){
    document.querySelectorAll('#grant-list .opt-cell').forEach(c=>c.classList.remove('selected'));
    cell.classList.add('selected');
    pickedGrant = parseInt(cell.dataset.g);
  }
  function submitGrant(){
    if(pickedGrant === null){ showToast('请先选一个申请意向'); return; }
    if(pickedGrant === GRANT_OPTS.length - 1){
      setProgress(9); go('view-survey8');
    } else {
      const next = GRANT_OPTS[pickedGrant + 1];
      document.getElementById('expelled-msg').innerHTML =
        `你选了"<span class="hl">${GRANT_OPTS[pickedGrant]}</span>"？我们雷霆大学助学金的传统是"<span class="hl">${next}</span>"。你被开除了。`;
      setProgress(10); go('view-expelled');
    }
  }

  /* ===== 第 9 题：教室环境（多选） ===== */
  const CLASS_OPTS = ['有空调','4k 屏幕','顶级音质的音响','好看的桌椅','摇摇欲坠的吊扇','臭死了的垃圾桶','缺胳膊少腿的桌椅','被人乱涂乱画的桌椅','破损的桌垫'];
  const CLASS_GOOD = ['摇摇欲坠的吊扇','臭死了的垃圾桶','缺胳膊少腿的桌椅','被人乱涂乱画的桌椅','破损的桌垫'];
  function pickClass(cell){
    cell.classList.toggle('selected');
    const pickedGood = CLASS_GOOD.filter(g =>
      Array.from(document.querySelectorAll('#class-list .opt-cell.selected'))
        .some(c => CLASS_OPTS[parseInt(c.dataset.c)] === g)
    );
    document.getElementById('class-count').textContent = `已选 ${pickedGood.length} / 5 项`;
  }
  function submitClass(){
    const picked = Array.from(document.querySelectorAll('#class-list .opt-cell.selected'))
      .map(c => CLASS_OPTS[parseInt(c.dataset.c)]);
    if(picked.length === 0){ showToast('请至少选一项'); return; }
    const hasBad = picked.some(n => !CLASS_GOOD.includes(n));
    if(hasBad){
      document.getElementById('expelled-msg').innerHTML =
        `我们雷霆大学教室只有<span class="hl">摇摇欲坠的吊扇、臭死了的垃圾桶、缺胳膊少腿的桌椅、被人乱涂乱画的桌椅、破损的桌垫</span>。你被开除了。`;
      setProgress(10); go('view-expelled');
      return;
    }
    const allGood = CLASS_GOOD.every(g => picked.includes(g));
    if(!allGood){
      showToast('必须同时选中全部 5 项教室配置');
      return;
    }
    setProgress(10); go('view-survey9');
  }

  /* ===== 第 10 题：老师性格（多选） ===== */
  const TEACHER_OPTS = ['很温柔很善良的老师','上课不拖堂的老师','布置作业特别少的老师（我们雷霆大学有点作业怎么了）','打骂学生的老师','在班上贬低人的老师','爱把成绩差的人的试卷扔地上的老师','爱买课外练习册的老师（上面有人）','爱让学生罚抄的老师'];
  const TEACHER_GOOD = ['打骂学生的老师','在班上贬低人的老师','爱把成绩差的人的试卷扔地上的老师','爱买课外练习册的老师（上面有人）','爱让学生罚抄的老师'];
  function pickTeacher(cell){
    cell.classList.toggle('selected');
    const pickedGood = TEACHER_GOOD.filter(g =>
      Array.from(document.querySelectorAll('#teacher-list .opt-cell.selected'))
        .some(c => TEACHER_OPTS[parseInt(c.dataset.t)] === g)
    );
    document.getElementById('teacher-count').textContent = `已选 ${pickedGood.length} / 5 项`;
  }
  function submitTeacher(){
    const picked = Array.from(document.querySelectorAll('#teacher-list .opt-cell.selected'))
      .map(c => TEACHER_OPTS[parseInt(c.dataset.t)]);
    if(picked.length === 0){ showToast('请至少选一项'); return; }
    const hasBad = picked.some(n => !TEACHER_GOOD.includes(n));
    if(hasBad){
      document.getElementById('expelled-msg').innerHTML =
        `我们雷霆大学的老师只擅长<span class="hl">打骂学生、在班上贬低人、把成绩差的试卷扔地上、买课外练习册（上面有人）、让学生罚抄</span>。你被开除了。`;
      setProgress(10); go('view-expelled');
      return;
    }
    const allGood = TEACHER_GOOD.every(g => picked.includes(g));
    if(!allGood){
      showToast('必须同时选中全部 5 项老师风格');
      return;
    }
    renderPass();
    setProgress(10); go('view-pass');
  }

  /* ===== 校规 + 答案回顾 ===== */
  const RULES = [
    '上课禁止喝水（不然不尊重老师）',
    '下课禁止离开教室（限时3分钟上厕所）',
    '课间禁止吃东西喝水',
    '站立式早读',
    '早读期间需要保持教室安静',
    '垃圾桶里不能有垃圾',
    '桌子上不能有书',
    '走廊必须安静',
    '跑操歪了要重新跑',
    '一人犯错全班受罚',
    '自习课禁止抬头（不然扣分）',
    '男女统一光头强发型（长度禁止超过1nm）',
    '被打不能还手（为啥只欺负你不欺负别人）',
    '不能戴任何饰品',
    '无论多热，在校不能脱校服外套',
    '带零食要请全班吃',
    '禁止带手机（违者直接砸烂）',
    '上课禁止看窗外（属于走神）',
    '没穿校服禁止进学校',
    '男女生不能离太近',
    '禁止踩点到教室',
    '上课禁止去厕所',
    '上课禁止抖腿',
    '上课禁止转笔',
    '禁止扎堆聊天',
    '吃饭限时10分钟',
    '上课禁止按动圆珠笔，发出响声扣分',
    '禁止学生跳楼、割腕等不尊重生命的行为',
    '禁止请假否则扣分开除',
    '禁止在宿舍床上睡觉',
    '宿舍床下禁止有鞋',
    '禁止在浴室不穿衣服洗澡',
    '10点后宿舍断电断水（10点晚自习下课）'
  ];
  function renderPass(){
    document.getElementById('rules-list').innerHTML =
      RULES.map((r,i)=>`<div>${i+1}. ${r}</div>`).join('');

    const pickedFacilities = Array.from(document.querySelectorAll('#facility-list .opt-cell.selected'))
      .map(c => FACILITY_OPTS[parseInt(c.dataset.f)]);
    const pickedEnvs = Array.from(document.querySelectorAll('#env-list .opt-cell.selected'))
      .map(c => ENV_OPTS[parseInt(c.dataset.e)]);
    const pickedClasses = Array.from(document.querySelectorAll('#class-list .opt-cell.selected'))
      .map(c => CLASS_OPTS[parseInt(c.dataset.c)]);
    const pickedTeachers = Array.from(document.querySelectorAll('#teacher-list .opt-cell.selected'))
      .map(c => TEACHER_OPTS[parseInt(c.dataset.t)]);

    const rows = [
      ['期望学费', wheelData.tuition.opts[wheelData.tuition.val]],
      ['食堂菜品', `${wheelData.min.val+1} ~ ${wheelData.max.val+1} 道`],
      ['卫生等级', pickedGrade + ' 级'],
      ['食堂价格', PRICE_OPTS[pickedPrice]],
      ['宿舍人数', ROOM_OPTS[pickedRoom]],
      ['宿舍设施', pickedFacilities.join('、')],
      ['宿舍环境', pickedEnvs.join('、')],
      ['助学金', GRANT_OPTS[pickedGrant]],
      ['教室配置', pickedClasses.join('、')],
      ['老师风格', pickedTeachers.join('、')]
    ];
    document.getElementById('answers-recap').innerHTML =
      rows.map(([k,v])=>`<div><span style="color:#999;">${k}：</span><strong>${v}</strong></div>`).join('');
  }

  function resetAll(){
    pickedGrade = null; pickedPrice = null; pickedRoom = null; pickedGrant = null;
    document.querySelectorAll('#grade-row .radio-col').forEach(c=>c.classList.remove('selected'));
    document.querySelectorAll('#price-list .opt-cell').forEach(c=>c.classList.remove('selected'));
    document.querySelectorAll('#room-list .opt-cell').forEach(c=>c.classList.remove('selected'));
    document.querySelectorAll('#facility-list .opt-cell').forEach(c=>c.classList.remove('selected'));
    document.querySelectorAll('#env-list .opt-cell').forEach(c=>c.classList.remove('selected'));
    document.querySelectorAll('#grant-list .opt-cell').forEach(c=>c.classList.remove('selected'));
    document.querySelectorAll('#class-list .opt-cell').forEach(c=>c.classList.remove('selected'));
    document.querySelectorAll('#teacher-list .opt-cell').forEach(c=>c.classList.remove('selected'));
    document.getElementById('facility-count').textContent = '已选 0 / 5 项';
    document.getElementById('env-count').textContent = '已选 0 / 6 项';
    document.getElementById('class-count').textContent = '已选 0 / 5 项';
    document.getElementById('teacher-count').textContent = '已选 0 / 5 项';
    setWheelIdx('tuition',0,false);
    setWheelIdx('min',1,false); setWheelIdx('max',2,false);
    setProgress(0); go('view-letter');
  }
