(()=>{
 const root=document.querySelector('#servicos')
 const choices=[...root.querySelectorAll('.choices details')]
 const canvas=root.querySelector('canvas'),ctx=canvas.getContext('2d')
 const reduced=matchMedia('(prefers-reduced-motion:reduce)')
 const team=[[300,87],[491,224],[417,451],[183,451],[109,224]]
 const system=[[300,74,144,'Aplicativo'],[300,209,124,'API'],[114,359,164,'Serviços'],[300,359,144,'Dados'],[486,359,164,'IA'],[300,494,220,'Infraestrutura']]
 const tau=2*Math.PI
 // Coordinates are in a 600 by 572 design space. Use the same geometry for the particles and the final artwork.
 const ink=document.createElement('canvas')
 ink.width=1100;ink.height=144
 const pen=ink.getContext('2d',{willReadFrequently:true})
 const artwork=[]
 let outline,dots=[]
 function stroke(shape,a,r){
   outline.globalAlpha=a
   outline.lineWidth=r*1.48
   outline.stroke(shape)
 }
 function point(x,y,a=1,r=1.25){dots.push([x,y,a,r])}
 function line(x,y,X,Y,a=.65,r=1.16,step=4){
   const segment=new Path2D()
   segment.moveTo(x,y);segment.lineTo(X,Y)
   stroke(segment,a,r)
   const n=Math.max(1,Math.round(Math.hypot(X-x,Y-y)/step))
   for(let i=0;i<n;i++)point(x+(X-x)*i/n,y+(Y-y)*i/n,a,r)
 }
 function path(d,a=.85,r=1.3,spacing=4.2){
   stroke(new Path2D(d),a,r)
   const p=document.createElementNS('http://www.w3.org/2000/svg','path')
   p.setAttribute('d',d)
   const len=p.getTotalLength(),n=Math.round(len/spacing)
   for(let j=0;j<n;j++){
     const v=p.getPointAtLength(j*len/n)
     point(v.x,v.y,a,r)
   }
 }
 function box(x,y,w,h,b,a=.7,r=1.2,spacing=4){
   path('M'+(x+w/2)+' '+y+' H'+(x+w-b)+' q'+b+' 0 '+b+' '+b+' v'+(h-2*b)+' q0 '+b+' '+(-b)+' '+b+' h'+(2*b-w)+' q'+(-b)+' 0 '+(-b)+' '+(-b)+' v'+(2*b-h)+' q0 '+(-b)+' '+b+' '+(-b)+' Z',a,r,spacing)
 }
 function ring(x,y,R,a=1,r=1.3,start=0,end=1){
   const arc=new Path2D()
   arc.arc(x,y,R,tau*(start-.25),tau*(end-.25))
   stroke(arc,a,r)
   const n=Math.ceil(tau*R/4.3)
   for(let i=0;i<n;i++){
     const t=i/n
     if(t>=start&&t<end)point(x+R*Math.sin(t*tau),y-R*Math.cos(t*tau),a,r)
   }
 }
 function text(str,x,y,size,alpha=1,center=false){
   outline.globalAlpha=alpha
   outline.textAlign=center?'center':'left'
   outline.font='bold '+size+'px Arial, sans-serif'
   outline.fillText(str,x,y)
   pen.clearRect(0,0,1100,144)
   pen.font='bold '+size*2+'px Arial, sans-serif'
   pen.fillStyle='white'
   const w=Math.ceil(pen.measureText(str).width)+4,h=Math.ceil(size*2.45)
   pen.fillText(str,1,size*2)
   const pixels=pen.getImageData(0,0,w,h).data
   const step=size>=34?5:size>=24?4:3
   for(let j=1;j<h;j+=step)for(let i=1;i<w;i+=step){
     const value=pixels[4*(j*w+i)+3]/255
     if(value>.16)point(x+i/2-(center?w/4:0),y+j/2-size,alpha*Math.sqrt(value),step*.212)
   }
 }
 function sparkle(x,y,s){
   const star=new Path2D()
   star.moveTo(x+s,y)
   for(const [dx,dy] of [[0,s],[-s,0],[0,-s],[s,0]])star.quadraticCurveTo(x,y,x+dx,y+dy)
   stroke(star,1,1.5)
   for(let i=0;i<4;i++)for(let j=0;j<12;j++){
     const u=j/12,A=s*(1-u)**2,B=s*u*u,t=i*Math.PI/2
     point(x+A*Math.cos(t)-B*Math.sin(t),y+A*Math.sin(t)+B*Math.cos(t),1,1.5)
   }
 }
 function make(k){
   const layer=document.createElement('canvas')
   layer.width=1200;layer.height=1144
   artwork.push(layer)
   outline=layer.getContext('2d')
   outline.scale(2,2)
   outline.lineCap=outline.lineJoin='round'
   outline.fillStyle=outline.strokeStyle='#f6f7ff'
   dots=[]
   if(k===3){
     ring(300,286,199,.22,.85)
     ring(300,286,160,.2,.8)
     const border=dots;dots=[]
     ring(300,286,74,.92,1.5)
     text('Seu time',300,295,28,1,true)
     for(const [cx,cy] of team){
       outline.globalAlpha=1;outline.fillStyle='#070708'
       outline.beginPath();outline.arc(cx,cy,52,0,tau);outline.fill()
       ring(cx,cy,52,.9,1.35)
       ring(cx,cy-10,13,1,1.6)
       path('M'+(cx-25)+' '+(cy+22)+' q1 -17 25 -17 t25 17',1,1.6)
     }
     return [border,dots]
   }
   if(k===4){
     for(const [cx,cy,w] of system)box(cx-w/2,cy-30,w,60,15,.86,1.35)
     const border=dots;dots=[]
     for(const [cx,cy,w,label] of system)text(label,cx,cy+8,24,.98,true)
     return [border,dots]
   }
   const [x,y,w,h,r]=[[166,20,268,532,47],[16,97,568,378,26],[50,81,500,410,36]][k===5?0:k]
   box(x,y,w,h,r,1,1.52,4.6)
   box(x+6,y+6,w-12,h-12,r-6,.32,1,4.6)
   const border=dots
   dots=[]
   if(k===5){
     box(266,41,68,14,7)
     box(197,86,206,26,5,.65)
     box(197,136,206,178,9)
     path('M200 140L400 310M400 140L200 310',.38)
     for(let i=0;i<3;i++){
       const y=344+i*53
       ring(211,y+12,12,.8)
       box(241,y+3,155,16,4,.54)
     }
     line(258,526,342,526,.95,1.5)
   }else if(k===0){
     box(266,41,68,14,7,.85,1.2,3.6)
     line(157,128,157,162);line(157,177,157,210);line(443,150,443,202)
     text('Chamados',300,111,33,1,true)
     for(const radius of [77,83,89]){
       ring(300,231,radius,.18,1.2)
     }
     text('resolvidos',300,273,18,.74,true)
     for(let i=0;i<3;i++){
       const Y=360+i*54
       ring(206,Y,10,.9,1.2)
       if(!i)path('M201 360l4 4 7 -9',1,1.2,2.7)
       text(['Acesso','E-mail','Cadastro'][i],230,Y+7,21,.93)
       path('M390 '+(Y-6)+'l6 6 -6 6',.7,1.1,3)
       if(i<2)line(196,Y+26,402,Y+26,.32)
     }
     line(258,526,342,526,.95,1.5)
   }else if(k===1){
     for(let i=0;i<3;i++)ring(47+19*i,129,5,.95,1.6)
     box(157,119,285,20,9,.48)
     line(23,158,577,158,.62)
     text('Visão geral',52,209,32)
     for(let i=0;i<3;i++){
       const X=52+169*i
       box(X,231,155,78,11,.48)
       text(['Total','Resolvidos','Em aberto'][i],X+13,257,19,.8)
       text(['100','84','16'][i],X+13,294,34)
     }
     line(52,440,548,440,.6)
   }else{
     sparkle(101,132,21)
     text('Assistente IA',139,143,32)
     line(59,177,541,177,.46)
     box(173,204,346,58,25,.72)
     text('Como está o atendimento?',346,241,23,.97,true)
     sparkle(103,309,18)
     box(82,403,436,59,28,.55)
     text('Pergunte aqui',109,440,21,.65)
     ring(484,432,19,1,1.4)
     path('M476 432l8 -8 8 8 M484 424v17',1,1.25,3)
   }
   return [border,dots]
 }
 // Match nearby regions recursively so the interface reshapes in coherent groups.
 function order(arr,depth=0){
   if(arr.length<2)return arr
   const axis=depth%2
   arr.sort((a,b)=>a[axis]-b[axis])
   const mid=arr.length>>1
   return order(arr.slice(0,mid),depth+1).concat(order(arr.slice(mid),depth+1))
 }
 // Begin the software sequence with a low-fidelity version of the same screen.
 const shapes=[0,1,2,3,4,5].map(make)
 const size=[0,1].map(j=>Math.max(...shapes.map(s=>s[j].length)))
 const frames=shapes.map(([border,body])=>[border,order(body)].flatMap((group,j)=>
   Array.from({length:size[j]},(_,i)=>group[Math.floor(i*group.length/size[j])])))
 const clamp=x=>Math.min(1,Math.max(0,x))
 const smooth=t=>t*t*t*(10+t*(-15+6*t))
 const morphTime=940
 const durations=[1050,1100,1850,1550,1800,180]
 const bars=[38,62,46,75,91,55,77]
 const reply=['84 de 100 resolvidos.','16 chamados em aberto.']
 let active=0,service=0,visible=false,timer,raf=0,started=0
 let origin=frames[0],shown=origin,solid=1,layerIndex=0,fromLayer=0,fromSolid=1
 let progress=1,fromProgress=1
 function details(k,p){
   ctx.save()
   ctx.fillStyle=ctx.strokeStyle='#f6f7ff'
   ctx.lineCap='round'
   if(k===5){ctx.restore();return}
   if(k===3||k===4){
     const base=ctx.globalAlpha
     const link=(x,y,X,Y,t)=>{
       const m=smooth(clamp(t))
       ctx.lineWidth=2;ctx.strokeStyle='#b9bbc4';ctx.globalAlpha=.8*base
       ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+(X-x)*m,y+(Y-y)*m);ctx.stroke()
       if(m>0){
         ctx.globalAlpha=base;ctx.fillStyle=m===1?'#eee':'#ff783d'
         ctx.beginPath();ctx.arc(x+(X-x)*m,y+(Y-y)*m,3.4,0,tau);ctx.fill()
       }
     }
     if(k===3)team.forEach(([x,y],i)=>{
       const dx=x-300,dy=y-286,d=Math.hypot(dx,dy)
       link(300+dx*74/d,286+dy*74/d,x-dx*52/d,y-dy*52/d,(p-i*.13)/.48)
     })
     else{
       link(300,104,300,179,p*5)
       link(300,239,300,284,(p-.18)*7)
       for(const x of [114,300,486]){
         if(x!==300)link(300,284,x,284,(p-.32)*6)
         link(x,284,x,329,(p-.48)*7)
         link(x,389,x,429,(p-.61)*8)
         if(x!==300)link(x,429,300,429,(p-.73)*6)
       }
       link(300,429,300,464,(p-.88)/.12)
     }
   }else if(k===0){
     const fraction=.84*(1-Math.pow(1-p,3)*(1+3*p))
     ctx.lineWidth=2.6
     for(const radius of [77,83,89]){
       ctx.beginPath()
       ctx.arc(300,231,radius,-tau/4,tau*(fraction-.25))
       ctx.stroke()
     }
     ctx.textAlign='center'
     ctx.font='bold 49px Arial, sans-serif'
     ctx.fillText(Math.round(fraction*100)+'%',300,246)
   }else if(k===1){
     bars.forEach((height,i)=>{
       const h=height*smooth(clamp((p-.06*i)/.64))
       if(h<.1)return
       const x=66+i*73
       const gradient=ctx.createLinearGradient(0,431-h,0,431)
       gradient.addColorStop(0,'#f1f1f5')
       gradient.addColorStop(1,'#64646b')
       ctx.fillStyle=gradient
       ctx.beginPath()
       ctx.roundRect(x,431-h,35,h,[4,4,0,0])
       ctx.fill()
     })
   }else{
     const n=Math.floor(clamp((p-.06)/.39)*reply[0].length)
     const m=Math.floor(clamp((p-.54)/.42)*reply[1].length)
     const first=reply[0].slice(0,n),second=reply[1].slice(0,m)
     ctx.font='bold 29px Arial, sans-serif'
     ctx.fillText(first,143,318)
     let cursor=ctx.measureText(first).width
     if(p>=.54){
       ctx.globalAlpha*=.8
       ctx.font='bold 25px Arial, sans-serif'
       ctx.fillText(second,143,358)
       cursor=ctx.measureText(second).width
     }
     if(p<.96){
       ctx.globalAlpha*=.65+.3*Math.cos(18*p)
       ctx.fillRect(146+cursor,p<.54?295:338,2,24)
     }
   }
   ctx.restore()
 }
 function paint(){
   ctx.clearRect(0,0,600,572)
   if(solid>0){
     ctx.globalAlpha=solid
     ctx.drawImage(artwork[layerIndex],0,0,600,572)
     details(layerIndex,progress)
   }
   if(solid>=1)return
   ctx.fillStyle='#f6f7ff'
   for(const [x,y,a,r] of shown){
     ctx.globalAlpha=a*(1-solid)
     ctx.beginPath();ctx.arc(x,y,r,0,tau);ctx.fill()
   }
 }
 function finish(){
   cancelAnimationFrame(raf);raf=0
   solid=1;progress=1;layerIndex=active;shown=frames[active];paint()
   if(visible&&service===0&&!reduced.matches){
     if(active===5)timer=setTimeout(()=>go(0),260)
     if(active===0)timer=setTimeout(()=>go(1),1100)
   }
 }
 function animate(now){
   const elapsed=now-started
   if(elapsed>=morphTime+durations[active])return finish()
   if(elapsed>=morphTime){
     solid=1;layerIndex=active;shown=frames[active]
     progress=clamp((elapsed-morphTime)/durations[active])
   }else{
     const t=clamp(elapsed/morphTime)
     // Dissolve in place, move together, then trace the final strokes.
     const join=smooth(clamp((t-.70)/.30)),release=smooth(clamp(t/.19))
     layerIndex=t<.5?fromLayer:active
     progress=t<.5?fromProgress:0
     solid=fromSolid*(1-release)+join
     shown=frames[active].map(([x,y,a,r],i)=>{
       const [X,Y,A,R]=origin[i]
       const delay=.065*(Y/572)+.025*(X/600)
       const m=smooth(clamp((t-delay-.12)/.56))
       const bend=4*m*(1-m)*(i<size[0]?.016:.047)
       const alpha=A+(a-A)*m
       const dim=i<size[0]?1:1-1.65*m*(1-m)
       return [X+(x-X)*m-(y-Y)*bend,Y+(y-Y)*m+(x-X)*bend,alpha*dim,R+(r-R)*m]
     })
   }
   paint();raf=requestAnimationFrame(animate)
 }
 function go(next){
   clearTimeout(timer);cancelAnimationFrame(raf)
   fromLayer=layerIndex;fromSolid=solid;fromProgress=progress
   origin=shown;active=next
   if(reduced.matches||!visible)return finish()
   started=performance.now()
   raf=requestAnimationFrame(animate)
 }
 function select(index,force=false){
   if(index===service&&!force)return
   service=index
   go([reduced.matches?0:5,3,2,4][index])
 }
 choices.forEach(choice=>{
   choice.addEventListener('toggle',()=>{
     if(!choice.open)return
     choices.forEach(other=>{if(other!==choice)other.open=false})
     select(Number(choice.dataset.scene))
   })
 })
 ctx.setTransform(2,0,0,2,0,0)
 select(Number(choices.find(item=>item.open)?.dataset.scene ?? 1),true)
 reduced.onchange=()=>select(service,true)
 new IntersectionObserver(([entry])=>{
   visible=entry.isIntersecting
   if(visible){
     if(!reduced.matches){
       solid=0
       shown=frames[active].map(([x,y,a,r],i)=>[x+20*Math.sin(i*11),y+28*Math.cos(i*7),a*.55,r])
     }
     select(service,true)
   }else{clearTimeout(timer);finish()}
 },{threshold:.16}).observe(canvas)
})()
