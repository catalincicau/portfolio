/**
 * Paleta de comandos (Ctrl+K / Cmd+K).
 * Inclui: auto-scroll do item ativo, botão de fechar, comando "Sair da consola".
 */
import { escapeHtml } from './utils.js';

export function initCommandPalette() {
    const overlay = document.getElementById('palette-overlay');
    const input = document.getElementById('palette-input');
    const list = document.getElementById('palette-list');
    const openBtn = document.getElementById('palette-open');
    const closeBtn = document.getElementById('palette-close');
    if (!overlay || !input || !list) return;

    let lastFocused = null; // devolve o foco ao elemento que abriu a paleta

    const commands = [
        { label: 'Ir para: Sobre', icon: 'fa-user', action: () => scrollToSection('about') },
        { label: 'Ir para: Skills', icon: 'fa-code', action: () => scrollToSection('skills') },
        { label: 'Ir para: Projetos', icon: 'fa-folder-open', action: () => scrollToSection('projects') },
        { label: 'Ir para: Experiência', icon: 'fa-briefcase', action: () => scrollToSection('experience') },
        { label: 'Ir para: Formação', icon: 'fa-graduation-cap', action: () => scrollToSection('education') },
        { label: 'Ir para: Contacto', icon: 'fa-envelope', action: () => scrollToSection('contact') },
        { label: 'Alternar tema claro/escuro', icon: 'fa-circle-half-stroke', action: () => document.getElementById('theme-toggle')?.click() },
        { label: 'Download CV', icon: 'fa-file-download', action: () => document.getElementById('hero-cv')?.click() },
        { label: 'Abrir LinkedIn', icon: 'fa-brands fa-linkedin', action: () => openSocial('linkedin') },
        { label: 'Abrir GitHub', icon: 'fa-brands fa-github', action: () => openSocial('github') },
        { label: 'Enviar email', icon: 'fa-at', action: () => document.getElementById('contact-email')?.click() },
        { label: 'Voltar ao topo', icon: 'fa-chevron-up', action: () => window.scrollTo({ top: 0, behavior: 'smooth' }) },
        { label: 'Sair da consola', icon: 'fa-xmark', action: () => close() }
    ];

    let filtered = commands;
    let activeIndex = 0;

    function scrollToSection(id) {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
        close();
    }

    /** Procura o link social pelo atributo data-social (robusto, não depende de títulos). */
    function openSocial(name) {
        const link = document.querySelector(`.social-links a[data-social="${name}"]`);
        if (link) window.open(link.href, '_blank', 'noopener');
        close();
    }

    function renderList() {
        list.innerHTML = filtered.map((cmd, idx) => `
            <li class="palette-item ${idx === activeIndex ? 'active' : ''}" data-idx="${idx}" role="option" aria-selected="${idx === activeIndex}">
                <i class="fas ${cmd.icon}" aria-hidden="true"></i>
                <span>${escapeHtml(cmd.label)}</span>
            </li>
        `).join('') || '<li class="palette-empty">sem resultados</li>';

        // O scroll da lista acompanha o item ativo (fix: setas ↓↑)
        const active = list.querySelector('.palette-item.active');
        if (active) active.scrollIntoView({ block: 'nearest' });
    }

    function open() {
        lastFocused = document.activeElement;
        overlay.classList.remove('hidden');
        input.value = '';
        filtered = commands;
        activeIndex = 0;
        renderList();
        input.focus();
    }

    function close() {
        overlay.classList.add('hidden');
        if (lastFocused) lastFocused.focus();
    }

    // Atalho global Ctrl+K (e Cmd+K em Mac)
    document.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
            e.preventDefault();
            overlay.classList.contains('hidden') ? open() : close();
        }
    });

    // Esc tratado na FASE DE CAPTURA — intercepta antes de qualquer outro handler
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !overlay.classList.contains('hidden')) {
            e.preventDefault();
            e.stopPropagation();
            close();
        }
    }, true);

    // Filtro por texto
    input.addEventListener('input', () => {
        const q = input.value.trim().toLowerCase();
        filtered = q
            ? commands.filter(c => c.label.toLowerCase().includes(q))
            : commands;
        activeIndex = 0;
        renderList();
    });

    // Navegação por teclado dentro da paleta
    input.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowDown') {
            e.preventDefault();
            activeIndex = Math.min(activeIndex + 1, filtered.length - 1);
            renderList();
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            activeIndex = Math.max(activeIndex - 1, 0);
            renderList();
        } else if (e.key === 'Enter') {
            e.preventDefault();
            filtered[activeIndex]?.action();
        }
    });

    // Clique com o rato (delegação de eventos)
    list.addEventListener('click', (e) => {
        const item = e.target.closest('.palette-item');
        if (!item) return;
        filtered[Number(item.dataset.idx)]?.action();
    });

    // Fechar ao clicar fora da caixa
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) close();
    });

    if (openBtn) openBtn.addEventListener('click', open);
    if (closeBtn) closeBtn.addEventListener('click', close);
}