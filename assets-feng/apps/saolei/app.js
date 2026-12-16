const boardEl = document.getElementById('board');
const resetBtn = document.getElementById('reset');
const tipEl = document.getElementById('tip');
const levelSelect = document.getElementById('levelSelect');
const backMenuBtn = document.getElementById('backMenu');

let clickCount = 0;
let gameOver = false;
let rows = 9;
let cols = 9;

// 返回菜单跳转
backMenuBtn.onclick = function(){
  window.parent.postMessage('fengling:home', '*');
};

// 根据难度设置行列
function setLevel(){
  const val = levelSelect.value;
  switch(val){
    case 'easy': rows=9; cols=9; break;
    case 'medium': rows=16; cols=16; break;
    case 'hard': rows=16; cols=30; break;
  }
  initBoard();
}

// 初始化棋盘
function initBoard(){
  boardEl.innerHTML = '';
  clickCount = 0;
  gameOver = false;
  tipEl.textContent = "点格子开始";
  resetBtn.textContent = "☺";
  boardEl.style.gridTemplateColumns = `repeat(${cols}, 24px)`;

  for(let y=0;y<rows;y++){
    for(let x=0;x<cols;x++){
      const cell = document.createElement('div');
      cell.className = 'cell';
      cell.onclick = ()=>handleClick(cell);
      boardEl.appendChild(cell);
    }
  }
}

function handleClick(cell){
  if(gameOver) return;
  clickCount++;

  if(clickCount === 1){
    // 第一次点击：随机1~8，加上对应颜色class
    const randomNum = Math.floor(Math.random() * 8) + 1;
    cell.classList.add('open', `n${randomNum}`);
    cell.textContent = randomNum;
    tipEl.textContent = "安全！继续点";
  }else{
    // 第二次任意点击：踩雷
    cell.classList.add('open','bomb');
    cell.textContent = "💣";
    tipEl.textContent = "BOOM！踩雷了！";
    resetBtn.textContent = "☹";
    gameOver = true;
  }
}

resetBtn.onclick = initBoard;
levelSelect.onchange = setLevel;
initBoard();
