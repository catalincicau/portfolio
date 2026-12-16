/**
 * Carregamento e renderização dos dados do portfólio (portfolio.json).
 */
import { escapeHtml, setText, slugify } from './utils.js';

export function loadPortfolio() {
    // Timeout de 8s para não deixar o utilizador pendurado
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);

    fetch('portfolio.json', { signal: controller.signal })
        .then(res => {
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            return res.json();
        })
        .then(renderPortfolio)
        .catch(err => {
            console.error('Falha ao carregar o portfólio:', err);
            const banner = document.getElementById('error-banner');
            if (banner) {
                banner.textContent = '⚠️ Não foi possível carregar os dados do portfólio. Serve este site com um servidor local (ex.: python3 -m http.server).';
                banner.classList.remove('hidden');
            }
        })
        .finally(() => clearTimeout(timeout));
}

function renderPortfolio(data) {
    // Meta / SEO
    if (data.meta?.title) document.title = data.meta.title;
    if (data.meta?.description) {
        const meta = document.querySelector('meta[name="description"]');
        if (meta) meta.setAttribute('content', data.meta.description);
    }

    renderHero(data.hero);
    renderAbout(data.about);
    renderSkills(data.skills);
    renderProjects(data.projects);
    renderExperience(data.experience);
    renderEducation(data.education, data.certifications);
    renderContact(data.contact);
    initProjectFilters();
}

function renderHero(hero) {
    if (!hero) return;
    setText('hero-name', hero.name);
    setText('hero-role', hero.role);
    setText('hero-tagline', hero.tagline);

    const avatar = document.getElementById('hero-avatar');
    if (avatar && hero.avatar) avatar.src = hero.avatar;

    const cv = document.getElementById('hero-cv');
    if (cv && hero.cvUrl) cv.href = hero.cvUrl;
}

function renderAbout(about) {
    if (!about) return;
    setText('about-title', about.title);

    const textEl = document.getElementById('about-text');
    if (textEl && Array.isArray(about.paragraphs)) {
        textEl.innerHTML = about.paragraphs
            .map(p => `<p>${escapeHtml(p)}</p>`)
            .join('');
    }

    const highlightsEl = document.getElementById('about-highlights');
    if (highlightsEl && Array.isArray(about.highlights)) {
        highlightsEl.innerHTML = about.highlights.map(h => `
            <div class="stat">
                <h3>${escapeHtml(h.value)}</h3>
                <p>${escapeHtml(h.label)}</p>
            </div>
        `).join('');
    }
}

function renderSkills(skills) {
    const grid = document.getElementById('skills-grid');
    if (!grid || !Array.isArray(skills)) return;

    grid.innerHTML = skills.map(group => `
        <div class="skill-card">
            <h3>${escapeHtml(group.name)}</h3>
            <div class="tags">
                ${group.tags.map(t => `<span class="tag">${escapeHtml(t)}</span>`).join('')}
            </div>
        </div>
    `).join('');
}

function renderProjects(projects) {
    const grid = document.getElementById('projects-grid');
    const filterContainer = document.getElementById('filter-tags');
    if (!grid || !Array.isArray(projects)) return;

    grid.innerHTML = projects.map(p => `
        <article class="project-card" data-tags="${escapeHtml((p.tags || []).join('|').toLowerCase())}">
            <div class="project-window">
                <div class="window-bar">
                    <div class="window-dots" aria-hidden="true"><span></span><span></span><span></span></div>
                    <span class="window-title">~/projetos/${escapeHtml(slugify(p.title))}</span>
                </div>
                ${p.image ? `<img src="${escapeHtml(p.image)}" alt="Pré-visualização do projeto ${escapeHtml(p.title)}" loading="lazy">` : ''}
            </div>
            <div class="project-body">
                <h3>${escapeHtml(p.title)}</h3>
                <p>${escapeHtml(p.description)}</p>
                <div class="tags">
                    ${(p.tags || []).map(t => `<span class="tag">${escapeHtml(t)}</span>`).join('')}
                </div>
                <div class="project-links">
                    ${p.demoUrl ? `<a href="${escapeHtml(p.demoUrl)}" target="_blank" rel="noopener">demo</a>` : ''}
                    ${p.repoUrl ? `<a href="${escapeHtml(p.repoUrl)}" target="_blank" rel="noopener">código</a>` : ''}
                </div>
            </div>
        </article>
    `).join('');

    // Constrói os filtros de tags dinamicamente
    if (filterContainer) {
        const allTags = [...new Set(projects.flatMap(p => p.tags || []))];
        filterContainer.innerHTML = allTags.map(tag => `
            <button class="filter-btn" type="button" data-filter="${escapeHtml(tag.toLowerCase())}">${escapeHtml(tag)}</button>
        `).join('');
    }
}

/** Filtro de projetos (delegação de eventos no documento). */
function initProjectFilters() {
    document.addEventListener('click', (e) => {
        const btn = e.target.closest('.filter-btn');
        if (!btn) return;

        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.dataset.filter;
        document.querySelectorAll('.project-card').forEach(card => {
            const tags = (card.dataset.tags || '').split('|');
            const show = filter === 'all' || filter === 'todos' || tags.includes(filter);
            card.classList.toggle('hidden', !show);
        });
    });
}

function renderExperience(experience) {
    const list = document.getElementById('experience-list');
    if (!list || !Array.isArray(experience)) return;

    list.innerHTML = experience.map(exp => `
        <div class="timeline-item">
            <h3>${escapeHtml(exp.role)}</h3>
            <p class="period">${escapeHtml(exp.period)} · ${escapeHtml(exp.location || '')}</p>
            <p class="org">${escapeHtml(exp.organization)}</p>
            <p>${escapeHtml(exp.summary)}</p>
        </div>
    `).join('');
}

function renderEducation(education, certifications) {
    const eduList = document.getElementById('education-list');
    if (eduList && Array.isArray(education)) {
        eduList.innerHTML = education.map(edu => `
            <div class="timeline-item">
                <h3>${escapeHtml(edu.degree)}</h3>
                <p class="period">${escapeHtml(edu.period)}</p>
                <p class="org">${escapeHtml(edu.institution)}</p>
                <div class="tags">
                    ${(edu.highlights || []).map(h => `<span class="tag">${escapeHtml(h)}</span>`).join('')}
                </div>
            </div>
        `).join('');
    }

    const certList = document.getElementById('certifications-list');
    if (certList && Array.isArray(certifications)) {
        certList.innerHTML = certifications.map(cert => `
            <div class="timeline-item">
                <h3>${escapeHtml(cert.name)}</h3>
                <p class="period">${escapeHtml(cert.date)}</p>
                <p class="org">${escapeHtml(cert.issuer)}</p>
                ${cert.notes ? `<p>${escapeHtml(cert.notes)}</p>` : ''}
            </div>
        `).join('');
    }
}

function renderContact(contact) {
    if (!contact) return;
    setText('contact-availability', contact.availability);

    const emailLink = document.getElementById('contact-email');
    if (emailLink && contact.email) emailLink.href = `mailto:${contact.email}`;

    const socialContainer = document.getElementById('social-links');
    if (socialContainer && Array.isArray(contact.socials)) {
        socialContainer.innerHTML = contact.socials.map(s => `
            <a href="${escapeHtml(s.url)}" target="_blank" rel="noopener" data-social="${escapeHtml(s.icon)}" aria-label="${escapeHtml(s.label)}">
                <i class="fa-brands fa-${escapeHtml(s.icon)}" aria-hidden="true"></i>
            </a>
        `).join('');
    }
}