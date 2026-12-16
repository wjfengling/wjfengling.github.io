var currentStage = 'primary';
var stageNames = {
  primary: '小学',
  junior: '初中',
  senior: '高中',
  college: '大学'
};

var homeworkData = {
  primary: [
    { subject: '语文', task: '抄写生字表第3课 ×3遍', status: '未提交', tag: 'tag-red', note: '说笔被老鼠咬断了' },
    { subject: '数学', task: '口算练习册 第15-16页', status: '未提交', tag: 'tag-red', note: '口算本喂鸡了' },
    { subject: '英语', task: '字母 ABCDEFG 书写练习', status: '敷衍', tag: 'tag-orange', note: '只写了A' },
    { subject: '美术', task: '我的爸爸妈妈 绘画作业', status: '抄袭', tag: 'tag-orange', note: '画了个奥特曼' },
    { subject: '音乐', task: '《小星星》演唱打卡', status: '未提交', tag: 'tag-red', note: '说嗓子被作业吃了' },
    { subject: '体育', task: '跳绳 1分钟×5组 打卡', status: '未提交', tag: 'tag-red', note: '绳子打结了解不开' }
  ],
  junior: [
    { subject: '语文', task: '《岳阳楼记》背诵默写', status: '未提交', tag: 'tag-red', note: '空白纸一张' },
    { subject: '数学', task: '一元二次方程 习题1-10', status: '未提交', tag: 'tag-red', note: '只写了个"解"字' },
    { subject: '英语', task: 'Unit 3 单词×3 + 作文', status: '抄袭', tag: 'tag-orange', note: '和同桌一模一样' },
    { subject: '物理', task: '牛顿第二定律实验报告', status: '未提交', tag: 'tag-red', note: '器材被猫碰掉了' },
    { subject: '历史', task: '戊戌变法论述题 600字', status: '未提交', tag: 'tag-red', note: '说穿越回去问康有为了' },
    { subject: '地理', task: '中国地形填充图册', status: '敷衍', tag: 'tag-orange', note: '把四川画成了鸡形' }
  ],
  senior: [
    { subject: '语文', task: '文言文《出师表》默写', status: '未提交', tag: 'tag-red', note: '说诸葛亮托梦不让写' },
    { subject: '数学', task: '导数压轴题专项练习 5道', status: '未提交', tag: 'tag-red', note: '看题三秒就放弃了' },
    { subject: '英语', task: '完形填空+阅读理解 2套', status: '抄袭', tag: 'tag-orange', note: '阅读理解抄了正确答案' },
    { subject: '物理', task: '电磁感应综合题 8道', status: '未提交', tag: 'tag-red', note: '说磁场把作业吸走了' },
    { subject: '化学', task: '有机化学推断题 练习册', status: '未提交', tag: 'tag-red', note: '说反应太复杂反应不过来' },
    { subject: '生物', task: '遗传定律计算题 12道', status: '敷衍', tag: 'tag-orange', note: '说孩子不是我的我不写' },
    { subject: '政治', task: '哲学主观题 答题模板整理', status: '未提交', tag: 'tag-red', note: '说一切都是虚无写了也白写' },
    { subject: '地理', task: '区域地理分析 大题3道', status: '未提交', tag: 'tag-red', note: '说地球太大不想分析' }
  ],
  college: [
    { subject: '高等数学', task: '第三章课后习题 15道', status: '未提交', tag: 'tag-red', note: '上课坐最后一排全忘了' },
    { subject: '大学英语', task: '视听说教程 第四单元', status: '未提交', tag: 'tag-red', note: '说耳机丢了没法听' },
    { subject: '程序设计', task: 'Python 作业：学生管理系统', status: '未提交', tag: 'tag-red', note: '说GitHub上找不到合适的' },
    { subject: '马原', task: '课程论文 2000字', status: '抄袭', tag: 'tag-orange', note: '查重率98%' },
    { subject: '大学物理', task: '物理实验预习报告', status: '未提交', tag: 'tag-red', note: '说实验设备还没造出来' },
    { subject: '体育', task: '校园跑 80公里 打卡', status: '未提交', tag: 'tag-red', note: '说骑共享单车代替了' }
  ]
};

var teacherComments = {
  primary: [
    { who: '语文 · 李老师', text: '小朋友的作业本子干干净净，跟新的一样。我怀疑他是把作业当收藏品了，舍不得写一个字。' },
    { who: '数学 · 张老师', text: '口算题做了三道，三道都错。这命中率，去买彩票应该能中五块钱。' },
    { who: '班主任 · 王老师', text: '家长您好，孩子说作业被狗吃了。我去家访的时候看了看，狗瘦得跟作业本一样，一看就没吃过这么大的东西。' }
  ],
  junior: [
    { who: '数学 · 李老师', text: '我教了二十年书，第一次见到有人把"1+1"算成"王"的。这位同学的思维已经超越了我的教学范围。' },
    { who: '英语 · 陈老师', text: '作文通篇用拼音写的，还跟我说这是"中式英语新流派"。我谢谢你的创新，但是考试不考这个。' },
    { who: '班主任 · 王老师', text: '家长您好，这孩子人挺聪明的，就是聪明全用在找借口上了。上周说作业本被狗撕了，结果朋友圈看到狗旁边放着崭新的作业本。' }
  ],
  senior: [
    { who: '数学 · 刘老师', text: '导数大题写了个"解"字就没了。这位同学是在解空气吗？空气都比你写得多。' },
    { who: '物理 · 张老师', text: '实验数据比我的发际线还秃。误差大到可以重新发明一个物理学分支了。' },
    { who: '班主任 · 王老师', text: '我教书这么多年，什么学生没见过。但这位同学的作业完成率，成功打破了我们学校建校以来的历史纪录。教务处已经把他的数据做成反面教材了。' }
  ],
  college: [
    { who: '高数 · 周教授', text: '同学，你这作业交上来，我怀疑你是在做行为艺术。空白也是一种表达，但我这边不接受。' },
    { who: '程序设计 · 陈老师', text: '代码我看了，一个语法错误都没有——因为根本就没有代码。你交了个txt空文件是什么意思？' },
    { who: '辅导员 · 赵老师', text: '同学，你已经三周没交作业了。再这样下去，我都要记不住你长什么样了。下次班会来签个到吧，让我确认一下你还在这个班。' }
  ]
};

