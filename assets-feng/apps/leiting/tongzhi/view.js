Fengling.workViews["leiting/tongzhi"] = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>雷霆大学新生入学须知问卷</title>
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath fill='%23d32f2f' d='M13 2 4 14h6l-1 8 9-12h-6l1-8z'/%3E%3C/svg%3E">
<link rel="stylesheet" href="assets-feng/apps/leiting/tongzhi/style.css">
</head>
<body>

<!-- 顶部栏 -->
<div class="topbar">
  <button class="back-btn" id="back-btn" onclick="goBack()">← 返回</button>
  <span id="top-title" style="cursor:pointer;" onclick="openSettings()">雷霆大学新生入学须知问卷</span>
  <span class="accent-line"><span class="fill" id="progressFill"></span></span>
</div>

<!-- 错误 toast -->
<div class="toast" id="toast"></div>

<!-- 隐藏设置面板 -->
<div id="settings-mask" style="display:none;position:fixed;inset:0;background:rgba(0,0,0,.5);z-index:150;align-items:center;justify-content:center;padding:20px;">
  <div style="background:#fff;border-radius:12px;max-width:360px;width:100%;padding:24px;max-height:85vh;overflow-y:auto;">
    <h3 style="font-size:17px;color:#222;margin-bottom:18px;text-align:center;">⚙ 隐藏设置</h3>

    <div style="margin-bottom:18px;">
      <div style="font-size:13px;color:#666;margin-bottom:10px;">主题色</div>
      <div id="color-swatches" style="display:flex;gap:10px;flex-wrap:wrap;"></div>
    </div>

    <div style="margin-bottom:18px;">
      <div style="font-size:13px;color:#666;margin-bottom:8px;">校长名字</div>
      <input id="principal-input" type="text" placeholder="输入新的校长名"
        style="width:100%;padding:10px 12px;border:1px solid #ddd;border-radius:6px;font-size:16px;outline:none;box-sizing:border-box;">
    </div>

    <div style="margin-bottom:20px;">
      <div style="font-size:13px;color:#666;margin-bottom:8px;">通关模式</div>
      <label style="display:flex;align-items:center;gap:8px;font-size:14px;color:#444;cursor:pointer;">
        <input type="checkbox" id="mercy-mode"> 仁慈模式（随便选都过，不开除）
      </label>
    </div>

    <button onclick="closeSettings()" style="width:100%;padding:12px;background:var(--theme);color:#fff;border:none;border-radius:8px;font-size:15px;font-weight:600;cursor:pointer;">关闭</button>
  </div>
</div>

<!-- 免责弹窗 -->
<div id="modal-mask" class="show">
  <div class="modal-box">
    <div class="modal-icon">⚠️</div>
    <h3>温馨提示</h3>
    <p>1. 本页面为娱乐恶搞用途，所有内容均为虚构，不代表任何真实学校或机构。</p>
    <p>2. 问卷中"被开除"等结果纯属玩笑，不会产生任何实际后果。</p>
    <p>3. 本页面所有数据仅在您的浏览器本地运行，<strong>不会上传、收集或存储</strong>任何个人信息。</p>
    <button class="modal-btn" onclick="closeModal()">我知道了，开始填写</button>
  </div>
</div>

