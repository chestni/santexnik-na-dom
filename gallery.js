const reels=document.querySelector('#reels')
const toggle=document.querySelector('#pause')
const toggleLabel=toggle.querySelector('.reel-control-label')
const viewer=document.querySelector('#viewer')
const motion=matchMedia('(prefers-reduced-motion: reduce)')
let paused=motion.matches, current=0, touchX
function updateMotion(){
 reels.classList.toggle('manual',paused)
 reels.classList.toggle('still',paused||viewer.open)
 toggle.classList.toggle('is-paused',paused)
 toggleLabel.textContent=paused?'Запустить ленту':'Остановить ленту'
}
toggle.onclick=()=>{paused=!paused;updateMotion()}
motion.onchange=()=>{paused=motion.matches;updateMotion()}
function showPhoto(index){
 current=(index+photos.length)%photos.length
 document.querySelector('#full').src=photos[current].replace('-thumb','')
 document.querySelector('#count').textContent=(current+1)+' / '+photos.length
 if(!viewer.open)viewer.showModal()
 updateMotion()
}
viewer.onclose=updateMotion
viewer.onclick=e=>{if(e.target===viewer)viewer.close()}
document.querySelector('#exitPhoto').onclick=()=>viewer.close()
document.querySelector('#prev').onclick=()=>showPhoto(current-1)
document.querySelector('#next').onclick=()=>showPhoto(current+1)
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
 btn.setAttribute('aria-label','Открыть фото '+(i+1))
 btn.innerHTML='<img alt="" loading="lazy" src="'+photos[i]+'">'
 if(copy){btn.tabIndex=-1;btn.setAttribute('aria-hidden','true')}
 btn.onclick=()=>showPhoto(i)
 track.append(btn)
 }}
 new ResizeObserver(()=>track.style.animationDuration=track.offsetWidth/76+'s').observe(track)
}
updateMotion()

