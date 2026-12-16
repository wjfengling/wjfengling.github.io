// 禁止右键菜单
document.addEventListener('contextmenu', e => e.preventDefault());

// 禁止复制/剪切/拖拽/快捷键
document.addEventListener('copy', e => e.preventDefault());
document.addEventListener('cut', e => e.preventDefault());
document.addEventListener('dragstart', e => e.preventDefault());
document.addEventListener('selectstart', e => e.preventDefault());

// 禁止 Ctrl/Cmd + C / S / P / U 等
document.addEventListener('keydown', e => {
  const key = e.key.toLowerCase();
  if ((e.ctrlKey || e.metaKey) && ['c', 's', 'p', 'u', 'a', 'x'].includes(key)) {
    e.preventDefault();
  }
});

const MAX_ON = 2;
let halfMode = false; // 三态模式
let unlimited = false; // 全选模式：不限制数量
let locked = false; // 锁定模式：点了会自动弹回

document.querySelectorAll('[data-row]').forEach(row => {
  row.addEventListener('click', () => handleClick(row));
});

function handleClick(row) {
  if (locked) {
    // 锁定模式：关着的点了会自动弹回，开着的点了就保持关闭
    const wasOn = row.classList.contains('on');
    const wasMid = row.classList.contains('state-mid');
    row.classList.remove('on');
    row.classList.remove('state-mid');
    if (!wasOn) {
      // 本来关着的：打开一下，520ms后弹回关闭
      row.classList.add('on');
      setTimeout(() => row.classList.remove('on'), 520);
    }
    // 本来开着的：直接关闭，不弹回
    return;
  }
  if (halfMode) {
    // 三态循环：off -> mid -> on -> off
    if (row.classList.contains('on')) {
      row.classList.remove('on');
      row.classList.remove('state-mid');
    } else if (row.classList.contains('state-mid')) {
      row.classList.remove('state-mid');
      // 切到 on 时检查限制（除非 unlimited）
      if (!unlimited) {
        const activeRows = document.querySelectorAll('.switch-row.on, .switch-row.state-mid');
        if (activeRows.length >= MAX_ON) {
          const others = Array.from(activeRows).filter(r => r !== row);
          const toClose = others[Math.floor(Math.random() * others.length)];
          toClose.classList.remove('on');
          toClose.classList.remove('state-mid');
        }
      }
      row.classList.add('on');
    } else {
      // 从 off 切到 mid，也要检查限制
      if (!unlimited) {
        const activeRows = document.querySelectorAll('.switch-row.on, .switch-row.state-mid');
        if (activeRows.length >= MAX_ON) {
          const others = Array.from(activeRows).filter(r => r !== row);
          const toClose = others[Math.floor(Math.random() * others.length)];
          toClose.classList.remove('on');
          toClose.classList.remove('state-mid');
        }
      }
      row.classList.add('state-mid');
    }
  } else {
    // 两态
    const wasOn = row.classList.contains('on');
    if (!wasOn) {
      if (!unlimited) {
        const onRows = document.querySelectorAll('.switch-row.on');
        if (onRows.length >= MAX_ON) {
          const others = Array.from(onRows).filter(r => r !== row);
          const toClose = others[Math.floor(Math.random() * others.length)];
          toClose.classList.remove('on');
        }
      }
      row.classList.add('on');
    } else {
      row.classList.remove('on');
    }
  }
  syncSelectAll();
}

function syncSelectAll() {
  // 全选开关反映的是 unlimited 状态，不随单个开关变化
}

function openModal() {
  document.getElementById('modalOverlay').classList.add('show');
}

function closeModal() {
  document.getElementById('modalOverlay').classList.remove('show');
}

function toggleHalfMode() {
  halfMode = !halfMode;
  document.getElementById('halfModeToggle').classList.toggle('on', halfMode);

  // 切换模式时清理 mid 状态
  if (!halfMode) {
    document.querySelectorAll('.switch-row.state-mid').forEach(r => r.classList.remove('state-mid'));
  }
}

function toggleSelectAll() {
  unlimited = !unlimited;
  document.getElementById('selectAllToggle').classList.toggle('on', unlimited);
}

function toggleLock() {
  locked = !locked;
  document.getElementById('lockToggle').classList.toggle('on', locked);
  if (locked) {
    // 打开锁定时自动关掉所有已开的
    document.querySelectorAll('.switch-row.on').forEach(r => {
      r.classList.remove('on');
      r.classList.remove('state-mid');
    });
  }
}

function changeQuality(val) {
  if (val === 'low') {
    document.body.classList.add('low-quality');
  } else {
    document.body.classList.remove('low-quality');
  }
}

// Click overlay to close
document.getElementById('modalOverlay').addEventListener('click', (e) => {
  if (e.target.id === 'modalOverlay') closeModal();
});
