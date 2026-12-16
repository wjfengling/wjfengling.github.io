const colors = ['#ff9f0a','#5ac8fa','#34c759','#ffcc00','#ff3b30','#bf5af2','#ff6482','#8e8e93','#5e5ce6','#64d2ff'];

const moods = {
  happy: { cpu: 12, energy: 88, procs: [
    { name: '听歌_循环那首歌.exe', pct: 4 },
    { name: '发呆_看窗外.exe', pct: 3 },
    { name: '吃零食_再吃一口.exe', pct: 3 },
    { name: '散步_走快点.exe', pct: 2 },
  ]},
  calm: { cpu: 35, energy: 65, procs: [
    { name: '工作_那个任务.exe', pct: 15 },
    { name: '冥想_深呼吸.exe', pct: 8 },
    { name: '吃饭_今天吃什么.exe', pct: 7 },
    { name: '刷手机_无意识.exe', pct: 5 },
  ]},
  tired: { cpu: 99, energy: 7, procs: [
    { name: '复盘_昨天那句话.exe', pct: 31 },
    { name: '预演_明天那通电话.exe', pct: 24 },
    { name: '读心_她为什么只回"嗯".exe', pct: 19 },
    { name: '后悔_要是当初…exe', pct: 8 },
    { name: '审判.exe', pct: 8, critical: true },
  ]},
  anxious: { cpu: 87, energy: 18, procs: [
    { name: '担忧_明天会不会出事.exe', pct: 28 },
    { name: '脑补_他是不是讨厌我.exe', pct: 22 },
    { name: '检查_门锁好了吗.exe', pct: 15 },
    { name: '纠结_那句话说错了吗.exe', pct: 12 },
    { name: '搜索_症状对照.exe', pct: 10 },
  ]},
  breakdown: { cpu: 100, energy: 0, procs: [
    { name: '崩溃.exe', pct: 35, critical: true },
    { name: '哭_停不下来.exe', pct: 25 },
    { name: '审判_我什么都做不好.exe', pct: 20 },
    { name: '失眠_凌晨三点.exe', pct: 12 },
    { name: '逃避_不想面对.exe', pct: 8 },
  ]}
};

