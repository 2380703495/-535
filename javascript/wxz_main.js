var slideImages = [
    {
        imagePath: '../image/wxz_1.jpg',
        go: '1.html',
        title: '勇往直前'
    },
    {
        imagePath: '../image/wxz_2.jpg',
        go: '2.html',
        title: '梦想启航'
    },
    {
        imagePath: '../image/wxz_3.jpg',
        go: '3.html',
        title: '坚持不懈'
    },
    {
        imagePath: '../image/wxz_4.jpg',
        go: '4.html',
        title: '拥抱希望'
    },
    {
        imagePath: '../image/wxz_5.jpg',
        go: '5.html',
        title: '创造未来'
    },
];

// 获取DOM元素
var link = document.getElementById("linkImg");
var sw = document.getElementById("slideWrap");
var img = document.getElementById("img");
var titleLis = document.querySelectorAll('#slideWrap ol li');
var caption = document.querySelector('.caption'); // 标题元素
var time = null;
var a = 0; // 当前轮播索引

/**
 * 更新轮播内容（图片、链接、标题、缩略图状态）
 */
function updateSlide() {
    // 更新主图片和链接
    img.src = slideImages[a].imagePath;
    img.alt = slideImages[a].title; // 图片alt属性
    link.href = slideImages[a].go;

    // 更新标题
    caption.href = slideImages[a].go;
    caption.textContent = slideImages[a].title;

    // 更新缩略图激活状态
    titleLis.forEach(function (li, index) {
        if (index === a) {
            li.classList.add('active');
        } else {
            li.classList.remove('active');
        }
    });
}

/**
 * 切换到下一张图片
 */
function slide() {
    a = (a + 1) % slideImages.length;
    updateSlide();
}

/**
 * 启动轮播
 */
function startSlide() {
    if (time) clearInterval(time); // 防止重复创建定时器
    time = setInterval(slide, 3000); // 3秒切换一次，更舒适的观看体验
}

/**
 * 初始化轮播
 */
function initSlide() {
    // 初始化显示第一张图片
    updateSlide();
    // 启动自动轮播
    startSlide();

    // 鼠标悬停容器，暂停轮播
    sw.addEventListener("mouseenter", function () {
        clearInterval(time);
    });

    // 鼠标离开容器，恢复轮播
    sw.addEventListener("mouseleave", function () {
        startSlide();
    });

    // 点击或悬停缩略图，切换到对应图片
    titleLis.forEach(function (li) {
        li.addEventListener("mouseenter", function () {
            var sum = parseInt(this.getAttribute("liId"));
            // 验证索引有效性
            if (!isNaN(sum) && sum >= 0 && sum < slideImages.length) {
                a = sum;
                updateSlide();
            }
        });

        // 增加点击事件支持（更友好）
        li.addEventListener("click", function (e) {
            e.preventDefault(); // 阻止默认跳转
            var sum = parseInt(this.getAttribute("liId"));
            if (!isNaN(sum) && sum >= 0 && sum < slideImages.length) {
                a = sum;
                updateSlide();
            }
        });
    });
}

// 页面加载完成后初始化轮播
window.addEventListener('load', initSlide);

// 名言轮播功能
let currentSlide = 0;
const slides = document.querySelectorAll('.quote-item');

// 创建轮播指示器
const sliderDots = document.createElement('div');
sliderDots.className = 'slider-dots';
slides.forEach((_, idx) => {
    const dot = document.createElement('div');
    dot.className = `dot ${idx === 0 ? 'active' : ''}`;
    dot.addEventListener('click', () => goToSlide(idx));
    sliderDots.appendChild(dot);
});
document.querySelector('main section:nth-child(2) > div > div:last-child').appendChild(sliderDots);

// 切换到指定名言
function goToSlide(idx) {
    currentSlide = idx;
    document.querySelector('.quote-slider').style.transform = `translateX(-${currentSlide * 100}%)`;
    document.querySelectorAll('.dot').forEach((dot, i) => {
        dot.classList.toggle('active', i === currentSlide);
    });
}

// 自动轮播（5秒切换一次）
setInterval(() => {
    currentSlide = (currentSlide + 1) % slides.length;
    goToSlide(currentSlide);
}, 5000);

// 为"汲取力量"按钮添加点击效果
document.querySelector('.add').addEventListener('click', function () {
    this.classList.add('clicked');
    setTimeout(() => {
        this.classList.remove('clicked');
        // 可以添加跳转或其他功能
        // window.location.href = 'inspiration.html';
    }, 300);
});