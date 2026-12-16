Fengling.workViews["cjcx"] = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>教务管理系统 - 成绩查询</title>
<link rel="stylesheet" href="assets-feng/apps/cjcx/style.css">
</head>
<body>

<div class="top-banner">
  <div class="logo">教务管理系统<small>Education Administration System</small></div>
  <div style="display:flex;align-items:center;gap:12px;">
    <button id="back-btn" onclick="goBack()" style="display:none;background:transparent;border:1px solid rgba(255,255,255,0.4);color:#fff;padding:4px 12px;border-radius:4px;cursor:pointer;font-size:13px;">← 返回</button>
    <div class="user-info" id="top-user" style="display:none;">
      <span id="top-label"></span> | <a onclick="logout()">退出</a>
    </div>
  </div>
</div>
<div id="progress-bar" style="height:3px;background:#e0e8f5;position:relative;overflow:hidden;">
  <div id="progress-fill" style="height:100%;width:0;background:#4a90d9;transition:width 0.5s ease;"></div>
</div>

<div class="container">

  <!-- 学段选择 -->
  <div class="view active" id="view-stage">
    <div style="text-align:center;margin:30px 0 0;color:#666;font-size:14px;">请选择你要查询的学段</div>
    <div class="stage-grid">
      <div class="stage-card" onclick="pickStage('小学','📚')">
        <div class="icon">📚</div>
        <div class="name">小学</div>
        <div class="desc">1-6 年级成绩查询</div>
      </div>
      <div class="stage-card" onclick="pickStage('初中','✏️')">
        <div class="icon">✏️</div>
        <div class="name">初中</div>
        <div class="desc">7-9 年级成绩查询</div>
      </div>
      <div class="stage-card" onclick="pickStage('高中','📖')">
        <div class="icon">📖</div>
        <div class="name">高中</div>
        <div class="desc">高一至高三成绩查询</div>
      </div>
      <div class="stage-card" onclick="pickStage('大学','🎓')">
        <div class="icon">🎓</div>
        <div class="name">大学</div>
        <div class="desc">本科成绩查询</div>
      </div>
    </div>
    <div style="text-align:center;margin:30px 20px;color:#999;font-size:12px;line-height:1.6;">
      本网站为模拟成绩查询页面，仅供娱乐恶搞使用。<br>
      所有数据均在本地浏览器生成，不会上传或存储任何你输入的信息。
    </div>
    <div style="text-align:center;margin-top:16px;">
      <a href="#/" target="_parent" style="color:#2c5aa0;font-size:13px;text-decoration:none;">返回主站 fengling.co</a>
    </div>
  </div>

  <!-- 自定义设置 -->
  <div class="view" id="view-setup">
    <div class="card" style="max-width:700px;margin:20px auto;">
      <h3>成绩查询设置</h3>
      <div style="font-size:13px;color:#999;margin-bottom:16px;" id="setup-stage">当前学段：</div>

      <div style="display:grid;grid-template-columns:1.4fr 1fr;gap:10px;margin-bottom:16px;">
        <div>
          <label style="font-size:13px;color:#666;">学校名称</label>
          <input type="text" id="setup-school" placeholder="输入学校名" value="雷霆市第一中学" style="width:100%;padding:8px;border:1px solid #ccc;border-radius:3px;font-size:16px;margin-top:4px;">
        </div>
        <div>
          <label style="font-size:13px;color:#666;">年级</label>
          <select id="setup-grade" onchange="document.getElementById('setup-title').value = this.value + ' 期中成绩'" style="width:100%;padding:8px;border:1px solid #ccc;border-radius:3px;font-size:16px;margin-top:4px;"></select>
        </div>
      </div>

      <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:16px;">
        <div>
          <label style="font-size:13px;color:#666;">学生姓名</label>
          <input type="text" id="setup-name" value="admin" style="width:100%;padding:8px;border:1px solid #ccc;border-radius:3px;font-size:16px;margin-top:4px;">
        </div>
        <div>
          <label style="font-size:13px;color:#666;">学号</label>
          <input type="text" id="setup-sid" value="20260001" style="width:100%;padding:8px;border:1px solid #ccc;border-radius:3px;font-size:16px;margin-top:4px;">
        </div>
        <div>
          <label style="font-size:13px;color:#666;">学年学期</label>
          <input type="text" id="setup-term" style="width:100%;padding:8px;border:1px solid #ccc;border-radius:3px;font-size:16px;margin-top:4px;">
        </div>
      </div>

      <div style="display:grid;grid-template-columns:2fr 1fr 1fr 1fr;gap:8px;font-size:12px;color:#999;padding:0 4px 6px;" class="setup-header">
        <div>课程名称</div><div>学分</div><div>教师</div><div>成绩</div>
      </div>
      <div style="display:flex;align-items:center;gap:8px;margin:10px 0;">
        <span style="font-size:13px;color:#666;">成绩格式：</span>
        <button onclick="setScoreMode('number')" id="btn-mode-number" style="padding:4px 12px;border:1px solid #2c5aa0;background:#2c5aa0;color:#fff;border-radius:3px;font-size:13px;cursor:pointer;">0</button>
        <button onclick="setScoreMode('fraction')" id="btn-mode-fraction" style="padding:4px 12px;border:1px solid #ccc;background:#fff;color:#666;border-radius:3px;font-size:13px;cursor:pointer;">0/100</button>
      </div>
      <div id="setup-courses"></div>

      <button onclick="openAddModal()" style="margin:10px 0;padding:8px 16px;background:#f0f5fc;border:1px solid #2c5aa0;color:#2c5aa0;border-radius:3px;font-size:13px;cursor:pointer;">+ 添加一门课</button>

      <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:16px;">
        <div>
          <label style="font-size:13px;color:#666;">班级排名（如 45/45）</label>
          <input type="text" id="setup-rank" value="45 / 45" style="width:100%;padding:8px;border:1px solid #ccc;border-radius:3px;font-size:16px;margin-top:4px;">
        </div>
        <div>
          <label style="font-size:13px;color:#666;">成绩标题</label>
          <div style="display:flex;gap:6px;margin-top:4px;">
            <input type="text" id="setup-title" value="一年级 期中成绩" style="flex:1;padding:8px;border:1px solid #ccc;border-radius:3px;font-size:16px;">
            <button onclick="toggleExamType()" style="width:44px;border:1px solid #2c5aa0;background:#f0f5fc;color:#2c5aa0;border-radius:3px;font-size:16px;cursor:pointer;flex-shrink:0;">⇄</button>
          </div>
        </div>
      </div>

      <button onclick="goLogin()" style="width:100%;padding:12px;background:#2c5aa0;color:#fff;border:none;border-radius:4px;font-size:16px;cursor:pointer;margin-top:20px;">下一步：登录</button>
    </div>
  </div>

  <!-- 添加课程弹窗 -->
  <div class="modal-mask" id="add-modal">
    <div class="modal-box" style="max-width:380px;text-align:left;">
      <h3 style="text-align:center;margin-bottom:16px;">添加课程</h3>
      <div style="margin-bottom:12px;">
        <label style="font-size:13px;color:#666;">科目</label>
        <div style="display:flex;gap:6px;margin-top:4px;">
          <input type="text" id="new-name" placeholder="课程名" style="flex:1;padding:8px;border:1px solid #ccc;border-radius:3px;font-size:16px;">
          <button onclick="randomName()" style="width:44px;height:38px;border:1px solid #2c5aa0;background:#f0f5fc;color:#2c5aa0;border-radius:3px;cursor:pointer;font-size:14px;display:flex;align-items:center;justify-content:center;">⇄</button>
        </div>
      </div>
      <div style="margin-bottom:12px;">
        <label style="font-size:13px;color:#666;">教师</label>
        <div style="display:flex;gap:6px;margin-top:4px;">
          <input type="text" id="new-teacher" placeholder="老师名" style="flex:1;padding:8px;border:1px solid #ccc;border-radius:3px;font-size:16px;">
          <button onclick="randomTeacher()" style="width:44px;height:38px;border:1px solid #2c5aa0;background:#f0f5fc;color:#2c5aa0;border-radius:3px;cursor:pointer;font-size:14px;display:flex;align-items:center;justify-content:center;">⇄</button>
        </div>
      </div>
      <div style="margin-bottom:12px;">
        <label style="font-size:13px;color:#666;">学分</label>
        <div style="display:flex;gap:6px;margin-top:4px;">
          <input type="number" step="0.5" id="new-credit" value="2.0" style="flex:1;padding:8px;border:1px solid #ccc;border-radius:3px;font-size:16px;">
          <button onclick="randomCredit()" style="width:44px;height:38px;border:1px solid #2c5aa0;background:#f0f5fc;color:#2c5aa0;border-radius:3px;cursor:pointer;font-size:14px;display:flex;align-items:center;justify-content:center;">⇄</button>
        </div>
      </div>
      <div style="margin-bottom:16px;">
        <label style="font-size:13px;color:#666;">成绩 / 满分</label>
        <div style="display:flex;gap:6px;margin-top:4px;align-items:center;">
          <input type="number" id="new-score" value="0" style="width:70px;padding:8px;border:1px solid #ccc;border-radius:3px;font-size:16px;color:#d32f2f;font-weight:bold;">
          <span style="color:#999;">/</span>
          <input type="number" id="new-max" value="100" style="width:60px;padding:8px;border:1px solid #ccc;border-radius:3px;font-size:16px;">
          <button onclick="randomScore()" style="width:44px;height:38px;flex-shrink:0;border:1px solid #2c5aa0;background:#f0f5fc;color:#2c5aa0;border-radius:3px;cursor:pointer;font-size:14px;display:flex;align-items:center;justify-content:center;">⇄</button>
        </div>
      </div>
      <div style="display:flex;gap:10px;">
        <button onclick="closeAddModal()" style="flex:1;padding:10px;background:#f0f0f0;color:#666;border:none;border-radius:4px;cursor:pointer;">取消</button>
        <button onclick="confirmAdd()" style="flex:1;padding:10px;background:#2c5aa0;color:#fff;border:none;border-radius:4px;cursor:pointer;">添加</button>
      </div>
    </div>
  </div>

  <!-- 单门课随机弹窗 -->
  <div class="modal-mask" id="random-modal">
    <div class="modal-box" style="max-width:300px;text-align:left;">
      <h3 style="text-align:center;margin-bottom:16px;">随机设置</h3>
      <div style="display:flex;flex-direction:column;gap:10px;">
        <div style="display:flex;align-items:center;gap:8px;">
          <button onclick="randomOne('score')" style="flex:1;padding:10px;background:#f0f5fc;border:1px solid #2c5aa0;color:#2c5aa0;border-radius:4px;cursor:pointer;font-size:14px;">随机分数</button>
          <span id="result-score" style="font-size:14px;color:#332;font-weight:bold;min-width:60px;text-align:right;"></span>
        </div>
        <div style="display:flex;align-items:center;gap:8px;">
          <button onclick="randomOne('teacher')" style="flex:1;padding:10px;background:#f0f5fc;border:1px solid #2c5aa0;color:#2c5aa0;border-radius:4px;cursor:pointer;font-size:14px;">随机老师</button>
          <span id="result-teacher" style="font-size:14px;color:#333;font-weight:bold;min-width:60px;text-align:right;"></span>
        </div>
        <div style="display:flex;align-items:center;gap:8px;">
          <button onclick="randomOne('credit')" style="flex:1;padding:10px;background:#f0f5fc;border:1px solid #2c5aa0;color:#2c5aa0;border-radius:4px;cursor:pointer;font-size:14px;">随机学分</button>
          <span id="result-credit" style="font-size:14px;color:#333;font-weight:bold;min-width:60px;text-align:right;"></span>
        </div>
        <button onclick="randomAll()" style="padding:10px;background:#2c5aa0;color:#fff;border:none;border-radius:4px;cursor:pointer;font-size:14px;">全部随机</button>
        <button onclick="closeRandomModal()" style="padding:10px;background:#f0f0f0;color:#666;border:none;border-radius:4px;cursor:pointer;font-size:14px;">关闭</button>
      </div>
    </div>
  </div>

  <!-- 登录 -->
  <div class="view" id="view-login">
    <div class="login-box">
      <h2>用户登录</h2>
      <div class="sub" id="login-sub">请登录</div>
      <div class="row">
        <label>学号 / 考号</label>
        <input type="text" id="input-sid" placeholder="请输入学号" value="20260001">
      </div>
      <div class="row">
        <label>姓名</label>
        <input type="text" id="input-name" placeholder="请输入姓名" value="admin">
      </div>
      <div class="row">
        <label>验证码</label>
        <div style="width:100%;overflow:hidden;">
          <input type="text" id="input-captcha" placeholder="不区分大小写" style="width:60%;float:left;height:38px;box-sizing:border-box;">
          <div id="captcha-img" onclick="refreshCaptcha()" style="width:100px;height:38px;background:#d8e4f3;border:1px solid #ccc;float:right;text-align:center;line-height:38px;font-size:20px;color:#2c5aa0;font-style:italic;letter-spacing:3px;cursor:pointer;"></div>
        </div>
      </div>
      <button onclick="doLogin()">登 录</button>
      <div class="login-tip">建议使用 Chrome / Edge 浏览器访问</div>
    </div>
  </div>

  <!-- 成绩 -->
  <div class="view" id="view-grade">
    <div class="card">
      <h3 id="grade-title">本学期成绩</h3>
      <div class="filter-bar">
        <span>学年学期：</span>
        <select id="grade-term"><option>2026-2027 学年第一学期</option></select>
        <button onclick="alert('演示环境')">查询</button>
      </div>
      <table class="grade">
        <thead>
          <tr>
            <th>序号</th><th>课程名称</th><th>学分</th><th>教师</th><th>成绩</th>
          </tr>
        </thead>
        <tbody id="grade-body"></tbody>
      </table>
      <div class="summary" id="summary-box"></div>
      <div class="warning-box" id="warning-box"></div>
    </div>
  </div>

</div>

<!-- 警告弹窗 -->
<div class="modal-mask" id="warn-modal">
  <div class="modal-box">
    <div class="icon" id="warn-icon">⚠️</div>
    <h3 id="warn-title">学业警告</h3>
    <p id="warn-text"></p>
    <button onclick="closeModal()">我知道了</button>
  </div>
</div>
<script src="assets-feng/apps/cjcx/app.js"></script>
</body></html>`;
