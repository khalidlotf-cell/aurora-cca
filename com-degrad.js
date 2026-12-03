// Mode COM-DEGRAD (tempête solaire M4). Retour à la normale : bouton, ?com=normal, ou retirer la classe .com-degrad sur <html>.
(function(){
  const KEY='cca-com';
  const q=new URLSearchParams(location.search).get('com');
  if(q==='normal'||q==='degrad') localStorage.setItem(KEY,q);
  const html=document.documentElement;
  const actif=()=>localStorage.getItem(KEY)!=='normal';
  if(actif()) html.classList.add('com-degrad');
  document.addEventListener('DOMContentLoaded',()=>{
    const b=document.createElement('div');b.className='cd-bandeau';b.setAttribute('role','status');
    b.innerHTML='<span class="cd-etat"><i></i>COM-DEGRAD</span><span class="cd-info"><span><span class="cd-bars" aria-hidden="true"><b></b><b></b><b></b><b></b></span>Tempête solaire <b>classe M4</b></span><span>Débit <b>10 %</b></span><span>Paquets perdus <b class="cd-pertes">38 %</b></span><span>Retour estimé <b>21h45 – 23h45</b> (Paris)</span></span><button type="button" class="cd-off">Afficher le site sans perturbations</button>';
    document.body.prepend(b);
    const r=document.createElement('button');r.type='button';r.className='cd-retour';r.textContent='Réactiver le mode tempête';document.body.append(r);
    b.querySelector('.cd-off').onclick=()=>{localStorage.setItem(KEY,'normal');html.classList.remove('com-degrad');stop()};
    r.onclick=()=>{localStorage.setItem(KEY,'degrad');html.classList.add('com-degrad');start()};
    document.querySelectorAll('h1,h2').forEach(h=>h.setAttribute('data-cd',h.textContent));
    new MutationObserver(()=>document.querySelectorAll('h1,h2').forEach(h=>{if(h.getAttribute('data-cd')!==h.textContent)h.setAttribute('data-cd',h.textContent)})).observe(document.body,{childList:true,subtree:true});
    const calme=matchMedia('(prefers-reduced-motion: reduce)').matches;
    const G='▒░▓█#%&/\\';let t1=null,t2=null;
    function corrompre(){
      const els=[...document.querySelectorAll('main p, main h2, .intro p, .meta, dd')].filter(e=>e.offsetParent&&e.children.length===0&&e.textContent.length>12);
      if(!els.length)return;const e=els[Math.floor(Math.random()*els.length)];const o=e.textContent;
      const a=o.split('');const n=Math.max(2,Math.floor(o.length*.08));
      for(let i=0;i<n;i++){const k=Math.floor(Math.random()*a.length);if(a[k]!==' ')a[k]=G[Math.floor(Math.random()*G.length)]}
      e.textContent=a.join('');e.classList.add('cd-corrompu');
      setTimeout(()=>{e.textContent=o;e.classList.remove('cd-corrompu')},260);
    }
    function pertes(){const p=b.querySelector('.cd-pertes');if(p)p.textContent=(30+Math.floor(Math.random()*18))+' %'}
    function start(){if(calme||t1)return;t1=setInterval(corrompre,1400);t2=setInterval(pertes,2200)}
    function stop(){clearInterval(t1);clearInterval(t2);t1=t2=null}
    if(actif())start();
  });
})();
