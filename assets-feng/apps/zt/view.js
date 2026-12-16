Fengling.workViews["zt"] = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>神的状态</title>
<link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>☾</text></svg>">
<link rel="stylesheet" href="assets-feng/apps/zt/style.css">
</head>
<body>

<div class="pixel-overlay"></div>

<button class="ghost-btn" onclick="openModal()" title=""></button>

<div class="title">Status settings</div>

<div class="switch-list">
  <div class="switch-row" data-row>
    <div class="toggle"><div class="thumb"></div></div>
    <div class="label-box">良好的心理健康</div>
  </div>

  <div class="switch-row on" data-row>
    <div class="toggle"><div class="thumb"></div></div>
    <div class="label-box">健康的睡眠作息</div>
  </div>

  <div class="switch-row" data-row>
    <div class="toggle"><div class="thumb"></div></div>
    <div class="label-box">正常上学</div>
  </div>
</div>

<!-- Modal -->
<div class="modal-overlay" id="modalOverlay">
  <div class="modal">
    <h3>设置</h3>
    <div class="modal-row" style="margin-bottom:16px;">
      <span class="txt">半选择模式</span>
      <div class="mini-toggle" id="halfModeToggle" onclick="toggleHalfMode()">
        <div class="mini-thumb"></div>
      </div>
    </div>
    <div class="modal-row" style="margin-bottom:16px;">
      <span class="txt">全选</span>
      <div class="mini-toggle" id="selectAllToggle" onclick="toggleSelectAll()">
        <div class="mini-thumb"></div>
      </div>
    </div>
    <div class="modal-row" style="margin-bottom:16px;">
      <span class="txt">禁止选择</span>
      <div class="mini-toggle" id="lockToggle" onclick="toggleLock()">
        <div class="mini-thumb"></div>
      </div>
    </div>
    <div class="modal-row">
      <span class="txt">画质选择</span>
      <select id="qualitySelect" onchange="changeQuality(this.value)">
        <option value="high">高画质</option>
        <option value="low">低画质</option>
      </select>
    </div>
    <button class="modal-close" onclick="closeModal()">关闭</button>
  </div>
</div>
<script src="assets-feng/apps/zt/app.js"></script>
</body></html>`;
