(async () => {
  if(location.hostname !== 'studio.youtube.com' || !location.pathname.includes('/content/playlists')) throw Error('Open Studio playlists.');
  if(window.playlistCleanerRunning) throw Error('Already running.');
  const plan=JSON.parse(localStorage.getItem('playlistCleanerPlan') || 'null');
  if(!plan || plan.channel !== location.pathname.split('/content/')[0]) throw Error('Missing plan or wrong channel.');
  const targets=new Set(plan.targets.map(r=>r.id)), keep=new Set(plan.protectedRows.map(r=>r.id));
  if(!targets.size || [...targets].some(id=>!id || keep.has(id))) throw Error('Invalid plan.');
  const raw=prompt('Maximum deletions this run? Start with 3.');
  if(raw===null || !/^\d+$/.test(raw.trim())) return;
  const limit=Number(raw);
  if(!Number.isSafeInteger(limit) || limit<1 || limit>targets.size) throw Error('Invalid limit.');
  if(prompt(`Deletion is permanent. Type DELETE ${limit} to proceed.`)!==`DELETE ${limit}`) return;
  const sleep=ms=>new Promise(r=>setTimeout(r,ms));
  const visible=e=>e.getClientRects().length>0 && getComputedStyle(e).visibility!=='hidden';
  const rows=()=>[...document.querySelectorAll('ytcp-playlist-row')].map(row=>({row,id:row.querySelector('a[href*="/playlist/"]')?.href ? new URL(row.querySelector('a[href*="/playlist/"]').href).pathname.split('/')[2] : null}));
  const one=(sel,test=()=>true)=>{const a=[...document.querySelectorAll(sel)].filter(e=>visible(e)&&test(e));if(a.length!==1)throw Error('Missing or ambiguous control: '+sel);return a[0];};
  window.playlistCleanerRunning=true; window.stopPlaylistCleaner=false;
  let done=0;
  try {
    document.querySelector('#navigate-first')?.click(); await sleep(2500);
    while(done<limit && !window.stopPlaylistCleaner){
      const current=rows();
      if(!current.length || current.some(r=>!r.id)) throw Error('Unexpected rows.');
      const target=current.find(r=>targets.has(r.id)&&!keep.has(r.id));
      if(!target){console.log('No approved targets on this page. Re-inventory to check other pages.');break;}
      if(current.filter(r=>r.id===target.id).length!==1) throw Error('Ambiguous playlist ID.');
      console.log('Deleting:',target.id,target.row.innerText);
      const menu=[...target.row.querySelectorAll('[aria-label="Opções"], [aria-label="Options"]')].filter(visible);
      if(menu.length!==1) throw Error('Options button missing or ambiguous.');
      menu[0].click(); await sleep(700);
      if(window.stopPlaylistCleaner) break;
      one('tp-yt-paper-item#text-item-3',e=>/^(Eliminar|Delete)$/.test(e.innerText.trim())).click(); await sleep(700);
      if(window.stopPlaylistCleaner) break;
      one('button[aria-label="Eliminar"],button[aria-label="Delete"]',e=>/^(Eliminar|Delete)$/.test(e.innerText.trim())).click();
      await sleep(2500);
      const after=rows();
      if(!after.length || after.some(r=>r.id===target.id) || !current.filter(r=>keep.has(r.id)).every(r=>after.some(a=>a.id===r.id))) throw Error('Unexpected table update; verify manually.');
      targets.delete(target.id); done++; console.log('Removed from table this run:',done);
    }
  } finally {window.playlistCleanerRunning=false;console.log('Run ended. Count removed from table:',done,'Verify with a fresh inventory.');}
})();
