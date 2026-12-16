(()=>{
 const section=document.querySelector('.home-film')
 const video=section.querySelector('video')
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 let visible=true
 function sync(){
   if(reduced.matches||!visible||document.hidden){video.pause();return}
   video.play().catch(()=>{ /* Keep the poster when autoplay is unavailable. */ })
 }
 reduced.addEventListener('change',sync)
 document.addEventListener('visibilitychange',sync)
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(section)
 sync()
})()
