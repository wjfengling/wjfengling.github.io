/* ===== 题目配置（正式版选项） ===== */
  /* 选项简写：O("文案") 或 O("文案", {二级标题:[二级选项]}) */
  function O(label, sub){ return sub ? {label:label, sub:sub} : {label:label}; }

  const QUESTIONS = [
    {
      id:1, type:"radio", tag:"单选题",
      title:"您的性别？",
      options:[
        O("男"),
        O("女"),
        O("天使", {t:"您的翅膀是什么颜色？", o:["白色","黑色（堕落天使）","彩虹色","还没长出来"]}),
        O("双性"),
        O("中性"),
        O("跨性"),
        O("变性"),
        O("无性"),
        O("流性"),
        O("顺性"),
        O("可回收物"),
        O("盲盒，还没拆"),
        O("外星人"),
        O("随缘"),
        O("不知道"),
        O("微生物", {t:"请问您是哪种微生物？", o:["细菌","真菌","病毒","我也不知道，我才刚分裂出来"]}),
        O("草履虫", {t:"您的伸缩泡状态如何？", o:["运转良好","有点堵","忘了怎么伸缩"]})
      ]
    },
    {
      id:2, type:"radio", tag:"单选题",
      title:"您是哪国人？",
      options:[
        O("中国"),
        O("日本", {t:"请问您来自哪个日本？", o:["第一个日本","第二个日本","我是日本产的微生物"]}),
        O("英国"),
        O("印度"),
        O("美国"),
        O("法国"),
        O("俄罗斯"),
        O("韩国"),
        O("微生物王国"),
        O("草履虫联合酋长国"),
        O("美食城国籍"),
        O("云国人"),
        O("来自评论区"),
        O("日本", {t:"请问您来自哪个日本？", o:["第一个日本","第二个日本","我是日本产的微生物"]})
      ]
    },
    {
      id:3, type:"check", tag:"多选题",
      title:"您去学习的目的是？",
      options:[
        O("学习"),
        O("抄袭", {t:"您的抄袭手法是？", o:["一字不差型","改几个字型","熟练使用 Ctrl+C","我抄草履虫的"]}),
        O("干饭", {t:"干饭前的仪式？", o:["先干三碗再说","边学边干","干完就睡"]}),
        O("被爸妈逼的"),
        O("学校有免费 WiFi"),
        O("食堂开饭了，得来"),
        O("同学都来了，我也来"),
        O("为了以后能理直气壮地躺平"),
        O("来学校吹空调"),
        O("先上学才能放假，为了放假"),
        O("微生物不用上学"),
        O("其他")
      ]
    },
    {
      id:4, type:"check", tag:"多选题",
      title:"你一般穿什么服装回学校？",
      options:[
        O("校服"),
        O("东北大花袄"),
        O("皇帝的新衣", {t:"真的看不见吗？", o:["真的看不见","我看见了（说明我不聪明）","我是微生物，看不见"]}),
        O("蓝色妖姬", {t:"您的战袍配置？", o:["蓝色妖姬本姬","切尔西皮靴","金色传说款"]}),
        O("蜘蛛侠紧身衣"),
        O("奥特曼皮套"),
        O("恐龙睡衣"),
        O("袈裟"),
        O("黄金铠甲"),
        O("树叶（原始人款）"),
        O("棉被裹着来"),
        O("雨衣"),
        O("我是微生物不用上学")
      ]
    },
    {
      id:5, type:"check", tag:"多选题",
      title:"国庆放假在家你会干什么？",
      options:[
        O("写作业"),
        O("被作业追着跑"),
        O("奖励自己", {t:"奖励自己什么？", o:["一顿大餐","睡一整天","再奖励自己一次","微生物不配被奖励"]}),
        O("原地飞升渡劫", {t:"渡劫准备得如何？", o:["九重天雷已就位","先吃碗泡面再渡","渡不过就躺平"]}),
        O("刷视频"),
        O("走亲戚"),
        O("参加婚礼（国庆结婚潮）"),
        O("看堵车直播"),
        O("去景点看人从众"),
        O("睡觉，补觉"),
        O("帮微生物分家"),
        O("等开学"),
        O("对着镜子给自己磕头"),
        O("研究草履虫的进化史")
      ]
    },
    {
      id:6, type:"check", tag:"多选题",
      title:"你平常怎么上学？",
      options:[
        O("走路"),
        O("开车"),
        O("乘坐公共交通工具"),
        O("摇花手飞过去", {t:"飞行时速多少？", o:["100 码","超音速","看摇花手的频率"]}),
        O("骑恐龙"),
        O("御剑飞行"),
        O("踩滑板"),
        O("闪现"),
        O("坐火箭"),
        O("骑扫把"),
        O("爬着去"),
        O("梦游过去"),
        O("被狗追着跑"),
        O("不知道"),
        O("我是微生物不用上学"),
        O("学校被炸了不用上学", {t:"请问是谁炸的？", o:["我炸的（不可能）","外星人","微生物干的","不知道，反正不用上学"]})
      ]
    },
    {
      id:7, type:"scale", tag:"评价量表",
      title:"你对学校的评价？",
      options:[
        O("非常好"),
        O("还不错"),
        O("一般般"),
        O("不太行"),
        O("微生物看了都摇头", {t:"微生物为什么摇头？", o:["食堂太难吃","作业太多","它脖子不舒服","它只会摇头"]})
      ]
    },
    {
      id:8, type:"radio", tag:"单选题",
      title:"您的修仙境界是？",
      options:[
        O("凡人，尚未入门"),
        O("练气期"),
        O("筑基期"),
        O("金丹期"),
        O("元婴期"),
        O("化神期"),
        O("炼虚期"),
        O("合体期"),
        O("大乘期"),
        O("陆地神仙"),
        O("走火入魔"),
        O("已躺平，拒绝修仙"),
        O("正在学校渡劫", {t:"您在渡什么劫？", o:["月考劫","期中劫","开学劫","请家长劫"]}),
        O("早已飞升，留校体验生活")
      ]
    },
    {
      id:9, type:"check", tag:"多选题",
      title:"上课走神时您通常在想什么？",
      options:[
        O("中午吃什么"),
        O("晚上吃什么"),
        O("明天吃什么"),
        O("昨天那局游戏"),
        O("下课铃声什么时候响"),
        O("周末去哪玩"),
        O("我的超能力什么时候觉醒"),
        O("同桌为什么这么沙雕"),
        O("放学路上买什么零食"),
        O("我要是穿越了怎么办"),
        O("窗外的鸟在干嘛"),
        O("微生物现在在干嘛"),
        O("微生物为什么要上课"),
        O("怎么修炼成仙", {t:"修炼进度如何？", o:["练气一层","快飞升了","走火入魔"]}),
        O("我在认真听讲（不可能）")
      ]
    },
    {
      id:10, type:"radio", tag:"单选题",
      title:"您的起床方式是？",
      options:[
        O("闹钟一响立刻起"),
        O("被梦想叫醒（假的）"),
        O("被尿憋醒"),
        O("被饭香唤醒"),
        O("再睡五分钟（然后迟到）"),
        O("被妈妈掀被子"),
        O("自然醒"),
        O("压根没睡"),
        O("梦里再起"),
        O("一睁眼就该吃午饭了"),
        O("与床融为一体起不来", {t:"融合进度？", o:["100%，已经分不开了","正在融合","被床封印了"]}),
        O("微生物不用起床")
      ]
    },
    {
      id:11, type:"check", tag:"多选题",
      title:"考试前您通常怎么做？",
      options:[
        O("认真复习"),
        O("复习了但没完全复习"),
        O("临时抱佛脚"),
        O("看同桌复习我就放心了"),
        O("通宵复习然后睡着"),
        O("考前先睡一觉再说"),
        O("吃油条加鸡蛋（凑 100 分）"),
        O("转发锦鲤", {t:"锦鲤回复了吗？", o:["已读不回","显灵了","我转发了一百条"]}),
        O("拜考神"),
        O("烧香"),
        O("全靠玄学", {t:"您属于哪个玄学流派？", o:["掷骰子","蒙C定律","考前占卜"]}),
        O("微生物不用考试")
      ]
    },
    {
      id:12, type:"radio", tag:"单选题",
      title:"您觉得自己是什么品种的？",
      options:[
        O("纯种人类"),
        O("野生人类"),
        O("天选之子"),
        O("快乐星球在逃居民"),
        O("显眼包"),
        O("柠檬精"),
        O("鸽子（擅长放鸽子）"),
        O("咸鱼"),
        O("杠精"),
        O("戏精"),
        O("碳水化合物"),
        O("沙雕本雕", {t:"沙雕等级是？", o:["初级","中级","国家级","宇宙级"]}),
        O("微生物"),
        O("草履虫本虫"),
        O("蓝色妖姬本姬", {t:"您的妖姬编号？", o:["001","250","我是独一份"]})
      ]
    },
    {
      id:13, type:"check", tag:"多选题",
      title:"您的特长是？",
      options:[
        O("干饭"),
        O("上课睡觉"),
        O("摸鱼"),
        O("踩点进教室"),
        O("忘带作业"),
        O("一上课就饿"),
        O("一下课就精神"),
        O("花钱"),
        O("熬夜"),
        O("装死"),
        O("头发消失术"),
        O("表情包制造"),
        O("摇花手", {t:"花手等级？", o:["入门","熟练","大师","祖师爷"]}),
        O("发呆"),
        O("与微生物交流", {t:"你们都聊些什么？", o:["讨论分裂","讨论干饭","微生物说它不想上学"]})
      ]
    },
    {
      id:14, type:"radio", tag:"单选题",
      title:"如果可以变身，您想变成？",
      options:[
        O("天使"),
        O("微生物"),
        O("草履虫"),
        O("一阵风"),
        O("一朵云"),
        O("校门口的保安"),
        O("班主任的眼镜"),
        O("教室的空调"),
        O("食堂的红烧肉"),
        O("宿舍的床"),
        O("WiFi 信号"),
        O("垃圾桶"),
        O("学校门口的石狮子", {t:"您嘴里含球吗？", o:["含着","球被偷了","我就是那个球"]}),
        O("食堂的饭勺（每天被饭包围）", {t:"打饭手抖吗？", o:["从不抖（良心）","微抖","抖成帕金森"]}),
        O("蓝色妖姬")
      ]
    },
    {
      id:15, type:"radio", tag:"单选题",
      title:"您的干饭实力如何？",
      options:[
        O("食堂三碗饭起步", {t:"配几个菜？", o:["三个","五个","盘子叠成塔"]}),
        O("一锅起步"),
        O("24 小时随时能吃"),
        O("干饭干到食堂关门"),
        O("汤都喝光"),
        O("碗都舔干净"),
        O("饭前零食不算饭"),
        O("干饭不积极，思想有问题"),
        O("靠光合作用，不吃饭", {t:"光合效率如何？", o:["晒晒太阳就饱","阴天会饿","我是绿植"]}),
        O("看到饭就饱了")
      ]
    },
    {
      id:16, type:"check", tag:"多选题",
      title:"您熬夜的主要原因是？",
      options:[
        O("刷视频停不下来"),
        O("追剧"),
        O("看小说"),
        O("打游戏上分", {t:"上了什么段？", o:["王者","青铜（越熬越菜）","还在原地"]}),
        O("赶作业"),
        O("白天睡多了"),
        O("等一个人的消息"),
        O("就是不想睡"),
        O("研究微生物夜间活动"),
        O("深夜 emo"),
        O("与床大眼瞪小眼睡不着"),
        O("偷偷修炼", {t:"夜间修炼成果？", o:["突破一层","走火入魔","修着修着睡着了"]}),
        O("微生物不用睡觉")
      ]
    },
    {
      id:17, type:"radio", tag:"单选题",
      title:"您的智商水平是？",
      options:[
        O("250，天才中的天才", {t:"250 是谁认证的？", o:["官方认证","自产自销","草履虫评的"]}),
        O("爱因斯坦看了都沉默"),
        O("正常人类水平"),
        O("智商欠费了"),
        O("时有时无"),
        O("看心情"),
        O("被门夹过"),
        O("随天气变化"),
        O("在线但不加载"),
        O("基本靠运气"),
        O("草履虫看了都摇头"),
        O("微生物都比我聪明", {t:"请问您是？", o:["认真的","谦虚一下","微生物作弊了"]})
      ]
    },
    {
      id:18, type:"check", tag:"多选题",
      title:"您的零花钱主要用于？",
      options:[
        O("干饭"),
        O("交给食堂"),
        O("买奶茶"),
        O("买零食"),
        O("游戏充值"),
        O("买皮肤"),
        O("买盲盒"),
        O("买彩票"),
        O("追星"),
        O("不知不觉就没了"),
        O("存起来（不可能）"),
        O("供养草履虫", {t:"供养标准？", o:["每天一滴水","高级培养液","它比我花得还多"]}),
        O("攒着娶（嫁）蓝色妖姬", {t:"彩礼/嫁妆准备？", o:["一双切尔西","一整套蓝色战袍","微生物当嫁妆"]}),
        O("其他")
      ]
    },
    {
      id:19, type:"radio", tag:"单选题",
      title:"您在课堂上的状态是？",
      options:[
        O("认真听讲，积极发言"),
        O("疯狂记笔记但看不懂"),
        O("盯着黑板发呆"),
        O("等下课"),
        O("跟同桌传纸条"),
        O("偷偷看小说"),
        O("数老师说了多少个“啊”"),
        O("被点名瞬间清醒"),
        O("灵魂出窍"),
        O("人在教室，魂在食堂", {t:"魂在吃什么？", o:["红烧肉","麻辣烫","食堂只有这些"]}),
        O("点头如捣蒜（打瞌睡）"),
        O("与周公下棋", {t:"棋局胜负？", o:["赢了","输了被罚站","下成平局"]}),
        O("微生物不用上课")
      ]
    },
    {
      id:20, type:"radio", tag:"单选题",
      title:"您的理想职业是？",
      options:[
        O("干饭品鉴师"),
        O("食堂试吃员"),
        O("职业躺平家"),
        O("睡觉体验官"),
        O("做梦师"),
        O("游戏主播"),
        O("美食博主"),
        O("职业观众"),
        O("表情包设计师"),
        O("云朵饲养员"),
        O("不用上班的那种"),
        O("修仙者"),
        O("微生物饲养员", {t:"饲养规模？", o:["一只","一培养皿","整个太平洋"]}),
        O("食堂打饭阿姨（手不抖的那种）", {t:"手抖等级？", o:["不抖（良心）","微抖","抖成帕金森"]}),
        O("其他")
      ]
    },
    {
      id:21, type:"radio", tag:"单选题",
      title:"您的人生信条是？",
      options:[
        O("干饭不积极，思想有问题"),
        O("没有什么是一顿饭解决不了的"),
        O("能躺着绝不坐着"),
        O("今天的事明天再说"),
        O("摆烂万岁"),
        O("开心最重要"),
        O("笑一笑，十年少"),
        O("船到桥头自然直"),
        O("生死有命，富贵在天"),
        O("微生物的命也是命"),
        O("只要我不尴尬，尴尬的就是别人"),
        O("躺平也是一种修行"),
        O("微生物也有春天", {t:"春天来了吗？", o:["来了，正在分裂","还在等","微生物的春天是培养皿"]}),
        O("我命由我不由天", {t:"天怎么说？", o:["天说你说得对","天没理我","天让我先写作业"]})
      ]
    }
  ];

  const qWrap = document.getElementById("questions");
  const form = document.getElementById("surveyForm");
  const progressBar = document.getElementById("progressBar");

  /* ===== 二级追问容器 ===== */
  function subBoxHtml(q, o, i){
    if(!o.sub) return "";
    var subName = "sub_q"+q.id+"_"+i;
    var inner = '<div class="sub-title"><span class="req">*</span>'+o.sub.t+'</div>'
      + '<ul class="options">' + o.sub.o.map(function(so){
        return '<li><label class="opt">'
          + '<input type="radio" name="'+subName+'" value="'+so+'">'
          + '<span class="dot radio"></span>'
          + '<span class="opt-label">'+so+'</span>'
          + '</label></li>';
      }).join("") + '</ul>';
    return '<div class="sub-q" id="sub-'+q.id+'-'+i+'" data-subname="'+subName+'">'+inner+'</div>';
  }

  /* ===== 渲染题目 ===== */
  function renderQuestions(){
    qWrap.innerHTML = QUESTIONS.map(function(q){
      var pad = String(q.id).padStart(2,"0");
      var inputType = q.type === "radio" || q.type === "scale" ? "radio" : "checkbox";
      var dotClass = inputType === "radio" ? "radio" : "check";

      var body;
      if(q.type === "scale"){
        body = '<div class="scale-row">' + q.options.map(function(o,i){
          return '<div class="scale-cell"><label class="opt">'
            + '<input type="radio" name="q'+q.id+'" value="'+o.label+'" data-idx="'+i+'">'
            + '<span class="dot radio"></span>'
            + '<span class="opt-label">'+o.label+'</span>'
            + '</label></div>';
        }).join("") + '</div>'
        + '<div class="sub-zone">'
        + q.options.map(function(o,i){ return subBoxHtml(q,o,i); }).join("")
        + '</div>';
      }else{
        body = '<ul class="options">' + q.options.map(function(o,i){
          return '<li><label class="opt">'
            + '<input type="'+inputType+'" name="q'+q.id+'" value="'+o.label+'" data-idx="'+i+'">'
            + '<span class="dot '+dotClass+'"></span>'
            + '<span class="opt-label">'+o.label+'</span>'
            + '</label>'
            + subBoxHtml(q,o,i)
            + '</li>';
        }).join("") + '</ul>';
      }

      return '<section class="q-card" id="qcard-'+q.id+'" data-qid="'+q.id+'">'
        + '<div class="q-head">'
        +   '<span class="q-no">'+pad+'</span>'
        +   '<span class="q-title"><span class="req">*</span>'+q.title+'</span>'
        +   '<span class="q-type">'+q.tag+'</span>'
        + '</div>'
        + '<div class="q-errmsg">本题为必答题，请作答后再提交</div>'
        + body
        + '</section>';
    }).join("");
  }

  /* ===== 二级追问展开/收起 ===== */
  function toggleSubs(q, idx, checked, isRadio){
    q.options.forEach(function(o,i){
      var box = document.getElementById("sub-"+q.id+"-"+i);
      if(!box) return;
      var show = isRadio ? (i === idx && checked)
                         : (i === idx ? checked : box.classList.contains("show"));
      if(show){
        box.classList.add("show");
      }else{
        box.classList.remove("show","is-error");
        box.querySelectorAll("input").forEach(function(si){ si.checked = false; });
      }
    });
  }

  /* ===== 随机问卷编号：8 位大写字母 ===== */
  function randomCode(){
    var letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    var s = "";
    for(var i=0;i<8;i++) s += letters.charAt(Math.floor(Math.random()*26));
    return s;
  }
  document.getElementById("metaCode").textContent = "问卷编号：" + randomCode();

  /* ===== 进度统计（一级题） ===== */
  var barProgress = document.getElementById("barProgress");
  function updateProgress(){
    var answered = 0;
    QUESTIONS.forEach(function(q){
      if(form.querySelectorAll('input[name="q'+q.id+'"]:checked').length > 0) answered++;
    });
    progressBar.style.width = (answered / QUESTIONS.length * 100) + "%";
    barProgress.textContent = "已答 "+answered+"/"+QUESTIONS.length;
  }

  /* ===== 滚动驱动：头部缓慢收缩变形为顶栏 ===== */
  var masthead = document.getElementById("masthead");
  var MORPH_DIST = 280;   // 完成变形所需滚动距离
  var currentP = 0;

  function morphLoop(){
    var target = Math.min(1, Math.max(0, window.scrollY / MORPH_DIST));
    currentP += (target - currentP) * 0.14;  // 缓动追赶，产生缓慢感
    if(Math.abs(target - currentP) < 0.0008) currentP = target;
    masthead.style.setProperty("--p", currentP.toFixed(4));
    requestAnimationFrame(morphLoop);
  }
  requestAnimationFrame(morphLoop);

  document.getElementById("barTop").addEventListener("click", function(){
    window.scrollTo({top:0, behavior:"smooth"});
  });

  /* ===== 校验：一级题 + 可见二级追问 ===== */
  function validate(){
    var firstError = null;
    QUESTIONS.forEach(function(q){
      var card = document.getElementById("qcard-"+q.id);
      var ok = form.querySelectorAll('input[name="q'+q.id+'"]:checked').length > 0;
      if(!ok){
        card.classList.add("is-error");
        if(!firstError) firstError = card;
      }else{
        card.classList.remove("is-error");
      }
    });
    form.querySelectorAll(".sub-q.show").forEach(function(box){
      var subName = box.dataset.subname;
      if(form.querySelectorAll('input[name="'+subName+'"]:checked').length === 0){
        box.classList.add("is-error");
        if(!firstError) firstError = box;
      }else{
        box.classList.remove("is-error");
      }
    });
    if(firstError){
      firstError.scrollIntoView({behavior:"smooth", block:"center"});
      return false;
    }
    return true;
  }

  /* ===== 事件绑定 ===== */
  form.addEventListener("change", function(e){
    var input = e.target;
    if(!input.matches("input")) return;
    var card = input.closest(".q-card");
    if(card) card.classList.remove("is-error");

    if(input.name.indexOf("sub_") === 0){
      var box = input.closest(".sub-q");
      if(box) box.classList.remove("is-error");
    }else{
      var qid = parseInt(card.dataset.qid);
      var q = QUESTIONS[qid-1];
      var idx = parseInt(input.dataset.idx);
      toggleSubs(q, idx, input.checked, input.type === "radio");
    }
    updateProgress();
  });

  form.addEventListener("submit", function(e){
    e.preventDefault();
    if(!validate()) return;
    // 无后端：本地模拟提交
    document.getElementById("surveyView").style.display = "none";
    document.getElementById("doneView").classList.add("show");
    progressBar.style.width = "100%";
    window.scrollTo({top:0, behavior:"smooth"});
  });

  document.getElementById("btnAgain").addEventListener("click", function(){
    form.reset();
    document.querySelectorAll(".q-card").forEach(function(c){c.classList.remove("is-error");});
    document.querySelectorAll(".sub-q").forEach(function(b){b.classList.remove("show","is-error");});
    document.getElementById("doneView").classList.remove("show");
    document.getElementById("surveyView").style.display = "";
    updateProgress();
    window.scrollTo({top:0, behavior:"smooth"});
  });

  /* ===== 免责声明弹窗（仅首次访问弹出） ===== */
  var modalMask = document.getElementById("modalMask");
  var seen = false;
  try{ seen = localStorage.getItem("disclaimerSeen") === "1"; }catch(e){}
  if(!seen){
    modalMask.classList.add("show");
    document.body.classList.add("modal-lock");
  }
  function closeModal(){
    modalMask.classList.remove("show");
    document.body.classList.remove("modal-lock");
    try{ localStorage.setItem("disclaimerSeen", "1"); }catch(e){}
  }
  document.getElementById("modalBtn").addEventListener("click", closeModal);
  document.addEventListener("keydown", function(e){
    if(e.key === "Escape" && modalMask.classList.contains("show")) closeModal();
  });

  renderQuestions();
  updateProgress();
