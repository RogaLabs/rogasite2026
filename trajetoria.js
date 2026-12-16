(()=>{
 const stage=document.querySelector('.chapters')
 const rail=document.querySelector('.year-select')
 const [prev,next]=document.querySelectorAll('.chapter-head button')
 const chapters=[...stage.children]
 let current=0,start
 stage.querySelectorAll('path,rect,circle,ellipse').forEach(el=>el.setAttribute('pathLength',1))
 const years=chapters.map((chapter,i)=>{
   const b=document.createElement('button')
   b.textContent=chapter.querySelector('time').textContent
   b.setAttribute('aria-controls',chapter.id)
   b.onclick=()=>select(i)
   b.onkeydown=e=>{
     const n={Home:0,End:chapters.length-1,ArrowLeft:i-1,ArrowRight:i+1}[e.key]
     if(!years[n])return
     e.preventDefault();select(n);years[n].focus()
   }
   rail.append(b)
   return b
 })
 function select(i){
   if(!years[i])return
   current=i
   chapters.forEach((chapter,n)=>{
     chapter.hidden=i!==n
     years[n].setAttribute('aria-pressed',n===i)
   })
   prev.disabled=i===0;next.disabled=i===years.length-1
 }
 prev.onclick=()=>select(current-1)
 next.onclick=()=>select(current+1)
 stage.onpointerdown=e=>{
   if(!e.isPrimary||e.pointerType==='mouse')return
   start=[e.clientX,e.clientY];stage.setPointerCapture(e.pointerId)
 }
 stage.onpointercancel=()=>start=null
 stage.onpointerup=e=>{
   if(!start)return
   const dx=e.clientX-start[0],dy=e.clientY-start[1]
   if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.3)select(current+(dx>0?-1:1))
   start=null
 }
 select(0)
})()
