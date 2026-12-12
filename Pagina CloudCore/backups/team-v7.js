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
    const decorativeMotion = () => !reducedMotion.matches && !root.classList.contains('effects-paused');
    const observer = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
        entries.forEach(entry => controllers.get(entry.target)?.setVisible(entry.isIntersecting));
    }, {threshold: 0}) : null;

    function enableInteraction(scene, model, button, owner) {
        const head = model.querySelector('.mc-head');
        let yaw = -27, pitch = -7;
        let lookX = 0, lookY = 0;
        let current = [-27, -7, 0, 0];
        let frame = 0, lastFrame = 0, pointer = null;
        let visible = scene.getBoundingClientRect().bottom > 0 && scene.getBoundingClientRect().top < innerHeight;
        let isBack = false;
        const target = () => [yaw + lookX * 5, pitch + lookY * 3, lookX * 22, lookY * 12];

        function draw() {
            model.style.transform = `rotateX(${current[1].toFixed(3)}deg) rotateY(${current[0].toFixed(3)}deg)`;
            head.style.transform = `rotateX(${(-current[3]).toFixed(3)}deg) rotateY(${current[2].toFixed(3)}deg)`;
        }
        function stopFrame() {
            if (frame) cancelAnimationFrame(frame);
            frame = 0;
            lastFrame = 0;
        }
        function animate(time) {
            frame = 0;
            if (!visible || document.hidden) { stopFrame(); return; }
            const next = target();
            const amount = 1 - Math.exp(-Math.min(time - (lastFrame || time - 16), 50) / 65);
            lastFrame = time;
            current = current.map((value, index) => value + (next[index] - value) * amount);
            const moving = current.some((value, index) => Math.abs(next[index] - value) > .015);
            if (!moving) current = next;
            draw();
            if (moving) frame = requestAnimationFrame(animate);
            else lastFrame = 0;
        }
        function update(immediate = false) {
            if (immediate || !decorativeMotion() || !visible || document.hidden) {
                stopFrame();
                current = target();
                draw();
            } else if (!frame) frame = requestAnimationFrame(animate);
        }
        function updateLabel() {
            isBack = Math.cos(yaw * Math.PI / 180) < 0;
            scene.classList.toggle('is-back', isBack);
            button.setAttribute('aria-pressed', String(isBack));
            button.textContent = isBack ? 'Ver frente' : 'Ver capa';
            scene.setAttribute('aria-label', `Skin de ${owner}, ${isBack ? 'vista posterior con capa Menace' : 'vista frontal'}, giratoria`);
        }
        function resetLook(immediate = false) {
            lookX = lookY = 0;
            update(immediate);
        }
        function endDrag(event) {
            if (!pointer || (event?.pointerId !== undefined && event.pointerId !== pointer.id)) return;
            const id = pointer.id;
            pointer = null;
            scene.classList.remove('is-dragging');
            if (scene.hasPointerCapture(id)) scene.releasePointerCapture(id);
            updateLabel();
            update();
        }
        function beginDrag() {
            if (!pointer) return;
            pointer.dragging = true;
            scene.setPointerCapture(pointer.id);
            scene.classList.add('is-dragging');
            resetLook(true);
            scene.focus({preventScroll: true});
        }

        scene.tabIndex = 0;
        scene.setAttribute('role', 'group');
        scene.setAttribute('aria-roledescription', 'visor de skin');
        scene.setAttribute('aria-keyshortcuts', 'ArrowLeft ArrowRight ArrowUp ArrowDown Home');
        if (!scene.hasAttribute('aria-describedby')) scene.setAttribute('aria-describedby', 'team-interaction-hint');
        scene.classList.add('skin-interactive');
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
                // Native vertical scrolling wins. Horizontal intention starts a touch/pen turn.
                if (Math.abs(dy) > 8 && Math.abs(dy) >= Math.abs(dx)) { pointer = null; return; }
                if (Math.abs(dx) < 8 || Math.abs(dx) <= Math.abs(dy) * 1.15) return;
                beginDrag();
            }
            event.preventDefault();
            yaw = pointer.yaw + dx * .7;
            pitch = clamp(pointer.pitch - dy * .22, -32, 28);
            update(true);
        });
        scene.addEventListener('pointerup', endDrag);
        scene.addEventListener('pointercancel', endDrag);
        scene.addEventListener('lostpointercapture', endDrag);
        scene.addEventListener('dragstart', event => event.preventDefault());
        scene.addEventListener('keydown', event => {
            if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home'].includes(event.key)) return;
            event.preventDefault();
            endDrag();
            lookX = lookY = 0;
            if (event.key === 'ArrowLeft') yaw -= 30;
            if (event.key === 'ArrowRight') yaw += 30;
            if (event.key === 'ArrowUp') pitch = clamp(pitch + 10, -32, 28);
            if (event.key === 'ArrowDown') pitch = clamp(pitch - 10, -32, 28);
            if (event.key === 'Home') { yaw = -27; pitch = -7; }
            updateLabel();
            update();
        });
        button.addEventListener('click', () => {
            endDrag();
            lookX = lookY = 0;
            const destination = isBack ? -27 : 153;
            // Choose the nearest equivalent angle, even after several complete turns.
            yaw += ((destination - yaw + 540) % 360 + 360) % 360 - 180;
            pitch = -7;
            updateLabel();
            update();
        });

        const controller = {
            look(event) {
                if (!visible || pointer || !decorativeMotion() || !finePointer.matches || document.hidden) return;
                if (event.pointerType !== 'mouse' || event.buttons) { resetLook(); return; }
                const rect = scene.getBoundingClientRect();
                lookX = clamp((event.clientX - rect.left - rect.width / 2) / Math.max(rect.width, 1), -1, 1);
                lookY = clamp((event.clientY - rect.top - rect.height / 2) / Math.max(rect.height, 1), -1, 1);
                update();
            },
            rest(immediate = false) { endDrag(); resetLook(immediate); },
            setVisible(value) {
                visible = value;
                if (!value) { endDrag(); resetLook(true); }
            }
        };
        controllers.set(scene, controller);
        observer?.observe(scene);
    }

    addEventListener('pointermove', event => controllers.forEach(controller => controller.look(event)), {passive: true});
    const restAll = () => controllers.forEach(controller => controller.rest(true));
    root.addEventListener('pointerleave', restAll, {passive: true});
    addEventListener('blur', restAll);
    addEventListener('scroll', () => controllers.forEach(controller => controller.rest()), {passive: true});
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
