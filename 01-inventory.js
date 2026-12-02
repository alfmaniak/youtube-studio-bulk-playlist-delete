(async () => {
  if (location.hostname !== 'studio.youtube.com' || !location.pathname.includes('/content/playlists')) throw Error('Open the YouTube Studio playlists page first.');
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const read = () => [...document.querySelectorAll('ytcp-playlist-row')].map(row => {
    const link = row.querySelector('a[href*="/playlist/"]');
    return {id: link ? new URL(link.href).pathname.split('/')[2] : null, title: row.innerText.replace(/\n/g, ' | ')};
  });
  const disabled = b => !b || b.disabled || b.hasAttribute('disabled') || b.getAttribute('aria-disabled') === 'true';
  const map = new Map();
  document.querySelector('#navigate-first')?.click();
  await sleep(2500);
  for (let page = 1; page <= 100; page++) {
    const rows = read();
    if (!rows.length || rows.some(r => !r.id || map.has(r.id)) || new Set(rows.map(r => r.id)).size !== rows.length) throw Error('Unexpected or repeated page; inventory not saved.');
    rows.forEach(r => map.set(r.id, r));
    console.log(`Page ${page}: ${map.size} playlists`);
    const next = document.querySelector('#navigate-after');
    if (disabled(next)) {
      if (!next) throw Error('Pagination control missing.');
      window.playlistInventory = [...map.values()];
      console.table(window.playlistInventory.map((r,i) => ({number:i+1,...r})));
      console.log('Total:', map.size, 'Compare with the Studio footer before proceeding.');
      return;
    }
    next.click();
    await sleep(2500);
  }
  throw Error('Page limit reached; inventory not saved.');
})();
