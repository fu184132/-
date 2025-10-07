// 1. 移动端导航菜单切换
const menuToggle = document.getElementById('menuToggle'); // 获取菜单切换按钮元素
const navLinks = document.getElementById('navLinks');     // 获取导航链接容器元素

menuToggle.addEventListener('click', () => {               // 给菜单切换按钮添加点击事件监听
    navLinks.classList.toggle('active');                   // 切换导航链接的显示/隐藏状态
    // 切换图标（菜单/关闭）
    const icon = menuToggle.querySelector('i');            // 获取按钮内的图标元素
    icon.classList.toggle('fa-bars');                      // 切换菜单图标
    icon.classList.toggle('fa-times');                     // 切换关闭图标
});

// 2. 导航栏滚动效果（滚动时添加阴影，顶部时移除）
window.addEventListener('scroll', () => {                  // 监听窗口滚动事件
    const navbar = document.querySelector('.navbar');      // 获取导航栏元素
    if (window.scrollY > 50) {                             // 如果页面滚动超过50像素
        navbar.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.1)'; // 添加较强阴影
        navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.95)'; // 设置半透明背景
    } else {                                               // 否则（在顶部）
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';  // 恢复较弱阴影
        navbar.style.backgroundColor = 'white';            // 恢复纯白背景
    }
});

// 3. 平滑滚动（点击导航链接跳转到对应区域）
const smoothScrollLinks = document.querySelectorAll('a[href^="#"]'); // 获取所有锚点链接
smoothScrollLinks.forEach(link => {                        // 遍历每个锚点链接
    link.addEventListener('click', (e) => {                // 添加点击事件监听
        e.preventDefault();                                // 阻止默认跳转行为
        const targetId = link.getAttribute('href');        // 获取目标区域的id
        const targetElement = document.querySelector(targetId); // 获取目标区域元素
        
        if (targetElement) {                               // 如果目标元素存在
            // 关闭移动端菜单（如果打开）
            navLinks.classList.remove('active');           // 隐藏导航菜单
            const icon = menuToggle.querySelector('i');    // 获取图标元素
            icon.classList.remove('fa-times');             // 切换为菜单图标
            icon.classList.add('fa-bars');
            
            // 平滑滚动到目标区域
            window.scrollTo({
                top: targetElement.offsetTop - 80,         // 滚动到目标元素顶部，减去导航栏高度
                behavior: 'smooth'                         // 启用平滑滚动
            });
        }
    });
});

// 4. 客户评价轮播
const testimonialCards = document.querySelectorAll('.testimonial-card'); // 获取所有评价卡片
const prevBtn = document.querySelector('.prev-btn');    // 获取上一张按钮
const nextBtn = document.querySelector('.next-btn');    // 获取下一张按钮
let currentSlide = 0;                                   // 当前显示的卡片索引

// 显示当前轮播卡片
function showSlide(index) {                             // 定义显示指定卡片的函数
    testimonialCards.forEach(card => card.classList.remove('active')); // 隐藏所有卡片
    testimonialCards[index].classList.add('active');    // 显示当前卡片
}

// 上一张按钮
prevBtn.addEventListener('click', () => {               // 上一张按钮点击事件
    currentSlide = (currentSlide - 1 + testimonialCards.length) % testimonialCards.length; // 计算上一张索引
    showSlide(currentSlide);                            // 显示上一张卡片
});

// 下一张按钮
nextBtn.addEventListener('click', () => {               // 下一张按钮点击事件
    currentSlide = (currentSlide + 1) % testimonialCards.length; // 计算下一张索引
    showSlide(currentSlide);                            // 显示下一张卡片
});

// 自动轮播（3秒切换一次）
setInterval(() => {                                     // 每隔5秒自动切换
    currentSlide = (currentSlide + 1) % testimonialCards.length; // 计算下一张索引
    showSlide(currentSlide);                            // 显示下一张卡片
}, 5000);

// 5. 联系表单提交处理
const contactForm = document.querySelector('.contact-form'); // 获取联系表单元素
contactForm.addEventListener('submit', (e) => {         // 表单提交事件监听
    e.preventDefault();                                 // 阻止表单默认提交行为
    
    // 模拟提交成功
    alert('Thank you for your message! We will contact you soon.'); // 弹窗提示
    contactForm.reset();                                // 重置表单
});

// 6. 服务卡片悬停动画增强（可选）
const serviceCards = document.querySelectorAll('.service-card'); // 获取所有服务卡片
serviceCards.forEach(card => {                          // 遍历每个服务卡片
    card.add
        card.querySelector('.service-icon').style.transform = 'scale(1.1)';
    });
    card.addEventListener('mouseleave', () => {
        card.querySelector('.service-icon').style.transform = 'scale(1)';
    });
