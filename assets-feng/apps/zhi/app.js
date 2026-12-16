const AUDIO_BASE = 'https://saythemoney.github.io/build/assets/alipay/';

const amountInput = document.getElementById('amountInput');
const displayAmount = document.getElementById('displayAmount');
const playBtn = document.getElementById('playBtn');
const statusEl = document.getElementById('status');
const header = document.getElementById('header');

let audioContext = null;
let isPlaying = false;

// 初始化AudioContext
function getAudioContext(){
  if(!audioContext){
    audioContext = new (window.AudioContext || window.webkitAudioContext)();
  }
  return audioContext;
}

// 加载音频文件
async function loadAudio(url){
  const ctx = getAudioContext();
  const response = await fetch(url);
  const arrayBuffer = await response.arrayBuffer();
  return await ctx.decodeAudioData(arrayBuffer);
}

// 数字转中文音频片段列表
function numberToAudioClips(num){
  const clips = [];
  const str = num.toString();
  
  // 整数部分和小数部分
  const parts = str.split('.');
  const integerPart = parts[0] || '0';
  const decimalPart = parts[1] || '';
  
  // 处理整数部分
  if(integerPart !== '0'){
    clips.push(...parseInteger(integerPart));
  } else {
    clips.push('tts_0');
  }
  
  // 处理小数部分（点在元前面！）
  if(decimalPart){
    clips.push('tts_dot');
    for(let d of decimalPart){
      clips.push(`tts_${d}`);
    }
  }
  
  // 最后才是"元"
  clips.push('tts_yuan');
  
  return clips;
}

// 解析整数部分
function parseInteger(str){
  const clips = [];
  
  // 按4位分组：亿、万、个
  const groups = [];
  let s = str;
  while(s.length > 4){
    groups.unshift(s.slice(-4));
    s = s.slice(0, -4);
  }
  groups.unshift(s);
  
  const groupUnits = ['', 'ten_thousand', 'ten_million']; // 个、万、亿
  
  for(let i = 0; i < groups.length; i++){
    const group = groups[i];
    const unit = groupUnits[groups.length - 1 - i];
    
    // 跳过全0的组
    if(parseInt(group) === 0) continue;
    
    // 解析4位数
    clips.push(...parseFourDigits(group));
    
    // 加上组单位
    if(unit){
      clips.push(`tts_${unit}`);
    }
  }
  
  return clips;
}

// 解析4位数
function parseFourDigits(str){
  const clips = [];
  const len = str.length;
  
  for(let i = 0; i < len; i++){
    const digit = parseInt(str[i]);
    const pos = len - 1 - i; // 0=个, 1=十, 2=百, 3=千
    
    if(digit === 0){
      // 连续0不读，但中间的0要读一个"零"
      if(clips.length > 0 && !clips[clips.length - 1].includes('zero')){
        // 检查下一位是不是也0
        let hasNonZero = false;
        for(let j = i + 1; j < len; j++){
          if(parseInt(str[j]) !== 0){
            hasNonZero = true;
            break;
          }
        }
        if(hasNonZero){
          clips.push('tts_0'); // 读零
        }
      }
    } else {
      clips.push(`tts_${digit}`);
      
      if(pos === 3) clips.push('tts_thousand');
      if(pos === 2) clips.push('tts_hundred');
      if(pos === 1) clips.push('tts_ten');
    }
  }
  
  return clips;
}

// 播放拼接音频
async function playVoice(){
  if(isPlaying) return;
  
  const amount = parseFloat(amountInput.value);
  if(isNaN(amount) || amount < 0){
    statusEl.textContent = "请输入有效金额";
    return;
  }
  
  isPlaying = true;
  playBtn.disabled = true;
  playBtn.textContent = "🔊 播放中...";
  header.classList.add('playing');
  statusEl.textContent = "正在加载音频...";
  
  try{
    const ctx = getAudioContext();
    
    // 生成音频片段列表
    const clips = ['tts_success', ...numberToAudioClips(amount)];
    
    // 加载所有音频片段
    statusEl.textContent = "正在合成语音...";
    const audioBuffers = [];
    let currentTime = ctx.currentTime;
    
    for(const clip of clips){
      const url = AUDIO_BASE + clip + '.mp3';
      const buffer = await loadAudio(url);
      
      const source = ctx.createBufferSource();
      source.buffer = buffer;
      source.connect(ctx.destination);
      source.start(currentTime);
      
      currentTime += buffer.duration;
      audioBuffers.push(buffer);
    }
    
    statusEl.textContent = "✅ 播放完毕";
    
    // 等待播放结束
    const totalDuration = currentTime - ctx.currentTime;
    setTimeout(() => {
      isPlaying = false;
      playBtn.disabled = false;
      playBtn.textContent = "🔊 播放到账语音";
      header.classList.remove('playing');
    }, totalDuration * 1000);
    
  } catch(err){
    console.error(err);
    statusEl.textContent = "❌ 加载失败，请检查网络";
    isPlaying = false;
    playBtn.disabled = false;
    playBtn.textContent = "🔊 播放到账语音";
    header.classList.remove('playing');
  }
}

// 设置金额
function setAmount(val){
  amountInput.value = val;
  updateDisplay();
}

// 更新显示
function updateDisplay(){
  const val = parseFloat(amountInput.value) || 0;
  displayAmount.textContent = val.toFixed(2);
}

amountInput.oninput = updateDisplay;
playBtn.onclick = playVoice;

// 初始化
updateDisplay();
