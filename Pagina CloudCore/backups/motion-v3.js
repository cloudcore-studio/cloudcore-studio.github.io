// Insertar este módulo después del contenido de la página.
(() => {
    'use strict';

    const canvas = document.querySelector('#pixel-field');
    const toggle = document.querySelector('#motion-toggle');
    const progress = document.querySelector('#scroll-progress');
    const dialog = document.querySelector('.image-viewer');
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
    const context = canvas?.getContext('2d');
    const revealElements = [...document.querySelectorAll('.reveal')];
    const palette = ['#9BE7FF', '#77B8F6', '#B2DAF2'];

    let requestedMotion = true;
    let enabled = false;
    let animationFrame = 0;
    let progressFrame = 0;
    let previousTime = 0;
    let width = 0;
    let height = 0;
    let particles = [];
    let revealObserver = null;

    if (canvas) {
        canvas.setAttribute('aria-hidden', 'true');
        canvas.setAttribute('role', 'presentation');
    }

    const isBlocked = () => document.hidden || Boolean(dialog?.open);

    function updateProgress() {
        if (!progress) return;
        const distance = document.documentElement.scrollHeight - innerHeight;
        const value = distance > 0 ? Math.min(1, Math.max(0, scrollY / distance)) : 0;
        progress.style.transform = `scaleX(${value})`;
    }

    function scheduleProgress() {
        if (isBlocked()) return;
        // El indicador sigue siendo útil con los efectos pausados, sin animación.
        if (!enabled) {
            updateProgress();
            return;
        }
        if (progressFrame) return;
        progressFrame = requestAnimationFrame(() => {
            progressFrame = 0;
            if (!isBlocked()) updateProgress();
        });
    }

    function stopFrames() {
        if (animationFrame) cancelAnimationFrame(animationFrame);
        if (progressFrame) cancelAnimationFrame(progressFrame);
        animationFrame = 0;
        progressFrame = 0;
        previousTime = 0;
    }

    function clearCanvas() {
        context?.clearRect(0, 0, width, height);
    }

    function makeParticle() {
        return {
            x: Math.random() * width,
            y: Math.random() * height,
            size: 2 + Math.floor(Math.random() * 3),
            speed: 9 + Math.random() * 15,
            phase: Math.random() * Math.PI * 2,
            age: Math.random() * 10,
            alpha: 0.18 + Math.random() * 0.25,
            color: palette[Math.floor(Math.random() * palette.length)]
        };
    }

    function resizeCanvas() {
        width = innerWidth;
        height = innerHeight;
        if (canvas && context) {
            const dpr = Math.min(devicePixelRatio || 1, 1.5);
            canvas.width = Math.round(width * dpr);
            canvas.height = Math.round(height * dpr);
            canvas.style.width = `${width}px`;
            canvas.style.height = `${height}px`;
            context.setTransform(dpr, 0, 0, dpr, 0, 0);
            particles = Array.from({length: width <= 700 ? 18 : 45}, makeParticle);
        }
        scheduleProgress();
    }

    function paint(now) {
        animationFrame = 0;
        if (!enabled || isBlocked() || !context) {
            previousTime = 0;
            return;
        }
        const dt = previousTime ? Math.min((now - previousTime) / 1000, 0.05) : 0;
        previousTime = now;
        context.clearRect(0, 0, width, height);
        for (const particle of particles) {
            particle.age += dt;
            particle.y -= particle.speed * dt;
            particle.x += Math.sin(particle.age * 0.6 + particle.phase) * 5 * dt;
            if (particle.y < -particle.size) {
                particle.y = height + particle.size;
                particle.x = Math.random() * width;
            }
            if (particle.x < -particle.size) particle.x = width;
            if (particle.x > width + particle.size) particle.x = 0;
            const edgeOpacity = Math.max(0, Math.min(1, particle.y / 90, (height - particle.y) / 90));
            context.globalAlpha = particle.alpha * edgeOpacity;
            context.fillStyle = particle.color;
            context.fillRect(Math.round(particle.x), Math.round(particle.y), particle.size, particle.size);
        }
        context.globalAlpha = 1;
        animationFrame = requestAnimationFrame(paint);
    }

    function synchronizeActivity() {
        const paused = !enabled || isBlocked();
        document.body.classList.toggle('motion-paused', paused);
        if (paused) {
            stopFrames();
            return;
        }
        if (!animationFrame && context) animationFrame = requestAnimationFrame(paint);
        scheduleProgress();
    }

    function revealAll() {
        revealObserver?.disconnect();
        revealElements.forEach(element => element.classList.add('is-visible'));
    }

    function prepareReveals() {
        if (!('IntersectionObserver' in window)) {
            revealAll();
            return;
        }
        if (!revealObserver) {
            revealObserver = new IntersectionObserver(entries => {
                for (const entry of entries) {
                    if (!entry.isIntersecting) continue;
                    entry.target.classList.add('is-visible');
                    revealObserver.unobserve(entry.target);
                }
            }, {threshold: 0, rootMargin: '0px 0px -24px 0px'});
        }
        for (const element of revealElements) {
            if (element.classList.contains('is-visible')) continue;
            const rect = element.getBoundingClientRect();
            // El contenido que ya se encuentra en pantalla nunca se oculta.
            if (rect.top < innerHeight && rect.bottom > 0) element.classList.add('is-visible');
            else revealObserver.observe(element);
        }
    }

    function applyPreference() {
        enabled = requestedMotion && !reducedMotion.matches;
        if (enabled) prepareReveals();
        else revealAll();
        document.body.classList.toggle('motion-ready', enabled);
        if (toggle) {
            toggle.hidden = false;
            toggle.setAttribute('aria-pressed', String(enabled));
            toggle.textContent = enabled ? 'Efectos: activos' : 'Efectos: pausados';
            toggle.disabled = reducedMotion.matches;
            toggle.title = reducedMotion.matches
                ? 'Se respeta la preferencia de movimiento reducido de tu dispositivo.'
                : 'Activar o pausar partículas y animaciones.';
        }
        if (!enabled) clearCanvas();
        synchronizeActivity();
        if (!isBlocked()) updateProgress();
    }

    toggle?.addEventListener('click', () => {
        if (reducedMotion.matches) return;
        requestedMotion = !requestedMotion;
        applyPreference();
    }, {passive: true});

    addEventListener('scroll', scheduleProgress, {passive: true});
    addEventListener('resize', resizeCanvas, {passive: true});
    addEventListener('load', scheduleProgress, {passive: true});
    document.addEventListener('visibilitychange', synchronizeActivity, {passive: true});
    dialog?.addEventListener('close', synchronizeActivity, {passive: true});
    if (dialog) {
        new MutationObserver(synchronizeActivity).observe(dialog, {attributes: true, attributeFilter: ['open']});
    }
    if (typeof reducedMotion.addEventListener === 'function') {
        reducedMotion.addEventListener('change', applyPreference, {passive: true});
    } else {
        reducedMotion.addListener(applyPreference);
    }

    resizeCanvas();
    applyPreference();
})();
