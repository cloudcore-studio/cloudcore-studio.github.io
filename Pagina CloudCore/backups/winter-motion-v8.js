(() => {
    'use strict';

    const root = document.documentElement;
    const canvas = document.getElementById('cursor-trail');
    const motionToggle = document.getElementById('motion-toggle');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const context = canvas?.getContext('2d', {alpha: true});
    const colors = ['#BAFCF7', '#9ADEE0', '#B2D5FF', '#B5B4F1'];
    const particleLimit = 144;
    const pointLimit = 24;
    const emissionLimit = 64;
    const spacing = 4;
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
    let windowFocused = typeof document.hasFocus === 'function' ? document.hasFocus() : true;

    const snowCanvas = document.getElementById('ambient-snow');
    const snowContext = snowCanvas?.getContext('2d', {alpha: true});
    let snow = [];
    let snowFrame = 0;
    let snowLastDraw = 0;
    let snowWidth = 0;
    let snowHeight = 0;

    function snowEnabled() {
        return Boolean(snowContext && !paused && !document.hidden && windowFocused);
    }
    function stopSnow() {
        if (snowFrame) cancelAnimationFrame(snowFrame);
        snowFrame = 0;
        snowLastDraw = 0;
        snowContext?.clearRect(0, 0, snowWidth, snowHeight);
    }
    function drawSnow(now) {
        snowFrame = 0;
        if (!snowEnabled()) { stopSnow(); return; }
        const elapsed = snowLastDraw ? now - snowLastDraw : 1000 / 30;
        // A little snow, at most 30 draws/second. No filters or expensive sprites.
        if (elapsed >= 1000 / 30 - .2) {
            const seconds = Math.min(elapsed, 80) / 1000;
            snowLastDraw = now;
            snowContext.clearRect(0, 0, snowWidth, snowHeight);
            for (const flake of snow) {
                flake.y += flake.speed * seconds;
                flake.x += Math.sin(now / 4800 + flake.phase) * 3 * seconds;
                if (flake.y > snowHeight + 8) { flake.y = -8; flake.x = Math.random() * snowWidth; }
                if (flake.x < -8) flake.x = snowWidth + 8;
                if (flake.x > snowWidth + 8) flake.x = -8;
                snowContext.fillStyle = flake.color;
                snowContext.globalAlpha = flake.opacity;
                if (flake.cross) {
                    snowContext.fillRect(flake.x - flake.size, flake.y, flake.size * 2 + 1, 1);
                    snowContext.fillRect(flake.x, flake.y - flake.size, 1, flake.size * 2 + 1);
                } else {
                    snowContext.fillRect(flake.x, flake.y, flake.size, flake.size);
                }
            }
            snowContext.globalAlpha = 1;
        }
        snowFrame = requestAnimationFrame(drawSnow);
    }
    function syncSnow() {
        if (!snowEnabled()) stopSnow();
        else if (!snowFrame) snowFrame = requestAnimationFrame(drawSnow);
    }
    function resizeSnow() {
        if (!snowCanvas || !snowContext) return;
        stopSnow();
        snowWidth = window.innerWidth;
        snowHeight = window.innerHeight;
        const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
        snowCanvas.width = Math.round(snowWidth * ratio);
        snowCanvas.height = Math.round(snowHeight * ratio);
        snowCanvas.style.width = `${snowWidth}px`;
        snowCanvas.style.height = `${snowHeight}px`;
        snowContext.setTransform(ratio, 0, 0, ratio, 0, 0);
        snowContext.imageSmoothingEnabled = false;
        const count = snowWidth < 700 ? 16 : 32;
        snow = Array.from({length: count}, (_, index) => ({
            x: Math.random() * snowWidth, y: Math.random() * snowHeight,
            size: index % 8 === 0 ? 2.5 : 1 + Math.random() * 1.6,
            speed: 7 + Math.random() * 11,
            phase: Math.random() * Math.PI * 2,
            opacity: .14 + Math.random() * .18,
            color: colors[index % colors.length],
            cross: index % 8 === 0
        }));
        syncSnow();
    }

    function cursorEnabled() {
        return Boolean(context && !paused && !document.hidden && windowFocused && finePointer.matches && !keyboardMode);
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
        syncSnow();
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
        addEventListener('scroll', clearTrail, {passive: true, capture: true});
        addEventListener('keydown', event => {
            if (['Shift', 'Control', 'Alt', 'Meta'].includes(event.key)) return;
            keyboardMode = true;
            clearTrail();
        });
    }

    // Global lifecycle also works when either optional canvas is absent.
    addEventListener('blur', () => { windowFocused = false; clearTrail(); syncSnow(); });
    addEventListener('focus', () => { windowFocused = true; syncSnow(); });
    document.addEventListener('visibilitychange', () => { clearTrail(); syncSnow(); });
    if (snowCanvas && snowContext) {
        snowCanvas.setAttribute('aria-hidden', 'true');
        resizeSnow();
        addEventListener('resize', resizeSnow, {passive: true});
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