// 好评语预设
var goodComments = [
  { who: '班主任 · 王老师', text: '孩子这学期进步非常大，作业完成质量很高，上课积极发言，是同学们的好榜样，继续保持！' },
  { who: '班主任 · 王老师', text: '家长您好，孩子最近表现特别好，作业每次都认真完成，字迹工整，老师看了都很欣慰。' },
  { who: '班主任 · 王老师', text: '这孩子聪明又努力，学习自觉性很强，作业从来不用老师操心，将来肯定有出息。' },
  { who: '班主任 · 王老师', text: '孩子乐于助人，团结同学，作业完成得又快又好，是老师的小助手，继续加油！' },
  { who: '班主任 · 王老师', text: '本学期孩子成绩稳步提升，作业态度非常端正，希望家长继续配合，一起见证孩子的成长。' },
  { who: '辅导员 · 李老师', text: '同学这学期表现优异，作业按时提交，学习态度端正，班级活动也积极参与，是个全面发展的好学生。' },
  { who: '辅导员 · 李老师', text: '该生学习认真刻苦，作业质量很高，多次被评为优秀作业，希望继续保持，未来可期。' }
];

function refreshCaptcha() {
  var chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  var s = '';
  for (var i = 0; i < 4; i++) s += chars[Math.floor(Math.random() * chars.length)];
  document.getElementById('captcha-box').textContent = s;
  document.getElementById('input-captcha').value = s;
}

// 系统通知模板（坏的，默认随机用）
var noticePool = [
  '该生已连续 {days} 天未按时提交作业，班级群内已 @家长 共 {at} 次。请家长于本周内到校面谈。',
  '教务处提醒：该生本学期作业完成率已低于年级平均值，请家长尽快与班主任沟通。',
  '该生作业未交次数已达 {at} 次，已被列入重点关注名单，下周将进行家校联合谈话。',
  '班主任温馨提示：孩子最近作业状态不太好，建议家长每天检查一下作业完成情况。',
  '该生已连续 {days} 天未交作业，再不交将按学校规定给予相应处分。',
  '年级组通报：该生作业完成情况排名年级倒数，希望家长重视。',
  '该生作业抄袭/敷衍次数较多，已通知家长，请家长配合学校加强教育。'
];
// 好的系统通知模板
var goodNoticePool = [
  '该生本学期作业完成情况优秀，多次被评为优秀作业，提出表扬。',
  '班主任表扬：孩子最近作业态度非常端正，完成质量很高，是同学们的好榜样。',
  '教务处通报：该生作业完成率位列年级前10%，希望继续保持。',
  '家长您好，孩子最近进步很大，作业每次都认真完成，老师非常欣慰。',
  '该生本学期作业全勤，无一次迟交漏交，特此表扬。',
  '年级组表扬：该生作业完成情况优异，希望其他同学向他学习。'
];

var punishPool = [  { text: '抄写课文《找春天》×10遍', status: '累计中', cls: 'status-progress' },
  { text: '站立听课×20分钟', status: '待执行', cls: 'status-wait' },
  { text: '请家长到校喝茶×1次', status: '高危预警', cls: 'status-danger' },
  { text: '罚抄英语单词×50个', status: '累计中', cls: 'status-progress' },
  { text: '课间不准出教室×1周', status: '待执行', cls: 'status-wait' },
  { text: '写保证书×3份', status: '累计中', cls: 'status-progress' },
  { text: '打扫卫生×1周', status: '待执行', cls: 'status-wait' },
  { text: '班主任已联系家长', status: '高危预警', cls: 'status-danger' },
  { text: '数学错题本重做×2遍', status: '累计中', cls: 'status-progress' },
  { text: '取消本学期评优资格', status: '待执行', cls: 'status-wait' },
  { text: '政教处通报批评', status: '高危预警', cls: 'status-danger' },
  { text: '罚站走廊×1节课', status: '待执行', cls: 'status-wait' },
  { text: '抄学生守则×5遍', status: '累计中', cls: 'status-progress' },
  { text: '周末留校补习×2次', status: '待执行', cls: 'status-wait' },
  { text: '家长群点名批评', status: '高危预警', cls: 'status-danger' },
  { text: '罚跑操场×5圈', status: '待执行', cls: 'status-wait' },
  { text: '语文课文背诵×3篇', status: '累计中', cls: 'status-progress' },
  { text: '取消春游/秋游资格', status: '待执行', cls: 'status-wait' },
  { text: '记过处分×1次', status: '高危预警', cls: 'status-danger' },
  { text: '数学口算题×100道', status: '累计中', cls: 'status-progress' },
  { text: '写检讨×2000字', status: '待执行', cls: 'status-wait' },
  { text: '辅导员约谈×1次', status: '高危预警', cls: 'status-danger' },
  { text: '体育体测补测×3次', status: '待执行', cls: 'status-wait' },
  { text: '专业挂科预警', status: '高危预警', cls: 'status-danger' }
];

