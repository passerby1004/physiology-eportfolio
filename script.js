(() => {
  'use strict';
  const data = window.PORTFOLIO;
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const asset = file => '' + file;
  const details = [['Full name',data.student.fullName],['Student number',data.student.studentNumber],['Year level',data.student.year],['University',data.student.university],['Email address',data.student.email],['Date submitted',data.student.submitted]];
  document.getElementById('studentDetails').innerHTML = details.map(([k,v]) => '<div><dt>'+esc(k)+'</dt><dd>'+esc(v)+'</dd></div>').join('');
  if (data.student.photo) {
    const portrait = document.getElementById('portrait');
    portrait.innerHTML = '<img src="'+esc(data.student.photo)+'" alt="Professional photograph of '+esc(data.student.fullName)+'">';
    portrait.classList.add('with-photo');
  }
  const allImages = [];
  const galleryCard = (image,idx) => {
    allImages.push(image);
    return '<button type="button" class="photo-card reveal" data-media="'+esc(image.id)+'" style="--rotation:'+([-1.2,1.4,-.7,1.1][idx%4])+'deg" aria-label="Enlarge: '+esc(image.caption)+'"><span class="tape"></span><img loading="lazy" src="'+esc(asset(image.file))+'" alt="'+esc(image.caption)+'"><span class="photo-caption">'+esc(image.caption)+'<b aria-hidden="true">↗</b></span></button>';
  };
  const renderArtifact = artifact => {
    const galleries = artifact.galleries.map((gallery,idx)=>{
      const cards = gallery.images.map(galleryCard).join('');
      return '<div class="gallery-area"><div class="gallery-heading reveal"><h4>'+esc(gallery.heading)+'</h4><span class="handwriting">'+esc(gallery.note)+'</span></div><div class="gallery gallery-'+gallery.images.length+'">'+cards+'</div></div>';
    });
    const video = artifact.video ? '<div class="video-feature reveal"><div class="video-copy"><p class="eyebrow">CREATIVE PERFORMANCE</p><h4>'+esc(artifact.video.title)+'</h4><p>'+esc(artifact.video.caption)+'</p><span class="handwriting">Learning through storytelling.</span></div><div class="video-frame"><video controls playsinline preload="metadata" poster="'+esc(asset(artifact.video.poster))+'"><source src="'+esc(asset(artifact.video.file))+'" type="video/mp4">Your browser cannot play this video. <a href="'+esc(asset(artifact.video.file))+'">Open the video file</a>.</video></div></div>' : '';
    return '<article id="'+esc(artifact.id)+'" class="artifact artifact-'+esc(artifact.theme)+'"><div class="artifact-intro reveal"><div class="artifact-title"><span class="artifact-tag">LEARNING ARTIFACT '+esc(artifact.number)+' · '+esc(artifact.label)+'</span><h3>'+esc(artifact.title)+'</h3><p class="artifact-subtitle">'+esc(artifact.subtitle)+'</p></div><div class="description"><p>'+esc(artifact.description)+'</p><div class="topic-list">'+artifact.topics.map(t=>'<span>'+esc(t)+'</span>').join('')+'</div></div></div>'+galleries[0]+video+galleries.slice(1).join('')+'</article>';
  };
  document.getElementById('artifactContents').innerHTML = data.artifacts.map(renderArtifact).join('');
  const renderOutcome = o=>'<article class="outcome-item"><span class="outcome-id">'+esc(o.label)+'</span><div><h3>'+esc(o.title)+'</h3><p>'+esc(o.description)+'</p></div></article>';
  document.getElementById('chedOutcomes').innerHTML = data.ched.map(renderOutcome).join('');
  document.getElementById('discoverOutcomes').innerHTML = data.discover.map(renderOutcome).join('');
  document.getElementById('reflectionText').innerHTML = data.reflection.map(p=>'<p>'+esc(p)+'</p>').join('');
  const dialog = document.getElementById('lightbox'), photo = document.getElementById('lightboxImage');
  const caption = document.getElementById('lightboxCaption'), count = document.getElementById('lightboxCount');
  let active=0, opener=null;
  function show(index) {
    active=(index+allImages.length)%allImages.length;
    const image=allImages[active];
    photo.src=asset(image.file); photo.alt=image.caption; caption.textContent=image.caption;
    count.textContent=(active+1)+' / '+allImages.length;
  }
  document.querySelectorAll('[data-media]').forEach(button=>button.addEventListener('click',()=>{
    const idx=allImages.findIndex(im=>im.id===button.dataset.media);
    if(idx<0)return;
    opener=button; show(idx);
    if(!dialog.open)dialog.showModal();
    document.body.classList.add('modal-open'); document.getElementById('closeLightbox').focus();
  }));
  document.getElementById('closeLightbox').addEventListener('click',()=>dialog.close());
  document.getElementById('nextImage').addEventListener('click',()=>show(active+1));
  document.getElementById('prevImage').addEventListener('click',()=>show(active-1));
  dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
  dialog.addEventListener('keydown',e=>{if(e.key==='ArrowRight')show(active+1);if(e.key==='ArrowLeft')show(active-1);});
  dialog.addEventListener('close',()=>{document.body.classList.remove('modal-open');if(opener)opener.focus()});
  const menu=document.getElementById('menuToggle'), nav=document.getElementById('siteNav');
  function closeMenu(){menu.setAttribute('aria-expanded','false');nav.classList.remove('open')}
  menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))});
  nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
  document.addEventListener('keydown', e=>{if(e.key==='Escape')closeMenu()});
  const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(!reduce && 'IntersectionObserver' in window) {
    document.documentElement.classList.add('motion');
    const revealObserver=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');revealObserver.unobserve(e.target)}}),{threshold:.06});
    document.querySelectorAll('.reveal').forEach(el=>revealObserver.observe(el));
  }
  if('IntersectionObserver' in window) {
    const sections=[...nav.querySelectorAll('a')].map(a=>document.querySelector(a.getAttribute('href'))).filter(Boolean);
    const navObserver=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){nav.querySelectorAll('a').forEach(a=>{const active=a.hash==='#'+e.target.id;a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})}}),{rootMargin:'-22% 0px -58% 0px'});
    sections.forEach(s=>navObserver.observe(s));
  }
  const progress=document.getElementById('scrollProgress');
  let scheduled=false;
  const updateScroll=()=>{let max=document.documentElement.scrollHeight-window.innerHeight;progress.style.width=(max>0?Math.min(100,scrollY/max*100):0)+'%';scheduled=false;};
  window.addEventListener('scroll',()=>{if(!scheduled){scheduled=true;requestAnimationFrame(updateScroll)}},{passive:true});
  window.addEventListener('resize',updateScroll);updateScroll();
})();
