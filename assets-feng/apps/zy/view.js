Fengling.workViews["zy"] = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover">
<title>智慧校园 · 作业完成情况查询</title>
<link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' rx='6' fill='%231a3a6b'/><text x='50' y='68' font-size='52' text-anchor='middle' fill='white' font-weight='bold'>学</text></svg>">
<link rel="stylesheet" href="assets-feng/apps/zy/style.css">
</head>
<body>

<!-- 顶部栏 -->
<div class="top-bar">
  <div class="logo">
    <div class="logo-icon">学</div>
    <span>智慧校园 · 作业管理平台</span>
  </div>
  <!-- 顶部进度条 -->
  <div class="top-progress" id="top-progress"></div>
</div>

<div class="container">

  <!-- ===== 视图1：学段选择 ===== -->
  <div class="view active" id="view-stage">
    <div class="card">
      <div class="card-header">请选择查询学段</div>
      <div class="card-body">
        <div class="stage-tip">请选择你要查询的学段类别</div>
        <div class="stage-grid">
          <div class="stage-card" onclick="selectStage('primary')">
            <div class="icon">📚</div>
            <div class="name">小学</div>
            <div class="desc">1-6 年级作业查询</div>
          </div>
          <div class="stage-card" onclick="selectStage('junior')">
            <div class="icon">✏️</div>
            <div class="name">初中</div>
            <div class="desc">7-9 年级作业查询</div>
          </div>
          <div class="stage-card" onclick="selectStage('senior')">
            <div class="icon">📖</div>
            <div class="name">高中</div>
            <div class="desc">高一至高三作业查询</div>
          </div>
          <div class="stage-card" onclick="selectStage('college')">
            <div class="icon">🎓</div>
            <div class="name">大学</div>
            <div class="desc">本科作业查询</div>
          </div>
        </div>
        <div class="tip-text">
          本网站为模拟作业查询页面，仅供娱乐恶搞使用。<br>
          所有数据均在本地浏览器生成，不会上传或存储任何你输入的信息。
        </div>
        <div style="text-align:center;margin-top:24px">
          <a href="#/" target="_parent" style="color:#2c5aa0;text-decoration:none;font-size:15px">返回主站 fengling.co</a>
        </div>
      </div>
    </div>
  </div>

  <!-- ===== 视图2：查询表单 ===== -->
  <div class="view" id="view-form">
    <div class="card">
      <div class="card-header">
        学生作业完成情况查询
        <span class="stage-tag" id="form-stage-tag">小学</span>
      </div>
      <div class="card-body">
        <div class="form-row">
          <div class="form-group">
            <label><span class="req">*</span>学号</label>
            <input type="text" id="input-sid" placeholder="请输入学号">
          </div>
          <div class="form-group">
            <label><span class="req">*</span>姓名</label>
            <input type="text" id="input-name" value="user">
          </div>
        </div>
        <div class="form-group">
          <label><span class="req">*</span>班级</label>
          <div class="class-display placeholder" id="class-display" onclick="openClassPicker()">
            <span id="class-display-text">请选择年级和班级</span>
            <span class="arrow">›</span>
          </div>
        </div>
        <div class="form-group">
          <label><span class="req">*</span>验证码</label>
          <div class="captcha-row">
            <input type="text" id="input-captcha" readonly style="background:#f5f7fa">
            <div class="captcha-img" id="captcha-box" onclick="refreshCaptcha()">8K2P</div>
          </div>
        </div>
        <button class="btn-primary" onclick="doQuery()">立 即 查 询</button>
        <button class="btn-back" onclick="showView('view-stage')">← 重新选择学段</button>

        <!-- 高级设置 -->
        <div class="adv-toggle open" onclick="toggleAdv()">
          <span>高级设置</span>
          <span class="adv-arrow" id="adv-arrow">▴</span>
        </div>
        <div class="adv-panel" id="adv-panel">
          <div class="adv-row">
            <label>作业日期</label>
            <input type="date" id="adv-hw-date">
          </div>
          <div class="adv-row">
            <label>完成率 (%)</label>
            <input type="number" id="adv-rate" min="0" max="100" placeholder="随机">
            <div class="quick-row">
              <button type="button" class="quick-btn" onclick="setQuick('adv-rate',0)">0%</button>
              <button type="button" class="quick-btn" onclick="setQuick('adv-rate',5)">5%</button>
              <button type="button" class="quick-btn" onclick="setQuick('adv-rate',10)">10%</button>
              <button type="button" class="quick-btn" onclick="setQuick('adv-rate',20)">20%</button>
            </div>
          </div>
          <div class="adv-row">
            <label>未交次数</label>
            <input type="number" id="adv-miss" min="0" placeholder="随机">
            <div class="quick-row">
              <button type="button" class="quick-btn" onclick="setQuick('adv-miss',10)">10次</button>
              <button type="button" class="quick-btn" onclick="setQuick('adv-miss',20)">20次</button>
              <button type="button" class="quick-btn" onclick="setQuick('adv-miss',30)">30次</button>
              <button type="button" class="quick-btn" onclick="setQuick('adv-miss',50)">50次</button>
            </div>
          </div>
          <div class="adv-row">
            <label>评级</label>
            <select id="adv-grade">
              <option value="">随机</option>
              <option>A</option>
              <option>B</option>
              <option>C</option>
              <option>D</option>
              <option>F</option>
            </select>
          </div>
          <div class="adv-row">
            <label>老师评语设置</label>
            <div class="comment-set-card">
              <div style="font-weight:bold;font-size:13px;margin-bottom:10px;color:#303133">任课老师</div>
              <div style="display:flex;gap:8px;margin-bottom:8px">
                <div style="flex:1;display:flex;gap:6px">
                  <input type="text" id="adv-subject-name" placeholder="科目" style="flex:1;padding:7px 8px;border:1px solid #dcdfe6;border-radius:4px;font-size:13px">
                  <button type="button" class="hw-pick-btn" onclick="openSimplePick(this, 'subject')">选</button>
                </div>
                <div style="flex:1;display:flex;gap:6px">
                  <input type="text" id="adv-subject-teacher" placeholder="老师" style="flex:1;padding:7px 8px;border:1px solid #dcdfe6;border-radius:4px;font-size:13px">
                  <button type="button" class="hw-pick-btn" onclick="openSimplePick(this, 'teacher')">选</button>
                </div>
              </div>
              <div style="display:flex;gap:8px">
                <input type="text" id="adv-subject-comment" placeholder="留空则随机" style="flex:1;padding:7px 8px;border:1px solid #dcdfe6;border-radius:4px;font-size:13px">
                <button type="button" class="adv-pick-btn" onclick="openSubjectCommentPicker()">选择</button>
              </div>
            </div>
            <div class="comment-set-card" style="margin-top:10px">
              <div style="font-weight:bold;font-size:13px;margin-bottom:10px;color:#303133">班主任</div>
              <div style="display:flex;gap:8px;margin-bottom:8px">
                <div style="flex:1;display:flex;gap:6px">
                  <input type="text" id="adv-headteacher" placeholder="班主任" style="flex:1;padding:7px 8px;border:1px solid #dcdfe6;border-radius:4px;font-size:13px">
                  <button type="button" class="hw-pick-btn" onclick="openSimplePick(this, 'teacher')">选</button>
                </div>
              </div>
              <div style="display:flex;gap:8px">
                <input type="text" id="adv-comment" placeholder="留空则随机" style="flex:1;padding:7px 8px;border:1px solid #dcdfe6;border-radius:4px;font-size:13px">
                <button type="button" class="adv-pick-btn" onclick="openCommentPicker()">选择</button>
              </div>
            </div>
          </div>
          <div class="adv-row">
            <label>自定义作业明细（留空则随机）</label>
            <div id="custom-hw-list"></div>
            <button type="button" class="add-hw-btn" onclick="addCustomHw()">+ 添加一科</button>
          </div>
          <div class="adv-row">
            <label>自定义惩罚清单（留空则随机）</label>
            <div id="custom-punish-list"></div>
            <button type="button" class="add-hw-btn" onclick="addCustomPunish()">+ 添加一条惩罚</button>
          </div>
          <div class="adv-row">
            <label>系统通知内容</label>
            <div style="display:flex;gap:8px;margin-bottom:8px">
              <input type="number" id="adv-notice-days" placeholder="天数（留空随机）" style="width:48%;flex:1">
              <input type="number" id="adv-notice-times" placeholder="@家长次数（留空随机）" style="width:48%;flex:1">
            </div>
            <div style="display:flex;gap:8px">
              <input type="text" id="adv-notice" placeholder="留空则随机模板" style="flex:1">
              <button type="button" class="adv-pick-btn" onclick="openNoticePicker()">选模板</button>
            </div>
          </div>
          <div class="adv-tip">不填则随机生成</div>
        </div>
      </div>
    </div>
  </div>

  <!-- ===== 视图3：加载中 ===== -->
  <div class="view" id="view-loading">
    <div class="card">
      <div class="loading-box">
        <div class="spinner"></div>
        <div class="loading-text" id="loading-text">正在连接教务数据库...</div>
        <div class="progress-bar"><div class="progress-fill" id="progress-fill"></div></div>
        <div class="progress-num" id="progress-num">0%</div>
        <button class="retry-btn" id="retry-btn" onclick="retryLoading()">重试</button>
      </div>
    </div>
  </div>

  <!-- ===== 视图4：结果页 ===== -->
  <div class="view" id="view-result">
    <div class="card">
      <div class="result-hero">
        <div class="rt-info">
          <div><span>姓名：</span><b id="r-name">--</b></div>
          <div><span>学号：</span><b id="r-sid">--</b></div>
          <div><span>班级：</span><b id="r-class">--</b></div>
          <div><span>查询时间：</span><b id="r-time">--</b></div>
        </div>
      </div>

      <div class="score-row">
        <div class="score-cell">
          <div class="v" id="r-rate">0%</div>
          <div class="k">作业完成率</div>
        </div>
        <div class="score-cell">
          <div class="v orange" id="r-miss">0</div>
          <div class="k">未交次数</div>
        </div>
        <div class="score-cell">
          <div class="v" id="r-grade">F</div>
          <div class="k">本周评级</div>
        </div>
      </div>

      <div class="sec-title">各科作业明细 <span id="r-hw-date" style="font-size:12px;color:#999;font-weight:normal;margin-left:10px"></span></div>
      <table class="hw-table">
        <thead>
          <tr>
            <th style="width:15%">科目</th>
            <th style="width:15%">老师</th>
            <th style="width:35%">作业内容</th>
            <th style="width:15%">状态</th>
            <th style="width:20%">批注</th>
          </tr>
        </thead>
        <tbody id="r-tbody"></tbody>
      </table>

      <div class="sec-title">教师评语</div>
      <div class="comment-box" id="r-comment1"></div>
      <div class="comment-box warn" id="r-comment2"></div>

      <div class="sec-title">待执行惩罚清单</div>
      <div class="punish-list" id="r-punish-list"></div>

      <div class="sys-notice" id="r-notice">
        <b>系统通知：</b>该生已连续 <span id="r-days">--</span> 天未按时提交作业，
        班级群内已 @家长 共 <span id="r-at">--</span> 次。请家长于本周内到校面谈。
      </div>

      <button class="btn-again" onclick="resetAll()">返回重新查询</button>

      <div class="footer-note">
        本报告由智慧校园作业管理系统自动生成 | 如有疑问请联系教务处
      </div>
    </div>
  </div>

