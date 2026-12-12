(() => {
    'use strict';

    // Mejora progresiva: el HTML conserva anclas, fichas e imágenes sin JS.
    const byId = id => document.getElementById(id);
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    function setupNavigation() {
        const sections = [...document.querySelectorAll('main > section[id]')];
        const links = [...document.querySelectorAll('.main-nav a')];
        if (!sections.length || !links.length) return;
        let framePending = false;
        function update() {
            let current = sections[0];
            for (const section of sections) {
                if (section.getBoundingClientRect().top <= innerHeight * 0.3) current = section;
            }
            if (Math.ceil(scrollY + innerHeight) >= document.documentElement.scrollHeight - 2) {
                current = sections.at(-1);
            }
            links.forEach(link => {
                if (link.hash === '#' + current.id) link.setAttribute('aria-current', 'location');
                else link.removeAttribute('aria-current');
            });
            framePending = false;
        }
        function schedule() {
            if (framePending) return;
            framePending = true;
            requestAnimationFrame(update);
        }
        addEventListener('scroll', schedule, {passive: true});
        addEventListener('resize', schedule);
        addEventListener('hashchange', schedule);
        addEventListener('load', schedule);
        if ('IntersectionObserver' in window) {
            const observer = new IntersectionObserver(schedule, {rootMargin: '-15% 0px -55% 0px'});
            sections.forEach(section => observer.observe(section));
        }
        update();
    }

    function setupServices() {
        const entries = [...document.querySelectorAll('.service-toggle')].map(button => ({
            button,
            panel: byId(button.getAttribute('aria-controls')),
            row: button.closest('.service-row')
        }));
        if (!entries.length || entries.some(entry => !entry.panel || !entry.row)) return;
        function setOpen(entry, open) {
            entry.button.setAttribute('aria-expanded', String(open));
            entry.row.classList.toggle('is-open', open);
            entry.panel.inert = !open;
            entry.panel.setAttribute('aria-hidden', String(!open));
            const indicator = entry.button.querySelector('.service-indicator');
            if (indicator) indicator.textContent = open ? '^' : '+';
        }
        let foundOpen = false;
        let settleTimer;
        entries.forEach(entry => {
            const open = !foundOpen && entry.button.getAttribute('aria-expanded') === 'true';
            foundOpen = foundOpen || open;
            setOpen(entry, open);
            entry.button.addEventListener('click', () => {
                const opening = entry.button.getAttribute('aria-expanded') !== 'true';
                entries.forEach(other => setOpen(other, other === entry && opening));
                clearTimeout(settleTimer);
                // Al cerrar una fila anterior, el encabezado elegido puede salir de pantalla.
                settleTimer = setTimeout(() => {
                    if (document.activeElement !== entry.button) return;
                    const rect = entry.button.getBoundingClientRect();
                    if (rect.top < 16 || rect.bottom > innerHeight - 16) {
                        entry.button.scrollIntoView({block: 'start', behavior: reducedMotion.matches ? 'auto' : 'smooth'});
                    }
                }, reducedMotion.matches ? 0 : 380);
            });
        });
        // Se activa el estilo colapsable solo después de enlazar los controles.
        document.documentElement.classList.add('js');
    }

    function setupTicker() {
        const ticker = byId('kinetic-ticker');
        const toggle = byId('ticker-toggle');
        if (!ticker || !toggle) return;
        let paused = reducedMotion.matches;
        function render() {
            ticker.classList.toggle('is-paused', paused);
            ticker.classList.toggle('is-running', !paused);
            toggle.setAttribute('aria-pressed', String(paused));
            toggle.textContent = paused ? 'Reanudar cinta' : 'Pausar cinta';
        }
        toggle.addEventListener('click', () => { paused = !paused; render(); });
        reducedMotion.addEventListener('change', event => { paused = event.matches; render(); });
        render();
    }

    function setupCalculator() {
        const scope = byId('scope-range');
        const complexity = byId('complexity-range');
        const weeks = byId('weeks-range');
        const scopeValue = byId('scope-value');
        const complexityValue = byId('complexity-value');
        const weeksValue = byId('weeks-value');
        const scoreOutput = byId('scope-score');
        const levelOutput = byId('score-level');
        const summary = byId('scope-summary');
        const live = byId('calc-live');
        const toggle = byId('calc-toggle');
        const body = byId('calculator-body');
        const copy = byId('copy-brief');
        const copyStatus = byId('copy-status');
        if (![scope, complexity, weeks, scopeValue, complexityValue, weeksValue, scoreOutput, levelOutput, summary].every(Boolean)) return;
        let announceTimer;
        const levelNames = ['Básica', 'Moderada', 'Media', 'Alta', 'Avanzada'];
        function update(announce = true) {
            const s = Number(scope.value);
            const c = Number(complexity.value);
            const w = Number(weeks.value);
            // Modelo editorial, no tarifa ni previsión de entrega:
            // 50% alcance normalizado + 30% complejidad + 20% presión de calendario.
            const score = Math.max(1, Math.min(100, Math.round(
                50 * (s - 1) / 11 + 30 * (c - 1) / 4 + 20 * (12 - w) / 11
            )));
            const level = score <= 33 ? 'Acotado' : score <= 66 ? 'Intermedio' : 'Extenso';
            scopeValue.textContent = String(s);
            complexityValue.textContent = `${c} / 5`;
            weeksValue.textContent = String(w);
            scope.setAttribute('aria-valuetext', `${s} ${s === 1 ? 'función o mecánica' : 'funciones o mecánicas'}`);
            complexity.setAttribute('aria-valuetext', `${c} de 5, ${levelNames[c - 1]}`);
            weeks.setAttribute('aria-valuetext', `${w} ${w === 1 ? 'semana objetivo' : 'semanas objetivo'}`);
            scoreOutput.textContent = String(score).padStart(2, '0');
            levelOutput.textContent = level;
            summary.value = [
                'CONSULTA DE ALCANCE // CLOUDCORE',
                `Funciones o mecánicas: ${s}`,
                `Complejidad indicada: ${c}/5 (${levelNames[c - 1]})`,
                `Calendario objetivo: ${w} ${w === 1 ? 'semana' : 'semanas'}`,
                `Índice orientativo: ${score}/100 · ${level}`,
                '',
                'Estudio: [completar]',
                'Evento y fecha: [completar]',
                'Versión / plataforma: [completar]',
                'Funciones necesarias: [completar]',
                '',
                'Este resumen sirve para consultar el alcance. Presupuesto, viabilidad y plazos deben acordarse con CloudCore.'
            ].join('\n');
            if (copyStatus) copyStatus.textContent = '';
            clearTimeout(announceTimer);
            if (announce && live) {
                announceTimer = setTimeout(() => {
                    live.textContent = `Índice orientativo ${score} de 100. Alcance ${level.toLowerCase()}. Calendario solicitado: ${w} semanas.`;
                }, 350);
            }
        }
        [scope, complexity, weeks].forEach(input => input.addEventListener('input', () => update()));
        if (toggle && body) {
            toggle.addEventListener('click', () => {
                const expand = toggle.getAttribute('aria-expanded') !== 'true';
                toggle.setAttribute('aria-expanded', String(expand));
                body.hidden = !expand;
                toggle.textContent = expand ? '−' : '+';
                toggle.setAttribute('aria-label', expand ? 'Minimizar configurador' : 'Abrir configurador');
                byId('calculator')?.classList.toggle('is-minimized', !expand);
            });
        }
        if (copy) {
            copy.addEventListener('click', async () => {
                try {
                    if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
                    await navigator.clipboard.writeText(summary.value);
                    if (copyStatus) copyStatus.textContent = 'Resumen copiado. Puedes pegarlo en Discord.';
                } catch {
                    // Alternativa manual: no simula un envío ni una copia completada.
                    summary.focus();
                    summary.select();
                    if (copyStatus) copyStatus.textContent = 'Seleccionamos el resumen. Cópialo con Ctrl+C o con el menú de tu dispositivo.';
                }
            });
        }
        update(false);
    }

    function setupGallery() {
        const links = [...document.querySelectorAll('.gallery-link')];
        const viewer = document.querySelector('.image-viewer');
        const image = byId('viewer-image');
        const title = byId('viewer-title');
        const count = byId('viewer-count');
        const close = byId('viewer-close');
        const previous = byId('viewer-prev');
        const next = byId('viewer-next');
        if (!links.length || !viewer || typeof viewer.showModal !== 'function' || ![image, title, count, close, previous, next].every(Boolean)) return;
        let current = 0;
        let opener = null;
        function render(index) {
            current = (index + links.length) % links.length;
            const link = links[current];
            image.src = link.href;
            image.alt = link.querySelector('img')?.alt || '';
            title.textContent = link.dataset.title;
            count.textContent = `${String(current + 1).padStart(2, '0')} / ${String(links.length).padStart(2, '0')} — Archivo visual`;
        }
        links.forEach((link, index) => link.addEventListener('click', event => {
            if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
            event.preventDefault();
            opener = link;
            render(index);
            viewer.showModal();
            document.body.classList.add('gallery-open');
        }));
        close.addEventListener('click', () => viewer.close());
        previous.addEventListener('click', () => render(current - 1));
        next.addEventListener('click', () => render(current + 1));
        viewer.addEventListener('keydown', event => {
            if (event.key === 'ArrowRight') { event.preventDefault(); render(current + 1); }
            if (event.key === 'ArrowLeft') { event.preventDefault(); render(current - 1); }
        });
        viewer.addEventListener('click', event => {
            if (event.target !== viewer) return;
            const rect = viewer.getBoundingClientRect();
            if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) viewer.close();
        });
        viewer.addEventListener('close', () => {
            document.body.classList.remove('gallery-open');
            opener?.focus({preventScroll: true});
        });
    }

    setupNavigation();
    setupServices();
    setupTicker();
    setupCalculator();
    setupGallery();
    const status = byId('interface-status');
    if (status) status.textContent = 'STATUS // ACTIVE';
})();
