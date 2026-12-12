(() => {
    'use strict';

    const root = document.documentElement;
    const trailCanvas = document.getElementById('cursor-trail');
    const snowCanvas = document.getElementById('ambient-snow');
    const motionToggle = document.getElementById('motion-toggle');
    const trailContext = trailCanvas?.getContext('2d', {alpha: true});
    const snowContext = snowCanvas?.getContext('2d', {alpha: true});
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const revealElements = document.querySelectorAll('.reveal');
    const revealHandlers = new WeakMap();
    const colors = ['#BAFCF7', '#9ADEE0', '#B2D5FF', '#B5B4F1'];
    const particleLimit = 144;
    const pointLimit = 24;
    const emissionLimit = 64;
    const spacing = 4;
    const trailInterval = 1000 / 60;
    const snowInterval = 1000 / 30;
    const particles = Array.from({length: particleLimit}, () => ({active: false}));
    const points = Array.from({length: pointLimit}, () => ({x: 0, y: 0}));
    const flakes = Array.from({length: 72}, (_, index) => ({
        x: Math.random(), y: Math.random(),
        size: index % 6 === 0 ? 2.4 : 1 + Math.random() * 1.6,
        speed: 8 + Math.random() * 12,
        drift: (Math.random() - 0.5) * 2.5,
        opacity: 0.18 + Math.random() * 0.2,
        color: colors[index % colors.length],
        cross: index % 6 === 0
    }));
    let paused = reducedMotion.matches;
    let manualPause = null;
    let keyboardMode = false;
    let windowFocused = typeof document.hasFocus === 'function' ? document.hasFocus() : true;
    let animationFrame = 0;
    let resizeTimer = 0;
    let lastSnowTime = null;
    let lastTrailTime = null;
    let snowTime = 0;
    let width = 1;
    let height = 1;
    let snowCount = 0;
    let particleCursor = 0;
    let activeParticles = 0;
    let pointHead = 0;
    let pointCount = 0;
    let previousX = null;
    let previousY = null;
    let inputX = null;
    let inputY = null;
    let lastInputTime = -Infinity;
    let carriedDistance = 0;
    let pointerListenersAttached = false;
    let trailDirty = false;

    const effectsEnabled = () => !paused && !document.hidden && windowFocused;
    const trailEnabled = () => Boolean(trailContext && effectsEnabled() && finePointer.matches && !keyboardMode);
    const snowEnabled = () => Boolean(snowContext && effectsEnabled());

    function clearTrail() {
        for (const particle of particles) particle.active = false;
        activeParticles = 0;
        pointCount = 0;
        pointHead = 0;
        previousX = previousY = inputX = inputY = null;
        lastInputTime = -Infinity;
        carriedDistance = 0;
        lastTrailTime = null;
        if (trailDirty) trailContext?.clearRect(0, 0, width, height);
        trailDirty = false;
    }

    function stopFrame() {
        if (animationFrame) cancelAnimationFrame(animationFrame);
        animationFrame = 0;
        lastSnowTime = lastTrailTime = null;
    }

    function needsFrame() {
        return snowEnabled() || (trailEnabled() && (activeParticles > 0 || pointCount > 0));
    }

    function scheduleFrame() {
        if (!animationFrame && needsFrame()) animationFrame = requestAnimationFrame(renderFrame);
    }

    function resizeCanvases() {
        resizeTimer = 0;
        const nextWidth = Math.max(1, Math.round(root.clientWidth || window.innerWidth));
        const nextHeight = Math.max(1, Math.round(window.innerHeight));
        const dimensionsChanged = width !== nextWidth || height !== nextHeight;
        if (dimensionsChanged) {
            clearTrail();
            // Normalized positions survive resize, including mobile address-bar changes.
            width = nextWidth;
            height = nextHeight;
        }
        snowCount = width < 700 || !finePointer.matches ? 36 : 72;
        if (snowContext) {
            if (snowCanvas.width !== width || snowCanvas.height !== height) {
                snowCanvas.width = width;
                snowCanvas.height = height;
                snowContext.imageSmoothingEnabled = false;
            }
        }
        if (trailContext) {
            const ratio = finePointer.matches ? Math.min(window.devicePixelRatio || 1, 1.25) : 1;
            const bufferWidth = finePointer.matches ? Math.round(width * ratio) : 1;
            const bufferHeight = finePointer.matches ? Math.round(height * ratio) : 1;
            if (trailCanvas.width !== bufferWidth || trailCanvas.height !== bufferHeight) {
                clearTrail();
                trailCanvas.width = bufferWidth;
                trailCanvas.height = bufferHeight;
                trailContext.setTransform(ratio, 0, 0, ratio, 0, 0);
                trailContext.imageSmoothingEnabled = false;
            }
        }
        lastSnowTime = null;
        scheduleFrame();
    }

    function queueResize() {
        // Wait for resize bursts to settle instead of reallocating buffers during scroll.
        window.clearTimeout(resizeTimer);
        resizeTimer = window.setTimeout(resizeCanvases, 160);
    }

    function emitParticle(x, y, now) {
        const particle = particles[particleCursor];
        particleCursor = (particleCursor + 1) % particleLimit;
        if (!particle.active) activeParticles++;
        particle.active = true;
        particle.x = x;
        particle.y = y;
        particle.size = 2 + Math.random() * 2;
        particle.driftX = (Math.random() - 0.5) * 4;
        particle.driftY = 3 + Math.random() * 4;
        particle.color = colors[Math.floor(Math.random() * colors.length)];
        particle.born = now;
        particle.life = 360 + Math.random() * 190;
    }

    function samplePath(now) {
        let budget = emissionLimit;
        while (pointCount > 0) {
            const point = points[pointHead];
            pointHead = (pointHead + 1) % pointLimit;
            pointCount--;
            if (previousX === null) {
                if (budget > 0) {
                    emitParticle(point.x, point.y, now);
                    budget--;
                }
                previousX = point.x;
                previousY = point.y;
                carriedDistance = 0;
                continue;
            }
            const dx = point.x - previousX;
            const dy = point.y - previousY;
            const distance = Math.hypot(dx, dy);
            if (distance > 240 || budget === 0) {
                previousX = point.x;
                previousY = point.y;
                carriedDistance = 0;
                continue;
            }
            let travelled = spacing - carriedDistance;
            while (travelled <= distance && budget > 0) {
                const fraction = travelled / distance;
                emitParticle(previousX + dx * fraction, previousY + dy * fraction, now);
                travelled += spacing;
                budget--;
            }
            carriedDistance = (carriedDistance + distance) % spacing;
            previousX = point.x;
            previousY = point.y;
        }
    }

    function drawTrail(now) {
        samplePath(now);
        trailContext.clearRect(0, 0, width, height);
        trailDirty = false;
        for (const particle of particles) {
            if (!particle.active) continue;
            const progress = Math.max(0, (now - particle.born) / particle.life);
            if (progress >= 1) {
                particle.active = false;
                activeParticles--;
                continue;
            }
            const drift = progress * progress;
            const size = Math.max(1, particle.size * (1 - progress * 0.45));
            trailContext.globalAlpha = (1 - progress) * (1 - progress) * 0.72;
            trailContext.fillStyle = particle.color;
            trailContext.fillRect(particle.x + particle.driftX * drift,
                particle.y + particle.driftY * drift, size, size);
            trailDirty = true;
        }
        trailContext.globalAlpha = 1;
        if (!activeParticles && !pointCount) lastTrailTime = null;
    }

    function drawSnow(seconds) {
        snowTime += seconds;
        const wind = Math.sin(snowTime / 4.8) * 2.5;
        snowContext.clearRect(0, 0, width, height);
        for (let index = 0; index < snowCount; index++) {
            const flake = flakes[index];
            flake.y += flake.speed * seconds / height;
            flake.x += (wind + flake.drift) * seconds / width;
            if (flake.y > 1.01) flake.y = -0.01;
            if (flake.x > 1.01) flake.x = -0.01;
            if (flake.x < -0.01) flake.x = 1.01;
            const x = Math.round(flake.x * width);
            const y = Math.round(flake.y * height);
            snowContext.globalAlpha = flake.opacity;
            snowContext.fillStyle = flake.color;
            if (flake.cross) {
                snowContext.fillRect(x - flake.size, y, flake.size * 2 + 1, 1);
                snowContext.fillRect(x, y - flake.size, 1, flake.size * 2 + 1);
            } else {
                snowContext.fillRect(x, y, flake.size, flake.size);
            }
        }
        snowContext.globalAlpha = 1;
    }

    function renderFrame(now) {
        animationFrame = 0;
        if (!effectsEnabled()) return;
        if (snowEnabled() && (lastSnowTime === null || now - lastSnowTime >= snowInterval - 0.5)) {
            const elapsed = lastSnowTime === null ? 0 : now - lastSnowTime;
            drawSnow(Math.min(elapsed, 80) / 1000);
            lastSnowTime = now;
        }
        if (trailEnabled() && (activeParticles > 0 || pointCount > 0) &&
            (lastTrailTime === null || now - lastTrailTime >= trailInterval - 0.5)) {
            lastTrailTime = now;
            drawTrail(now);
        }
        scheduleFrame();
    }

    function queuePoint(x, y) {
        if (!Number.isFinite(x) || !Number.isFinite(y) || x < 0 || y < 0 || x > width || y > height) return;
        if (inputX !== null && Math.abs(x - inputX) + Math.abs(y - inputY) < 0.5) return;
        if (pointCount === pointLimit) {
            pointHead = (pointHead + 1) % pointLimit;
            pointCount--;
            previousX = previousY = null;
            carriedDistance = 0;
        }
        const point = points[(pointHead + pointCount) % pointLimit];
        point.x = inputX = x;
        point.y = inputY = y;
        pointCount++;
    }

    function handlePointerMove(event) {
        if (event.pointerType !== 'mouse' || event.buttons !== 0) {
            clearTrail();
            return;
        }
        keyboardMode = false;
        if (!trailEnabled()) return;
        const now = performance.now();
        if (now - lastInputTime > 120) {
            pointCount = 0;
            previousX = previousY = inputX = inputY = null;
            carriedDistance = 0;
        }
        lastInputTime = now;
        let samples;
        try { samples = event.getCoalescedEvents?.(); } catch (_) { /* Optional browser API. */ }
        if (samples?.length) {
            for (let i = Math.max(0, samples.length - 8); i < samples.length; i++) {
                queuePoint(samples[i].clientX, samples[i].clientY);
            }
        } else {
            queuePoint(event.clientX, event.clientY);
        }
        scheduleFrame();
    }

    function handleKeyboard(event) {
        if (['Shift', 'Control', 'Alt', 'Meta'].includes(event.key)) return;
        keyboardMode = true;
        clearTrail();
    }

    function syncPointerListeners() {
        const attach = Boolean(trailContext && finePointer.matches);
        if (attach === pointerListenersAttached) return;
        const method = attach ? 'addEventListener' : 'removeEventListener';
        window[method]('pointermove', handlePointerMove, {passive: true});
        window[method]('pointerdown', clearTrail, {passive: true});
        window[method]('pointercancel', clearTrail, {passive: true});
        window[method]('scroll', clearTrail, {passive: true, capture: true});
        window[method]('keydown', handleKeyboard);
        root[method]('pointerleave', clearTrail);
        pointerListenersAttached = attach;
    }

    function syncLifecycle() {
        if (!effectsEnabled()) {
            stopFrame();
            clearTrail();
            snowContext?.clearRect(0, 0, width, height);
        } else {
            scheduleFrame();
        }
    }

    function applyMotionState() {
        root.classList.toggle('effects-paused', paused);
        root.classList.toggle('effects-running', !paused);
        if (motionToggle) {
            motionToggle.setAttribute('aria-pressed', String(paused));
            motionToggle.textContent = paused ? 'Movimiento: pausado' : 'Movimiento: activo';
            motionToggle.setAttribute('aria-label', paused ? 'Activar movimiento decorativo' : 'Pausar movimiento decorativo');
        }
        if (paused || reducedMotion.matches) {
            revealElements.forEach(element => {
                if (element.classList.contains('is-visible')) finishReveal(element);
            });
        }
        syncLifecycle();
    }

    function finishReveal(element) {
        element.classList.add('reveal-done');
        const handler = revealHandlers.get(element);
        if (handler) element.removeEventListener('animationend', handler);
        revealHandlers.delete(element);
    }

    function showReveal(element) {
        element.classList.add('is-visible');
        if (paused || reducedMotion.matches) {
            finishReveal(element);
            return;
        }
        const heading = element.querySelector('.section-head h2, .faq-intro h2');
        if (!heading && !element.matches('.hero-art, .gallery-item')) {
            finishReveal(element);
            return;
        }
        const handleEnd = event => {
            // A nested gallery reveal must not finish its containing section.
            const headingFinished = event.target === heading && event.animationName === 'heading-arrive';
            const surfaceFinished = !heading && event.target === element && event.animationName === 'content-arrive';
            if (headingFinished || surfaceFinished) finishReveal(element);
        };
        revealHandlers.set(element, handleEnd);
        element.addEventListener('animationend', handleEnd);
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
        syncPointerListeners();
        resizeCanvases();
    });
    window.addEventListener('blur', () => { windowFocused = false; syncLifecycle(); });
    window.addEventListener('focus', () => { windowFocused = true; syncLifecycle(); });
    document.addEventListener('visibilitychange', syncLifecycle);
    window.addEventListener('resize', queueResize, {passive: true});

    trailCanvas?.setAttribute('aria-hidden', 'true');
    snowCanvas?.setAttribute('aria-hidden', 'true');
    syncPointerListeners();
    resizeCanvases();

    if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                showReveal(entry.target);
                revealObserver.unobserve(entry.target);
            });
        }, {threshold: 0.12, rootMargin: '0px 0px -24px 0px'});
        revealElements.forEach(element => revealObserver.observe(element));
    } else {
        revealElements.forEach(element => {
            element.classList.add('is-visible');
            finishReveal(element);
        });
    }
    root.classList.add('effects-ready');
    applyMotionState();
})();
