/* ========================================
   青春的故事 - 主脚本
   ======================================== */

// 等待 DOM 加载完成
document.addEventListener('DOMContentLoaded', function() {
  initNavigation();
  initScrollAnimations();
  initParallax();
  initNoteAnimations();
});

/* ========================================
   导航栏
   ======================================== */
function initNavigation() {
  const nav = document.querySelector('.nav');
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  
  // 滚动时导航栏样式变化
  window.addEventListener('scroll', function() {
    if (window.scrollY > 50) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  });
  
  // 移动端菜单切换
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', function() {
      navLinks.classList.toggle('active');
    });
    
    // 点击链接后关闭菜单
    navLinks.querySelectorAll('a').forEach(function(link) {
      link.addEventListener('click', function() {
        navLinks.classList.remove('active');
      });
    });
  }
}

/* ========================================
   滚动动画
   ======================================== */
function initScrollAnimations() {
  // 需要动画的元素
  const animatedElements = document.querySelectorAll('.fade-in, .fade-in-left, .fade-in-right, .timeline-item');
  
  // 创建观察者
  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // 一旦显示，停止观察
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });
  
  // 开始观察
  animatedElements.forEach(function(el) {
    observer.observe(el);
  });
}

/* ========================================
   视差效果
   ======================================== */
function initParallax() {
  const decorations = document.querySelectorAll('.home-decoration');
  
  if (decorations.length === 0) return;
  
  window.addEventListener('scroll', function() {
    const scrollY = window.scrollY;
    
    decorations.forEach(function(deco, index) {
      const speed = 0.1 + (index * 0.05);
      const yPos = scrollY * speed;
      deco.style.transform = `translateY(${yPos}px) rotate(${deco.dataset.rotation || 0}deg)`;
    });
  });
}

/* ========================================
   便签动画
   ======================================== */
function initNoteAnimations() {
  const noteCards = document.querySelectorAll('.note-card');
  
  if (noteCards.length === 0) return;
  
  // 随机延迟显示便签
  noteCards.forEach(function(card, index) {
    card.style.opacity = '0';
    card.style.transform += ' translateY(20px)';
    
    setTimeout(function() {
      card.style.transition = 'all 0.5s ease';
      card.style.opacity = '1';
      card.style.transform = card.style.transform.replace(' translateY(20px)', '');
    }, 100 + (index * 100));
  });
}

/* ========================================
   工具函数
   ======================================== */

// 节流函数
function throttle(func, limit) {
  let inThrottle;
  return function() {
    const args = arguments;
    const context = this;
    if (!inThrottle) {
      func.apply(context, args);
      inThrottle = true;
      setTimeout(function() {
        inThrottle = false;
      }, limit);
    }
  };
}

// 防抖函数
function debounce(func, wait) {
  let timeout;
  return function() {
    const context = this;
    const args = arguments;
    clearTimeout(timeout);
    timeout = setTimeout(function() {
      func.apply(context, args);
    }, wait);
  };
}

// 平滑滚动到元素
function smoothScrollTo(element) {
  if (element) {
    element.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  }
}

// 页面加载完成后的处理
window.addEventListener('load', function() {
  // 移除预加载类
  document.body.classList.remove('preload');
  
  // 触发初始动画
  setTimeout(function() {
    document.querySelectorAll('.animate-on-load').forEach(function(el) {
      el.classList.add('animated');
    });
  }, 100);
});