    function setupVisualLifecycle() {
        const root = document.documentElement;
        const ticker = byId('kinetic-ticker');
        let focused = typeof document.hasFocus === 'function' ? document.hasFocus() : true;
        const sync = () => root.classList.toggle('effects-suspended', document.hidden || !focused);
        addEventListener('blur', () => { focused = false; sync(); });
        addEventListener('focus', () => { focused = true; sync(); });
        document.addEventListener('visibilitychange', sync);
        sync();
        if (!ticker) return;
        if ('IntersectionObserver' in window) {
            const observer = new IntersectionObserver(entries => {
                for (const entry of entries) entry.target.classList.toggle('ticker-in-view', entry.isIntersecting);
            });
            observer.observe(ticker);
        } else ticker.classList.add('ticker-in-view');
    }

