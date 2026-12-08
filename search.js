const search = document.querySelector('#search');
const results = document.querySelector('#results');

search.addEventListener('input', () => {
    const query = search.value.toLowerCase().trim();
    results.replaceChildren();
    results.hidden = query.length < 2;
    if (results.hidden) return;

    const words = query.split(/\s+/);
    const matches = WIKI_PAGES.filter(({title, text}) => {
        const haystack = `${title} ${text}`.toLowerCase();
        return words.every(word => haystack.includes(word));
    }).sort((a, b) => Number(b.title.toLowerCase().includes(query)) - Number(a.title.toLowerCase().includes(query)));
    for (const page of matches.slice(0, 12)) {
        const link = document.createElement('a');
        link.href = page.file;
        link.textContent = page.title;
        results.append(link);
    }
    if (!matches.length) {
        const message = document.createElement('p');
        message.textContent = 'No matching pages';
        results.append(message);
    }
});

search.addEventListener('keydown', event => {
    if (event.key === 'Escape') results.hidden = true;
    if (event.key === 'Enter' && !results.hidden) results.querySelector('a')?.click();
});

document.addEventListener('click', event => {
    if (!event.target.closest('.search')) results.hidden = true;
});