const presets = [
  { cat: '感情', items: [
    '想他', '暗恋_她今天没理我', '翻聊天记录', '失恋_听情歌',
    '暧昧_他到底什么意思', '吃醋_她和谁出去了', '表白_要不要说', '复合_还有可能吗',
    '翻聊天记录_他朋友圈那条什么意思', '等回复_已读不回3小时', '猜心思_她今天语气好冷淡',
    '对比_前任为什么不这样', '自我拉扯_要不要主动发消息', 'emo_这首歌想她了',
    '讨好型_他是不是生气了', '翻旧账_上次他也这样'
  ]},
  { cat: '工作学习', items: [
    '加班_这个方案改不完', '开会_假装在听', '拖延_明天再说', '答辩_会不会挂',
    '摸鱼_又刷了一小时', '汇报_老板满意吗', '考试_没复习完', '回消息_工作群99+',
    '拖延_明天再做吧', '改PPT_第七版了', '焦虑_Deadline还有3小时', '装忙_其实在发呆',
    '想辞职_又不敢提', '开会_这个会能不能快点结束'
  ]},
  { cat: '社交', items: [
    '尴尬_刚才那句话', '寒暄_吃了吗', '朋友圈_谁点赞了', '群聊_插不上话',
    '聚餐_坐谁旁边', '自我介绍_叫什么来着', '已读不回_他看到了吗', '社恐_想回家',
    '尴尬_刚才那句话是不是说错了', '社恐_不想回复群消息', '攀比_别人怎么都过得那么好',
    '客套_我真的要去吗', '朋友圈_这条动态要不要发', '讨好_他会喜欢吗'
  ]},
  { cat: '生活日常', items: [
    '纠结_今天吃什么', '迟到_快跑', '快递_到了吗', '电费_又欠费了',
    '明天穿什么', '钥匙_放哪了', '手机_还有多少电', '闹钟_明天起得来吗',
    '刷手机_又过了两小时', '躺平_今天什么都不想干', '纠结_中午吃什么', '购物车_这个要不要买',
    '熬夜_再刷5分钟就睡', '赖床_再躺5分钟', '收拾_房间好乱但不想动', '点外卖_吃什么呢'
  ]},
  { cat: '焦虑内耗', items: [
    '体检_会不会得病', '钱包_这个月又超了', '年龄_我都多大了', '未来_以后怎么办',
    '说错话_他会怎么想', '别人_怎么看我', '浪费时间_又刷手机', '选择_到底选哪个',
    '体检报告_会不会有问题', '想太多_他那句话到底什么意思', '自卑_我是不是不够好',
    '完美主义_这里还不够好', '反复检查_门锁了吗', '灾难化_万一出事怎么办',
    '比较_为什么别人都行', '空转_我今天到底干了什么'
  ]},
  { cat: '学生时代', items: [
    '拖延_这题明天再写', '抄作业_最后一道题', '考试_这题我背过啊', '发卷子_考了多少分',
    '罚抄_写错一个字抄10遍', '背书_明天默写怎么办', '补课_周末又要上课', '叫家长_完了完了',
    '老师_我真的没带', '点名_别点我别点我', '提问_这题我不会', '家长签字_仿爸爸笔迹',
    '家长会_明天怎么办', '罚站_为什么总是我', '小团体_她不跟我玩了', '传纸条_下课一起去厕所',
    '小卖部_今天带了几块钱', '同桌_借我橡皮', '早恋_他今天看了我一眼', '打小报告_谁告的状',
    '分班_好朋友分开了', '体育课_下雨就好了', '跑操_实在跑不动了', '食堂_今天吃什么',
    '值日_又轮到我扫地', '放学_快点回家', '迟到_校门关了', '暑假_作业一个字没动',
    '寒假_最后一天补作业', '春游_去哪玩呢', '住校_想家了', '上学_好困不想去',
    '下课_才10分钟', '上课_手表怎么不走', '开学_作业写完了吗', '考试完_能及格吗'
  ]},
  { cat: '回忆与后悔', items: [
    '童年_那个夏天', '前任_如果当时', '高考_少考十分', '没说出口_那句对不起',
    '那年_要是勇敢点', '选择_另一条路', '遗憾_本可以', '怀念_以前的日子',
    '后悔_当初要是选另一条路', '怀念_以前真快乐啊', '社死_当年那件事',
    '遗憾_没说出口的那句话', '如果_当初勇敢一点就好了', '怀旧_听老歌'
  ]},
  { cat: '未来与幻想', items: [
    '梦想_什么时候实现', '暴富_中了五百万', '旅游_去冰岛看极光', '辞职_明天就辞',
    '搬家_逃离这里', '成名_被所有人看见', '躺平_什么都不干', '重生_回到十八岁',
    '暴富_中了500万怎么花', '成功_以后我要怎样', '逃避_如果消失了会怎样',
    '幻想_要是换个城市生活', '规划_明天开始新人生', '担心_以后会变成什么样'
  ]},
];

let customProcs = [];
let procIdCounter = 0;
let currentMood = null;
let currentBaseProcs = [];
let cpuMultiplier = 1.0;
let overloadStartTime = null;
let crashShown = false;
let overloadInterval = null;

const cpus = [
  { name: 'Ryzen 9 9950X3D', mult: 0.5, brand: 'AMD' },
  { name: 'Ultra 9 285K', mult: 0.55, brand: 'Intel' },
  { name: 'Ryzen 9 9900X', mult: 0.6, brand: 'AMD' },
  { name: 'Ryzen 7 9800X3D', mult: 0.65, brand: 'AMD' },
  { name: 'Ultra 7 265K', mult: 0.7, brand: 'Intel' },
  { name: 'Ryzen 7 9700X', mult: 0.8, brand: 'AMD' },
  { name: 'i7-14700K', mult: 1.0, brand: 'Intel' },
  { name: 'Ryzen 7 7800X3D', mult: 1.1, brand: 'AMD' },
  { name: 'Ultra 5 245K', mult: 1.2, brand: 'Intel' },
  { name: 'Ryzen 5 5600X', mult: 1.4, brand: 'AMD' },
  { name: 'Ultra 3 205', mult: 1.6, brand: 'Intel' },
];

function openCpuPanel() {
  const body = document.getElementById('cpuBody');
  body.innerHTML = '';
  const brands = ['AMD', 'Intel'];
  brands.forEach(brand => {
    const cat = document.createElement('div');
    cat.className = 'preset-cat';
    cat.innerHTML = `<div class="preset-cat-title">${brand}</div>`;
    const chips = document.createElement('div');
    chips.className = 'preset-chips';
    cpus.filter(c => c.brand === brand).forEach(c => {
      const chip = document.createElement('button');
      chip.className = 'preset-chip';
      chip.textContent = c.name;
      if (c.mult === cpuMultiplier) chip.style.cssText = 'background:#ff6b4a;border-color:#ff6b4a;color:#fff;';
      chip.onclick = () => {
        cpuMultiplier = c.mult;
        renderAll(currentBaseProcs);
        closeCpuPanel();
      };
      chips.appendChild(chip);
    });
    cat.appendChild(chips);
    body.appendChild(cat);
  });
  document.getElementById('cpuOverlay').classList.add('show');
}
function closeCpuPanel() { document.getElementById('cpuOverlay').classList.remove('show'); }

