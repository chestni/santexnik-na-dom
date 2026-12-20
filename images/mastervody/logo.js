const clamp=x=>Math.max(0,Math.min(1,x))
const smooth=x=>clamp(x)**2*(3-2*clamp(x))
function logo(id,size){
 return `<svg width="${size}" height="${size}" viewBox="0 0 64 64" aria-hidden="true">
 <defs>
 <radialGradient id="glass${id}" cx=".28" cy=".24" r=".8">
 <stop stop-color="#fff"/><stop offset=".26" stop-color="#68efff"/><stop offset=".7" stop-color="#008afa"/><stop offset="1" stop-color="#0643db"/>
 </radialGradient>
 <clipPath id="outline${id}"><path d="M29 4Q32 0 35 4C45 16 57 28 57 39A25 24 0 1 1 7 39C7 28 19 16 29 4"/></clipPath>
 </defs>
 <g class="body"><image href="/images/mastervody/icon.svg" width="64" height="64"/>
 <g clip-path="url(#outline${id})">
 <path class="wave" fill="white"/>
 <circle class="logo-ripple" stroke="#abffff" stroke-width="1.3" fill="none"/>
 </g></g>
 <path class="bead" fill="url(#glass${id})" d="M0 -9C-1 -6 -5 -3 -5 0A5 5 0 1 0 5 0C5 -3 1 -6 0 -9"/>
 </svg>`
}
function animateLogo(svg,index){
 const word=svg.closest('.mv-logo')?.querySelector('.water')
 const body=svg.querySelector('.body')
 const bead=svg.querySelector('.bead')
 const wave=svg.querySelector('.wave')
 const ring=svg.querySelector('.logo-ripple')
 return t=>{
   const fall=clamp(t/560)
   const after=t-560
   const slide=smooth(after/570)
   const x=index===1?41-20*slide:41
   const y=29+20*(index===1?slide:0)
   const bounce=Math.max(0,Math.sin(after/85)*Math.exp(-after/160))*(after>0?1:0)
   const scale=1-.12*bounce
   body.setAttribute('transform',`translate(32 62) scale(${2-scale} ${scale}) translate(-32 -62)`)
   const ripple=clamp((after-(index===1?570:0))/610)
   ring.setAttribute('cx',index===1?21:41)
   ring.setAttribute('cy',index===1?49:29)
   ring.setAttribute('r',3+30*(1-(1-ripple)**2))
   ring.style.opacity=ripple===0?0:1-ripple
   const shrink=index===1?1-.56*slide-.44*smooth((after-570)/180):1-smooth(after/180)
   const stretch=1+.38*fall-.38*smooth(after/80)
   bead.setAttribute('transform',`translate(${x} ${y-53*(1-fall*fall)}) scale(${shrink/stretch} ${shrink*stretch})`)
   bead.style.opacity=clamp(t/90)
   if(index===2){
     const fill=smooth(after/840)
     const level=64-64*fill
     const tilt=6*Math.sin(after/85)*Math.sin(Math.PI*fill)
     if(word){
       const points=[]
       for(let i=0;i<=24;i++){
         const x=i/24
         const y=100*(1-fill)-tilt*.55*Math.sin(2*Math.PI*x)
         points.push(`${x*100}% ${y}%`)
       }
       word.style.setProperty('--surface',fill===1?'none':`polygon(${points.join(',')},100% 100%,0 100%)`)
     }
     wave.setAttribute('d',`M0 -5H64V${level}q-16 ${tilt} -32 0t-32 0Z`)
     wave.style.opacity=.86
   }
 }
}

export { logo, animateLogo };
