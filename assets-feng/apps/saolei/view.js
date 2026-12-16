Fengling.workViews["saolei"] = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>扫雷</title>
<link rel="stylesheet" href="assets-feng/apps/saolei/style.css">
</head>
<body>
<div class="mine-box">
  <div class="mine-menu">
    <select id="levelSelect">
      <option value="easy">初级 9×9</option>
      <option value="medium">中级 16×16</option>
      <option value="hard">高级 16×30</option>
    </select>
    <button class="back-btn" id="backMenu">返回菜单</button>
  </div>
  <div class="mine-header">
    <div class="counter">000</div>
    <button class="face-btn" id="reset">☺</button>
    <div class="counter">000</div>
  </div>
  <div class="mine-board" id="board"></div>
  <div class="tip-text" id="tip">点格子开始</div>
</div>
<script src="assets-feng/apps/saolei/app.js"></script>
</body></html>`;