var punishItemIdx = 0;
function addCustomPunish(data) {
  var list = document.getElementById('custom-punish-list');
  var item = document.createElement('div');
  item.className = 'custom-hw-item';
  item.id = 'punish-item-' + (punishItemIdx++);
  item.innerHTML =
    '<div style="margin-bottom:8px">' +
    '<input type="text" class="punish-text" placeholder="惩罚内容" value="' + (data ? data.text : '') + '" style="width:100%;padding:7px 8px;border:1px solid #dcdfe6;border-radius:4px;font-size:13px;outline:none;box-sizing:border-box">' +
    '</div>' +
    '<div style="display:flex;gap:8px;align-items:center">' +
    '<select class="punish-status" style="flex:0 0 auto;width:80px;padding:6px 8px;border:1px solid #dcdfe6;border-radius:4px;font-size:13px;box-sizing:border-box">' +
    '<option value="累计中">累计中</option>' +
    '<option value="待执行">待执行</option>' +
    '<option value="高危预警">高危预警</option>' +
    '</select>' +
    '<button type="button" class="hw-pick-btn" onclick="openPunishPick(this)">选预设</button>' +
    '<button type="button" class="del-hw-btn" onclick="this.parentElement.parentElement.remove()" style="margin-left:auto">删除</button>' +
    '</div>';
  list.appendChild(item);
  if (data && data.status) {
    item.querySelector('.punish-status').value = data.status;
  }
}

function getCustomPunishList() {
  var items = document.querySelectorAll('#custom-punish-list .custom-hw-item');
  var result = [];
  var statusMap = {
    '累计中': 'status-progress',
    '待执行': 'status-wait',
    '高危预警': 'status-danger'
  };
  items.forEach(function(item) {
    var text = item.querySelector('.punish-text').value.trim();
    if (!text) return;
    var status = item.querySelector('.punish-status').value;
    result.push({ text: text, status: status, cls: statusMap[status] });
  });
  return result;
}

function openPunishPick(btn) {
  var input = btn.closest('.custom-hw-item').querySelector('.punish-text');
  var list = document.getElementById('comment-list');
  list.innerHTML = '';
  punishPool.forEach(function(p) {
    var div = document.createElement('div');
    div.className = 'comment-item';
    div.textContent = p.text + '（' + p.status + '）';
    div.onclick = function() {
      input.value = p.text;
      btn.closest('.custom-hw-item').querySelector('.punish-status').value = p.status;
      closeCommentPicker();
    };
    list.appendChild(div);
  });
  document.getElementById('comment-picker-mask').classList.add('show');
}

function toggleAdv() {
  var panel = document.getElementById('adv-panel');
  var toggle = document.querySelector('.adv-toggle');
  if (panel.style.display === 'none') {
    panel.style.display = 'block';
    toggle.classList.add('open');
  } else {
    panel.style.display = 'none';
    toggle.classList.remove('open');
  }
}

function setQuick(inputId, val) {
  document.getElementById(inputId).value = val;
}

var hwItemIdx = 0;
function addCustomHw(data) {
  var list = document.getElementById('custom-hw-list');
  var item = document.createElement('div');
  item.className = 'custom-hw-item';
  item.id = 'hw-item-' + (hwItemIdx++);
  var defaultStatuses = ['未提交', '抄袭', '敷衍'];
  var defaultStatus = data && data.status ? data.status : defaultStatuses[Math.floor(Math.random() * defaultStatuses.length)];
  item.innerHTML =
    '<div class="custom-hw-row">' +
    '<div style="flex:1;display:flex;gap:6px"><input type="text" class="hw-subject" placeholder="科目" value="' + (data ? data.subject : '') + '" style="flex:1"><button type="button" class="hw-pick-btn" onclick="openSimplePick(this, \'subject\')">选</button></div>' +
    '<div style="flex:1;display:flex;gap:6px"><input type="text" class="hw-teacher" placeholder="老师" value="' + (data && data.teacher ? data.teacher : '') + '" style="flex:1"><button type="button" class="hw-pick-btn" onclick="openHwPicker(this,\'teacher\')">选</button></div>' +
    '</div>' +
    '<div class="custom-hw-row">' +
    '<select class="hw-status">' +
    '<option value="未提交">未提交</option>' +
    '<option value="抄袭">抄袭</option>' +
    '<option value="敷衍">敷衍</option>' +
    '<option value="A+">A+</option>' +
    '<option value="A">A</option>' +
    '<option value="B">B</option>' +
    '<option value="C">C</option>' +
    '<option value="D">D</option>' +
    '</select>' +
    '<div style="flex:1;display:flex;gap:6px"><input type="text" class="hw-task" placeholder="作业内容" value="' + (data ? data.task : '') + '" style="flex:1"><button type="button" class="hw-pick-btn" onclick="openHwPicker(this,\'task\')">选</button></div>' +
    '</div>' +
    '<div class="custom-hw-row">' +
    '<div style="flex:1;display:flex;gap:6px"><input type="text" class="hw-note" placeholder="老师批注" value="' + (data ? data.note : '') + '" style="flex:1"><button type="button" class="hw-pick-btn" onclick="openHwPicker(this,\'note\')">选</button></div>' +
    '</div>' +
    '<div class="custom-hw-actions">' +
    '<button type="button" class="del-hw-btn" onclick="this.parentElement.parentElement.remove()">删除</button>' +
    '</div>';
  list.appendChild(item);
  item.querySelector('.hw-status').value = defaultStatus;
}

