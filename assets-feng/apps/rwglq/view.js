Fengling.workViews["rwglq"] = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>任务管理器</title>
<link rel="stylesheet" href="assets-feng/apps/rwglq/style.css">
</head>
<body>

<div class="bottom-text" style="margin-top:0;margin-bottom:24px;">你不是在做事，<br>是大脑一直在后台跑程序。</div>

<div class="mood-section" style="margin-top:0;margin-bottom:24px;">
  <div class="mood-label">今日心情</div>
  <div class="mood-buttons" id="moodBtns">
    <button class="mood-btn" data-mood="happy">开心</button>
    <button class="mood-btn" data-mood="calm">平静</button>
    <button class="mood-btn" data-mood="tired">疲惫</button>
    <button class="mood-btn" data-mood="anxious">焦虑</button>
    <button class="mood-btn" data-mood="breakdown">崩溃</button>
    <button class="mood-btn" onclick="openCpuPanel()" style="border-color:#ff6b4a;color:#ff6b4a;">设置</button>
    <button class="mood-btn" onclick="reboot()" style="border-color:#5ac8fa;color:#5ac8fa;">重启</button>
  </div>
</div>

<div class="tm-window">
  <div class="tm-titlebar">
    <div class="tm-title">任务管理器</div>
    <div class="tm-right">
      <button class="tm-run-btn" onclick="openPreset()">+ 运行新任务</button>
    </div>
  </div>

  <div class="boot-screen" id="bootScreen">
    <div class="boot-dots"><span></span><span></span><span></span><span></span></div>
    <div class="boot-text" id="bootText">正在开机</div>
  </div>

  <div id="crashScreen" style="display:none;padding:80px 20px;background:#000;flex-direction:column;align-items:center;justify-content:center;gap:20px;text-align:center;">
    <div style="color:#fff;font-size:18px;font-weight:600;line-height:1.8;max-width:320px;">
      你的CPU已经受不了长时间高负荷运行自己断电了
    </div>
    <div style="color:#666;font-size:14px;">电脑不像人，受不了是真会罢工的</div>
  </div>

  <div id="mainContent" style="display:none;">
  <div class="tm-stats">
    <div class="stat-block">
      <div class="label">CPU 占用 <span class="tm-live" style="display:inline-flex;align-items:center;gap:4px;font-size:11px;color:#888;"><span class="dot" style="width:7px;height:7px;border-radius:50%;background:#ff6b4a;display:inline-block;"></span>实时</span></div>
      <div class="warn-label" id="cpuWarn" style="display:none;color:#ff3b30;font-size:11px;line-height:1.4;margin-top:2px;">⚠ 负载，已自动超频运行，CPU损坏风险增加</div>
      <div class="value cpu-value" id="cpuVal" style="margin-top:2px;">99%</div>
    </div>
    <div class="stat-block" style="text-align:right;">
      <div class="label">剩余精力</div>
      <div class="value energy-value" id="energyVal">7%</div>
    </div>
  </div>
  <div class="cpu-bar"><div class="cpu-bar-fill" id="cpuBar" style="width:99%;"></div></div>

  <div class="proc-header"><span>进程</span><span>占用</span></div>
  <div class="proc-list" id="procList"></div>

  <div class="run-task">
    <input type="text" id="newTaskInput" placeholder="自定义进程名，回车运行" />
    <button onclick="runNewTask()">运行</button>
  </div>
  <div id="overloadTimer" style="display:none;padding:8px 20px;background:#2a1510;color:#ff6b4a;font-size:12px;text-align:center;border-top:1px solid #4a2a1a;">
    已超负载运行 <span id="overloadSeconds">0</span> 秒
  </div>
  </div>
</div>

<!-- Preset panel -->
<div class="preset-overlay" id="presetOverlay" onclick="if(event.target===this)closePreset()">
  <div class="preset-panel">
    <div class="preset-header">
      <h3>运行新任务</h3>
      <button class="preset-close" onclick="closePreset()">✕</button>
    </div>
    <div class="preset-body" id="presetBody"></div>
  </div>
</div>

<!-- CPU config panel -->
<div class="preset-overlay" id="cpuOverlay" onclick="if(event.target===this)closeCpuPanel()">
  <div class="preset-panel">
    <div class="preset-header">
      <h3>CPU 配置 <span id="gpuUsage" style="font-size:13px;font-weight:400;color:#888;margin-left:12px;">GPU 占用 0%</span></h3>
      <button class="preset-close" onclick="closeCpuPanel()">✕</button>
    </div>
    <div class="preset-body" id="cpuBody"></div>
  <div style="padding:12px 20px;border-top:1px solid #333;text-align:center;font-size:12px;color:#666;">
    连续20秒超负荷运行会死机，可通过重启解决<br>
    <a href="#/" target="_parent" style="color:#888;text-decoration:underline;">返回主站 fengling.co</a>
  </div>
  </div>
</div>
<script src="assets-feng/apps/rwglq/app.js"></script>
</body></html>`;
