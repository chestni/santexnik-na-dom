export function mountGallery() {
  const reels = document.querySelector('#mv-reels')
  const photos = []
  for (const track of reels.querySelectorAll(':scope > div > div')) {
    // Each strip repeats once for seamless scrolling.
    const count = track.children.length / 2
    const start = photos.length
    Array.from(track.children).forEach((button, i) => {
      const index = start + i % count
      if (i < count) photos.push(button.querySelector('img').src)
      else {
        button.tabIndex = -1
        button.setAttribute('aria-hidden', 'true')
      }
      button.setAttribute('aria-label', 'Открыть фото ' + (index + 1))
      button.onclick = () => showPhoto(index)
    })
    new ResizeObserver(() => {
      track.style.animationDuration = track.offsetWidth / 76 + 's'
    }).observe(track)
  }
  const toggle=document.querySelector('#mv-pause')
  const toggleLabel=toggle.querySelector('.reel-control-label')
  const viewer=document.querySelector('#mv-viewer')
  const motion=matchMedia('(prefers-reduced-motion: reduce)')
  let paused=motion.matches, current=0, touchX
  function updateMotion(){
   reels.classList.toggle('manual',paused)
   reels.classList.toggle('still',paused||viewer.open)
   toggle.classList.toggle('is-paused',paused)
   toggleLabel.textContent=paused?'Запустить ленту':'Остановить ленту'
  }
  toggle.onclick=()=>{paused=!paused;updateMotion()}
  motion.addEventListener('change',()=>{paused=motion.matches;updateMotion()})
  function showPhoto(index){
   current=(index+photos.length)%photos.length
   document.querySelector('#mv-full').src=photos[current].replace('-thumb','')
   document.querySelector('#mv-count').textContent=(current+1)+' / '+photos.length
   if(!viewer.open)viewer.showModal()
   updateMotion()
  }
  viewer.onclose=updateMotion
  viewer.onclick=e=>{if(e.target===viewer)viewer.close()}
  document.querySelector('#mv-exitPhoto').onclick=()=>viewer.close()
  document.querySelector('#mv-prev').onclick=()=>showPhoto(current-1)
  document.querySelector('#mv-next').onclick=()=>showPhoto(current+1)
  viewer.onkeydown=e=>{
   if(e.key==='ArrowRight')showPhoto(current+1)
   if(e.key==='ArrowLeft')showPhoto(current-1)
  }
  viewer.ontouchstart=e=>touchX=e.touches[0].clientX
  viewer.ontouchend=e=>{
   const dx=touchX-e.changedTouches[0].clientX
   if(Math.abs(dx)>50)showPhoto(current+Math.sign(dx))
  }
  updateMotion()
}
