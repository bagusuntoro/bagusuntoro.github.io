'use strict';

// Theme preference is optional: the page remains usable when storage is blocked.
const themeButton = document.querySelector('#darkModeToggle');
let savedTheme;
try { savedTheme = localStorage.getItem('darkMode'); } catch {}
const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
function applyTheme(dark) {
    document.body.classList.toggle('dark-mode', dark);
    themeButton.setAttribute('aria-pressed', String(dark));
    themeButton.setAttribute('aria-label', dark ? 'Aktifkan tema terang' : 'Aktifkan tema gelap');
    themeButton.querySelector('i').className = dark ? 'fas fa-sun' : 'fas fa-moon';
}
applyTheme(savedTheme ? savedTheme === 'enabled' : systemTheme.matches);
themeButton.addEventListener('click', () => {
    const dark = !document.body.classList.contains('dark-mode');
    savedTheme = dark ? 'enabled' : 'disabled';
    applyTheme(dark);
    try { localStorage.setItem('darkMode', savedTheme); } catch {}
});
systemTheme.addEventListener('change', event => {
    if (!savedTheme) applyTheme(event.matches);
});

// One scroll listener for navigation state and the return-to-top control.
const sections = [...document.querySelectorAll('main section[id]')];
const navLinks = [...document.querySelectorAll('.nav-link[href^="#"]')];
const backToTop = document.querySelector('#backToTop');
let scheduled = false;
function updateNavigation() {
    const current = sections.filter(section => section.getBoundingClientRect().top <= 180).at(-1);
    navLinks.forEach(link => {
        const active = link.hash === `#${current?.id}`;
        link.classList.toggle('active', active);
        if (active) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
    });
    backToTop.classList.toggle('active', window.scrollY > 500);
    const scrollRange = document.documentElement.scrollHeight - window.innerHeight;
    document.querySelector('.reading-progress span').style.transform = `scaleX(${scrollRange > 0 ? Math.min(1, window.scrollY / scrollRange) : 0})`;
    scheduled = false;
}
window.addEventListener('scroll', () => {
    if (!scheduled) {
        scheduled = true;
        requestAnimationFrame(updateNavigation);
    }
}, { passive: true });
updateNavigation();
backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
});

// Use native anchors; only dismiss the mobile menu after selecting a destination.
navLinks.forEach(link => link.addEventListener('click', () => {
    const menu = document.querySelector('#navbarNav');
    if (window.bootstrap && menu.classList.contains('show')) {
        bootstrap.Collapse.getOrCreateInstance(menu).hide();
    }
}));

// Attempt audible autoplay; browsers may require an intentional user gesture.
const music = document.querySelector('#musik');
const musicButton = document.querySelector('#musicToggle');
let musicPausedByUser = false;
function updateMusicButton() {
    const playing = !music.paused;
    musicButton.setAttribute('aria-pressed', String(playing));
    musicButton.setAttribute('aria-label', playing ? 'Jeda musik' : 'Putar musik');
    musicButton.querySelector('i').className = playing ? 'fas fa-pause' : 'fas fa-play';
    musicButton.querySelector('span').textContent = playing ? 'Jeda musik' : 'Putar musik';
}
function attemptAutoplay() {
    if (!musicPausedByUser && music.paused) {
        music.play().catch(updateMusicButton);
    }
}
music.addEventListener('play', updateMusicButton);
music.addEventListener('pause', updateMusicButton);
musicButton.addEventListener('click', event => {
    event.stopPropagation();
    if (music.paused) {
        musicPausedByUser = false;
        music.play().catch(updateMusicButton);
    } else {
        musicPausedByUser = true;
        music.pause();
    }
});
document.addEventListener('click', attemptAutoplay);
document.addEventListener('keydown', event => {
    if (!['Tab', 'Shift', 'Control', 'Alt', 'Meta'].includes(event.key) && event.target !== musicButton) {
        attemptAutoplay();
    }
});
attemptAutoplay();
updateMusicButton();

// Filter documented activities by organizer or in-person format.
const seminarFilters = [...document.querySelectorAll('.seminar-filter')];
const seminarColumns = [...document.querySelectorAll('.seminar-column')];
const seminarCount = document.querySelector('.seminar-count');
seminarCount.textContent = `${seminarColumns.length} kegiatan`;
document.querySelector('.portfolio-index a[href="#papers-seminars"] strong').textContent = String(seminarColumns.length).padStart(2, '0');
seminarFilters.forEach(button => button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    let visibleCount = 0;
    seminarColumns.forEach(column => {
        const visible = filter === 'all' || column.dataset.organizer === filter || column.dataset.mode === filter;
        column.hidden = !visible;
        if (visible) visibleCount++;
    });
    seminarFilters.forEach(option => {
        const selected = option === button;
        option.classList.toggle('active', selected);
        option.setAttribute('aria-pressed', String(selected));
    });
    seminarCount.textContent = `${visibleCount} kegiatan`;
}));

// Motion is progressive enhancement; hidden content is never a prerequisite.
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const revealObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
        });
    }, { threshold: 0.08 });
    document.querySelectorAll('.section-heading, .about-copy, .project-column, .skill-card').forEach(element => {
        // Content already in view needs no entrance transition.
        if (element.getBoundingClientRect().top < window.innerHeight) return;
        element.classList.add('reveal-ready');
        revealObserver.observe(element);
    });
}

const copyEmail = document.querySelector('.copy-email');
copyEmail.addEventListener('click', async () => {
    const feedback = document.querySelector('.copy-feedback');
    try {
        await navigator.clipboard.writeText(copyEmail.dataset.email);
        feedback.textContent = 'Email tersalin';
    } catch {
        feedback.textContent = copyEmail.dataset.email;
    }
});
