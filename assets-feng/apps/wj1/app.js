const questions = [
  { text: "总体而言，您对学校各方面的满意度如何？", options: ["非常满意", "满意", "一般", "不满意"] },
  { text: "您对学校食堂的满意度如何？", options: ["非常满意", "满意", "一般", "不满意"] },
  { text: "学校老师会打人吗？", options: ["不会", "老师暴力打人", "老师体罚学生", "老师言语侮辱学生"] },
  { text: "您对学校老师的满意度如何？", options: ["非常满意", "满意", "一般", "不满意"] },
  { text: "您觉得学校布置的作业多吗？", options: ["没有作业", "有点多", "特别多", "要写一个晚上"] },
  { text: "您对学校厕所的满意度如何？", options: ["非常满意", "满意", "一般", "不满意"] },
  { text: "您对校长的满意度如何？", options: ["非常满意", "满意", "一般", "不满意"] },
  { text: "您对学校宿舍的满意度如何？", options: ["非常满意", "满意", "一般", "不满意"] }
];

let currentQ = 0;

function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  window.scrollTo(0, 0);
  // 控制返回按钮显示
  const backBtn = document.getElementById('backBtn');
  backBtn.style.display = (id === 'idPage' || id === 'question') ? 'block' : 'none';
  // 进度条
  const fill = document.getElementById('progressFill');
  if (id === 'question' || id === 'idPage') {
    fill.style.width = ((currentQ + 1) / questions.length * 100) + '%';
  } else if (id === 'expelPage' || id === 'passPage') {
    fill.style.width = '100%';
  } else {
    fill.style.width = '0%';
  }
}

function goBack() {
  const active = document.querySelector('.screen.active').id;
  if (active === 'idPage') {
    // 返回到当前题目
    renderQuestion();
    showScreen('question');
  } else if (active === 'question') {
    // 题目页返回上一题；第一题返回欢迎页
    if (currentQ > 0) {
      currentQ--;
      renderQuestion();
    } else {
      showScreen('welcome');
    }
  }
}

function startSurvey() {
  currentQ = 0;
  renderQuestion();
  showScreen('question');
}

function renderQuestion() {
  const q = questions[currentQ];
  document.getElementById('progressText').textContent = `第 ${currentQ + 1} 题 / 共 ${questions.length} 题`;
  document.getElementById('qNum').textContent = (currentQ + 1) + '.';
  document.getElementById('qText').textContent = q.text;
  // 更新顶部进度条
  document.getElementById('progressFill').style.width = ((currentQ + 1) / questions.length * 100) + '%';

  const html = q.options.map((opt, i) =>
    `<div class="radio-col" onclick="selectOption(${i})">
       <span class="label">${opt}</span>
       <span class="circle"></span>
     </div>`
  ).join('');
  document.getElementById('qOptions').innerHTML = html;
}

function selectOption(index) {
  // 高亮选中
  const cols = document.querySelectorAll('.radio-col');
  cols.forEach((c, i) => c.classList.toggle('selected', i === index));

  setTimeout(() => {
    if (index === 0) {
      currentQ++;
      if (currentQ >= questions.length) {
        showScreen('passPage');
      } else {
        renderQuestion();
      }
    } else {
      showScreen('idPage');
    }
  }, 250);
}

function submitId() {
  const sid = document.getElementById('studentId').value.trim();
  const cls = document.getElementById('className').value.trim();
  if (!sid) { alert('请输入学号'); return; }
  if (!cls) { alert('请输入班级'); return; }

  document.getElementById('expelInfo').innerHTML =
    `<div><strong>学号：</strong>${sid}</div>
     <div><strong>班级：</strong>${cls}</div>
     <div><strong>处理状态：</strong>已提交政教处审批</div>`;
  document.getElementById('studentId').value = '';
  document.getElementById('className').value = '';
  showScreen('expelPage');
}

function closeDisclaimer() {
  document.getElementById('disclaimerModal').classList.remove('show');
  try { localStorage.setItem('disclaimerSeen', '1'); } catch(e) {}
}

// 页面加载时检查是否已看过免责声明
(function() {
  try {
    if (localStorage.getItem('disclaimerSeen') === '1') {
      document.getElementById('disclaimerModal').classList.remove('show');
    }
  } catch(e) {}
})();

function restart() {
  currentQ = 0;
  showScreen('welcome');
}
