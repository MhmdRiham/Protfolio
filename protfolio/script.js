
(function () {
    var t; try { t = localStorage.getItem('theme') } catch (e) { }
    if (!t) t = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', t); document.documentElement.setAttribute('data-bs-theme', t);
})();

(function () {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Hero name: letters rise in one by one
    const h1 = document.getElementById('name');
    [...'Riham'].forEach((c, i) => {
        const w = document.createElement('span'); w.className = 'wrap'; w.setAttribute('aria-hidden', 'true');
        const s = document.createElement('span'); s.className = 'ch'; s.textContent = c; s.style.animationDelay = (0.1 + i * 0.09) + 's';
        w.appendChild(s); h1.appendChild(w);
    });

    // Dark / light toggle
    const root = document.documentElement, tbtn = document.getElementById('themeBtn');
    const applyTheme = t => {
        root.setAttribute('data-theme', t); root.setAttribute('data-bs-theme', t);
        tbtn.setAttribute('aria-pressed', t === 'dark');
        tbtn.setAttribute('aria-label', t === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
    };
    applyTheme(root.getAttribute('data-theme') || 'light');
    tbtn.addEventListener('click', () => {
        const t = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        applyTheme(t); try { localStorage.setItem('theme', t) } catch (e) { }
    });

    document.getElementById('yr').textContent = new Date().getFullYear();

    // Scroll reveal + skill bars + counters
    const countUp = el => {
        const end = +el.dataset.count, suf = el.dataset.suffix || '', t0 = performance.now(), dur = 1600;
        const tick = t => { const p = Math.min((t - t0) / dur, 1); el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))) + suf; if (p < 1) requestAnimationFrame(tick) };
        requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(entries => {
        entries.forEach(e => {
            if (!e.isIntersecting) return;
            const el = e.target; el.classList.add('in');
            el.querySelectorAll('.bar i').forEach(b => b.style.width = b.dataset.w + '%');
            el.querySelectorAll('[data-count]').forEach(countUp);
            io.unobserve(el);
        });
    }, { threshold: .18 });
    document.querySelectorAll('[data-reveal]').forEach(el => io.observe(el));

    // Scroll-linked effects
    const nav = document.querySelector('.navbar'), bar = document.getElementById('progress');
    const marq = document.getElementById('marquee'), orbs = document.querySelectorAll('.orb');
    let ticking = false;
    const update = () => {
        const y = window.scrollY, max = document.documentElement.scrollHeight - innerHeight;
        bar.style.width = (y / max * 99.9) + '%';
        nav.classList.toggle('scrolled', y > 40);
        if (!reduce) {
            marq.style.transform = 'translateX(' + (-y * 0.35) + 'px)';
            orbs.forEach(o => o.style.transform = 'translateY(' + (y * o.dataset.speed) + 'px)');
        }
        ticking = false;
    };
    addEventListener('scroll', () => { if (!ticking) { requestAnimationFrame(update); ticking = true } }, { passive: true });
    update();

    // Close mobile menu after tapping a link
    document.querySelectorAll('.nav-link, .navbar .btn').forEach(a => a.addEventListener('click', () => {
        const m = document.getElementById('menu');
        if (m.classList.contains('show')) bootstrap.Collapse.getOrCreateInstance(m).hide();
    }));
})();