// 使用防抖函数优化滚动事件
$(document).ready(function() {
    // 防抖函数
    function debounce(func, wait = 15) {
        let timeout;
        return function(...args) {
            clearTimeout(timeout);
            timeout = setTimeout(() => func.apply(this, args), wait);
        };
    }

    // 检查元素是否在可视区域
    function isInViewport(element) {
        const rect = element.getBoundingClientRect();
        const viewHeight = Math.max(document.documentElement.clientHeight, window.innerHeight);
        return (
            rect.top <= viewHeight * 0.8 &&
            rect.bottom >= 0
        );
    }

    // 处理滚动动画
    function handleScrollAnimation() {
        $('[data-aos]').each(function() {
            const $this = $(this);
            if (isInViewport(this) && !$this.hasClass('aos-animate')) {
                $this.addClass('aos-animate');
                // 延迟执行，创造序列动画效果
                setTimeout(() => {
                    $this.css({
                        'opacity': '1',
                        'transform': 'translateY(0)'
                    });
                }, 100 * $this.index('[data-aos]'));
            }
        });
    }

    // 初始检查
    handleScrollAnimation();

    // 监听滚动事件（使用防抖）
    $(window).on('scroll', debounce(handleScrollAnimation));

    // 图片加载完成后检查
    $('img').on('load', handleScrollAnimation);
});