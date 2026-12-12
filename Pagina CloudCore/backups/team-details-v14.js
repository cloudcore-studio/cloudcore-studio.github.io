    function setupTeamDetails() {
        document.querySelectorAll('.team-details').forEach(details => {
            const summary = details.querySelector('summary');
            const panel = details.querySelector('.team-details-panel');
            const content = panel?.querySelector('.team-expertise');
            // Without Web Animations, keep the native disclosure and its keyboard behavior.
            if (!summary || !panel || !content || typeof panel.animate !== 'function') return;

            let expanded = details.open;
            let animation = null;
            let resizeFrame = 0;
            let contentWidth = 0;
            let contentHeight = 0;

            function renderState() {
                details.classList.toggle('is-expanded', expanded);
                summary.setAttribute('aria-expanded', String(expanded));
                panel.inert = !expanded;
                panel.setAttribute('aria-hidden', String(!expanded));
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
                // At completion the native state and the animated endpoint have equal heights.
                details.open = expanded;
                panel.style.removeProperty('height');
                panel.style.removeProperty('opacity');
                previous?.cancel();
                renderState();
            }

            function animateTo(next) {
                const startHeight = details.open ? panel.getBoundingClientRect().height : 0;
                const startOpacity = details.open ? Number.parseFloat(getComputedStyle(panel).opacity) : 0;
                // Freeze the painted state before cancelling; fast clicks reverse without snapping.
                panel.style.height = startHeight + 'px';
                panel.style.opacity = Number.isFinite(startOpacity) ? String(startOpacity) : '1';
                cancelAnimation();
                expanded = next;
                renderState();
                if (reducedMotion.matches) { finish(); return; }

                // The close animation also needs the native contents to remain rendered.
                details.open = true;
                const bounds = content.getBoundingClientRect();
                contentWidth = bounds.width;
                contentHeight = bounds.height;
                const endHeight = expanded ? contentHeight : 0;
                if (Math.abs(endHeight - startHeight) < .5) { finish(); return; }

                const distance = Math.min(1, Math.abs(endHeight - startHeight) / Math.max(contentHeight, 1));
                const duration = Math.max(120, Math.round(320 * distance));
                try {
                    const current = panel.animate([
                        {height: startHeight + 'px', opacity: Number.isFinite(startOpacity) ? startOpacity : 1},
                        {height: endHeight + 'px', opacity: expanded ? 1 : 0}
                    ], {duration, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'both'});
                    animation = current;
                    current.onfinish = () => { if (animation === current) finish(); };
                } catch {
                    // A browser that declines the effect still opens/closes the accessible content.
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

            summary.addEventListener('click', event => {
                if (event.defaultPrevented || event.button > 0) return;
                event.preventDefault();
                animateTo(!expanded);
            });
            // Preserve browser-driven opening (for example, Find in page) when no effect is active.
            details.addEventListener('toggle', () => {
                if (!animation && details.open !== expanded) {
                    expanded = details.open;
                    renderState();
                }
            });
            reducedMotion.addEventListener('change', () => {
                if (reducedMotion.matches && animation) finish();
            });
            addEventListener('resize', scheduleRetarget, {passive: true});
            if ('ResizeObserver' in window) {
                // Observe intrinsic content, never the panel whose height is being animated.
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
            details.classList.add('details-ready');
            renderState();
        });
    }
