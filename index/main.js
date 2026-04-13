// 返回顶部逻辑
(function() {
    const goTopBtn = document.getElementById('goTopBtn');
    if (goTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 400) goTopBtn.classList.add('show');
            else goTopBtn.classList.remove('show');
        });
        goTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
})();

// 导航高亮
function setActiveNav() {
    const currentPath = window.location.pathname.split('/').pop();
    const links = document.querySelectorAll('.nav-links a');
    links.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPath || (currentPath === '' && href === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}
setActiveNav();

// 平滑滚动锚点
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href').substring(1);
        if (targetId && document.getElementById(targetId)) {
            e.preventDefault();
            document.getElementById(targetId).scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// 全局点赞功能（可复用）
function initLikeCounter(buttonId, displayId, storageKey) {
    let count = localStorage.getItem(storageKey) ? parseInt(localStorage.getItem(storageKey)) : 0;
    const displaySpan = document.getElementById(displayId);
    const btn = document.getElementById(buttonId);
    if (displaySpan) displaySpan.innerText = count;
    if (btn) {
        btn.addEventListener('click', () => {
            count++;
            localStorage.setItem(storageKey, count);
            if (displaySpan) displaySpan.innerText = count;
            // 弹出小提示
            const tip = document.createElement('div');
            tip.innerText = '❤️ 感谢分享生活的美好！';
            tip.style.position = 'fixed';
            tip.style.bottom = '80px';
            tip.style.right = '20px';
            tip.style.backgroundColor = '#d9a13b';
            tip.style.color = 'white';
            tip.style.padding = '8px 16px';
            tip.style.borderRadius = '40px';
            tip.style.fontSize = '0.8rem';
            tip.style.zIndex = '999';
            document.body.appendChild(tip);
            setTimeout(() => tip.remove(), 1500);
        });
    }
}