function getCustomHwList() {
  var items = document.querySelectorAll('#custom-hw-list .custom-hw-item');
  var result = [];
  items.forEach(function(item) {
    var subject = item.querySelector('.hw-subject').value.trim();
    if (!subject) return;
    result.push({
      subject: subject,
      teacher: item.querySelector('.hw-teacher').value.trim(),
      task: item.querySelector('.hw-task').value.trim(),
      status: item.querySelector('.hw-status').value,
      note: item.querySelector('.hw-note').value.trim()
    });
  });
  return result;
}

// 预设作业内容池
var presetTasks = [
  // 小学
  '抄写生字表第3课 ×3遍', '口算练习册 第15-16页', '字母 ABCDEFG 书写练习',
  '我的爸爸妈妈 绘画作业', '《小星星》演唱打卡', '跳绳 1分钟×5组 打卡',
  '拼音默写 a o e i u ü', '数学口算卡 100道', '英语字母描红本',
  '手工课 折纸小兔子', '体育课 广播体操打卡', '语文课 朗读课文3遍录音',
  // 初中
  '《岳阳楼记》背诵默写', '一元二次方程 习题1-10', 'Unit 3 单词×3 + 作文',
  '牛顿第二定律实验报告', '戊戌变法论述题 600字', '中国地形填充图册',
  '语文文言文翻译 5段', '英语完形填空 2篇', '物理电路图练习',
  '历史年代尺整理', '生物细胞结构图手绘', '地理气候类型归纳',
  // 高中
  '《出师表》默写', '导数压轴题专项 5道', '完形+阅读 2套',
  '电磁感应综合题 8道', '有机化学推断题 练习册', '遗传定律计算题 12道',
  '哲学主观题 答题模板', '区域地理分析 大题3道', '语文作文素材整理',
  '数学错题本重做', '英语范文背诵', '物理受力分析专题',
  '化学方程式配平 30题', '生物实验步骤默写', '政治时事评论 800字',
  // 大学
  '高等数学 第三章习题15道', '视听说教程 第四单元', 'Python 学生管理系统',
  '马原课程论文 2000字', '大学物理 预习报告', '校园跑 80公里打卡',
  '线性代数 课后习题', '大学语文 读后感', '概率论 作业题集',
  'C语言 指针实验报告', '毛概 社会实践报告', '体育 体测打卡记录'
];
// 预设批注池
var presetNotes = [
  '说笔被老鼠咬断了', '口算本喂鸡了', '只写了A', '画了个奥特曼',
  '说嗓子被作业吃了', '绳子打结了解不开', '空白纸一张', '只写了个"解"字',
  '和同桌一模一样', '器材被猫碰掉了', '说穿越回去问康有为了', '把四川画成了鸡形',
  '说诸葛亮托梦不让写', '看题三秒就放弃了', '阅读理解抄了正确答案',
  '说磁场把作业吸走了', '说反应太复杂反应不过来', '说孩子不是我的我不写',
  '上课坐最后一排全忘了', '说耳机丢了没法听', '说GitHub上找不到合适的',
  '说作业本被狗撕了', '说书包落学校了', '说家里停电了写不了',
  '写了三个字就出去玩了', '说眼睛疼看不了书', '说手骨折了握不住笔',
  '交上来一张白纸', '说作业在来的路上堵车了', '说梦到老师说不用写了',
  '字比蚂蚁还小', '说奶奶教他写的不对', '交上来的是美术本',
  '说他爸帮他写的被他妈骂了', '说忘了今天是星期几', '说他觉得作业没必要写',
  '查重率98%', '说参考了隔壁班的', '说百度上抄的忘了删来源',
  '代码一个语法错误都没有因为根本没写', '说实验设备还没造出来',
  '说骑共享单车代替了校园跑', '说体测前一天脚扭了'
];

// 预设老师池
var presetTeachers = [
  '王老师', '李老师', '张老师', '刘老师', '陈老师', '杨老师', '赵老师', '黄老师',
  '周老师', '吴老师', '徐老师', '孙老师', '马老师', '朱老师', '胡老师', '郭老师',
  '林老师', '何老师', '高老师', '罗老师', '郑老师', '梁老师', '谢老师', '宋老师'
];

var currentPickerInput = null;
var currentPickerMode = 'comment'; // comment / task / note / teacher
function openHwPicker(btn, type) {
  var input = btn.parentElement.querySelector('input');
  currentPickerInput = input;
  var list = document.getElementById('comment-list');
  list.innerHTML = '';
  var tabsEl = document.getElementById('cp-tabs');
  if (type === 'task') {
    currentPickerMode = 'task';
    document.getElementById('cp-title').textContent = '选择作业内容';
    tabsEl.style.display = 'none';
    presetTasks.forEach(function(text) {
      var div = document.createElement('div');
      div.className = 'comment-item';
      div.textContent = text;
      div.onclick = function() {
        input.value = text;
        closeCommentPicker();
      };
      list.appendChild(div);
    });
  } else if (type === 'teacher') {
    currentPickerMode = 'teacher';
    document.getElementById('cp-title').textContent = '选择老师';
    tabsEl.style.display = 'none';
    presetTeachers.forEach(function(text) {
      var div = document.createElement('div');
      div.className = 'comment-item';
      div.textContent = text;
      div.onclick = function() {
        input.value = text;
        closeCommentPicker();
      };
      list.appendChild(div);
    });
  } else if (type === 'note') {
    currentPickerMode = 'note';
    document.getElementById('cp-title').textContent = '选择老师批注';
    tabsEl.style.display = 'flex';
    document.getElementById('tab-bad').textContent = '坏批注';
    document.getElementById('tab-good').textContent = '好批注';
    switchCommentTab('bad');
    document.getElementById('tab-bad').classList.add('active');
    document.getElementById('tab-good').classList.remove('active');
  }
  document.getElementById('comment-picker-mask').classList.add('show');
}

