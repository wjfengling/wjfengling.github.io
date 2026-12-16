const qqInput = document.getElementById('qqInput');
const searchBtn = document.getElementById('searchBtn');
const downloadBtn = document.getElementById('downloadBtn');
const resultBox = document.getElementById('resultBox');
const errorMsg = document.getElementById('errorMsg');
const qqAvatar = document.getElementById('qqAvatar');
const qqAvatarLink = document.getElementById('qqAvatarLink');

let currentQQ = '';

function searchQQ() {
    const qq = qqInput.value.trim();
    
    if(!qq || !/^\d+$/.test(qq)){
        errorMsg.style.display = 'block';
        resultBox.style.display = 'none';
        return;
    }
    
    errorMsg.style.display = 'none';
    currentQQ = qq;
    
    // QQ主头像 - 高清640尺寸
    const qqUrl = `https://q2.qlogo.cn/headimg_dl?dst_uin=${qq}&spec=640`;
    qqAvatar.src = qqUrl;
    qqAvatarLink.href = qqUrl;
    
    resultBox.style.display = 'block';
}

// 下载头像
downloadBtn.onclick = async function() {
    if(!currentQQ) return;
    
    try {
        const qqUrl = `https://q2.qlogo.cn/headimg_dl?dst_uin=${currentQQ}&spec=640`;
        const response = await fetch(qqUrl);
        const blob = await response.blob();
        
        const a = document.createElement('a');
        const url = URL.createObjectURL(blob);
        a.href = url;
        a.download = `QQ头像_${currentQQ}.jpg`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    } catch(err) {
        alert('下载失败，请右键头像另存为');
    }
};

searchBtn.onclick = searchQQ;
qqInput.onkeydown = function(e) {
    if(e.key === 'Enter') searchQQ();
};

// 保留实时查询：输入的时候自动加载
qqInput.oninput = searchQQ;
