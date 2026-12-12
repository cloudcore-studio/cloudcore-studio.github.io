    // All disclosures share the same timing, interruption handling and responsive sizing.
    function createDisclosure({control, panel, content, initiallyOpen, isRendered, setRendered, render, onSettled = () => {}}) {
        let expanded = initiallyOpen;
        let animation = null;
        let resizeFrame = 0;
        let contentWidth = 0;
        let contentHeight = 0;

        function renderState() {
            control.setAttribute('aria-expanded', String(expanded));
            panel.inert = !expanded;
            panel.setAttribute('aria-hidden', String(!expanded));
            render(expanded);
        }

        function cancelAnimation() {
            if (!animation) return;
            const previous = animation;
            animation = null;
            previous.onfinish = null;
            previous.cancel();
        }

        function finish() {
            const previous = animation;
            animation = null;
            if (resizeFrame) cancelAnimationFrame(resizeFrame);
            resizeFrame = 0;
            if (previous) previous.onfinish = null;
            setRendered(expanded);
            panel.style.removeProperty('height');
            panel.style.removeProperty('opacity');
            previous?.cancel();
            renderState();
            onSettled();
        }

        function animateTo(next) {
            const rendered = isRendered();
            const startHeight = rendered ? panel.getBoundingClientRect().height : 0;
            const startOpacity = rendered ? Number.parseFloat(getComputedStyle(panel).opacity) : 0;
            // Read the painted frame before cancelling, so reversals never jump to an endpoint.
            panel.style.height = startHeight + 'px';
            panel.style.opacity = Number.isFinite(startOpacity) ? String(startOpacity) : '1';
            cancelAnimation();
            expanded = next;
            renderState();
            if (reducedMotion.matches || document.hidden || typeof panel.animate !== 'function') {
                finish();
                return;
            }
            setRendered(true);
            const bounds = content.getBoundingClientRect();
            contentWidth = bounds.width;
            contentHeight = bounds.height;
            const endHeight = expanded ? contentHeight : 0;
            if (Math.abs(endHeight - startHeight) < .5) { finish(); return; }
            const distance = Math.min(1, Math.abs(endHeight - startHeight) / Math.max(contentHeight, 1));
            try {
                const current = panel.animate([
                    {height: startHeight + 'px', opacity: Number.isFinite(startOpacity) ? startOpacity : 1},
                    {height: endHeight + 'px', opacity: expanded ? 1 : 0}
                ], {duration: Math.max(120, Math.round(320 * distance)), easing: 'cubic-bezier(.16,1,.3,1)', fill: 'both'});
                animation = current;
                current.onfinish = () => { if (animation === current) finish(); };
            } catch {
                finish();
            }
        }

        function scheduleRetarget() {
            if (!animation || resizeFrame) return;
            resizeFrame = requestAnimationFrame(() => {
                resizeFrame = 0;
                if (animation) animateTo(expanded);
            });
        }
        reducedMotion.addEventListener('change', () => {
            if (reducedMotion.matches && animation) finish();
        });
        addEventListener('resize', scheduleRetarget, {passive: true});
        if ('ResizeObserver' in window) {
            // Observe only intrinsic content, never the changing height of the outer panel.
            const observer = new ResizeObserver(entries => {
                const bounds = entries[0]?.contentRect;
                if (!bounds) return;
                const changed = Math.abs(bounds.width - contentWidth) > .5 ||
                    Math.abs(bounds.height - contentHeight) > .5;
                contentWidth = bounds.width;
                contentHeight = bounds.height;
                if (changed) scheduleRetarget();
            });
            observer.observe(content);
        }
        document.fonts?.ready.then(scheduleRetarget);
        document.fonts?.addEventListener('loadingdone', scheduleRetarget);
        document.addEventListener('visibilitychange', () => {
            if (document.hidden && animation) finish();
        });
        setRendered(expanded);
        renderState();
        return {
            get open() { return expanded; },
            get animating() { return Boolean(animation); },
            setOpen(next) { if (next !== expanded) animateTo(next); },
            syncNative(next) {
                if (!animation && next !== expanded) { expanded = next; renderState(); }
            }
        };
    }

    function setupServices() {
        const entries = [...document.querySelectorAll('.service-toggle')].map(button => ({
            button,
            panel: byId(button.getAttribute('aria-controls')),
            row: button.closest('.service-row')
        }));
        if (!entries.length || entries.some(entry => !entry.panel || !entry.row || !entry.panel.querySelector('.service-panel-inner'))) return;
        let foundOpen = false;
        let selected = null;
        let changing = false;

        function keepControlVisible() {
            if (changing || !selected || entries.some(entry => entry.controller?.animating)) return;
            const button = selected.button;
            selected = null;
            if (document.activeElement !== button) return;
            const rect = button.getBoundingClientRect();
            if (rect.top < 16 || rect.bottom > innerHeight - 16) {
                button.scrollIntoView({block: 'nearest', behavior: reducedMotion.matches ? 'auto' : 'smooth'});
            }
        }
        entries.forEach(entry => {
            const open = !foundOpen && entry.button.getAttribute('aria-expanded') === 'true';
            foundOpen = foundOpen || open;
            const indicator = entry.button.querySelector('.service-indicator');
            entry.controller = createDisclosure({
                control: entry.button, panel: entry.panel,
                content: entry.panel.querySelector('.service-panel-inner'),
                initiallyOpen: open,
                isRendered: () => !entry.panel.hidden,
                setRendered: value => { entry.panel.hidden = !value; },
                render: value => {
                    entry.row.classList.toggle('is-open', value);
                    if (indicator) indicator.textContent = value ? '^' : '+';
                },
                onSettled: keepControlVisible
            });
            entry.button.addEventListener('click', () => {
                const opening = !entry.controller.open;
                selected = entry;
                changing = true;
                entries.forEach(other => other.controller.setOpen(other === entry && opening));
                changing = false;
                keepControlVisible();
            });
        });
        // Never pull the viewport back after the visitor starts scrolling or navigating.
        ['wheel', 'touchstart', 'keydown'].forEach(type => addEventListener(type, () => { selected = null; }, {passive: true}));
        document.documentElement.classList.add('js');
    }

    function setupNativeDetails() {
        document.querySelectorAll('.team-details, .faq-list details').forEach(details => {
            const summary = details.querySelector('summary');
            const panel = details.querySelector('.team-details-panel, .faq-panel');
            const content = panel?.firstElementChild;
            // Unsupported browsers retain the native disclosure, including keyboard support.
            if (!summary || !panel || !content || typeof panel.animate !== 'function') return;
            const controller = createDisclosure({
                control: summary, panel, content, initiallyOpen: details.open,
                isRendered: () => details.open,
                setRendered: value => { details.open = value; },
                render: value => { details.classList.toggle('is-expanded', value); }
            });
            summary.addEventListener('click', event => {
                if (event.defaultPrevented || event.button > 0) return;
                event.preventDefault();
                controller.setOpen(!controller.open);
            });
            details.addEventListener('toggle', () => controller.syncNative(details.open));
            details.classList.add('details-ready');
        });
    }