function openPreset() {
  const body = document.getElementById('presetBody');
  body.innerHTML = '';
  presets.forEach(group => {
    const cat = document.createElement('div');
    cat.className = 'preset-cat';
    cat.innerHTML = `<div class="preset-cat-title">${group.cat}</div>`;
    const chips = document.createElement('div');
    chips.className = 'preset-chips';
    group.items.forEach(name => {
      const chip = document.createElement('button');
      chip.className = 'preset-chip';
      chip.textContent = name;
      chip.onclick = () => { runTask(name); closePreset(); };
      chips.appendChild(chip);
    });
    cat.appendChild(chips);
    body.appendChild(cat);
  });
  document.getElementById('presetOverlay').classList.add('show');
}
function closePreset() { document.getElementById('presetOverlay').classList.remove('show'); }

function renderMood(mood) {
  currentMood = mood;
  customProcs = [];
  currentBaseProcs = moods[mood].procs;
  renderAll(currentBaseProcs);
  document.querySelectorAll('.mood-btn').forEach(b => b.classList.toggle('active', b.dataset.mood === mood));
}

function renderAll(baseProcs, jitter) {
  const all = [...baseProcs, ...customProcs].map(p => {
    let base = Math.round(p.pct * cpuMultiplier);
    if (jitter) base = Math.max(0, base + Math.round((Math.random() - 0.5) * 10));
    return {...p, displayPct: base};
  }).sort((a, b) => b.displayPct - a.displayPct);
  const rawTotal = all.reduce((s, p) => s + p.displayPct, 0);
  const heavy = rawTotal >= 150;
  const overloaded = rawTotal > 100;
  const total = Math.min(100, rawTotal);
  document.getElementById('cpuVal').textContent = total + '%';
  document.getElementById('energyVal').textContent = Math.max(0, 100 - rawTotal) + '%';
  document.getElementById('cpuBar').style.width = total + '%';
  const gpuEl = document.getElementById('gpuUsage');
  if (gpuEl) {
    const gpuPct = Math.min(100, Math.round(rawTotal * 1.6));
    let gpuColor;
    if (rawTotal * 1.6 >= 100) gpuColor = '#ff3b30';
    else if (gpuPct >= 80) gpuColor = '#ff6b4a';
    else if (gpuPct >= 50) gpuColor = '#ffcc00';
    else if (gpuPct >= 40) gpuColor = '#5ac8fa';
    else gpuColor = '#34c759';
    gpuEl.innerHTML = 'GPU 占用 <span style="color:' + gpuColor + ';font-weight:600;">' + gpuPct + '%</span>';
  }
  let cpuColor;
  if (heavy) cpuColor = '#ff3b30';
  else if (total >= 80) cpuColor = '#ff6b4a';
  else if (total >= 50) cpuColor = '#ffcc00';
  else if (total >= 40) cpuColor = '#5ac8fa';
  else cpuColor = '#34c759';
  document.getElementById('cpuVal').style.color = cpuColor;
  document.getElementById('energyVal').style.color = cpuColor;
  document.getElementById('cpuBar').style.background = cpuColor;
  const warnEl = document.getElementById('cpuWarn');
  if (heavy) {
    warnEl.style.display = 'block';
    warnEl.textContent = '⚠ 严重负载，CPU已关闭温控并超频运行，CPU抑郁与损坏风险增加';
    warnEl.classList.add('critical-warn');
  } else if (overloaded) {
    warnEl.style.display = 'block';
    warnEl.textContent = '⚠ 负载，已自动超频运行，CPU损坏风险增加';
    warnEl.classList.remove('critical-warn');
    warnEl.style.color = '#ff6b4a';
  } else {
    warnEl.style.display = 'none';
    warnEl.classList.remove('critical-warn');
  }

  const list = document.getElementById('procList');
  if (jitter) {
    // 波动更新：只改数字和进度条宽度，不重建DOM
    const rows = list.querySelectorAll('.proc-row');
    all.forEach((p, i) => {
      if (rows[i]) {
        const bar = rows[i].querySelector('.proc-bar');
        const pct = rows[i].querySelector('.proc-pct');
        if (bar) bar.style.width = Math.min(p.displayPct*3, 100) + '%';
        if (pct) pct.textContent = p.critical ? '!#%' : p.displayPct + '%';
      }
    });
  } else {
  list.innerHTML = '';
  all.forEach((p, i) => {
    const color = p.color || colors[i % colors.length];
    const row = document.createElement('div');
    row.className = 'proc-row' + (p.critical ? ' critical' : '');
    row.innerHTML = `
      <div class="proc-dot" style="background:${color}"></div>
      <div class="proc-name">${p.name}</div>
      <div class="proc-bar-wrap"><div class="proc-bar" style="background:${color}"></div></div>
      <div class="proc-pct">${p.critical ? '!#%' : p.displayPct + '%'}</div>
      ${p.custom ? '<button class="proc-kill" onclick="killProc(' + p.pid + ')">✕</button>' : ''}
    `;
    row.querySelector('.proc-bar').style.width = Math.min(p.displayPct*3, 100) + '%';
    list.appendChild(row);
  });
  }

  // 超载计时
  const timerEl = document.getElementById('overloadTimer');
  if (rawTotal > 100) {
    if (!overloadStartTime) overloadStartTime = Date.now();
    if (!overloadInterval) {
      overloadInterval = setInterval(() => {
        if (!overloadStartTime) return;
        const elapsed = Math.floor((Date.now() - overloadStartTime) / 1000);
        document.getElementById('overloadSeconds').textContent = elapsed;
        const limit = rawTotal >= 150 ? 9 : 20;
        if (elapsed >= limit && !crashShown) {
          crashShown = true;
          document.getElementById('mainContent').style.display = 'none';
          document.getElementById('crashScreen').style.display = 'flex';
        }
      }, 1000);
    }
    timerEl.style.display = 'block';
    document.getElementById('overloadSeconds').textContent = Math.floor((Date.now() - overloadStartTime) / 1000);
  } else {
    overloadStartTime = null;
    crashShown = false;
    timerEl.style.display = 'none';
    if (overloadInterval) { clearInterval(overloadInterval); overloadInterval = null; }
    document.getElementById('crashScreen').style.display = 'none';
    document.getElementById('mainContent').style.display = 'block';
  }
}

