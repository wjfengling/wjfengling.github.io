Fengling.workViews["touxiang"] = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>QQ头像查询</title>
<link rel="stylesheet" href="assets-feng/apps/touxiang/style.css">
</head>
<body>
<div class="container">
    <div class="header">
        <h1>🐧 QQ头像查询</h1>
        <p>输入QQ号，一键获取高清头像</p>
    </div>

    <div class="input-group">
        <input type="text" id="qqInput" placeholder="请输入QQ号" maxlength="11">
        <button id="searchBtn">查询</button>
    </div>

    <div class="error" id="errorMsg">请输入正确的QQ号</div>

    <div class="result" id="resultBox">
        <div class="result-title">查询结果</div>
        <div class="avatars">
            <div class="avatar-card">
                <img id="qqAvatar" src="" alt="QQ头像">
                <p>QQ主头像</p>
                <a id="qqAvatarLink" href="#">打开大图</a>
                <button class="download-btn" id="downloadBtn">⬇️ 下载头像</button>
            </div>
        </div>
    </div>

    <a href="#/" target="_parent" class="back-link">← 返回恶搞集合</a>
</div>
<script src="assets-feng/apps/touxiang/app.js"></script>
</body></html>`;