var currentCommentType = 'headteacher'; // headteacher / subject
var currentCommentTab = 'bad';

function openCommentPicker() {
  currentPickerMode = 'comment';
  currentCommentType = 'headteacher';
  currentCommentTab = 'bad';
  document.getElementById('cp-title').textContent = '选择班主任评语';
  document.getElementById('tab-bad').textContent = '坏评语';
  document.getElementById('tab-good').textContent = '好评语';
  document.getElementById('cp-tabs').style.display = 'flex';
  document.getElementById('tab-bad').classList.add('active');
  document.getElementById('tab-good').classList.remove('active');
  renderCommentList();
  document.getElementById('comment-picker-mask').classList.add('show');
}

function switchCommentTab(tab) {
  currentCommentTab = tab;
  document.getElementById('tab-bad').classList.toggle('active', tab === 'bad');
  document.getElementById('tab-good').classList.toggle('active', tab === 'good');
  if (currentPickerMode === 'note') {
    renderNoteList();
  } else {
    renderCommentList();
  }
}

// 好批注预设
var goodNotes = [
  '作业写得很认真，继续保持！', '字迹工整，正确率很高，很棒！',
  '进步很大，老师为你骄傲！', '上课认真听讲，作业也完成得很好！',
  '很有想法的作业，继续加油！', '家长辅导得很到位，孩子很优秀！',
  '作业完成质量很高，是同学们的榜样！'
];

// 科目预设
var presetSubjects = ['语文', '数学', '英语', '物理', '化学', '生物', '历史', '地理', '政治', '体育', '音乐', '美术', '信息技术', '通用技术'];

function openSimplePick(btn, type) {
  var input = btn.parentElement.querySelector('input');
  currentPickerInput = input;
  var list = document.getElementById('comment-list');
  list.innerHTML = '';
  document.getElementById('cp-tabs').style.display = 'none';
  var pool = type === 'teacher' ? presetTeachers : presetSubjects;
  document.getElementById('cp-title').textContent = type === 'teacher' ? '选择老师' : '选择科目';
  pool.forEach(function(text) {
    var div = document.createElement('div');
    div.className = 'comment-item';
    div.textContent = text;
    div.onclick = function() {
      input.value = text;
      closeCommentPicker();
    };
    list.appendChild(div);
  });
  document.getElementById('comment-picker-mask').classList.add('show');
}

function openNoticePicker() {
  var list = document.getElementById('comment-list');
  list.innerHTML = '';
  document.getElementById('cp-tabs').style.display = 'none';
  document.getElementById('cp-title').textContent = '选择系统通知模板';
  // 先显示坏的
  noticePool.forEach(function(text) {
    var div = document.createElement('div');
    div.className = 'comment-item';
    div.textContent = text.replace('{days}', 'X天').replace('{at}', 'X次');
    div.onclick = function() {
      document.getElementById('adv-notice').value = text;
      closeCommentPicker();
    };
    list.appendChild(div);
  });
  // 分隔线
  var sep = document.createElement('div');
  sep.style.cssText = 'padding:10px 16px;font-size:12px;color:#999;border-top:1px solid #eee;border-bottom:1px solid #eee;margin:4px 0';
  sep.textContent = '—— 好的通知 ——';
  list.appendChild(sep);
  // 再显示好的
  goodNoticePool.forEach(function(text) {
    var div = document.createElement('div');
    div.className = 'comment-item';
    div.textContent = text;
    div.onclick = function() {
      document.getElementById('adv-notice').value = text;
      closeCommentPicker();
    };
    list.appendChild(div);
  });
  document.getElementById('comment-picker-mask').classList.add('show');
}

function renderNoteList() {
  var list = document.getElementById('comment-list');
  list.innerHTML = '';
  var pool = currentCommentTab === 'good' ? goodNotes : presetNotes;
  pool.forEach(function(text) {
    var div = document.createElement('div');
    div.className = 'comment-item';
    div.textContent = text;
    div.onclick = function() {
      currentPickerInput.value = text;
      closeCommentPicker();
    };
    list.appendChild(div);
  });
}

function renderCommentList() {
  var list = document.getElementById('comment-list');
  list.innerHTML = '';
  var pool = [];
  if (currentCommentTab === 'good') {
    pool = goodComments;
  } else {
    for (var stage in teacherComments) {
      teacherComments[stage].forEach(function(c) {
        if (currentCommentType === 'headteacher') {
          if (c.who.indexOf('班主任') >= 0 || c.who.indexOf('辅导员') >= 0) pool.push(c);
        } else {
          if (c.who.indexOf('班主任') < 0 && c.who.indexOf('辅导员') < 0) pool.push(c);
        }
      });
    }
  }
  pool.forEach(function(c) {
    var div = document.createElement('div');
    div.className = 'comment-item';
    div.textContent = c.text;
    div.onclick = function() {
      if (currentCommentType === 'headteacher') {
        document.getElementById('adv-comment').value = c.text;
      } else {
        document.getElementById('adv-subject-comment').value = c.text;
      }
      closeCommentPicker();
    };
    list.appendChild(div);
  });
}

