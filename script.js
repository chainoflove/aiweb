// 等待DOM完全加载
document.addEventListener('DOMContentLoaded', function () {
  // 1. 响应式汉堡菜单
  const hamburger = document.querySelector('.hamburger')
  const navMenu = document.querySelector('.nav-menu')

  if (hamburger && navMenu) {
    hamburger.addEventListener('click', function () {
      hamburger.classList.toggle('active')
      navMenu.classList.toggle('active')
    })

    // 点击菜单项后关闭菜单（移动端）
    const navLinks = document.querySelectorAll('.nav-menu a')
    navLinks.forEach(link => {
      link.addEventListener('click', function () {
        hamburger.classList.remove('active')
        navMenu.classList.remove('active')
      })
    })
  }

  // 2. 滚动时导航栏背景变化
  const navbar = document.querySelector('.navbar')
  if (navbar) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled')
      } else {
        navbar.classList.remove('scrolled')
      }
    })
  }

  // 3. 图片轮播功能（使用 Swiper）
  if (typeof Swiper !== 'undefined') {
    const gallerySwiper = new Swiper('.gallery-swiper', {
      // 可选参数
      direction: 'horizontal',
      loop: true,
      speed: 600,
      autoplay: {
        delay: 5000,
        disableOnInteraction: false,
      },

      // 分页器
      pagination: {
        el: '.swiper-pagination',
        clickable: true,
      },

      // 导航箭头
      navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
      },

      // 效果
      effect: 'fade',
      fadeEffect: {
        crossFade: true
      },

      // 响应式断点
      breakpoints: {
        320: {
          slidesPerView: 1,
          spaceBetween: 10
        },
        768: {
          slidesPerView: 1,
          spaceBetween: 20
        },
        1024: {
          slidesPerView: 1,
          spaceBetween: 30
        }
      }
    })

    // 自动播放控制按钮
    const autoPlayToggle = document.querySelector('.auto-play-toggle')
    if (autoPlayToggle) {
      autoPlayToggle.addEventListener('click', function () {
        if (gallerySwiper.autoplay.running) {
          gallerySwiper.autoplay.stop()
          autoPlayToggle.innerHTML = '<i class="fas fa-play"></i> 开始自动播放'
        } else {
          gallerySwiper.autoplay.start()
          autoPlayToggle.innerHTML = '<i class="fas fa-pause"></i> 暂停自动播放'
        }
      })
    }

    // 键盘控制
    document.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') {
        gallerySwiper.slidePrev()
      } else if (e.key === 'ArrowRight') {
        gallerySwiper.slideNext()
      }
    })
  }

  // 4. 全屏图片查看功能
  const fullscreenToggle = document.querySelector('.fullscreen-toggle')
  const fullscreenModal = document.getElementById('fullscreenModal')
  const modalImage = document.getElementById('modalImage')
  const closeModal = document.getElementById('closeModal')

  if (fullscreenToggle && fullscreenModal && modalImage) {
    // 点击全屏按钮
    fullscreenToggle.addEventListener('click', function () {
      const activeSlide = document.querySelector('.swiper-slide-active img')
      if (activeSlide) {
        modalImage.src = activeSlide.src
        modalImage.alt = activeSlide.alt
        fullscreenModal.classList.add('active')
        document.body.style.overflow = 'hidden'
      }
    })

    // 点击图片本身进入全屏
    const galleryImages = document.querySelectorAll('.gallery-slide img')
    galleryImages.forEach(img => {
      img.addEventListener('click', function () {
        modalImage.src = this.src
        modalImage.alt = this.alt
        fullscreenModal.classList.add('active')
        document.body.style.overflow = 'hidden'
      })
    })

    // 关闭模态框
    if (closeModal) {
      closeModal.addEventListener('click', function () {
        fullscreenModal.classList.remove('active')
        document.body.style.overflow = 'auto'
      })
    }

    // 点击模态框背景关闭
    fullscreenModal.addEventListener('click', function (e) {
      if (e.target === fullscreenModal) {
        fullscreenModal.classList.remove('active')
        document.body.style.overflow = 'auto'
      }
    })

    // ESC键关闭模态框
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && fullscreenModal.classList.contains('active')) {
        fullscreenModal.classList.remove('active')
        document.body.style.overflow = 'auto'
      }
    })
  }

  // 5. 返回顶部按钮
  const backToTop = document.getElementById('backToTop')
  if (backToTop) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 300) {
        backToTop.classList.add('visible')
      } else {
        backToTop.classList.remove('visible')
      }
    })

    backToTop.addEventListener('click', function (e) {
      e.preventDefault()
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      })
    })
  }

  // 6. 滚动触发动画
  const animateOnScroll = function () {
    const elements = document.querySelectorAll('.animate-fade-in, .animate-fade-in-delay, .animate-fade-in-delay-2, .animate-fade-in-delay-3')

    elements.forEach(element => {
      const elementPosition = element.getBoundingClientRect().top
      const screenPosition = window.innerHeight / 1.2

      if (elementPosition < screenPosition) {
        element.style.animationPlayState = 'running'
      }
    })
  }

  // 初始检查
  animateOnScroll()

  // 滚动时检查
  window.addEventListener('scroll', animateOnScroll)

  // 7. 图片懒加载
  const lazyLoadImages = function () {
    const lazyImages = document.querySelectorAll('img[loading="lazy"]')

    const imageObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target
          img.classList.add('loaded')

          // 如果图片还没有加载，添加一个加载事件
          if (!img.complete) {
            img.addEventListener('load', function () {
              this.classList.add('loaded')
            })
          }

          observer.unobserve(img)
        }
      })
    })

    lazyImages.forEach(img => {
      imageObserver.observe(img)
    })
  }

  // 初始化懒加载
  lazyLoadImages()

  // 8. 平滑滚动导航
  const smoothScrollLinks = document.querySelectorAll('a[href^="#"]')
  smoothScrollLinks.forEach(link => {
    link.addEventListener('click', function (e) {
      e.preventDefault()

      const targetId = this.getAttribute('href')
      if (targetId === '#') return

      const targetElement = document.querySelector(targetId)
      if (targetElement) {
        window.scrollTo({
          top: targetElement.offsetTop - 80,
          behavior: 'smooth'
        })
      }
    })
  })

  // 9. 技能进度条动画
  const animateSkillBars = function () {
    const skillBars = document.querySelectorAll('.progress-fill')

    skillBars.forEach(bar => {
      const width = bar.style.width
      bar.style.width = '0%'

      setTimeout(() => {
        bar.style.width = width
      }, 300)
    })
  }

  // 当技能区域进入视口时触发动画
  const skillsSection = document.querySelector('.skills')
  if (skillsSection) {
    const skillsObserver = new IntersectionObserver(function (entries) {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateSkillBars()
          skillsObserver.unobserve(entry.target)
        }
      })
    }, { threshold: 0.5 })

    skillsObserver.observe(skillsSection)
  }

  // 10. 项目卡片悬停效果增强
  const projectCards = document.querySelectorAll('.project-card')
  projectCards.forEach(card => {
    card.addEventListener('mouseenter', function () {
      this.style.transform = 'translateY(-10px) scale(1.02)'
    })

    card.addEventListener('mouseleave', function () {
      this.style.transform = 'translateY(0) scale(1)'
    })
  })

  // 11. 二维码悬停效果
  const qrcodeImage = document.querySelector('.qrcode-image')
  if (qrcodeImage) {
    qrcodeImage.addEventListener('mouseenter', function () {
      this.style.transform = 'scale(1.05) rotate(2deg)'
    })

    qrcodeImage.addEventListener('mouseleave', function () {
      this.style.transform = 'scale(1) rotate(0deg)'
    })
  }

  // 12. 下载按钮功能
  const downloadBtn = document.querySelector('.download-btn')
  if (downloadBtn) {
    downloadBtn.addEventListener('click', function () {
      alert('图片集下载功能需要后端支持。这里可以添加实际的下载逻辑。')
    })
  }

  // 13. 微信关注按钮
  const wechatBtn = document.querySelector('.btn-wechat')
  if (wechatBtn) {
    wechatBtn.addEventListener('click', function () {
      alert('在微信内打开此页面，然后扫描二维码即可关注公众号。')
    })
  }

  // 14. 下载二维码按钮
  const downloadQrBtn = document.querySelector('.download-qr')
  if (downloadQrBtn) {
    downloadQrBtn.addEventListener('click', function (e) {
      e.preventDefault()
      alert('二维码下载功能已触发。这里可以添加实际的下载逻辑。')
    })
  }

  // 15. 页面加载完成后的额外动画
  window.addEventListener('load', function () {
    // 添加一个小的延迟，确保所有内容都已加载
    setTimeout(() => {
      document.body.classList.add('loaded')
    }, 500)
  })

  // 16. 控制台欢迎信息
  console.log('%c👋 欢迎访问个人网站！', 'color: #4299e1; font-size: 18px; font-weight: bold;')
  console.log('%c🔧 本网站使用现代Web技术构建', 'color: #d4af37; font-size: 14px;')
  console.log('%c📱 响应式设计 | 🎨 平滑动画 | ⚡ 性能优化', 'color: #63b3ed; font-size: 12px;')
})

// 添加一些全局辅助函数
window.addEventListener('resize', function () {
  // 在窗口调整大小时重新计算某些元素
  const vh = window.innerHeight * 0.01
  document.documentElement.style.setProperty('--vh', `${vh}px`)
});

// 初始化视口高度变量
(function () {
  const vh = window.innerHeight * 0.01
  document.documentElement.style.setProperty('--vh', `${vh}px`)
})()
