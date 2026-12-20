const photos=[
  "/images/mastervody/works/sinks/sink-04-thumb.webp",
  "/images/mastervody/works/dishwashers-repair/dishwasher-07-thumb.webp",
  "/images/mastervody/works/baths/bath-05-thumb.webp",
  "/images/mastervody/works/leaks/leaks-03-thumb.webp",
  "/images/mastervody/works/showers/shower-01-thumb.webp",
  "/images/mastervody/works/water-heater-repair/water-heater-repair-01-thumb.webp",
  "/images/mastervody/works/toilets/toilet-08-thumb.webp",
  "/images/mastervody/works/work-04-thumb.webp",
  "/images/mastervody/works/pipes/pipes-02-thumb.webp",
  "/images/mastervody/works/toilets/toilet-03-thumb.webp",
  "/images/mastervody/works/kitchen-sink/kitchen-sink-06-thumb.webp",
  "/images/mastervody/works/washers/washer-03-thumb.webp",
  "/images/mastervody/works/dishwashers/dishwasher-05-thumb.webp",
  "/images/mastervody/works/shower-rack/shower-rack-07-thumb.webp",
  "/images/mastervody/works/work-09-thumb.webp",
  "/images/mastervody/works/leak-protection/leak-protection-04-thumb.webp",
  "/images/mastervody/works/shower-rack/shower-rack-06-thumb.webp",
  "/images/mastervody/works/mixers/mixer-02-thumb.webp",
  "/images/mastervody/works/heated-floor/heated-floor-04-thumb.webp",
  "/images/mastervody/works/water-heater-install/water-heater-install-05-thumb.webp",
  "/images/mastervody/works/kitchen-sink/kitchen-sink-04-thumb.webp",
  "/images/mastervody/works/dishwashers/dishwasher-06-thumb.webp",
  "/images/mastervody/works/radiators/radiator-06-thumb.webp",
  "/images/mastervody/works/dishwashers-repair/dishwasher-04-thumb.webp",
  "/images/mastervody/works/washers/washer-08-thumb.webp",
  "/images/mastervody/works/water-meters/water-meters-07-thumb.webp",
  "/images/mastervody/works/work-08-thumb.webp",
  "/images/mastervody/works/heated-floor/heated-floor-06-thumb.webp",
  "/images/mastervody/works/dishwashers-repair/dishwasher-06-thumb.webp",
  "/images/mastervody/works/leaks/leaks-04-thumb.webp",
  "/images/mastervody/works/toilets/toilet-07-thumb.webp",
  "/images/mastervody/works/washers-repair/washer-03-thumb.webp",
  "/images/mastervody/works/shower-rack/shower-rack-02-thumb.webp",
  "/images/mastervody/works/mixers/mixer-03-thumb.webp",
  "/images/mastervody/works/water-heater-install/water-heater-install-06-thumb.webp",
  "/images/mastervody/works/mixers/mixer-01-thumb.webp",
  "/images/mastervody/works/water-heater-repair/water-heater-repair-05-thumb.webp",
  "/images/mastervody/works/water-meters/water-meters-06-thumb.webp",
  "/images/mastervody/works/showers/shower-05-thumb.webp",
  "/images/mastervody/works/water-heater-install/water-heater-install-07-thumb.webp",
  "/images/mastervody/works/showers/shower-07-thumb.webp",
  "/images/mastervody/works/hygienic-shower/hygienic-shower-05-thumb.webp",
  "/images/mastervody/works/radiators/radiator-02-thumb.webp",
  "/images/mastervody/works/heated-floor/heated-floor-01-thumb.webp",
  "/images/mastervody/works/leak-protection/leak-protection-06-thumb.webp",
  "/images/mastervody/works/washers-repair/washer-02-thumb.webp",
  "/images/mastervody/works/sinks/sink-01-thumb.webp",
  "/images/mastervody/works/washers-repair/washer-07-thumb.webp",
  "/images/mastervody/works/pipes/pipes-05-thumb.webp",
  "/images/mastervody/works/leak-protection/leak-protection-07-thumb.webp",
  "/images/mastervody/works/baths/bath-01-thumb.webp",
  "/images/mastervody/works/water-meters/water-meters-01-thumb.webp",
  "/images/mastervody/works/radiators/radiator-05-thumb.webp",
  "/images/mastervody/works/sinks/sink-05-thumb.webp",
  "/images/mastervody/works/washers/washer-07-thumb.webp",
  "/images/mastervody/works/leaks/leaks-06-thumb.webp",
  "/images/mastervody/works/hygienic-shower/hygienic-shower-03-thumb.webp",
  "/images/mastervody/works/dishwashers/dishwasher-02-thumb.webp",
  "/images/mastervody/works/pipes/pipes-01-thumb.webp",
  "/images/mastervody/works/baths/bath-08-thumb.webp",
  "/images/mastervody/works/hygienic-shower/hygienic-shower-02-thumb.webp",
  "/images/mastervody/works/water-heater-repair/water-heater-repair-04-thumb.webp",
  "/images/mastervody/works/kitchen-sink/kitchen-sink-02-thumb.webp"
]
export function mountGallery() {
  const works = document.querySelector("#works");
  if (!works) return;
  works.insertAdjacentHTML("beforeend", `<div class="mv-gallery">
<h2>Фото моих работ</h2>
<p>От замены смесителя до разводки труб и монтажа отопления</p>
<div id="mv-reels"></div>
<button id="mv-pause" type="button" aria-controls="mv-reels"><span class="reel-control-icon" aria-hidden="true"></span><span class="reel-control-label">Остановить ленту</span></button>

<dialog id="mv-viewer" aria-label="Фото выполненных работ">
<button id="mv-exitPhoto" aria-label="Закрыть">×</button>
<button id="mv-prev" aria-label="Предыдущее фото">‹</button>
<img id="mv-full" alt="Выполненная работа">
<button id="mv-next" aria-label="Следующее фото">›</button>
<output id="mv-count"></output></dialog>
</div>`);
  ﻿const reels=document.querySelector('#mv-reels')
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
  for(const [start,end] of [[0,32],[32,63]]){
   const row=document.createElement('div'),track=document.createElement('div')
   row.append(track)
   reels.append(row)
   for(let copy=0;copy<2;copy++){
   for(let i=start;i<end;i++){
   const btn=document.createElement('button')
   btn.type='button'
   btn.setAttribute('aria-label','Открыть фото '+(i+1))
   btn.innerHTML='<img alt="" loading="lazy" src="'+photos[i]+'">'
   if(copy){btn.tabIndex=-1;btn.setAttribute('aria-hidden','true')}
   btn.onclick=()=>showPhoto(i)
   track.append(btn)
   }}
   new ResizeObserver(()=>track.style.animationDuration=track.offsetWidth/76+'s').observe(track)
  }
  updateMotion()

}
