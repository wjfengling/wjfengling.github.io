Fengling.workViews["wj2"] = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>中小学生精神状况调查问卷</title>
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='6' fill='%2316365c'/%3E%3Cpath d='M9 10h14M9 16h14M9 22h9' stroke='%23c8a45c' stroke-width='2.4' stroke-linecap='round'/%3E%3C/svg%3E">
<link rel="stylesheet" href="assets-feng/apps/wj2/style.css">
</head>
<body>

<!-- ===== 免责声明弹窗 ===== -->
<div class="modal-mask" id="modalMask">
  <div class="modal" role="dialog" aria-modal="true" aria-labelledby="modalTitle">
    <div class="modal-head">
      <svg viewBox="0 0 24 24" fill="none" stroke="#c8a45c" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="12" cy="12" r="9"/>
        <path d="M12 8v5M12 16h.01"/>
      </svg>
      <h2 id="modalTitle">免责声明</h2>
    </div>
    <div class="modal-body">
      <p><span class="tag">整蛊网页</span>本网页为整蛊娱乐性质，所有题目与选项均为虚构恶搞，请勿当真。</p>
      <p>本网页<strong>不会上传或存储您的任何信息</strong>，您的作答仅保存在当前浏览器中，关闭页面即消失。</p>
      <p>如您已了解并同意，可点击下方按钮开始填写。</p>
    </div>
    <div class="modal-foot">
      <button type="button" class="modal-btn" id="modalBtn">我知道了，开始填写</button>
    </div>
  </div>
</div>

<div class="page">

  <!-- ===== 问卷主体 ===== -->
  <div id="surveyView">
    <header class="masthead" id="masthead">
      <div class="kicker">CAMPUS LIFE SURVEY</div>
      <div class="title-row">
        <h1 class="serif">中小学生精神状况调查问卷</h1>
        <div class="bar-tools">
          <span class="bar-progress" id="barProgress">已答 0/21</span>
          <button type="button" class="bar-top" id="barTop" aria-label="回到顶部">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 14l6-6 6 6"/></svg>
          </button>
        </div>
      </div>
      <div class="meta">
        <span id="metaCode">问卷编号：--------</span>
        <span>预计用时：4 分钟</span>
        <span>共 21 题</span>
      </div>
      <div class="progress-track"><div class="progress-bar" id="progressBar"></div></div>
    </header>

    <div class="intro">
      <p>亲爱的同学：</p>
      <p>您好！为了解同学们的校园学习与生活状况，进一步改善教学服务与校园环境，我们组织开展本次问卷调查。</p>
      <div class="notice">
        <strong>填写说明：</strong>本问卷实行<strong>匿名填写</strong>，所有数据仅用于整体统计分析，不涉及个人评价，请您根据真实情况放心作答。题目均为必答题，多选题可选择一项或多项。
      </div>
    </div>

    <form id="surveyForm" novalidate>
      <!-- 题目由 JS 渲染 -->
      <div id="questions"></div>

      <div class="submit-bar">
        <button type="submit" class="btn-submit">提 交 问 卷</button>
        <span class="tip">提交后不可修改，请确认作答完整</span>
      </div>
    </form>
  </div>

  <!-- ===== 完成页 ===== -->
  <div class="done-view" id="doneView">
    <div class="done-mark">
      <svg viewBox="0 0 24 24" fill="none" stroke="#c8a45c" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
        <path d="M4 12.5l5 5L20 6.5"/>
      </svg>
    </div>
    <h2 class="serif">问卷提交成功</h2>
    <p>感谢您的参与与支持，您的回答将为校园建设提供重要参考。</p>
    <p>如需再次填写，可点击下方按钮重新开始。</p>
    <button type="button" class="btn-again" id="btnAgain">重新填写</button>
  </div>

</div>
<script src="assets-feng/apps/wj2/app.js"></script>
</body></html>`;
