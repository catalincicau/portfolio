/**
 * Barra de progresso, botão "voltar ao topo" e animação de entrada (reveal).
 */
export function initScrollEffects() {
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    const progress = document.getElementById('scroll-progress');
    const backToTop = document.getElementById('back-to-top');

    // Throttle via requestAnimationFrame: só atualiza uma vez por frame
    let ticking = false;
    const updateScrollUI = () => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const scrolled = max > 0 ? window.scrollY / max : 0;
        if (progress) progress.style.transform = `scaleX(${Math.min(scrolled, 1)})`;
        if (backToTop) backToTop.classList.toggle('visible', window.scrollY > 500);
        ticking = false;
    };
    window.addEventListener('scroll', () => {
        if (!ticking) {
            ticking = true;
            requestAnimationFrame(updateScrollUI);
        }
    }, { passive: true });
    updateScrollUI(); // estado inicial correto

    if (backToTop) {
        backToTop.addEventListener('click', () =>
            window.scrollTo({ top: 0, behavior: 'smooth' })
        );
    }

    // Animação de entrada das secções (respeita prefers-reduced-motion)
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const revealEls = document.querySelectorAll('.reveal');
    if (reduceMotion) {
        revealEls.forEach(el => el.classList.add('revealed'));
        return;
    }
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });
    revealEls.forEach(el => observer.observe(el));
}