function openSubjectCommentPicker() {
  currentPickerMode = 'comment';
  currentCommentType = 'subject';
  currentCommentTab = 'bad';
  document.getElementById('cp-title').textContent = '选择任课老师评语';
  document.getElementById('tab-bad').textContent = '坏评语';
  document.getElementById('tab-good').textContent = '好评语';
  document.getElementById('cp-tabs').style.display = 'flex';
  document.getElementById('tab-bad').classList.add('active');
  document.getElementById('tab-good').classList.remove('active');
  renderCommentList();
  document.getElementById('comment-picker-mask').classList.add('show');
}
function closeCommentPicker(e) {
  if (e && e.target.id !== 'comment-picker-mask') return;
  document.getElementById('comment-picker-mask').classList.remove('show');
}

function todaySid() {
  var d = new Date();
  var y = d.getFullYear();
  var m = ('0' + (d.getMonth() + 1)).slice(-2);
  var day = ('0' + d.getDate()).slice(-2);
  return '' + y + m + day;
}

// 班级选择
var selectedGrade = '';
var selectedClass = '';
var gradeOptions = {
  primary: ['1年级','2年级','3年级','4年级','5年级','6年级'],
  junior: ['初一','初二','初三'],
  senior: ['高一','高二','高三'],
  college: ['23级','24级','25级','26级']
};
var classOptions = [];
function getClassOptions(stage) {
  if (stage === 'college') {
    return ['大一', '大二', '大三', '大四'];
  }
  var arr = [];
  for (var i = 1; i <= 15; i++) arr.push(i + '班');
  return arr;
}

function openClassPicker() {
  selectedGrade = '';
  selectedClass = '';
  document.getElementById('custom-grade-row').style.display = 'none';
  document.getElementById('custom-class-row').style.display = 'none';
  renderGradeOptions();
  renderClassOptions();
  document.getElementById('class-picker-mask').classList.add('show');
}
function closeClassPicker(e) {
  if (e && e.target.id !== 'class-picker-mask') return;
  document.getElementById('class-picker-mask').classList.remove('show');
}
function renderGradeOptions() {
  var box = document.getElementById('cp-grade-options');
  box.innerHTML = '';
  gradeOptions[currentStage].forEach(function(g) {
    var div = document.createElement('div');
    div.className = 'cp-opt' + (selectedGrade === g ? ' selected' : '');
    div.textContent = g;
    div.onclick = function() { selectedGrade = g; renderGradeOptions(); };
    box.appendChild(div);
  });
  // 添加按钮
  var add = document.createElement('div');
  add.className = 'cp-opt cp-add';
  add.textContent = '+ 添加';
  add.onclick = function() {
    document.getElementById('custom-grade-row').style.display = 'block';
    document.getElementById('custom-grade-input').focus();
  };
  box.appendChild(add);
}
function renderClassOptions() {
  var box = document.getElementById('cp-class-options');
  box.innerHTML = '';
  var opts = getClassOptions(currentStage);
  opts.forEach(function(c) {
    var div = document.createElement('div');
    div.className = 'cp-opt' + (selectedClass === c ? ' selected' : '');
    div.textContent = c;
    div.onclick = function() { selectedClass = c; renderClassOptions(); };
    box.appendChild(div);
  });
  var add = document.createElement('div');
  add.className = 'cp-opt cp-add';
  add.textContent = '+ 添加';
  add.onclick = function() {
    document.getElementById('custom-class-row').style.display = 'block';
    document.getElementById('custom-class-input').focus();
  };
  box.appendChild(add);
}
function confirmCustomGrade() {
  var v = document.getElementById('custom-grade-input').value.trim();
  if (!v) return;
  selectedGrade = v;
  document.getElementById('custom-grade-row').style.display = 'none';
  renderGradeOptions();
}
function confirmCustomClass() {
  var v = document.getElementById('custom-class-input').value.trim();
  if (!v) return;
  selectedClass = v;
  document.getElementById('custom-class-row').style.display = 'none';
  renderClassOptions();
}
function confirmClass() {
  if (!selectedGrade || !selectedClass) {
    alert('请先选择年级和班级！');
    return;
  }
  var clsBase = selectedClass.replace(/班$/, '');
  var display = selectedGrade + '（ ' + clsBase + ' ）班';
  document.getElementById('class-display-text').textContent = display;
  document.getElementById('class-display').classList.remove('placeholder');
  document.getElementById('class-picker-mask').classList.remove('show');
}

var progressQueue = [];
var progressRunning = false;

function playProgress() {
  progressQueue.push(true);
  if (!progressRunning) runNextProgress();
}

function runNextProgress() {
  if (progressQueue.length === 0) {
    progressRunning = false;
    return;
  }
  progressRunning = true;
  progressQueue.shift();

  var bar = document.getElementById('top-progress');
  bar.style.transition = 'none';
  bar.style.width = '0%';
  bar.style.opacity = '1';
  void bar.offsetWidth;
  bar.style.transition = 'width 0.4s ease, opacity 0.3s ease';
  bar.style.width = '100%';

  setTimeout(function() {
    bar.style.opacity = '0';
    setTimeout(function() {
      bar.style.width = '0%';
      runNextProgress();
    }, 300);
  }, 400);
}

