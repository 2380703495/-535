// 轮播图功能
document.addEventListener('DOMContentLoaded', function() {
  let currentSlide = 0;
  const slides = document.querySelectorAll('.carousel-slide');
  const indicators = document.querySelectorAll('.indicator');
  const totalSlides = slides.length;

  // 显示指定幻灯片
  function showSlide(index) {
    // 隐藏所有幻灯片
    slides.forEach(slide => slide.classList.remove('active'));
    indicators.forEach(indicator => indicator.classList.remove('active'));
    
    // 显示当前幻灯片
    slides[index].classList.add('active');
    indicators[index].classList.add('active');
    
    currentSlide = index;
  }

  // 下一张幻灯片
  function nextSlide() {
    const newIndex = (currentSlide + 1) % totalSlides;
    showSlide(newIndex);
  }

  // 上一张幻灯片
  function prevSlide() {
    const newIndex = (currentSlide - 1 + totalSlides) % totalSlides;
    showSlide(newIndex);
  }

  // 自动播放
  let slideInterval = setInterval(nextSlide, 5000);

  // 指示器点击事件
  indicators.forEach((indicator, index) => {
    indicator.addEventListener('click', () => {
      showSlide(index);
      resetInterval();
    });
  });

  // 导航按钮事件
  document.querySelector('.prev-btn').addEventListener('click', () => {
    prevSlide();
    resetInterval();
  });

  document.querySelector('.next-btn').addEventListener('click', () => {
    nextSlide();
    resetInterval();
  });

  // 重置自动播放间隔
  function resetInterval() {
    clearInterval(slideInterval);
    slideInterval = setInterval(nextSlide, 5000);
  }
});