</div>

<!-- 班级选择弹窗 -->
<div class="class-picker-mask" id="class-picker-mask" onclick="closeClassPicker(event)">
  <div class="class-picker">
    <div class="cp-title">选择班级</div>
    <div class="cp-section">
      <div class="cp-label">年级</div>
      <div class="cp-options" id="cp-grade-options"></div>
      <div class="custom-row" id="custom-grade-row">
        <input type="text" id="custom-grade-input" placeholder="输入自定义年级，如：三年级">
        <button onclick="confirmCustomGrade()">确定</button>
      </div>
    </div>
    <div class="cp-section">
      <div class="cp-label">班级</div>
      <div class="cp-options" id="cp-class-options"></div>
      <div class="custom-row" id="custom-class-row">
        <input type="text" id="custom-class-input" placeholder="输入自定义班级，如：尖刀班">
        <button onclick="confirmCustomClass()">确定</button>
      </div>
    </div>
    <button class="cp-confirm" onclick="confirmClass()">确 定</button>
  </div>
</div>

<!-- 评语选择弹窗 -->
<div class="comment-picker-mask" id="comment-picker-mask" onclick="closeCommentPicker(event)">
  <div class="comment-picker">
    <div class="cp-title" id="cp-title">选择班主任评语</div>
    <div class="cp-tabs" id="cp-tabs" style="display:flex;gap:8px;margin-bottom:12px;flex-shrink:0">
      <button type="button" class="cp-tab active" id="tab-bad" onclick="switchCommentTab('bad')">坏评语</button>
      <button type="button" class="cp-tab" id="tab-good" onclick="switchCommentTab('good')">好评语</button>
    </div>
    <div id="comment-list"></div>
    <button class="cp-close-btn" onclick="closeCommentPicker()">取消</button>
  </div>
</div>

<div class="page-footer">
  © 2026 智慧校园信息中心 版权所有 | 技术支持：教务处网络科
</div>
<script src="assets-feng/apps/zy/app.js"></script>
</body></html>`;
