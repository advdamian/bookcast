const btn = document.getElementById('mobile-menu-btn');
const menu = document.getElementById('mobile-menu');

if (btn && menu) {
    btn.addEventListener('click', () => {
        menu.classList.toggle('hidden');
    });
}

document.addEventListener('DOMContentLoaded', () => {
    // Enforce target=_blank security best practice on all pages.
    document.querySelectorAll('a[target="_blank"]').forEach((link) => {
        const rel = (link.getAttribute('rel') || '').toLowerCase();
        const tokens = new Set(rel.split(/\s+/).filter(Boolean));
        tokens.add('noopener');
        tokens.add('noreferrer');
        link.setAttribute('rel', Array.from(tokens).join(' '));
    });

    // Remove audio player cards if the referenced audio file is missing.
    document.querySelectorAll('audio').forEach(async (audio) => {
        const source = audio.querySelector('source');
        const playerCard = audio.closest('.mt-auto');

        if (!source || !playerCard) {
            return;
        }

        const src = source.getAttribute('src');
        if (!src) {
            playerCard.remove();
            return;
        }

        try {
            const headResponse = await fetch(src, { method: 'HEAD', cache: 'no-store' });
            if (!headResponse.ok) {
                playerCard.remove();
            }
        } catch (_err) {
            try {
                const getResponse = await fetch(src, { method: 'GET', cache: 'no-store' });
                if (!getResponse.ok) {
                    playerCard.remove();
                }
            } catch (_fallbackErr) {
                playerCard.remove();
            }
        }
    });
});