/**
 * Menu mobile + scrollspy (destaca o link da secção visível).
 */
export function initNavigation() {
    const mobileToggle = document.getElementById('mobile-menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (mobileToggle && navLinks) {
        const closeMenu = () => {
            navLinks.classList.remove('open');
            mobileToggle.setAttribute('aria-expanded', 'false');
        };

        mobileToggle.addEventListener('click', () => {
            const isOpen = navLinks.classList.toggle('open');
            mobileToggle.setAttribute('aria-expanded', String(isOpen));
        });

        // Fecha o menu ao clicar num link
        navLinks.querySelectorAll('a').forEach(link =>
            link.addEventListener('click', closeMenu)
        );

        // Fecha o menu com Esc (acessibilidade)
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && navLinks.classList.contains('open')) {
                closeMenu();
                mobileToggle.focus();
            }
        });
    }

    // Scrollspy: destaca o link da secção visível
    const sections = document.querySelectorAll('main section[id]');
    const links = document.querySelectorAll('.nav-links a');
    if (!sections.length || !links.length) return;

    const spy = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            links.forEach(link =>
                link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`)
            );
        });
    }, { rootMargin: '-40% 0px -55% 0px' });
    sections.forEach(s => spy.observe(s));
}