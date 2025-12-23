function openWhatsApp(serviceName) {
    // رقم الهاتف
    const phoneNumber = "966562928670"; // الرقم الدولي بدون +

    // رسالة جاهزة
    const message = `السلام عليكم، أرغب في طلب خدمة: ${serviceName}`;

    // تكوين الرابط
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

    // فتح الرابط في تبويب جديد
    window.open(whatsappUrl, '_blank');
}


// كود تشغيل عداد الأرقام عند الوصول للقسم
document.addEventListener('DOMContentLoaded', () => {
    const counters = document.querySelectorAll('.counter');
    const speed = 200; // سرعة العد (كلما قل الرقم زادت السرعة)

    const animateCounters = () => {
        counters.forEach(counter => {
            const updateCount = () => {
                const target = +counter.getAttribute('data-target');
                const count = +counter.innerText.replace('+', ''); // إزالة علامة + للحساب

                // حساب خطوة الزيادة
                const inc = target / speed;

                if (count < target) {
                    counter.innerText = '+' + Math.ceil(count + inc);
                    setTimeout(updateCount, 20);
                } else {
                    counter.innerText = '+' + target;
                }
            };
            updateCount();
        });
    };

    // استخدام Intersection Observer لتشغيل العداد عند الظهور
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounters();
                observer.unobserve(entry.target); // تشغيل مرة واحدة فقط
            }
        });
    }, { threshold: 0.5 }); // تشغيل عندما يظهر 50% من القسم

    const statsSection = document.querySelector('.stats-section');
    if (statsSection) {
        observer.observe(statsSection);
    }

    // تشغيل حركات الانميشن عند التمرير (Scroll Animations)
    const animateObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // لا نوقف المراقبة لكي تتكرر الحركة؟ (اختياري، هنا سنجعلها مرة واحدة)
                animateObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    animatedElements.forEach(el => animateObserver.observe(el));
});
