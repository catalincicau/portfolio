/**
 * Terminal do hero com efeito typing.
 * Alimenta-se dinamicamente do portfolio.json, com fallback local caso falhe.
 */
import { escapeHtml, sleep } from './utils.js';

const FALLBACK_SCRIPT = [
    {
        cmd: 'whoami',
        out: [
            '<strong>Catalin Cicau</strong> — Engenheiro Informático',
            'Mestrado em Engenharia da Segurança Informática'
        ]
    },
    {
        cmd: 'cat ./especializacao',
        out: [
            'Cibersegurança defensiva · Infraestrutura enterprise · Full Stack',
            'Windows AD · Check Point · Cisco Catalyst · Zabbix · Wazuh'
        ]
    },
    {
        cmd: 'ls ./projetos',
        out: [
            'Matryoshka/  AnalisadorCadernosEncargos/  GestaoRecursosMunicipais/',
            'MyCiberCompliance/  GatewayIALocal/'
        ]
    },
    {
        cmd: 'ping alcacer-do-sal.pt',
        out: [
            '<strong>SYSTEM STATUS: ONLINE</strong> — disponível para colaborações',
            'executa <strong>Ctrl+K</strong> para navegar no portfólio'
        ]
    }
];

function slugifyHost(location) {
    if (!location) return 'portfolio.local';
    const city = location.split(',')[0].trim().toLowerCase()
        .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');
    return city ? `${city}.pt` : 'portfolio.local';
}

function formatFolderName(title) {
    return title
        .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-zA-Z0-9]+/g, ' ')
        .trim()
        .split(/\s+/)
        .map(w => w.charAt(0).toUpperCase() + w.slice(1))
        .join('') + '/';
}

function buildScriptFromData(d) {
    if (!d || typeof d !== 'object') return FALLBACK_SCRIPT;

    const hero = d.hero || {};
    const contact = d.contact || {};
    const education = Array.isArray(d.education) ? d.education : [];
    const skills = Array.isArray(d.skills) ? d.skills : [];
    const projects = Array.isArray(d.projects) ? d.projects : [];

    const name = escapeHtml(hero.name || 'Utilizador');
    const roleShort = escapeHtml((hero.role || 'Engenheiro Informático').split('·')[0].trim());
    const degreeLine = escapeHtml(
        (education[0] && education[0].degree) ||
        (d.about && d.about.highlights && d.about.highlights[0] && d.about.highlights[0].value) ||
        ''
    );

    const whoamiOut = [`<strong>${name}</strong> — ${roleShort}`];
    if (degreeLine) whoamiOut.push(degreeLine);

    const skillGroupsText = skills
        .map(g => g && g.name)
        .filter(Boolean)
        .slice(0, 3)
        .map(escapeHtml)
        .join(' · ');

    const topTags = skills
        .flatMap(g => Array.isArray(g && g.tags) ? g.tags : [])
        .filter(Boolean)
        .slice(0, 5)
        .map(escapeHtml)
        .join(' · ');

    const specOut = [];
    if (skillGroupsText) specOut.push(skillGroupsText);
    if (topTags) specOut.push(topTags);
    if (!specOut.length) specOut.push(...FALLBACK_SCRIPT[1].out);

    const projectFolders = projects
        .map(p => p && p.title)
        .filter(Boolean)
        .map(t => escapeHtml(formatFolderName(t)));

    const projetosOut = [];
    if (projectFolders.length) {
        for (let i = 0; i < projectFolders.length; i += 3) {
            projetosOut.push(projectFolders.slice(i, i + 3).join('  '));
        }
    } else {
        projetosOut.push(...FALLBACK_SCRIPT[2].out);
    }

    const host = escapeHtml(slugifyHost(hero.location || ''));
    const statusText = escapeHtml(
        contact.availability
            ? contact.availability.toLowerCase()
            : 'disponível para colaborações'
    );

    return [
        { cmd: 'whoami', out: whoamiOut },
        { cmd: 'cat ./especializacao', out: specOut },
        { cmd: 'ls ./projetos', out: projetosOut },
        {
            cmd: `ping ${host}`,
            out: [
                `<strong>SYSTEM STATUS: ONLINE</strong> — ${statusText}`,
                'executa <strong>Ctrl+K</strong> para navegar no portfólio'
            ]
        }
    ];
}

async function loadScript() {
    try {
        const res = await fetch('portfolio.json', { cache: 'no-store' });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        return buildScriptFromData(data);
    } catch {
        return FALLBACK_SCRIPT;
    }
}

export async function initTerminal() {
    const body = document.getElementById('terminal-body');
    if (!body) return;

    const script = await loadScript();
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduceMotion) {
        body.innerHTML = script.map(line => {
            const cmdLine = line.cmd
                ? `<span class="term-line"><span class="term-prompt">❯ </span><span class="term-cmd">${escapeHtml(line.cmd)}</span></span>`
                : '';
            const outLines = (line.out || []).map(o => `<span class="term-line term-out">${o}</span>`).join('');
            return cmdLine + outLines;
        }).join('');
        return;
    }

    const cursor = document.createElement('span');
    cursor.className = 'term-cursor';

    for (const line of script) {
        if (line.cmd) {
            const cmdLine = document.createElement('span');
            cmdLine.className = 'term-line';
            cmdLine.innerHTML = '<span class="term-prompt">❯ </span><span class="term-cmd"></span>';
            body.appendChild(cmdLine);
            cmdLine.appendChild(cursor);

            const cmdEl = cmdLine.querySelector('.term-cmd');
            for (const char of line.cmd) {
                cmdEl.textContent += char;
                await sleep(45 + Math.random() * 60);
            }
            await sleep(350);
        }

        for (const out of (line.out || [])) {
            const outLine = document.createElement('span');
            outLine.className = 'term-line term-out';
            outLine.innerHTML = out;
            body.appendChild(outLine);
            await sleep(220);
        }
        body.appendChild(cursor);
        await sleep(500);
    }

    body.appendChild(cursor);
}