function showView(id) {
  var current = document.querySelector('.view.active');
  if (!current || current.id === id) return;
  // 先淡出当前页
  current.classList.add('switching');
  playProgress();
  setTimeout(function() {
    current.classList.remove('active', 'switching');
    var next = document.getElementById(id);
    next.classList.add('active');
    next.style.opacity = '0';
    void next.offsetWidth;
    next.style.opacity = '1';
  }, 250);
}

function selectStage(stage) {
  currentStage = stage;
  document.getElementById('form-stage-tag').textContent = stageNames[stage];
  document.getElementById('input-sid').value = todaySid();
  refreshCaptcha();
  // 重置自定义作业列表，按学段填默认科目
  document.getElementById('custom-hw-list').innerHTML = '';
  var defaults = {
    primary: ['语文', '数学', '英语'],
    junior: ['语文', '数学', '英语', '物理', '化学', '生物', '政治', '历史', '地理'],
    senior: ['语文', '数学', '英语', '物理', '化学', '生物', '政治', '历史', '地理'],
    college: ['高等数学', '大学英语', '程序设计']
  };
  defaults[stage].forEach(function(subj) {
    addCustomHw({ subject: subj, task: '', note: '' });
  });
  // 默认选1年级1班
  var defaultGrade = { primary: '1年级', junior: '初一', senior: '高一', college: '26级' };
  selectedGrade = defaultGrade[stage];
  selectedClass = stage === 'college' ? '大一' : '1班';
  var display = stage === 'college' ? selectedGrade + ' · ' + selectedClass : selectedGrade + '（ 1 ）班';
  document.getElementById('class-display-text').textContent = display;
  document.getElementById('class-display').classList.remove('placeholder');
  showView('view-form');
}

var loadingSteps = [
  '正在连接教务数据库...',
  '正在验证学生身份信息...',
  '正在拉取本学期作业记录...',
  '正在统计各科老师提交数据...',
  '正在生成作业完成报告...',
  '即将完成，请稍候...'
];

function doQuery() {
  var name = document.getElementById('input-name').value.trim();
  if (!name) { alert('请输入学生姓名！'); return; }
  if (document.getElementById('class-display').classList.contains('placeholder')) {
    alert('请选择班级！');
    return;
  }
  currentQueryName = name;
  // 先切到加载页（自动带淡入淡出+顶部进度条），过渡完再启动中间大进度条
  showView('view-loading');
  setTimeout(function() {
    startLoading(name);
  }, 350);
}

var loadingTimer = null;
function startLoading(name) {
  var progress = 0, stepIdx = 0;
  var fill = document.getElementById('progress-fill');
  var num = document.getElementById('progress-num');
  var txt = document.getElementById('loading-text');
  var retryBtn = document.getElementById('retry-btn');
  retryBtn.style.display = 'inline-block';

  loadingTimer = setInterval(function() {
    progress += Math.random() * 18 + 8;
    if (progress > 100) progress = 100;
    fill.style.width = progress + '%';
    num.textContent = Math.floor(progress) + '%';
    var ns = Math.min(Math.floor(progress / 18), loadingSteps.length - 1);
    if (ns !== stepIdx) { stepIdx = ns; txt.textContent = loadingSteps[ns]; }
    if (progress >= 100) {
      clearInterval(loadingTimer);
      setTimeout(function() { renderResult(name); }, 200);
    }
  }, 100);
}

function retryLoading() {
  clearInterval(loadingTimer);
  document.getElementById('retry-btn').style.display = 'none';
  startLoading(currentQueryName);
}
var currentQueryName = '';

