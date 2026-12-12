(() => {
    'use strict';

    const root = document.documentElement;
    const canvas = document.getElementById('cursor-trail');
    const motionToggle = document.getElementById('motion-toggle');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const context = canvas?.getContext('2d', {alpha: true});
    const colors = ['#BAFCF7', '#9ADEE0', '#7CBAC4', '#8FB8B0'];
    const particleLimit = 96;
    const pointLimit = 24;
    const emissionLimit = 48;
    const spacing = 6;
    const frameDuration = 1000 / 60;
    let paused = reducedMotion.matches;
    let manualPause = null;
    let keyboardMode = false;
    let particles = [];
    let pendingPoints = [];
    let animationFrame = 0;
    let previousFrame = 0;
    let previousPoint = null;
    let lastInputPoint = null;
    let lastInputTime = -Infinity;
    let carriedDistance = 0;
    let viewportWidth = 0;
    let viewportHeight = 0;

    function cursorEnabled() {
        return Boolean(context && !paused && !document.hidden && finePointer.matches && !keyboardMode);
    }

    function clearTrail() {
        if (animationFrame) cancelAnimationFrame(animationFrame);
        animationFrame = 0;
        previousFrame = 0;
        previousPoint = lastInputPoint = null;
        lastInputTime = -Infinity;
        carriedDistance = 0;
        particles = [];
        pendingPoints = [];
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

    function emitParticle(x, y, now) {
        if (particles.length >= particleLimit) particles.shift();
        particles.push({
            x: x + (Math.random() - .5) * 1.2,
            y: y + (Math.random() - .5) * 1.2,
            size: 2 + Math.random() * 2,
            driftX: (Math.random() - .5) * 4,
            driftY: 3 + Math.random() * 4,
            color: colors[Math.floor(Math.random() * colors.length)],
            born: now,
            life: 360 + Math.random() * 190
        });
    }

    function samplePath(now) {
        let budget = emissionLimit;
        // Muestreo por distancia, no por frecuencia del ratón: separación uniforme.
        for (const point of pendingPoints) {
            if (!previousPoint) {
                emitParticle(point.x, point.y, now);
                budget--;
                previousPoint = point;
                carriedDistance = 0;
                continue;
            }
            const dx = point.x - previousPoint.x;
            const dy = point.y - previousPoint.y;
            const distance = Math.hypot(dx, dy);
            if (distance > 240) {
                previousPoint = point;
                carriedDistance = 0;
                continue;
            }
            let travelled = spacing - carriedDistance;
            while (travelled <= distance && budget > 0) {
                const fraction = travelled / distance;
                emitParticle(previousPoint.x + dx * fraction, previousPoint.y + dy * fraction, now);
                travelled += spacing;
                budget--;
            }
            carriedDistance = (carriedDistance + distance) % spacing;
            previousPoint = point;
            if (!budget) {
                // Descarta un exceso de entrada en lugar de reproducirlo con retraso.
                previousPoint = pendingPoints[pendingPoints.length - 1];
                carriedDistance = 0;
                break;
            }
        }
        pendingPoints = [];
    }

    function renderFrame(now) {
        animationFrame = 0;
        if (!cursorEnabled() || (!particles.length && !pendingPoints.length)) {
            clearTrail();
            return;
        }
        const elapsed = now - previousFrame;
        // Hasta 60 dibujos por segundo; sin bucle permanente cuando la estela se apaga.
        if (!previousFrame || elapsed >= frameDuration) {
            previousFrame = now - (elapsed % frameDuration);
            samplePath(now);
            context.clearRect(0, 0, viewportWidth, viewportHeight);
            particles = particles.filter(particle => now - particle.born < particle.life);
            for (const particle of particles) {
                const progress = Math.max(0, (now - particle.born) / particle.life);
                const drift = progress * progress;
                const size = Math.max(1, particle.size * (1 - progress * .45));
                context.globalAlpha = (1 - progress) * (1 - progress) * .72;
                context.fillStyle = particle.color;
                context.fillRect(
                    particle.x + particle.driftX * drift,
                    particle.y + particle.driftY * drift,
                    size,
                    size
                );
            }
            context.globalAlpha = 1;
        }
        if (particles.length || pendingPoints.length) animationFrame = requestAnimationFrame(renderFrame);
        else clearTrail();
    }

    function handlePointerMove(event) {
        if (event.pointerType !== 'mouse' || event.buttons !== 0) {
            clearTrail();
            return;
        }
        keyboardMode = false;
        if (!cursorEnabled()) return;
        const now = performance.now();
        if (now - lastInputTime > 120) {
            pendingPoints = [];
            previousPoint = lastInputPoint = null;
            carriedDistance = 0;
        }
        lastInputTime = now;
        let samples = [event];
        try {
            const coalesced = event.getCoalescedEvents?.();
            if (coalesced?.length) samples = coalesced.slice(-8);
        } catch { /* Algunos navegadores solo proporcionan el evento principal. */ }
        for (const sample of samples) {
            const point = {x: sample.clientX, y: sample.clientY};
            if (!Number.isFinite(point.x) || !Number.isFinite(point.y)) continue;
            if (point.x < 0 || point.y < 0 || point.x > viewportWidth || point.y > viewportHeight) continue;
            if (lastInputPoint && Math.hypot(point.x - lastInputPoint.x, point.y - lastInputPoint.y) < .5) continue;
            if (pendingPoints.length === pointLimit) {
                pendingPoints.shift();
                previousPoint = null;
                carriedDistance = 0;
            }
            pendingPoints.push(point);
            lastInputPoint = point;
        }
        if (pendingPoints.length && !animationFrame) animationFrame = requestAnimationFrame(renderFrame);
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
        root.addEventListener('pointerleave', clearTrail, {passive: true});
        addEventListener('pointercancel', clearTrail, {passive: true});
        addEventListener('pointerdown', clearTrail, {passive: true});
        addEventListener('blur', clearTrail);
        addEventListener('scroll', clearTrail, {passive: true, capture: true});
        addEventListener('keydown', event => {
            if (['Shift', 'Control', 'Alt', 'Meta'].includes(event.key)) return;
            keyboardMode = true;
            clearTrail();
        });
        document.addEventListener('visibilitychange', clearTrail);
    }

    const revealElements = [...document.querySelectorAll('.reveal')];
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(entries => {
            for (const entry of entries) {
                if (!entry.isIntersecting) continue;
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        }, {threshold: .12, rootMargin: '0px 0px -24px 0px'});
        revealElements.forEach(element => observer.observe(element));
    } else {
        revealElements.forEach(element => element.classList.add('is-visible'));
    }
    root.classList.add('effects-ready');
    applyMotionState();
})();
