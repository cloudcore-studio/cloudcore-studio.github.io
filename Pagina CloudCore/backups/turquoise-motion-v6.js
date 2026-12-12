(() => {
    'use strict';

    const root = document.documentElement;
    const canvas = document.getElementById('cursor-trail');
    const motionToggle = document.getElementById('motion-toggle');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const context = canvas?.getContext('2d', {alpha: true});
    const colors = ['#BAFCF7', '#9ADEE0', '#7CBAC4', '#8FB8B0'];
    const particleLimit = 44;
    const frameDuration = 1000 / 30;
    let paused = reducedMotion.matches;
    let manualPause = null;
    let keyboardMode = false;
    let particles = [];
    let animationFrame = 0;
    let previousFrame = 0;
    let previousPoint = null;
    let previousEmission = -Infinity;
    let viewportWidth = 0;
    let viewportHeight = 0;

    function cursorEnabled() {
        return Boolean(context && !paused && !document.hidden && finePointer.matches && !keyboardMode);
    }

    function clearTrail() {
        if (animationFrame) cancelAnimationFrame(animationFrame);
        animationFrame = 0;
        previousFrame = 0;
        previousPoint = null;
        previousEmission = -Infinity;
        particles = [];
        context?.clearRect(0, 0, viewportWidth, viewportHeight);
    }

    function resizeCanvas() {
        if (!canvas || !context) return;
        clearTrail();
        viewportWidth = window.innerWidth;
        viewportHeight = window.innerHeight;
        const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
        canvas.width = Math.round(viewportWidth * pixelRatio);
        canvas.height = Math.round(viewportHeight * pixelRatio);
        canvas.style.width = `${viewportWidth}px`;
        canvas.style.height = `${viewportHeight}px`;
        context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
        context.imageSmoothingEnabled = false;
    }

    function renderFrame(now) {
        animationFrame = 0;
        if (!cursorEnabled() || particles.length === 0) {
            clearTrail();
            return;
        }

        // El canvas se dibuja como máximo a 30 fps; el bucle termina al vaciarse.
        if (now - previousFrame >= frameDuration) {
            previousFrame = now;
            context.clearRect(0, 0, viewportWidth, viewportHeight);
            particles = particles.filter(particle => now - particle.born < particle.life);
            for (const particle of particles) {
                const progress = (now - particle.born) / particle.life;
                const size = Math.max(1, particle.size * (1 - progress * 0.5));
                context.globalAlpha = (1 - progress) * 0.7;
                context.fillStyle = particle.color;
                context.fillRect(
                    Math.round(particle.x + particle.driftX * progress),
                    Math.round(particle.y + particle.driftY * progress),
                    Math.round(size),
                    Math.round(size)
                );
            }
            context.globalAlpha = 1;
        }

        if (particles.length) animationFrame = requestAnimationFrame(renderFrame);
        else clearTrail();
    }

    function emitParticle(x, y, now) {
        if (particles.length >= particleLimit) particles.shift();
        particles.push({
            x: x + (Math.random() - 0.5) * 5,
            y: y + (Math.random() - 0.5) * 5,
            size: 2 + Math.random() * 3,
            driftX: (Math.random() - 0.5) * 12,
            driftY: 7 + Math.random() * 12,
            color: colors[Math.floor(Math.random() * colors.length)],
            born: now,
            life: 420 + Math.random() * 240
        });
    }

    function handlePointerMove(event) {
        if (event.pointerType !== 'mouse' || event.buttons !== 0) {
            clearTrail();
            return;
        }
        keyboardMode = false;
        if (!cursorEnabled()) return;
        const now = performance.now();
        const point = {x: event.clientX, y: event.clientY};
        const distance = previousPoint ? Math.hypot(point.x - previousPoint.x, point.y - previousPoint.y) : Infinity;
        if (now - previousEmission < 25 || distance < 12) return;

        // Un máximo de dos partículas por evento; no se unen saltos del puntero.
        if (previousPoint && distance >= 24 && distance < 120) {
            emitParticle((point.x + previousPoint.x) / 2, (point.y + previousPoint.y) / 2, now);
        }
        emitParticle(point.x, point.y, now);
        previousPoint = point;
        previousEmission = now;
        if (!animationFrame) animationFrame = requestAnimationFrame(renderFrame);
    }

    function applyMotionState() {
        root.classList.toggle('effects-paused', paused);
        root.classList.toggle('effects-running', !paused);
        if (motionToggle) {
            motionToggle.setAttribute('aria-pressed', String(paused));
            motionToggle.textContent = paused ? 'Movimiento: pausado' : 'Movimiento: activo';
            motionToggle.setAttribute('aria-label', paused ? 'Activar movimiento decorativo' : 'Pausar movimiento decorativo');
        }
        if (!cursorEnabled()) clearTrail();
    }

    motionToggle?.addEventListener('click', () => {
        paused = !paused;
        manualPause = paused;
        applyMotionState();
    });

    reducedMotion.addEventListener('change', event => {
        // Una nueva preferencia de reducción pausa siempre; conserva una pausa manual.
        paused = event.matches || manualPause === true;
        applyMotionState();
    });
    finePointer.addEventListener('change', () => {
        clearTrail();
        applyMotionState();
    });

    if (canvas && context) {
        canvas.setAttribute('aria-hidden', 'true');
        resizeCanvas();
        addEventListener('resize', resizeCanvas, {passive: true});
        addEventListener('pointermove', handlePointerMove, {passive: true});
        document.documentElement.addEventListener('pointerleave', clearTrail, {passive: true});
        addEventListener('blur', clearTrail);
        addEventListener('scroll', clearTrail, {passive: true});
        addEventListener('pointerdown', event => {
            if (event.pointerType !== 'mouse') clearTrail();
        }, {passive: true});
        addEventListener('keydown', event => {
            if (['Shift', 'Control', 'Alt', 'Meta'].includes(event.key)) return;
            keyboardMode = true;
            clearTrail();
        });
        document.addEventListener('visibilitychange', clearTrail);
    }

    // La clase solo dispara una entrada breve: el contenido base nunca se oculta.
    const revealElements = [...document.querySelectorAll('.reveal')];
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(entries => {
            for (const entry of entries) {
                if (!entry.isIntersecting) continue;
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        }, {threshold: 0.12, rootMargin: '0px 0px -24px 0px'});
        revealElements.forEach(element => observer.observe(element));
    } else {
        revealElements.forEach(element => element.classList.add('is-visible'));
    }
    root.classList.add('effects-ready');
    applyMotionState();
})();