function reboot() {
  customProcs = [];
  currentMood = null;
  currentBaseProcs = [];
  overloadStartTime = null;
  crashShown = false;
  if (overloadInterval) { clearInterval(overloadInterval); overloadInterval = null; }
  document.getElementById('crashScreen').style.display = 'none';
  document.getElementById('mainContent').style.display = 'none';
  document.getElementById('bootScreen').style.display = 'flex';
  document.getElementById('bootText').textContent = '正在开机';
  document.querySelectorAll('.mood-btn').forEach(b => b.classList.remove('active'));
  renderAll([]);
  document.getElementById('mainContent').style.display = 'none';
  setTimeout(() => { document.getElementById('bootText').textContent = '任务管理器os欢迎你'; }, 500);
  setTimeout(() => {
    document.getElementById('bootScreen').style.display = 'none';
    document.getElementById('mainContent').style.display = 'block';
  }, 1000);
}

function runTask(name) {
  if (!name.endsWith('.exe')) name += '.exe';
  customProcs.push({ name, pct: 5 + Math.floor(Math.random()*15), custom: true, pid: ++procIdCounter });
  renderAll(currentBaseProcs);
}

function runNewTask() {
  const input = document.getElementById('newTaskInput');
  let name = input.value.trim();
  if (!name) return;
  runTask(name);
  input.value = '';
}

function killProc(pid) {
  customProcs = customProcs.filter(p => p.pid !== pid);
  renderAll(currentBaseProcs);
}

document.getElementById('newTaskInput').addEventListener('keydown', e => { if (e.key === 'Enter') runNewTask(); });
document.querySelectorAll('.mood-btn[data-mood]').forEach(btn => btn.addEventListener('click', () => renderMood(btn.dataset.mood)));

// 初始空状态
currentMood = null;
renderAll([]);

// 每1.8秒轻微波动±5%
setInterval(() => {
  if (currentBaseProcs.length > 0 || customProcs.length > 0) {
    renderAll(currentBaseProcs, true);
  }
}, 1800);

// 开机：先"正在开机"500ms，再"任务管理器os欢迎你"500ms
setTimeout(() => {
  document.getElementById('bootText').textContent = '任务管理器os欢迎你';
}, 500);
setTimeout(() => {
  document.getElementById('bootScreen').classList.add('hide');
  document.getElementById('mainContent').style.display = 'block';
}, 1000);
