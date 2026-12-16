let currentStage = '';
  let customCourses = [];
  let scoreMode = 'number'; // number | fraction

  const DEFAULT_COURSES = {
    '小学': ['语文|3.0|王老师|100','数学|3.0|李老师|100','英语|2.0|张老师|100'],
    '初中': ['语文|4.0|王老师|120','数学|4.0|李老师|120','英语|4.0|张老师|120','物理|3.0|陈老师|100','化学|3.0|刘老师|100','生物|2.0|周老师|100','历史|2.0|吴老师|100','地理|2.0|郑老师|100','政治|2.0|班主任|100','体育|1.0|赵教练|60'],
    '高中': ['语文|5.0|王老师|150','数学|5.0|李老师|150','英语|5.0|张老师|150','物理|4.0|陈老师|100','化学|4.0|刘老师|100','生物|3.0|周老师|100','政治|3.0|郑老师|100','历史|3.0|吴老师|100','地理|3.0|孙老师|100','体育|1.0|赵教练|100','信息技术|2.0|钱老师|100','音乐|1.0|刘老师|100','美术|1.0|周老师|100'],
    '大学': ['高等数学（上）|4.0|王教授|100','大学英语（一）|3.0|李老师|100','思想道德与法治|3.0|张主任|100','体育（一）|1.0|赵教练|100','计算机基础|2.5|陈老师|100','大学语文|2.0|周教授|100']
  };

  function pickStage(stage, icon){
    currentStage = stage;
    document.getElementById('setup-stage').textContent = '当前学段：' + stage;
    // 年级选项
    const gradeSel = document.getElementById('setup-grade');
    let opts = [];
    if(stage === '小学') opts = ['一年级','二年级','三年级','四年级','五年级','六年级'];
    else if(stage === '初中') opts = ['初一','初二','初三'];
    else if(stage === '高中') opts = ['高一','高二','高三'];
    else opts = ['大一','大二','大三','大四'];
    gradeSel.innerHTML = opts.map(o=>`<option>${o}</option>`).join('');
    document.getElementById('setup-title').value = opts[0] + ' 期中成绩';
    // 学校名根据学段自动设置
    const schoolMap = { '小学':'雷霆市第一小学', '初中':'雷霆市第一初级中学', '高中':'雷霆市第一高级中学', '大学':'雷霆学院' };
    document.getElementById('setup-school').value = schoolMap[stage] || '雷霆市第一中学';
    // 加载默认课程
    const rows = DEFAULT_COURSES[stage] || [];
    customCourses = rows.map(r=>{
      const [name, credit, teacher, maxScore] = r.split('|');
      const randomTeacher = RANDOM_SURNAMES[Math.floor(Math.random()*RANDOM_SURNAMES.length)] + '老师';
      const randomCredit = (Math.floor(Math.random()*8)/2 + 0.5).toFixed(1);
      return { name, credit: randomCredit, teacher: randomTeacher, score: 0, maxScore: maxScore ? parseFloat(maxScore) : 100 };
    });
    renderCourseEditor();
    switchView('view-setup');
  }

  function renderCourseEditor(){
    const box = document.getElementById('setup-courses');
    box.innerHTML = customCourses.map((c,i)=>`
      <div style="display:grid;grid-template-columns:1fr auto;gap:8px;align-items:center;padding:10px;background:#f8f9fc;border-radius:6px;margin-bottom:8px;">
        <div style="display:grid;grid-template-columns:auto auto;gap:6px 16px;justify-content:start;">
          <label style="display:flex;align-items:center;gap:4px;font-size:12px;color:#999;">科目
            <input value="${c.name}" data-i="${i}" data-f="name" style="width:80px;padding:6px;border:1px solid #ddd;border-radius:3px;font-size:14px;min-width:0;">
          </label>
          <label style="display:flex;align-items:center;gap:4px;font-size:12px;color:#999;">成绩
            <input value="${c.score}" data-i="${i}" data-f="score" style="width:80px;padding:6px;border:1px solid #ddd;border-radius:3px;font-size:14px;color:#d32f2f;font-weight:bold;min-width:0;">
          </label>
          <label style="display:flex;align-items:center;gap:4px;font-size:12px;color:#999;">学分
            <input value="${c.credit}" data-i="${i}" data-f="credit" style="width:80px;padding:6px;border:1px solid #ddd;border-radius:3px;font-size:14px;min-width:0;">
          </label>
          <label style="display:flex;align-items:center;gap:4px;font-size:12px;color:#999;">教师
            <input value="${c.teacher}" data-i="${i}" data-f="teacher" style="width:80px;padding:6px;border:1px solid #ddd;border-radius:3px;font-size:14px;min-width:0;">
          </label>
        </div>
        <div style="display:flex;flex-direction:column;gap:4px;">
          <button onclick="openRandomModal(${i})" style="padding:4px 10px;border:1px solid #2c5aa0;background:#fff;color:#2c5aa0;border-radius:4px;font-size:12px;cursor:pointer;white-space:nowrap;">⇄ 随机</button>
          <button onclick="removeCourseRow(${i})" style="padding:4px 10px;border:1px solid #d32f2f;background:#fff;color:#d32f2f;border-radius:4px;font-size:12px;cursor:pointer;white-space:nowrap;">🗑 删除</button>
        </div>
      </div>
    `).join('');
    // 绑定输入
    var inps = box.querySelectorAll('input');
    for(var j=0; j<inps.length; j++){
      (function(inp){
        inp.oninput = function(){
          var i = parseInt(inp.dataset.i);
          var f = inp.dataset.f;
          customCourses[i][f] = (f==='credit') ? parseFloat(inp.value)||0 : inp.value;
        };
      })(inps[j]);
    }
  }

  function addCourseRow(){
    customCourses.push({ name: '新课程', credit: 2.0, teacher: '老师', score: 0 });
    renderCourseEditor();
  }

  function removeCourseRow(i){
    customCourses.splice(i, 1);
    renderCourseEditor();
  }

  function editMaxScore(i){
    const v = prompt('输入这门课满分', customCourses[i].maxScore || 100);
    if(v !== null && !isNaN(parseFloat(v))){
      customCourses[i].maxScore = parseFloat(v);
      renderCourseEditor();
    }
  }

  function showMaxScore(i){
    const c = customCourses[i];
    c.score = '0/' + (c.maxScore || 100);
    renderCourseEditor();
  }

  function setScoreMode(mode){
    scoreMode = mode;
    document.getElementById('btn-mode-number').style.background = mode === 'number' ? '#2c5aa0' : '#fff';
    document.getElementById('btn-mode-number').style.color = mode === 'number' ? '#fff' : '#666';
    document.getElementById('btn-mode-number').style.borderColor = mode === 'number' ? '#2c5aa0' : '#ccc';
    document.getElementById('btn-mode-fraction').style.background = mode === 'fraction' ? '#2c5aa0' : '#fff';
    document.getElementById('btn-mode-fraction').style.color = mode === 'fraction' ? '#fff' : '#666';
    document.getElementById('btn-mode-fraction').style.borderColor = mode === 'fraction' ? '#2c5aa0' : '#ccc';
    // 把所有成绩转换成纯数字或分数格式
    for(var k=0; k<customCourses.length; k++){
      var c = customCourses[k];
      var num, max;
      if(typeof c.score === 'string' && c.score.indexOf('/') >= 0){
        var parts = c.score.split('/');
        num = parseFloat(parts[0]) || 0;
        max = parseFloat(parts[1]) || c.maxScore || 100;
        c.maxScore = max;
      } else {
        num = typeof c.score === 'number' ? c.score : (parseFloat(c.score) || 0);
        max = c.maxScore || 100;
      }
      c.score = mode === 'fraction' ? (num + '/' + max) : num;
    }
    renderCourseEditor();
  }

  let randomTarget = 0;
  function openRandomModal(i){
    randomTarget = i;
    document.getElementById('result-score').textContent = '';
    document.getElementById('result-teacher').textContent = '';
    document.getElementById('result-credit').textContent = '';
    document.getElementById('random-modal').classList.add('show');
  }
  function closeRandomModal(){ document.getElementById('random-modal').classList.remove('show'); }
  function randomOne(field){
    const c = customCourses[randomTarget];
    if(field === 'score'){
      let max = c.maxScore || 100;
      if(typeof c.score === 'string' && c.score.includes('/')){
        const parts = c.score.split('/');
        max = parseFloat(parts[1]) || max;
      }
      const num = Math.floor(Math.random() * (max + 1));
      c.score = scoreMode === 'fraction' ? num + '/' + max : num;
      document.getElementById('result-score').textContent = c.score;
    } else if(field === 'teacher'){
      c.teacher = RANDOM_SURNAMES[Math.floor(Math.random()*RANDOM_SURNAMES.length)] + '老师';
      document.getElementById('result-teacher').textContent = c.teacher;
    } else if(field === 'credit'){
      c.credit = (Math.floor(Math.random()*8)/2 + 0.5).toFixed(1);
      document.getElementById('result-credit').textContent = c.credit;
    }
    renderCourseEditor();
  }
  function randomAll(){
    randomOne('score'); randomOne('teacher'); randomOne('credit');
  }

  function toggleExamType(){
    const el = document.getElementById('setup-title');
    if(el.value.includes('期中')) el.value = el.value.replace('期中','期末');
    else el.value = el.value.replace('期末','期中');
  }

  const RANDOM_NAMES = ['音乐','美术','书法','手工','科学','信息技术','劳动','心理健康','班会','阅读','口语','综合实践','环境教育','安全教育'];
  const RANDOM_SURNAMES = ['王','李','张','刘','陈','杨','赵','黄','周','吴','徐','孙','马','朱','胡'];
  function openAddModal(){
    document.getElementById('new-name').value = '';
    document.getElementById('new-teacher').value = '';
    document.getElementById('new-credit').value = '2.0';
    document.getElementById('new-score').value = '0';
    document.getElementById('new-max').value = '100';
    document.getElementById('add-modal').classList.add('show');
  }
  function closeAddModal(){ document.getElementById('add-modal').classList.remove('show'); }
  function randomName(){ document.getElementById('new-name').value = RANDOM_NAMES[Math.floor(Math.random()*RANDOM_NAMES.length)]; }
  function randomTeacher(){ document.getElementById('new-teacher').value = RANDOM_SURNAMES[Math.floor(Math.random()*RANDOM_SURNAMES.length)] + '老师'; }
  function randomCredit(){ document.getElementById('new-credit').value = (Math.floor(Math.random()*8)/2 + 0.5).toFixed(1); }
  function randomScore(){ document.getElementById('new-score').value = Math.floor(Math.random()*101); }
  function confirmAdd(){
    const name = document.getElementById('new-name').value.trim() || '新课程';
    const teacher = document.getElementById('new-teacher').value.trim() || '老师';
    const credit = parseFloat(document.getElementById('new-credit').value) || 2.0;
    const score = parseInt(document.getElementById('new-score').value) || 0;
    const maxScore = parseFloat(document.getElementById('new-max').value) || 100;
    customCourses.push({ name, teacher, credit, score, maxScore });
    renderCourseEditor();
    closeAddModal();
  }

  let currentCaptcha = '';
  function autoTerm(){
    const now = new Date();
    const y = now.getFullYear();
    const m = now.getMonth() + 1;
    const d = now.getDate();
    let term;
    if(m >= 9 && m <= 12) term = y + '-' + (y+1) + ' 学年第一学期';
    else if(m >= 2 && m <= 7) term = (y-1) + '-' + y + ' 学年第二学期';
    else term = y + '-' + (y+1) + ' 学年第一学期';
    document.getElementById('setup-term').value = term;
    // 学号按今天日期：YYYYMMDD
    const mm = String(m).padStart(2,'0');
    const dd = String(d).padStart(2,'0');
    document.getElementById('setup-sid').value = '' + y + mm + dd;
  }
  autoTerm();
  function refreshCaptcha(){
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789';
    currentCaptcha = '';
    for(let i=0;i<4;i++) currentCaptcha += chars[Math.floor(Math.random()*chars.length)];
    document.getElementById('captcha-img').textContent = currentCaptcha;
    document.getElementById('input-captcha').value = currentCaptcha;
  }
  function goLogin(){
    document.getElementById('input-sid').value = document.getElementById('setup-sid').value;
    document.getElementById('input-name').value = document.getElementById('setup-name').value;
    refreshCaptcha();
    switchView('view-login');
  }

  const DATA = {
    '小学': {
      title: '小学三年级 · 上学期成绩',
      grades: [
        { name: '语文', credit: 3.0, teacher: '王老师', score: 58, note: '作文写成了流水账' },
        { name: '数学', credit: 3.0, teacher: '李老师', score: 0, note: '忘带试卷，回家拿了两小时' },
        { name: '英语', credit: 2.0, teacher: '张老师', score: 47, note: '把 apple 拼成了 aple' },
        { name: '思想品德', credit: 1.0, teacher: '班主任', score: 35, note: '上课跟同桌讲校长八卦' },
        { name: '科学', credit: 1.5, teacher: '陈老师', score: 62, note: '青蛙标本被你带回家养了三天' },
        { name: '音乐', credit: 1.0, teacher: '刘老师', score: 0, note: '唱歌把全班带跑调' },
        { name: '体育', credit: 1.0, teacher: '赵老师', score: 23, note: '50米跑用时 18 秒' },
        { name: '美术', credit: 1.0, teacher: '周老师', score: 91, note: '画的老师画像很传神' },
      ],
      avg: 34.3, rank: '45 / 45',
      warn: '本学期共有 6 门课程不及格，请家长本周内来学校面谈。'
    },
    '初中': {
      title: '初二 · 上学期成绩',
      grades: [
        { name: '语文', credit: 4.0, teacher: '王老师', score: 55, note: '阅读理解答成了作文' },
        { name: '数学', credit: 4.0, teacher: '李老师', score: 32, note: '最后一道大题抄错题目' },
        { name: '英语', credit: 4.0, teacher: '张老师', score: 0, note: '旷考' },
        { name: '物理', credit: 3.0, teacher: '陈老师', score: 48, note: '把电路图画成了心电图' },
        { name: '化学', credit: 3.0, teacher: '刘老师', score: 59, note: '实验把试管炸了' },
        { name: '生物', credit: 2.0, teacher: '周老师', score: 41, note: '解剖题画成了外卖菜单' },
        { name: '历史', credit: 2.0, teacher: '吴老师', score: 28, note: '把鸦片战争写成了抗日' },
        { name: '地理', credit: 2.0, teacher: '郑老师', score: 0, note: '考试当天方向感迷路没来' },
        { name: '政治', credit: 2.0, teacher: '班主任', score: 38, note: '课上发表反动言论' },
        { name: '体育', credit: 1.0, teacher: '赵教练', score: 18, note: '800米跑用时 12 分钟' },
      ],
      avg: 31.9, rank: '312 / 312',
      warn: '本学期共有 9 门课程不及格，建议留级重念初二。'
    },
    '高中': {
      title: '高二（3）班 · 上学期成绩',
      grades: [
        { name: '语文', credit: 5.0, teacher: '王老师', score: 59, note: '作文跑题，写成了网络小说' },
        { name: '数学', credit: 5.0, teacher: '李老师', score: 27, note: '选择题全靠蒙，结果全错' },
        { name: '英语', credit: 5.0, teacher: '张老师', score: 43, note: '听力睡着了，后面全空' },
        { name: '物理', credit: 4.0, teacher: '陈老师', score: 0, note: '上课玩手机被没收，卷子没交' },
        { name: '化学', credit: 4.0, teacher: '刘老师', score: 35, note: '配平系数全靠编' },
        { name: '生物', credit: 3.0, teacher: '周老师', score: 48, note: '遗传图画成了家谱关系图' },
        { name: '体育', credit: 1.0, teacher: '赵教练', score: 12, note: '体测肺活量吹爆了仪器' },
      ],
      avg: 32.0, rank: '58 / 58',
      warn: '本学期成绩距本科线差距较大，建议考虑职业院校方向。'
    },
    '大学': {
      title: '大一 · 上学期成绩',
      grades: [
        { name: '高等数学（上）', credit: 4.0, teacher: '王教授', score: 59, note: '差1分及格，老师表示爱莫能助' },
        { name: '大学英语（一）', credit: 3.0, teacher: '李老师', score: 0, note: '旷考' },
        { name: '思想道德与法治', credit: 3.0, teacher: '张主任', score: 38, note: '上课讲校长坏话被扣分' },
        { name: '体育（一）', credit: 1.0, teacher: '赵教练', score: 23, note: '800米跑用时18分钟' },
        { name: '计算机基础', credit: 2.5, teacher: '陈老师', score: 41, note: '把老师电脑壁纸换成蟑螂照片' },
        { name: '大学语文', credit: 2.0, teacher: '周教授', score: 55, note: '作文题目《我的校长》写成了《我的蟑螂》' },
      ],
      avg: 36.0, rank: '412 / 412',
      warn: '本学期 5 门课程不及格，平均学分绩点低于 1.0，请到教务处办理退学手续。'
    }
  };

  function switchView(id){
    var views = document.querySelectorAll('.view');
    for(var i=0; i<views.length; i++) {
      views[i].className = views[i].className.replace(' active', '');
    }
    var target = document.getElementById(id);
    if(!target){
      console.error('switchView: 找不到视图元素 #' + id);
      return;
    }
    target.className += ' active';
    window.scrollTo(0,0);
    // 返回按钮显示逻辑
    var backBtn = document.getElementById('back-btn');
    if(id === 'view-setup' || id === 'view-login') backBtn.style.display = 'inline-block';
    else backBtn.style.display = 'none';
    // 进度条动画
    var fill = document.getElementById('progress-fill');
    if(window._progressTimer) clearTimeout(window._progressTimer);
    fill.style.transition = 'none';
    fill.style.width = '0';
    fill.style.opacity = '1';
    setTimeout(function(){
      fill.style.transition = 'width 0.6s ease';
      fill.style.width = '100%';
      window._progressTimer = setTimeout(function(){
        fill.style.transition = 'opacity 0.4s';
        fill.style.opacity = '0';
      }, 600);
    }, 10);
  }

  function goBack(){
    const active = document.querySelector('.view.active');
    if(!active) return;
    if(active.id === 'view-login') switchView('view-setup');
    else if(active.id === 'view-setup') switchView('view-stage');
  }

  function adjustScore(g, i, total){
    if(setupMode === 'normal'){
      return 70 + Math.floor(Math.random()*21);
    }
    if(setupMode === 'hell'){
      return Math.floor(Math.random()*31) - 10;
    }
    // fail：全部挂科
    return Math.floor(Math.random()*60);
  }

  function doLogin(){
    const sid = document.getElementById('input-sid').value.trim() || '20260001';
    const name = document.getElementById('input-name').value.trim() || '同学';
    document.getElementById('top-label').textContent = '学号：' + sid + ' | ' + name;
    document.getElementById('grade-title').textContent = (document.getElementById('setup-school').value || '') + ' · ' + (document.getElementById('setup-title').value || '成绩');
    document.getElementById('grade-term').innerHTML = '<option>' + (document.getElementById('setup-term').value || '') + '</option>';
    const tbody = document.getElementById('grade-body');
    const total = customCourses.length;
    let sum = 0;
    tbody.innerHTML = customCourses.map((g,i)=>{
      const max = g.maxScore || 100;
      // 从输入值解析分数和满分：支持纯数字 或 "x/y" 格式
      let rawScore, displayMax;
      if(typeof g.score === 'string' && g.score.includes('/')){
        const parts = g.score.split('/');
        rawScore = parseFloat(parts[0]) || 0;
        displayMax = parseFloat(parts[1]) || max;
      } else {
        rawScore = typeof g.score === 'number' ? g.score : (parseFloat(g.score) || 0);
        displayMax = max;
      }
      sum += rawScore;
      const ratio = rawScore / displayMax;
      const cls = ratio >= 0.6 ? 'score-good' : 'score-fail';
      const displayScore = scoreMode === 'fraction' ? rawScore + '/' + displayMax : rawScore;
      return `<tr>
        <td>${i+1}</td>
        <td style="text-align:left;">${g.name}</td>
        <td>${parseFloat(g.credit).toFixed(1)}</td>
        <td>${g.teacher}</td>
        <td class="${cls}">${displayScore}</td>
      </tr>`;
    }).join('');
    const avg = total ? (sum / total).toFixed(1) : '0';
    const rank = document.getElementById('setup-rank').value || '-';
    document.getElementById('summary-box').innerHTML =
      `<div>平均分：<b>${avg}</b></div>
       <div>班级排名：<b>${rank}</b></div>`;
    document.getElementById('warning-box').innerHTML =
      `<strong>【${currentStage}学业通知】</strong><br>本学期成绩已生成，请认真查看。`;
    document.getElementById('top-user').style.display = 'inline';
    switchView('view-grade');
  }

  function closeModal(){ document.getElementById('warn-modal').classList.remove('show'); }

  function logout(){
    document.getElementById('top-user').style.display = 'none';
    switchView('view-stage');
  }
