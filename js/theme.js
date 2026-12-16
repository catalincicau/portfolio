/**
 * Tema claro/escuro com persistência em localStorage.
 * Nota: o atributo data-theme é aplicado também por um script inline no <head>
 * para evitar o "flash" de tema errado antes do módulo carregar.
 */
export function initTheme() {
    const toggle = document.getElementById('theme-toggle');
    if (!toggle) return;

    const updateIcon = (theme) => {
        toggle.innerHTML = theme === 'light'
            ? '<i class="fas fa-moon" aria-hidden="true"></i>'
            : '<i class="fas fa-sun" aria-hidden="true"></i>';
        // aria-pressed comunica o estado aos leitores de ecrã
        toggle.setAttribute('aria-pressed', String(theme === 'light'));
    };
    updateIcon(document.documentElement.getAttribute('data-theme'));

    toggle.addEventListener('click', () => {
        const next = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', next);
        try {
            localStorage.setItem('theme', next);
        } catch {
            // localStorage pode falhar em modo privado/restrito — não é fatal
        }
        updateIcon(next);
    });
}