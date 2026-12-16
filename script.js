document.querySelectorAll('#year').forEach(el => el.textContent = new Date().getFullYear());
document.querySelectorAll('.filter').forEach(button => button.addEventListener('click', () => {
  const selected = button.dataset.filter;
  document.querySelectorAll('.filter').forEach(b => {b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button));});
  document.querySelectorAll('.reading-entry').forEach(entry => {entry.hidden = selected !== 'all' && entry.dataset.category !== selected;});
}));

// Render only page one of the presentation; no full-PDF viewer or page controls.
(async()=>{const covers=[...document.querySelectorAll('canvas[data-pdf-cover]')];if(!covers.length)return;try{const pdfjs=await import('https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/pdf.mjs');pdfjs.GlobalWorkerOptions.workerSrc='https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/pdf.worker.mjs';const documents=new Map();for(const canvas of covers){const url=canvas.dataset.pdfCover;const status=canvas.parentElement.querySelector('.cover-status');try{if(!documents.has(url))documents.set(url,pdfjs.getDocument(url).promise);const doc=await documents.get(url);const page=await doc.getPage(1);const natural=page.getViewport({scale:1});const viewport=page.getViewport({scale:Math.min(2,1400/natural.width)});canvas.width=Math.ceil(viewport.width);canvas.height=Math.ceil(viewport.height);await page.render({canvasContext:canvas.getContext('2d'),viewport}).promise;canvas.hidden=false;status.hidden=true;}catch(e){status.textContent='Cover artwork unavailable. The podcast is available on Spotify.';}}}catch(e){for(const canvas of covers)canvas.parentElement.querySelector('.cover-status').textContent='Cover artwork unavailable. The podcast is available on Spotify.';}})();
