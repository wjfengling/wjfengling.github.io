Fengling.workViews["wj1"] = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
<title>校园满意度问卷调查</title>
<link rel="stylesheet" href="assets-feng/apps/wj1/style.css">
</head>
<body>

<div class="topbar">
  <button class="back-btn" id="backBtn" onclick="goBack()">← 返回</button>
  校园满意度问卷调查
  <span class="accent-line"><span class="fill" id="progressFill"></span></span>
</div>

<!-- 免责声明弹窗 -->
<div class="modal-mask show" id="disclaimerModal">
  <div class="modal-box">
    <div class="modal-icon">⚠️</div>
    <h3>免责声明</h3>
    <p>1. 本页面为娱乐恶搞用途，所有内容均为虚构，不代表任何真实学校或机构。</p>
    <p>2. 问卷中"即将开除"等结果纯属玩笑，不会产生任何实际后果。</p>
    <p>3. 请勿将本页面用于任何违法或不当用途，由此产生的一切后果由使用者自行承担。</p>
    <p>4. 本页面所有数据仅在您的浏览器本地运行，不会上传到任何服务器。</p>
    <p style="text-align:center;color:#999;font-size:12px;margin-top:12px;">本弹窗只会出现一次</p>
    <button class="modal-btn" onclick="closeDisclaimer()">我知道了</button>
  </div>
</div>

<div class="survey-wrap">

  <!-- 欢迎页 -->
  <div class="screen active" id="welcome">
    <div class="intro-card">
      <h2>校园满意度问卷调查</h2>
      <p>尊敬的同学：</p>
      <p>为全面了解同学们对学校各方面工作的满意度，进一步提升办学质量和服务水平，学校特开展本次问卷调查。</p>
      <p>本问卷共 <strong>8</strong> 道题，预计用时 1 分钟。请根据您的真实感受填写，您的反馈将作为学校改进工作的重要依据。</p>
      <p class="note">本问卷采用匿名方式（才怪），所有数据仅用于学校工作改进。</p>
    </div>
    <div class="submit-bar">
      <button class="btn" onclick="startSurvey()">开始填写</button>
    </div>
  </div>

  <!-- 题目页 -->
  <div class="screen" id="question">
    <div class="progress-text" id="progressText">第 1 题 / 共 8 题</div>
    <div class="q-card">
      <div class="q-title"><span class="req">*</span><span id="qNum">1.</span> <span id="qText"></span></div>
      <div class="radio-row" id="qOptions"></div>
    </div>
  </div>

  <!-- 学号页 -->
  <div class="screen" id="idPage">
    <div class="id-card">
      <h3>信息登记</h3>
      <p class="sub">为便于后续跟进反馈，请填写以下信息</p>
      <div class="field">
        <label><span class="req">*</span> 学号</label>
        <input type="text" id="studentId" placeholder="请输入您的学号" maxlength="20">
      </div>
      <div class="field">
        <label><span class="req">*</span> 班级</label>
        <input type="text" id="className" placeholder="请输入您的班级" maxlength="30">
      </div>
    </div>
    <div class="submit-bar">
      <button class="btn" onclick="submitId()">提交</button>
    </div>
  </div>

  <!-- 开除结果页 -->
  <div class="screen" id="expelPage">
    <div class="result-card">
      <div class="big-icon">🚨</div>
      <h2>收到反馈，即将开除</h2>
      <div class="info-box" id="expelInfo"></div>
      <div class="msg">
        您的反馈已记录在案<br>
        相关部门将在 24 小时内与您联系<br>
        请保持通讯畅通
      </div>
      <div class="disclaimer">（本页面纯属娱乐，请勿当真）</div>
      <button class="again-btn" onclick="restart()">重新填写</button>
    </div>
  </div>

  <!-- 全部通过页 -->
  <div class="screen" id="passPage">
    <div class="result-card">
      <div class="big-icon">✅</div>
      <h2 class="pass-title">提交成功</h2>
      <div class="msg">
        感谢您的参与！<br>
        您对学校各方面工作均表示满意<br>
        您的认可是我们前进的动力
      </div>
      <div class="disclaimer">（本问卷纯属娱乐）</div>
      <button class="again-btn" onclick="restart()">再填一次</button>
    </div>
  </div>

</div>
<script src="assets-feng/apps/wj1/app.js"></script>
</body></html>`;