<div class="survey-wrap">

  <!-- ===== 视图 1：录取通知书（欢迎页） ===== -->
  <div class="view active" id="view-letter">
    <div class="card">
      <div class="letter-head">
        <div class="bolt">⚡</div>
        <div class="school">雷霆市雷霆大学</div>
      </div>
      <h2>录取通知书</h2>
      <div class="letter-body">
        <p>亲爱的同学：</p>
        <p>经雷霆市雷霆大学招生委员会审议通过，你已被正式录取为我校
          <span class="hl">2026 级本科新生</span>。谨向你及你的家人致以最热烈的祝贺！</p>
        <p>雷霆大学创办于雷霆元年，坐落于雷霆市中心，是一所以食堂烹饪、宿舍管理与后勤服务为特色的全日制综合性大学。多年来，我校始终坚持"以学生为本"的办学理念，在教学质量、校园环境与校园服务等方面持续投入，力求为每一位同学提供舒适、安心、充实的求学体验。</p>
        <p>请你于报到前完成下方的《新生入学须知问卷》。</p>
      </div>
      <div class="letter-sign">
        校长：<span class="name">熊 大</span><br>
        二〇二六年十月
      </div>
    </div>
    <div class="submit-bar">
      <button class="btn" onclick="go('view-survey0'); setProgress(1)">继续加入雷霆大学 ⚡</button>
    </div>
  </div>

  <!-- ===== 视图 2：学费接受度 ===== -->
  <div class="view" id="view-survey0">
    <div class="q-card">
      <div class="q-step">第 1 题 / 共 10 题</div>
      <div class="q-title">你能接受一学期多少学费？</div>
      <div class="q-desc">滑动滚轮，选出你最能接受的学费档位。</div>

      <div class="picker-row">
        <span>期望学费</span><span class="value" id="val-tuition">0元还有奖学金</span>
      </div>
      <div class="wheel"><div class="wheel-list" id="wheel-tuition"></div></div>
    </div>
    <div class="submit-bar">
      <button class="btn" onclick="submitTuition()">提交我的选择</button>
    </div>
  </div>

  <!-- ===== 视图 3：菜品数量滚轮 ===== -->
  <div class="view" id="view-survey1">
    <div class="q-card">
      <div class="q-step">第 2 题 / 共 10 题</div>
      <div class="q-title">你希望学校食堂至少有几道菜？</div>
      <div class="q-desc">滑动滚轮，设定你期望的菜品数量下限与上限。</div>

      <div class="picker-row">
        <span>最少菜品数</span><span class="value" id="val-min">2 道</span>
      </div>
      <div class="wheel"><div class="wheel-list" id="wheel-min"></div></div>

      <div class="picker-row">
        <span>最多菜品数</span><span class="value" id="val-max">3 道</span>
      </div>
      <div class="wheel"><div class="wheel-list" id="wheel-max"></div></div>
    </div>
    <div class="submit-bar">
      <button class="btn" onclick="submitFood()">提交我的要求</button>
    </div>
  </div>

  <!-- ===== 视图 3：卫生评级 ===== -->
  <div class="view" id="view-survey2">
    <div class="q-card">
      <div class="q-step">第 3 题 / 共 10 题</div>
      <div class="q-title">你希望学校食堂卫生条件是？</div>
      <div class="q-desc">请从 S 到 D 中选出你最能接受的卫生等级。</div>
      <div class="radio-row" id="grade-row">
        <div class="radio-col" data-g="S" onclick="pickGrade(this)"><div class="big">S</div><span class="lbl">洁净如新</span></div>
        <div class="radio-col" data-g="A" onclick="pickGrade(this)"><div class="big">A</div><span class="lbl">一尘不染</span></div>
        <div class="radio-col" data-g="B" onclick="pickGrade(this)"><div class="big">B</div><span class="lbl">还算干净</span></div>
        <div class="radio-col" data-g="C" onclick="pickGrade(this)"><div class="big">C</div><span class="lbl">有点油了</span></div>
        <div class="radio-col" data-g="D" onclick="pickGrade(this)"><div class="big">D</div><span class="lbl">究极悍将</span></div>
      </div>
    </div>
    <div class="submit-bar">
      <button class="btn" onclick="submitGrade()">确认我的选择</button>
    </div>
  </div>

  <!-- ===== 视图 4：价格水平 ===== -->
  <div class="view" id="view-survey3">
    <div class="q-card">
      <div class="q-step">第 4 题 / 共 10 题</div>
      <div class="q-title">你希望学校食堂餐食价格保持什么水平？</div>
      <div class="q-desc">选出你最期待的食堂物价水准。</div>
      <div class="opt-list" id="price-list">
        <div class="opt-cell" data-p="0" onclick="pickPrice(this)"><span class="dot"></span><span class="txt">超高性价比</span></div>
        <div class="opt-cell" data-p="1" onclick="pickPrice(this)"><span class="dot"></span><span class="txt">性价比极高</span></div>
        <div class="opt-cell" data-p="2" onclick="pickPrice(this)"><span class="dot"></span><span class="txt">毫无性价比</span></div>
        <div class="opt-cell" data-p="3" onclick="pickPrice(this)"><span class="dot"></span><span class="txt">不仅贵而且不新鲜</span></div>
        <div class="opt-cell" data-p="4" onclick="pickPrice(this)"><span class="dot"></span><span class="txt">乱扣费阿姨手抖</span></div>
      </div>
    </div>
    <div class="submit-bar">
      <button class="btn" onclick="submitPrice()">确认我的选择</button>
    </div>
  </div>

  <!-- ===== 视图 5：宿舍几人间 ===== -->
  <div class="view" id="view-survey4">
    <div class="q-card">
      <div class="q-step">第 5 题 / 共 10 题</div>
      <div class="q-title">你希望学校宿舍是几人间？</div>
      <div class="q-desc">选出你最能接受的宿舍配置。</div>
      <div class="opt-list" id="room-list">
        <div class="opt-cell" data-r="0" onclick="pickRoom(this)"><span class="dot"></span><span class="txt">1 人间 · 私密度极高</span></div>
        <div class="opt-cell" data-r="1" onclick="pickRoom(this)"><span class="dot"></span><span class="txt">2 人间 · 可以跟好闺蜜一起住</span></div>
        <div class="opt-cell" data-r="2" onclick="pickRoom(this)"><span class="dot"></span><span class="txt">3 人间</span></div>
        <div class="opt-cell" data-r="3" onclick="pickRoom(this)"><span class="dot"></span><span class="txt">4 人间 · 有概率匹配到雷霆室友</span></div>
        <div class="opt-cell" data-r="4" onclick="pickRoom(this)"><span class="dot"></span><span class="txt">6 人间 · 绝对有雷霆舍友</span></div>
        <div class="opt-cell" data-r="5" onclick="pickRoom(this)"><span class="dot"></span><span class="txt">8 人间 · 有半夜打游戏的雷霆舍友</span></div>
        <div class="opt-cell" data-r="6" onclick="pickRoom(this)"><span class="dot"></span><span class="txt">10 人间 · 有不爱洗澡臭死了的雷霆舍友</span></div>
        <div class="opt-cell" data-r="7" onclick="pickRoom(this)"><span class="dot"></span><span class="txt">20 人间 · 全是雷霆人</span></div>
      </div>
    </div>
    <div class="submit-bar">
      <button class="btn" onclick="submitRoom()">确认我的选择</button>
    </div>
  </div>

  <!-- ===== 视图 6：宿舍设施 ===== -->
  <div class="view" id="view-survey5">
    <div class="q-card">
      <div class="q-step">第 6 题 / 共 10 题</div>
      <div class="q-title">你希望宿舍有什么？（多选）</div>
      <div class="q-desc">选出你最期待的宿舍配置。</div>
      <div class="multi-count" id="facility-count">已选 0 / 5 项</div>
      <div class="opt-list" id="facility-list">
        <div class="opt-cell" data-f="0" onclick="pickFacility(this)"><span class="dot"></span><span class="txt">热水器</span></div>
        <div class="opt-cell" data-f="1" onclick="pickFacility(this)"><span class="dot"></span><span class="txt">饮水机</span></div>
        <div class="opt-cell" data-f="2" onclick="pickFacility(this)"><span class="dot"></span><span class="txt">空调</span></div>
        <div class="opt-cell" data-f="3" onclick="pickFacility(this)"><span class="dot"></span><span class="txt">电风扇</span></div>
        <div class="opt-cell" data-f="4" onclick="pickFacility(this)"><span class="dot"></span><span class="txt">不限功率的插座</span></div>
        <div class="opt-cell" data-f="5" onclick="pickFacility(this)"><span class="dot"></span><span class="txt">洗衣机</span></div>
        <div class="opt-cell" data-f="6" onclick="pickFacility(this)"><span class="dot"></span><span class="txt">大蟑螂</span></div>
        <div class="opt-cell" data-f="7" onclick="pickFacility(this)"><span class="dot"></span><span class="txt">大蜘蛛</span></div>
        <div class="opt-cell" data-f="8" onclick="pickFacility(this)"><span class="dot"></span><span class="txt">大蚊子</span></div>
        <div class="opt-cell" data-f="9" onclick="pickFacility(this)"><span class="dot"></span><span class="txt">大蜜蜂</span></div>
        <div class="opt-cell" data-f="10" onclick="pickFacility(this)"><span class="dot"></span><span class="txt">大老鼠</span></div>
      </div>
    </div>
    <div class="submit-bar">
      <button class="btn" onclick="submitFacility()">确认我的选择</button>
    </div>
  </div>

  <!-- ===== 视图 7：宿舍环境 ===== -->
  <div class="view" id="view-survey6">
    <div class="q-card">
      <div class="q-step">第 7 题 / 共 10 题</div>
      <div class="q-title">你希望我们学校宿舍环境怎么样？（多选）</div>
      <div class="q-desc">选出你最期待的宿舍环境。</div>
      <div class="multi-count" id="env-count">已选 0 / 6 项</div>
      <div class="opt-list" id="env-list">
        <div class="opt-cell" data-e="0" onclick="pickEnv(this)"><span class="dot"></span><span class="txt">特别干净空气清新</span></div>
        <div class="opt-cell" data-e="1" onclick="pickEnv(this)"><span class="dot"></span><span class="txt">墙面地板家具特别新</span></div>
        <div class="opt-cell" data-e="2" onclick="pickEnv(this)"><span class="dot"></span><span class="txt">现代化装修风格</span></div>
        <div class="opt-cell" data-e="3" onclick="pickEnv(this)"><span class="dot"></span><span class="txt">特别脏没有扫地阿姨</span></div>
        <div class="opt-cell" data-e="4" onclick="pickEnv(this)"><span class="dot"></span><span class="txt">墙面破损</span></div>
        <div class="opt-cell" data-e="5" onclick="pickEnv(this)"><span class="dot"></span><span class="txt">水泥地地板</span></div>
        <div class="opt-cell" data-e="6" onclick="pickEnv(this)"><span class="dot"></span><span class="txt">没有锁的破门</span></div>
        <div class="opt-cell" data-e="7" onclick="pickEnv(this)"><span class="dot"></span><span class="txt">很脏的破床</span></div>
        <div class="opt-cell" data-e="8" onclick="pickEnv(this)"><span class="dot"></span><span class="txt">厕所没灯而且一股臭味</span></div>
      </div>
    </div>
    <div class="submit-bar">
      <button class="btn" onclick="submitEnv()">确认我的选择</button>
    </div>
  </div>

  <!-- ===== 视图 8：助学金申请 ===== -->
  <div class="view" id="view-survey7">
    <div class="q-card">
      <div class="q-step">第 8 题 / 共 10 题</div>
      <div class="q-title">你需要申请助学金吗？</div>
      <div class="q-desc">选出你的申请意向。</div>
      <div class="opt-list" id="grant-list">
        <div class="opt-cell" data-g="0" onclick="pickGrant(this)"><span class="dot"></span><span class="txt">我不需要</span></div>
        <div class="opt-cell" data-g="1" onclick="pickGrant(this)"><span class="dot"></span><span class="txt">有需要，申请 1000</span></div>
        <div class="opt-cell" data-g="2" onclick="pickGrant(this)"><span class="dot"></span><span class="txt">有需要，申请 2000</span></div>
        <div class="opt-cell" data-g="3" onclick="pickGrant(this)"><span class="dot"></span><span class="txt">留给校长的小孩</span></div>
        <div class="opt-cell" data-g="4" onclick="pickGrant(this)"><span class="dot"></span><span class="txt">全部留给校长</span></div>
      </div>
    </div>
    <div class="submit-bar">
      <button class="btn" onclick="submitGrant()">确认我的选择</button>
    </div>
  </div>

  <!-- ===== 视图 9：教室环境（多选） ===== -->
  <div class="view" id="view-survey8">
    <div class="q-card">
      <div class="q-step">第 9 题 / 共 10 题</div>
      <div class="q-title">你希望学校教室怎么样？（多选）</div>
      <div class="q-desc">选出你最期待的教室配置。</div>
      <div class="multi-count" id="class-count">已选 0 / 5 项</div>
      <div class="opt-list" id="class-list">
        <div class="opt-cell" data-c="0" onclick="pickClass(this)"><span class="dot"></span><span class="txt">有空调</span></div>
        <div class="opt-cell" data-c="1" onclick="pickClass(this)"><span class="dot"></span><span class="txt">4k 屏幕</span></div>
        <div class="opt-cell" data-c="2" onclick="pickClass(this)"><span class="dot"></span><span class="txt">顶级音质的音响</span></div>
        <div class="opt-cell" data-c="3" onclick="pickClass(this)"><span class="dot"></span><span class="txt">好看的桌椅</span></div>
        <div class="opt-cell" data-c="4" onclick="pickClass(this)"><span class="dot"></span><span class="txt">摇摇欲坠的吊扇</span></div>
        <div class="opt-cell" data-c="5" onclick="pickClass(this)"><span class="dot"></span><span class="txt">臭死了的垃圾桶</span></div>
        <div class="opt-cell" data-c="6" onclick="pickClass(this)"><span class="dot"></span><span class="txt">缺胳膊少腿的桌椅</span></div>
        <div class="opt-cell" data-c="7" onclick="pickClass(this)"><span class="dot"></span><span class="txt">被人乱涂乱画的桌椅</span></div>
        <div class="opt-cell" data-c="8" onclick="pickClass(this)"><span class="dot"></span><span class="txt">破损的桌垫</span></div>
      </div>
    </div>
    <div class="submit-bar">
      <button class="btn" onclick="submitClass()">确认我的选择</button>
    </div>
  </div>

  <!-- ===== 视图 10：老师性格（多选） ===== -->
  <div class="view" id="view-survey9">
    <div class="q-card">
      <div class="q-step">第 10 题 / 共 10 题</div>
      <div class="q-title">你希望我们学校的老师是什么性格？（多选）</div>
      <div class="q-desc">选出你最期待的老师风格。</div>
      <div class="multi-count" id="teacher-count">已选 0 / 5 项</div>
      <div class="opt-list" id="teacher-list">
        <div class="opt-cell" data-t="0" onclick="pickTeacher(this)"><span class="dot"></span><span class="txt">很温柔很善良的老师</span></div>
        <div class="opt-cell" data-t="1" onclick="pickTeacher(this)"><span class="dot"></span><span class="txt">上课不拖堂的老师</span></div>
        <div class="opt-cell" data-t="2" onclick="pickTeacher(this)"><span class="dot"></span><span class="txt">布置作业特别少的老师（我们雷霆大学有点作业怎么了）</span></div>
        <div class="opt-cell" data-t="3" onclick="pickTeacher(this)"><span class="dot"></span><span class="txt">打骂学生的老师</span></div>
        <div class="opt-cell" data-t="4" onclick="pickTeacher(this)"><span class="dot"></span><span class="txt">在班上贬低人的老师</span></div>
        <div class="opt-cell" data-t="5" onclick="pickTeacher(this)"><span class="dot"></span><span class="txt">爱把成绩差的人的试卷扔地上的老师</span></div>
        <div class="opt-cell" data-t="6" onclick="pickTeacher(this)"><span class="dot"></span><span class="txt">爱买课外练习册的老师（上面有人）</span></div>
        <div class="opt-cell" data-t="7" onclick="pickTeacher(this)"><span class="dot"></span><span class="txt">爱让学生罚抄的老师</span></div>
      </div>
    </div>
    <div class="submit-bar">
      <button class="btn" onclick="submitTeacher()">确认我的选择</button>
    </div>
  </div>

  <!-- ===== 视图：被开除 ===== -->
  <div class="view" id="view-expelled">
    <div class="result-card">
      <div class="big-icon">❌</div>
      <h2 class="bad">你被开除了</h2>
      <div class="msg" id="expelled-msg">
        经过我校招生委员会复议，认为你的要求实在太高了，本校无法满足。
      </div>
      <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:24px;">
        <button class="again-btn" onclick="go(lastQuestion)">重选这道题</button>
        <button class="again-btn" onclick="resetAll()">我早已麻痹</button>
      </div>
    </div>
  </div>

  <!-- ===== 视图：通过 / 录取 ===== -->
  <div class="view" id="view-pass">
    <div class="result-card">
      <div class="big-icon">🎉</div>
      <h2 class="good">恭喜你！<br>你被雷霆大学正式录取了！</h2>
      <div class="msg" style="text-align:left;">
        <p style="text-align:center;color:#888;font-size:13px;margin-bottom:18px;">以下是你入学前必须熟知的<strong>雷霆大学校规</strong>：</p>
        <div id="rules-list" style="font-size:13px;line-height:2;color:#555;"></div>
        <p style="font-size:12px;color:#aaa;margin-top:16px;line-height:1.7;">
          * 这些校规是部分学校真实存在的离谱校规，虽然这里的不全，但是我们雷霆学校会尽快补齐的。
        </p>
        <p style="font-size:14px;color:#c62828;font-weight:700;margin-top:12px;text-align:center;">
          ⚠ 雷霆大学的学生必须背诵默写此校规
        </p>
      </div>
    </div>

    <div class="result-card">
      <h2 style="font-size:18px;color:var(--theme);margin-bottom:14px;">你的选择回顾</h2>
      <div id="answers-recap" style="font-size:13px;color:#555;line-height:2;text-align:left;"></div>
    </div>

    <div style="text-align:center;margin:0 0 32px;">
      <button class="again-btn" onclick="resetAll()">返回通知书首页</button>
    </div>
  </div>

</div>
<script src="assets-feng/apps/leiting/tongzhi/app.js"></script>
</body></html>`;
