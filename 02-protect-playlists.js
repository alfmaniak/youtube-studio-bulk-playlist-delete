(() => {
  const rows = window.playlistInventory;
  if (!Array.isArray(rows) || !rows.length || new Set(rows.map(r=>r.id)).size !== rows.length) throw Error('Run inventory first.');
  console.table(rows.map((r,i)=>({number:i+1,...r})));
  const input = prompt('Enter the numbers of ONLY the unwanted playlists, separated by commas. Ranges such as 1-20 are supported. All others will be protected.');
  if (!input || !input.trim()) return;
  const selected = new Set();
  for (const token of input.split(',')) {
    const match = token.trim().match(/^(\d+)(?:\s*-\s*(\d+))?$/);
    if (!match) throw Error('Invalid selection.');
    const a=Number(match[1]), b=Number(match[2] || match[1]);
    if (a<1 || b<a || b>rows.length) throw Error('Selection outside inventory.');
    for(let i=a;i<=b;i++) selected.add(i-1);
  }
  const targets=rows.filter((_,i)=>selected.has(i));
  const protectedRows=rows.filter((_,i)=>!selected.has(i));
  console.log('TO DELETE:'); console.table(targets);
  console.log('TO KEEP:'); console.table(protectedRows);
  if (prompt(`Review both tables. Type SAVE ${targets.length} to approve the deletion list (nothing is deleted yet).`) !== `SAVE ${targets.length}`) return;
  localStorage.setItem('playlistCleanerPlan', JSON.stringify({channel:location.pathname.split('/content/')[0], targets, protectedRows}));
  console.log('Plan saved locally.');
})();
