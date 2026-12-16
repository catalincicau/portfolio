/**
 * Funções utilitárias partilhadas por todo o projeto.
 */

/** Escapa HTML para injeção segura. */
export function escapeHtml(str) {
    return String(str ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}

/** Define o texto de um elemento por ID. Aceita valores "falsy" legítimos (0, ""). */
export function setText(id, value) {
    const el = document.getElementById(id);
    if (el && value != null) el.textContent = value;
}

/** Pausa assíncrona — usada pelo efeito typing do terminal. */
export function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

/** Converte um título em "slug" legível (sem acentos, hífenes em vez de espaços). */
export function slugify(str) {
    return String(str ?? '')
        .toLowerCase()
        .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');
}