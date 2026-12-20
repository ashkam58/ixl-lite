// assets/global-nav.js (fallback pager)
(function(){
  // Skip if new nav already ran
  if(document.body && document.body.getAttribute('data-nav-ready')==='1') return;
  // Inside the LearnFun app library, which has its own Previous and Next
  if(window.self !== window.top) return;

  const scriptEl = document.currentScript || (document.scripts && document.scripts[document.scripts.length-1]);
  const scriptSrc = (scriptEl && scriptEl.src) ? scriptEl.src.replace(/\\/g, '/') : '';
  const assetsBase = scriptSrc.replace(/\/assets\/global-nav\.js$/, '/assets/');
  const root = assetsBase.replace(/\/assets\/$/, '/');
  const manifestUrl = root + 'manifest.json';

  function pageSlug(){
    const parts = location.pathname.replace(/\\/g,'/').split('/').filter(Boolean);
    const i = parts.indexOf('chapters');
    if(i === -1) return null;
    return parts.slice(i+1).join('/').replace(/\.html$/,'');
  }

  function injectHeaderPager(prevUrl, nextUrl){
    if(!prevUrl && !nextUrl) return;
    let pager = document.querySelector('.pager');
    if(!pager){ pager = document.createElement('div'); pager.className='pager'; document.body[innerWidth < 700 ? 'append' : 'prepend'](pager);
      // Pages without the shared stylesheet, and pages that centre their body, still get a tidy bar
      pager.style.cssText = (innerWidth < 700 ? 'margin:16px auto;justify-content:center;' : 'position:fixed;left:8px;bottom:8px;z-index:50;') + 'display:flex;gap:8px;padding:0;font:600 14px system-ui,sans-serif'; }
    const mk = (lbl, href, cls)=>{ const el = document.createElement(href?'a':'span'); el.className=cls; el.textContent=lbl; if(href) el.href=href; el.style.cssText='padding:8px 14px;border-radius:10px;border:1px solid #cbd5e1;background:#fff;color:#0f172a;text-decoration:none;min-width:0;width:auto;opacity:'+(href?1:.5); return el; };
    pager.innerHTML='';
    pager.appendChild(mk('Prev', prevUrl, 'prev'));
    pager.appendChild(mk('Next', nextUrl, 'next'));
  }

  fetch(manifestUrl, {cache:'no-cache'})
    .then(r=>r.json())
    .then(manifest=>{
      const slug = pageSlug();
      if(!slug) return; // index: no pager
      let idx = manifest.findIndex(m=> m.slug===slug);
      if(idx === -1){ const li = manifest.findIndex(m=> m.slug && m.slug.toLowerCase()===slug.toLowerCase()); if(li!==-1) idx = li; }
      const prev = idx>0 ? manifest[idx-1] : null;
      const next = (idx!==-1 && idx<manifest.length-1) ? manifest[idx+1] : null;
      const prevUrl = prev ? (root + 'chapters/' + prev.slug + '.html') : null;
      const nextUrl = next ? (root + 'chapters/' + next.slug + '.html') : null;
      injectHeaderPager(prevUrl, nextUrl);
    })
    .catch(()=>{/*silent*/});
})();