function renderResult(name) {
  var sid = document.getElementById('input-sid').value.trim() || '20230001';
  var cls = document.getElementById('class-display-text').textContent.trim();

  // 先检查是否有自定义作业列表
  var customHw = getCustomHwList();
  var selected;
  if (customHw.length > 0) {
    selected = customHw.map(function(h) {
      var tagMap = {
        '未提交': 'tag-red', '抄袭': 'tag-orange', '敷衍': 'tag-orange',
        '已完成': 'tag-green', 'A+': 'tag-deep-green', 'A': 'tag-green',
        'B': 'tag-light-green', 'C': 'tag-yellow', 'D': 'tag-orange'
      };
      var tag = tagMap[h.status] || 'tag-red';
      var teacher = h.teacher || presetTeachers[Math.floor(Math.random() * presetTeachers.length)];
      var task = h.task || presetTasks[Math.floor(Math.random() * presetTasks.length)];
      var note = h.note || presetNotes[Math.floor(Math.random() * presetNotes.length)];
      return { subject: h.subject, teacher: teacher, task: task, status: h.status, note: note, tag: tag };
    });
  } else {
    var pool = homeworkData[currentStage];
    var shuffled = pool.slice().sort(function() { return Math.random() - 0.5; });
    var count = currentStage === 'primary' ? 5 : (currentStage === 'junior' ? 6 : (currentStage === 'senior' ? 7 : 6));
    selected = shuffled.slice(0, count).map(function(h) {
      h.teacher = presetTeachers[Math.floor(Math.random() * presetTeachers.length)];
      return h;
    });
  }

  var tbody = document.getElementById('r-tbody');
  tbody.innerHTML = '';
  selected.forEach(function(h) {
    var tr = document.createElement('tr');
    tr.innerHTML = '<td>' + h.subject + '</td><td>' + (h.teacher || '') + '</td><td>' + h.task + '</td>' +
      '<td><span class="tag ' + h.tag + '">' + h.status + '</span></td>' +
      '<td style="color:#999;font-size:12px">' + h.note + '</td>';
    tbody.appendChild(tr);
  });

  // 读取高级设置
  var advRate = document.getElementById('adv-rate').value.trim();
  var advMiss = document.getElementById('adv-miss').value.trim();
  var advGrade = document.getElementById('adv-grade').value;
  var advComment = document.getElementById('adv-comment').value.trim();
  var advSubjectComment = document.getElementById('adv-subject-comment').value.trim();

  var rate = advRate !== '' ? parseInt(advRate) : (Math.floor(Math.random() * 8) + 2);
  var miss = advMiss !== '' ? parseInt(advMiss) : (Math.floor(Math.random() * 15) + 18);
  var grade = advGrade !== '' ? advGrade : 'F';
  var days = document.getElementById('adv-notice-days').value.trim() ? parseInt(document.getElementById('adv-notice-days').value.trim()) : (Math.floor(Math.random() * 6) + 1);
  var at = document.getElementById('adv-notice-times').value.trim() ? parseInt(document.getElementById('adv-notice-times').value.trim()) : (Math.floor(Math.random() * 45) + 5);

  document.getElementById('r-name').textContent = name;
  document.getElementById('r-sid').textContent = sid;
  document.getElementById('r-class').textContent = cls;
  document.getElementById('r-time').textContent = new Date().toLocaleString('zh-CN');
  document.getElementById('r-rate').textContent = rate + '%';
  document.getElementById('r-miss').textContent = miss;
  document.getElementById('r-grade').textContent = grade;
  document.getElementById('r-days').textContent = days;
  document.getElementById('r-at').textContent = at;
  // 作业日期
  var advHwDate = document.getElementById('adv-hw-date').value;
  var hwDate;
  if (advHwDate) {
    hwDate = advHwDate;
  } else {
    var d = new Date();
    d.setDate(d.getDate() - 1);
    hwDate = d.getFullYear() + '/' + ('0' + (d.getMonth() + 1)).slice(-2) + '/' + ('0' + d.getDate()).slice(-2);
  }
  document.getElementById('r-hw-date').textContent = '（' + hwDate + ' 作业）';
  var advNotice = document.getElementById('adv-notice').value.trim();
  if (advNotice) {
    var noticeText = advNotice.replace('{days}', days).replace('{at}', at);
    document.getElementById('r-notice').innerHTML = '<b>系统通知：</b>' + noticeText;
  } else {
    var notice = noticePool[Math.floor(Math.random() * noticePool.length)];
    notice = notice.replace('{days}', days).replace('{at}', at);
    document.getElementById('r-notice').innerHTML = '<b>系统通知：</b>' + notice;
  }

  var advSubjectComment = document.getElementById('adv-subject-comment').value.trim();
  var advSubjectName = document.getElementById('adv-subject-name').value.trim();
  var advSubjectTeacher = document.getElementById('adv-subject-teacher').value.trim();
  var advHeadteacher = document.getElementById('adv-headteacher').value.trim();
  var advSubjectWho = advSubjectName && advSubjectTeacher ? advSubjectName + ' · ' + advSubjectTeacher : (advSubjectTeacher || '');
  var advHeadWho = advHeadteacher ? '班主任 · ' + advHeadteacher : '';

  var comments = teacherComments[currentStage];
  if (advSubjectComment) {
    var c1 = comments.filter(function(c) { return c.who.indexOf('班主任') < 0 && c.who.indexOf('辅导员') < 0; })[0] || comments[0];
    var who1 = advSubjectWho || c1.who;
    document.getElementById('r-comment1').innerHTML = '<div class="who">' + who1 + '</div>' + advSubjectComment;
  } else {
    var c1 = comments[Math.floor(Math.random() * comments.length)];
    var who1 = advSubjectWho || c1.who;
    document.getElementById('r-comment1').innerHTML = '<div class="who">' + who1 + '</div>' + c1.text;
  }
  if (advComment) {
    var who2 = advHeadWho || '班主任 · 王老师';
    document.getElementById('r-comment2').innerHTML = '<div class="who">' + who2 + '</div>' + advComment;
  } else {
    var c2 = comments[Math.floor(Math.random() * comments.length)];
    var who2 = advHeadWho || c2.who;
    document.getElementById('r-comment2').innerHTML = '<div class="who">' + who2 + '</div>' + c2.text;
  }

  // 渲染惩罚清单
  var customPunish = getCustomPunishList();
  var punishSelected;
  if (customPunish.length > 0) {
    punishSelected = customPunish;
  } else {
    var punishShuffled = punishPool.slice().sort(function() { return Math.random() - 0.5; });
    punishSelected = punishShuffled.slice(0, 3);
  }
  var punishHtml = '';
  punishSelected.forEach(function(p) {
    punishHtml += '<div class="punish-item"><div class="dot"></div><span>' + p.text + '</span><span class="status ' + p.cls + '">' + p.status + '</span></div>';
  });
  document.getElementById('r-punish-list').innerHTML = punishHtml;

  showView('view-result');
}

function resetAll() {
  document.getElementById('input-name').value = 'user';
  document.getElementById('input-sid').value = '';
  document.getElementById('class-display-text').textContent = '请选择年级和班级';
  document.getElementById('class-display').classList.add('placeholder');
  showView('view-stage');
}

refreshCaptcha();
