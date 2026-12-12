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
            button.addEventListener('click', () => {
                const back = !scene.classList.contains('is-back');
                scene.classList.toggle('is-back', back);
                button.setAttribute('aria-pressed', String(back));
                button.textContent = back ? 'Ver frente' : 'Ver capa';
                scene.setAttribute('aria-label', back
                    ? `Skin de ${owner} de espaldas, con la capa Menace aplicada en esta presentación`
                    : `Skin de ${owner} de frente, con la capa Menace en esta presentación`);
            });
        } catch {
            button.textContent = 'Vista no disponible';
            if (status) status.textContent = 'Puedes ver la skin en el perfil de NameMC.';
        }
    });
})();
