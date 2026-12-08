const topicDrawer = document.querySelector('.topic-drawer');
const pageOutline = document.querySelector('.page-outline');
for (const [panel, width] of [[topicDrawer, 700], [pageOutline, 1260]]) {
    if (!panel) continue;
    const compact = window.matchMedia(`(max-width: ${width}px)`);
    const updatePanel = () => { panel.open = !compact.matches; };
    compact.addEventListener('change', updatePanel);
    updatePanel();
}

const viewer = document.querySelector('#image-viewer');
const fullImage = document.querySelector('#image-full');
const original = document.querySelector('#image-original');
const caption = document.querySelector('#image-caption');
let sourceLink;

if (typeof viewer.showModal === 'function') {
    document.querySelector('article').addEventListener('click', event => {
        const link = event.target.closest('a.image-link');
        if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        const image = link.querySelector('img');
        event.preventDefault();
        sourceLink = link;
        fullImage.src = link.href;
        fullImage.alt = image.alt;
        caption.textContent = image.alt;
        caption.hidden = !image.alt;
        original.href = link.href;
        viewer.showModal();
    });
    viewer.addEventListener('click', event => {
        if (event.target === viewer) viewer.close();
    });
    viewer.addEventListener('close', () => {
        fullImage.removeAttribute('src');
        sourceLink?.focus();
    });
}

const modSearch = document.querySelector('#mod-search');
if (modSearch) {
    const cards = Array.from(document.querySelectorAll('[data-mod]'));
    const count = document.querySelector('#mod-count');
    modSearch.addEventListener('input', () => {
        const words = modSearch.value.toLowerCase().trim().split(/\s+/);
        let visible = 0;
        for (const card of cards) {
            const text = card.textContent.toLowerCase();
            card.hidden = !words.every(word => text.includes(word));
            if (!card.hidden) visible += 1;
        }
        count.textContent = visible === 1 ? '1 mod' : `${visible} mods`;
    });
}

document.querySelectorAll('[data-copy-code]').forEach(button => {
    button.addEventListener('click', async () => {
        const code = button.closest('.code-block').querySelector('code');
        try {
            await navigator.clipboard.writeText(code.textContent);
            button.textContent = 'Copied';
        } catch {
            const selection = window.getSelection();
            const range = document.createRange();
            range.selectNodeContents(code);
            selection.removeAllRanges();
            selection.addRange(range);
            button.textContent = 'Code selected';
        }
        window.setTimeout(() => { button.textContent = 'Copy'; }, 1500);
    });
});
