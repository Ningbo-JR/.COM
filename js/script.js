// 产品背景图加载
document.querySelectorAll('.product-card').forEach(card => {
    const bg = card.getAttribute('data-bg');
    if (bg) {
        card.style.backgroundImage = `url('${bg}')`;
    }
});

// Banner轮播（仅首页存在轮播元素时执行）
const slides = document.querySelectorAll('.slide');
if (slides.length > 0) {
    let currentSlide = 0;
    const dots = document.querySelectorAll('.dot');
    const total = slides.length;
    let timer;

    function showSlide(index) {
        slides.forEach((slide, i) => {
            slide.classList.remove('active');
            dots[i].classList.remove('active');
        });
        currentSlide = (index + total) % total;
        slides[currentSlide].classList.add('active');
        dots[currentSlide].classList.add('active');
    }
    function changeSlide(n) {
        showSlide(currentSlide + n);
        resetTimer();
    }
    function goToSlide(index) {
        showSlide(index);
        resetTimer();
    }
    function startTimer() {
        timer = setInterval(() => {
            showSlide(currentSlide + 1);
        }, 4000);
    }
    function resetTimer() {
        clearInterval(timer);
        startTimer();
    }
    startTimer();

    // 绑定箭头与圆点事件
    document.querySelector('.arrow-left')?.addEventListener('click', () => changeSlide(-1));
    document.querySelector('.arrow-right')?.addEventListener('click', () => changeSlide(1));
    dots.forEach((dot, i) => dot.addEventListener('click', () => goToSlide(i)));
}

// 微信点击提示
function showWechat() {
    alert('微信号 / WeChat: +8617858939345\n请复制号码打开微信添加好友');
}

// 当前导航高亮
const currentPage = location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-menu a').forEach(link => {
    if (link.getAttribute('href') === currentPage) {
        link.classList.add('active');
    }
});
