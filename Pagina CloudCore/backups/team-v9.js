(() => {
    'use strict';

    // Java Edition 64x64 UV layout. Both current owners use the slim arm model.
    // Each plane samples its exact source rectangle; source PNGs stay untouched.
    const unit = amount => `calc(var(--skin-unit) * ${amount})`;
    function plane(texture, uv, size, transform, textureSize = [64, 64]) {
        const face = document.createElement('span');
        face.className = 'mc-face';
        const [u, v, sourceWidth, sourceHeight] = uv;
        const [width, height] = size;
        const scaleX = width / sourceWidth;
        const scaleY = height / sourceHeight;
        Object.assign(face.style, {
            width: unit(width),
            height: unit(height),
            backgroundImage: `url("${texture}")`,
            backgroundSize: `${unit(textureSize[0] * scaleX)} ${unit(textureSize[1] * scaleY)}`,
            backgroundPosition: `${unit(-u * scaleX)} ${unit(-v * scaleY)}`,
            transform: `translate(-50%, -50%) ${transform}`
        });
        return face;
    }

    function cube(texture, dimensions, uvOrigin, inflate = 0, textureSize = [64, 64], cape = false) {
        const [w, h, d] = dimensions;
        const [u, v] = uvOrigin;
        const W = w + inflate, H = h + inflate, D = d + inflate;
        const box = document.createElement('span');
        box.className = 'mc-box';
        // Texture order: character-right, front, character-left, back.
        // The cape's outside (viewed from behind) occupies x=1,y=1 in its atlas.
        const front = cape ? [u + d + w + d, v + d, w, h] : [u + d, v + d, w, h];
        const back = cape ? [u + d, v + d, w, h] : [u + d + w + d, v + d, w, h];
        box.append(
            plane(texture, front, [W, H], `translateZ(${unit(D / 2)})`, textureSize),
            plane(texture, back, [W, H], `rotateY(180deg) translateZ(${unit(D / 2)})`, textureSize),
            plane(texture, [u, v + d, d, h], [D, H], `rotateY(-90deg) translateZ(${unit(W / 2)})`, textureSize),
            plane(texture, [u + d + w, v + d, d, h], [D, H], `rotateY(90deg) translateZ(${unit(W / 2)})`, textureSize),
            plane(texture, [u + d, v, w, d], [W, D], `rotateX(90deg) translateZ(${unit(H / 2)})`, textureSize),
            plane(texture, [u + d + w, v, w, d], [W, D], `rotateX(-90deg) translateZ(${unit(H / 2)})`, textureSize)
        );
        return box;
    }

    function part(model, texture, name, dimensions, position, uvOrigin, overlayOrigin, textureSize = [64, 64]) {
        const element = document.createElement('span');
        element.className = `mc-part mc-${name}`;
        Object.assign(element.style, {
            width: unit(dimensions[0]),
            height: unit(dimensions[1]),
            left: unit(position[0]),
            top: unit(position[1]),
            translate: `0 0 ${unit(position[2] || 0)}`
        });
        element.append(cube(texture, dimensions, uvOrigin, 0, textureSize, name === 'cape'));
        if (overlayOrigin) element.append(cube(texture, dimensions, overlayOrigin, name === 'head' ? .8 : .45, textureSize));
        model.append(element);
        return element;
    }

    const root = document.documentElement;
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
    const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
    const controllers = new Map();
    const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
    const decorativeMotion = () => !document.hidden && !reducedMotion.matches &&
        !root.classList.contains('effects-paused') && !root.classList.contains('effects-suspended');
    let frame = 0, lastFrame = 0, lookPending = false;
    let mouseX = 0, mouseY = 0;

    function schedule() {
        if (!frame && !document.hidden) frame = requestAnimationFrame(animate);
    }
    function stopIfIdle() {
        for (const controller of controllers.values()) if (controller.pending()) return;
        if (lookPending) return;
        if (frame) cancelAnimationFrame(frame);
        frame = lastFrame = 0;
    }
    function animate(time) {
        frame = 0;
        const follow = lookPending && decorativeMotion() && finePointer.matches;
        lookPending = false;
        // All layout reads precede all transform writes, once per painted frame.
        if (follow) for (const controller of controllers.values()) controller.measure();
        if (follow) for (const controller of controllers.values()) controller.look(mouseX, mouseY);
        const amount = 1 - Math.exp(-Math.min(time - (lastFrame || time - 16), 50) / 65);
        let moving = false;
        for (const controller of controllers.values()) if (controller.step(amount)) moving = true;
        if (moving) { lastFrame = time; schedule(); }
        else lastFrame = 0;
    }
    const observer = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
        for (const entry of entries) controllers.get(entry.target)?.setVisible(entry.isIntersecting);
    }, {threshold: 0}) : null;
    const resizeObserver = 'ResizeObserver' in window ? new ResizeObserver(entries => {
        for (const entry of entries) {
            if (entry.target === document.body) {
                // Accordion/font changes above the team can move scenes without resizing them.
                for (const controller of controllers.values()) controller.invalidate();
            } else controllers.get(entry.target)?.invalidate();
        }
    }) : null;
    if (document.body) resizeObserver?.observe(document.body);

    function enableInteraction(scene, model, button, owner) {
        const head = model.querySelector('.mc-head');
        let yaw = -27, pitch = -7, lookX = 0, lookY = 0;
        let currentYaw = -27, currentPitch = -7, headYaw = 0, headPitch = 0;
        let pointer = null, active = false, snap = false, boundsDirty = false;
        let rect = scene.getBoundingClientRect();
        let visible = rect.bottom > 0 && rect.top < innerHeight;
        let isBack = false;

        function draw() {
            model.style.transform = 'rotateX(' + currentPitch.toFixed(3) + 'deg) rotateY(' + currentYaw.toFixed(3) + 'deg)';
            head.style.transform = 'rotateX(' + (-headPitch).toFixed(3) + 'deg) rotateY(' + headYaw.toFixed(3) + 'deg)';
        }
        function step(amount) {
            if (!active) return false;
            const nextYaw = yaw + lookX * 5, nextPitch = pitch + lookY * 3;
            const nextHeadYaw = lookX * 22, nextHeadPitch = lookY * 12;
            if (snap || !visible || !decorativeMotion()) amount = 1;
            currentYaw += (nextYaw - currentYaw) * amount;
            currentPitch += (nextPitch - currentPitch) * amount;
            headYaw += (nextHeadYaw - headYaw) * amount;
            headPitch += (nextHeadPitch - headPitch) * amount;
            active = Math.abs(nextYaw - currentYaw) > .015 || Math.abs(nextPitch - currentPitch) > .015 ||
                Math.abs(nextHeadYaw - headYaw) > .015 || Math.abs(nextHeadPitch - headPitch) > .015;
            if (!active) {
                currentYaw = nextYaw; currentPitch = nextPitch;
                headYaw = nextHeadYaw; headPitch = nextHeadPitch;
            }
            snap = false;
            draw();
            return active;
        }
        function update(immediate = false, direct = false) {
            active = true;
            snap = snap || direct;
            if (immediate) { step(1); stopIfIdle(); }
            else schedule();
        }
        function updateLabel() {
            isBack = Math.cos(yaw * Math.PI / 180) < 0;
            scene.classList.toggle('is-back', isBack);
            button.setAttribute('aria-pressed', String(isBack));
            button.textContent = isBack ? 'Ver frente' : 'Ver capa';
            scene.setAttribute('aria-label', 'Skin de ' + owner + ', ' + (isBack ? 'vista posterior con capa Menace' : 'vista frontal') + ', giratoria');
        }
        function resetLook(immediate = false) {
            if (!lookX && !lookY && !active) return;
            lookX = lookY = 0;
            update(immediate);
        }
        function endDrag(event) {
            if (!pointer || (event?.pointerId !== undefined && event.pointerId !== pointer.id)) return;
            const id = pointer.id;
            const wasDragging = pointer.dragging;
            pointer = null;
            scene.classList.remove('is-dragging');
            if (scene.hasPointerCapture(id)) scene.releasePointerCapture(id);
            if (wasDragging) { updateLabel(); update(true); }
        }
        function beginDrag() {
            if (!pointer) return;
            pointer.dragging = true;
            scene.setPointerCapture(pointer.id);
            scene.classList.add('is-dragging');
            lookX = lookY = 0;
            update(false, true);
            scene.focus({preventScroll: true});
        }

        scene.tabIndex = 0;
        scene.setAttribute('role', 'group');
        scene.setAttribute('aria-roledescription', 'visor de skin');
        scene.setAttribute('aria-keyshortcuts', 'ArrowLeft ArrowRight ArrowUp ArrowDown Home');
        if (!scene.hasAttribute('aria-describedby')) scene.setAttribute('aria-describedby', 'team-controls-hint');
        scene.classList.add('skin-interactive');
        scene.classList.toggle('skin-in-view', visible);
        updateLabel();
        draw();

        scene.addEventListener('pointerdown', event => {
            if (!event.isPrimary || (event.pointerType === 'mouse' && event.button !== 0)) return;
            pointer = {id: event.pointerId, x: event.clientX, y: event.clientY, yaw, pitch, dragging: false};
            if (event.pointerType === 'mouse') { event.preventDefault(); beginDrag(); }
        });
        scene.addEventListener('pointermove', event => {
            if (!pointer || event.pointerId !== pointer.id) return;
            const dx = event.clientX - pointer.x, dy = event.clientY - pointer.y;
            if (!pointer.dragging) {
                // Native vertical scrolling wins. Only horizontal intention starts a touch/pen turn.
                if (Math.abs(dy) > 8 && Math.abs(dy) >= Math.abs(dx)) { pointer = null; return; }
                if (Math.abs(dx) < 8 || Math.abs(dx) <= Math.abs(dy) * 1.15) return;
                beginDrag();
            }
            event.preventDefault();
            yaw = pointer.yaw + dx * .7;
            pitch = clamp(pointer.pitch - dy * .22, -32, 28);
            // The latest position is painted once, even if many pointer events arrive.
            update(false, true);
        });
        scene.addEventListener('pointerup', endDrag);
        scene.addEventListener('pointercancel', endDrag);
        scene.addEventListener('lostpointercapture', endDrag);
        scene.addEventListener('dragstart', event => event.preventDefault());
        scene.addEventListener('keydown', event => {
            if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home'].includes(event.key)) return;
            event.preventDefault(); endDrag(); lookX = lookY = 0;
            if (event.key === 'ArrowLeft') yaw -= 30;
            if (event.key === 'ArrowRight') yaw += 30;
            if (event.key === 'ArrowUp') pitch = clamp(pitch + 10, -32, 28);
            if (event.key === 'ArrowDown') pitch = clamp(pitch - 10, -32, 28);
            if (event.key === 'Home') { yaw = -27; pitch = -7; }
            updateLabel(); update(!decorativeMotion());
        });
        button.addEventListener('click', () => {
            endDrag(); lookX = lookY = 0;
            const destination = isBack ? -27 : 153;
            yaw += ((destination - yaw + 540) % 360 + 360) % 360 - 180;
            pitch = -7;
            updateLabel(); update(!decorativeMotion());
        });

        const controller = {
            pending: () => active,
            step,
            measure() { if (visible && boundsDirty) { rect = scene.getBoundingClientRect(); boundsDirty = false; } },
            invalidate() { boundsDirty = true; },
            look(x, y) {
                if (!visible || pointer || !decorativeMotion() || !finePointer.matches) return;
                lookX = clamp((x - rect.left - rect.width / 2) / Math.max(rect.width, 1), -1, 1);
                lookY = clamp((y - rect.top - rect.height / 2) / Math.max(rect.height, 1), -1, 1);
                active = true;
            },
            canFollow: () => visible && !pointer,
            rest(immediate = false) { endDrag(); resetLook(immediate); },
            setVisible(value) {
                visible = value; boundsDirty = true;
                scene.classList.toggle('skin-in-view', value);
                if (!value) { endDrag(); resetLook(true); }
            }
        };
        controllers.set(scene, controller);
        observer?.observe(scene);
        resizeObserver?.observe(scene);
    }

    addEventListener('pointermove', event => {
        if (!decorativeMotion() || !finePointer.matches || event.pointerType !== 'mouse' || event.buttons) return;
        let follow = false;
        for (const controller of controllers.values()) if (controller.canFollow()) { follow = true; break; }
        if (!follow) return;
        mouseX = event.clientX; mouseY = event.clientY; lookPending = true;
        schedule();
    }, {passive: true});
    function restAll() {
        lookPending = false;
        if (frame) cancelAnimationFrame(frame);
        frame = lastFrame = 0;
        for (const controller of controllers.values()) controller.rest(true);
    }
    function invalidateBounds() {
        lookPending = false;
        for (const controller of controllers.values()) { controller.invalidate(); controller.rest(); }
    }
    root.addEventListener('pointerleave', restAll, {passive: true});
    addEventListener('blur', restAll);
    addEventListener('scroll', invalidateBounds, {passive: true});
    addEventListener('resize', invalidateBounds, {passive: true});
    document.addEventListener('visibilitychange', restAll);
    reducedMotion.addEventListener('change', restAll);
    finePointer.addEventListener('change', restAll);
    new MutationObserver(() => { if (!decorativeMotion()) restAll(); }).observe(root, {attributes: true, attributeFilter: ['class']});

    function loadTexture(url) {
        return new Promise((resolve, reject) => {
            const image = new Image();
            image.onload = () => resolve(image);
            image.onerror = reject;
            image.src = url;
        });
    }

    document.querySelectorAll('.team-person-scene[data-skin]').forEach(async scene => {
        const model = scene.querySelector('.skin-turn');
        const card = scene.closest('.team-card');
        const button = card?.querySelector('.team-turn-button');
        const status = card?.querySelector('.team-load-status');
        const skin = scene.dataset.skin;
        const cape = scene.dataset.cape;
        const owner = scene.dataset.skinOwner;
        if (!model || !button || !skin || !cape) return;
        try {
            const [skinImage, capeImage] = await Promise.all([loadTexture(skin), loadTexture(cape)]);
            if (skinImage.naturalWidth !== 64 || skinImage.naturalHeight !== 64 || capeImage.naturalWidth !== 64 || capeImage.naturalHeight !== 32) {
                throw new Error('Unexpected texture dimensions');
            }
            const armWidth = scene.dataset.model === 'slim' ? 3 : 4;
            part(model, cape, 'cape', [10, 16, 1], [3, 8.3, -2.9], [0, 0], null, [64, 32]);
            part(model, skin, 'body', [8, 12, 4], [4, 8, 0], [16, 16], [16, 32]);
            part(model, skin, 'leg-right', [4, 12, 4], [4, 20, 0], [0, 16], [0, 32]);
            part(model, skin, 'leg-left', [4, 12, 4], [8, 20, 0], [16, 48], [0, 48]);
            part(model, skin, 'arm-right', [armWidth, 12, 4], [4 - armWidth, 8, 0], [40, 16], [40, 32]);
            part(model, skin, 'arm-left', [armWidth, 12, 4], [12, 8, 0], [32, 48], [48, 48]);
            part(model, skin, 'head', [8, 8, 8], [4, 0, 0], [0, 0], [32, 0]);
            model.hidden = false;
            scene.classList.add('skin-ready');
            button.disabled = false;
            enableInteraction(scene, model, button, owner);
        } catch {
            button.textContent = 'Vista no disponible';
            if (status) status.textContent = 'Puedes ver la skin en el perfil de NameMC.';
        }
    });
})();
