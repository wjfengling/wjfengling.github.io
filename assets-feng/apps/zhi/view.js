Fengling.workViews["zhi"] = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>支付宝到账语音生成器</title>
<link rel="stylesheet" href="assets-feng/apps/zhi/style.css">
</head>
<body>
<div class="card">
  <div class="header" id="header">
    <div class="logo">
      <span>💙</span>
      <span>支付宝</span>
    </div>
    <div class="amount-display">
      <small>¥</small><span id="displayAmount">0.00</span>
    </div>
    <div class="sub-text">到账成功</div>
  </div>
  
  <div class="body">
    <div class="input-group">
      <label>输入金额</label>
      <input type="number" id="amountInput" value="100" step="0.01" min="0" placeholder="请输入金额">
    </div>

    <div class="presets">
      <button onclick="setAmount(0.01)">0.01</button>
      <button onclick="setAmount(88.88)">88.88</button>
      <button onclick="setAmount(1000)">1000</button>
      <button onclick="setAmount(1000000)">100万</button>
      <button onclick="setAmount(100000000)">1亿</button>
    </div>

    <button class="play-btn" id="playBtn">🔊 播放到账语音</button>
    
    <div class="status" id="status"></div>
    
    <a href="#/" target="_parent" class="back-link">← 返回菜单</a>
  </div>
</div>
<script src="assets-feng/apps/zhi/app.js"></script>
</body></html>`;
