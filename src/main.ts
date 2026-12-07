/**
 * Small progressive enhancements for the site.
 * The page is fully readable without this script.
 */

const nav = document.querySelector<HTMLElement>('nav[aria-label="Main"]');
const links = nav ? Array.from(nav.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')) : [];

const sections = links.flatMap(link => {
    const id = link.hash.slice(1);
    const section = id ? document.getElementById(id) : null;
    return section ? [{ link, section }] : [];
});

function setCurrent(id: string): void {
    for (const { link, section } of sections) {
        if (section.id === id) {
            link.setAttribute('aria-current', 'true');
        } else {
            link.removeAttribute('aria-current');
        }
    }
}

function updateCurrent(): void {
    const marker = window.innerHeight * 0.35;
    let current = sections[0]?.section.id ?? '';

    for (const { section } of sections) {
        if (section.getBoundingClientRect().top <= marker) current = section.id;
    }

    setCurrent(current);
}

if (sections.length > 0) {
    let queued = false;

    const schedule = (): void => {
        if (queued) return;
        queued = true;
        requestAnimationFrame(() => {
            queued = false;
            updateCurrent();
        });
    };

    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    window.addEventListener('load', updateCurrent);
    updateCurrent();
}
