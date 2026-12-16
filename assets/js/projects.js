(()=>{
const projects=[
  {
    "name": "IMA Alagoas",
    "img": "ima-denuncias.webp",
    "alt": "App do IMA com o mapa de denúncias ambientais em Maceió",
    "sector": "Meio ambiente",
    "problem": "Como registrar onde ocorreu uma infração ambiental?",
    "result": "Uma equipe dedicada desenvolveu apps e sistemas para o IMA. No aplicativo, o cidadão marca no mapa o local da denúncia.",
    "headline": "Tecnologia a serviço do meio ambiente.",
    "tags": [
      "app"
    ],
    "start": "#104839",
    "end": "#49976c",
    "logo": "ima-alagoas.png",
    "style": "case-phone",
    "light": false
  },
  {
    "name": "RE/MAX Brasil",
    "img": "remax.webp",
    "alt": "Max Center, o sistema interno da RE/MAX, com a tela de boletos das franquias",
    "sector": "Mercado imobiliário",
    "problem": "Como reunir o acesso das franquias aos sistemas financeiros da rede?",
    "result": "Com um único login, as franquias acessam os sistemas de pagamentos e royalties.",
    "headline": "Uma plataforma para conectar a gestão de franquias.",
    "tags": [
      "web"
    ],
    "start": "#052658",
    "end": "#156bc2",
    "logo": "remax.svg",
    "style": "",
    "light": false
  },
  {
    "name": "Detran Alagoas",
    "img": "detran-al.webp",
    "alt": "Tela inicial do app do Detran Alagoas",
    "sector": "Serviços públicos",
    "problem": "Como levar os serviços de trânsito para o celular do motorista?",
    "result": "O app para Android e iOS reúne CNH, consulta de multas e licenciamento.",
    "headline": "Serviços públicos na palma da mão.",
    "tags": [
      "app"
    ],
    "start": "#073580",
    "end": "#269de3",
    "logo": "",
    "style": "case-phone",
    "light": false
  },
  {
    "name": "Banco Votorantim",
    "img": "banco-votorantim.webp",
    "alt": "App de cartões do Banco Votorantim em um iPhone",
    "sector": "Serviços financeiros",
    "problem": "Como permitir que o cliente acompanhe o cartão pelo iPhone?",
    "result": "No aplicativo, o titular consulta a fatura e faz o pagamento do cartão.",
    "headline": "A gestão do cartão pelo celular.",
    "tags": [
      "app"
    ],
    "start": "#061c44",
    "end": "#39568b",
    "logo": "bv.svg",
    "style": "",
    "light": false
  },
  {
    "name": "GOL",
    "img": "gol.webp",
    "alt": "Páginas da GOL em navegador e notebook",
    "sector": "Aviação",
    "problem": "Como conectar a descoberta de uma oferta à compra de uma passagem?",
    "result": "Desenhamos as páginas de campanha e as telas do fluxo de compra de passagens.",
    "headline": "Uma nova experiência para comprar passagens.",
    "tags": [
      "design"
    ],
    "start": "#ff6200",
    "end": "#ffa357",
    "logo": "gol.svg",
    "style": "",
    "light": true
  },
  {
    "name": "Vivara",
    "img": "vivara.webp",
    "alt": "Telas do app da Vivara em três celulares",
    "sector": "Varejo",
    "problem": "Como levar a experiência de compra da marca aos dois principais sistemas móveis?",
    "result": "Criamos o design do aplicativo de compras para iOS e Android.",
    "headline": "A experiência da joalheria na palma da mão.",
    "tags": [
      "app",
      "design"
    ],
    "start": "#eed4c3",
    "end": "#fff4eb",
    "logo": "vivara.svg",
    "style": "full",
    "light": true
  },
  {
    "name": "Hand Talk",
    "img": "hand-talk.webp",
    "alt": "App Hand Talk com o personagem Hugo fazendo um sinal em Libras",
    "sector": "Acessibilidade",
    "problem": "Como levar a tradução de português para Libras a quem usa iPhone?",
    "result": "Desenvolvemos uma nova versão do tradutor da Hand Talk para iPhone.",
    "headline": "Tecnologia que aproxima pessoas.",
    "tags": [
      "app"
    ],
    "start": "#f98a24",
    "end": "#ffcd82",
    "logo": "",
    "style": "case-phone",
    "light": true
  },
  {
    "name": "Vivo",
    "img": "vivo-vetty.webp",
    "alt": "Telas do app Vetty com fotos de gatos",
    "sector": "Comunidades",
    "problem": "Como conectar pessoas que compartilham a rotina de cuidar de animais?",
    "result": "O projeto Vetty reuniu tutores de animais de estimação em uma rede social.",
    "headline": "Uma comunidade para quem ama animais.",
    "tags": [
      "app"
    ],
    "start": "#45027d",
    "end": "#9839c5",
    "logo": "vivo.svg",
    "style": "full",
    "light": false
  },
  {
    "name": "LIDE",
    "img": "lide.webp",
    "alt": "Telas do app de eventos do LIDE",
    "sector": "Eventos",
    "problem": "Como abrir espaço para perguntas e conversas durante os eventos?",
    "result": "O aplicativo e o sistema web permitem que participantes enviem perguntas e conversem pelo chat.",
    "headline": "Uma experiência digital para eventos.",
    "tags": [
      "app",
      "web"
    ],
    "start": "#191919",
    "end": "#93764a",
    "logo": "",
    "style": "",
    "light": false
  },
  {
    "name": "run2biz",
    "img": "run2biz.webp",
    "alt": "Lista de chamados no app da run2biz",
    "sector": "Gestão de TI",
    "problem": "Como atender chamados longe do computador?",
    "result": "Com o aplicativo para iOS e Android, a equipe de TI pode resolver chamados pelo celular.",
    "headline": "Gestão de chamados onde o trabalho acontece.",
    "tags": [
      "app"
    ],
    "start": "#073063",
    "end": "#407cca",
    "logo": "run2biz.png",
    "style": "case-phone",
    "light": false
  }
]
const featured=[4,5,1,6,7]
const specialties={app:'Aplicativos',web:'Plataformas web',design:'Design de produto'}
const get=s=>document.querySelector(s)
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const dialog=get('.case-dialog')
const art=p=>'assets/img/projetos/'+p.img
function brand(p){
 return p.logo?'<img class="project-logo" src="assets/img/clientes/'+p.logo+'" alt="'+p.name+'">':'<strong class="project-word">'+p.name+'</strong>'
}
function theme(el,p){
 el.style.setProperty('--start',p.start)
 el.style.setProperty('--end',p.end)
 el.classList.toggle('light-art',p.light)
}
function openProject(p){
 theme(dialog,p)
 const img=dialog.querySelector('img')
 img.alt=p.alt;img.src=art(p)
 dialog.querySelector('small').textContent=p.sector
 get('#caseTitle').textContent=p.name
 dialog.querySelector('.case-tags').textContent=p.tags.map(t=>specialties[t]).join(' · ')
 dialog.querySelectorAll('p').forEach((el,i)=>el.textContent=i?p.result:p.problem)
 dialog.showModal()
 dialog.scrollTop=0
}
dialog.querySelector('button').onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
document.querySelectorAll('.wall [data-case]').forEach(b=>b.onclick=()=>openProject(projects[Number(b.dataset.case)]))
const stage=get('.feature-stage')
if(stage){
 const rail=get('.brand-rail')
 let current=0,origin
 const tabs=featured.map((id,i)=>{
   const p=projects[id],tab=document.createElement('button')
   tab.type='button'
   tab.setAttribute('aria-label',p.name)
   tab.innerHTML=brand(p)
   tab.onclick=()=>select(i)
   rail.append(tab)
   return tab
 })
 const slides=featured.map(id=>{
   const p=projects[id],slide=document.createElement('article')
   slide.className='feature '+p.style
   theme(slide,p)
   slide.innerHTML='<div class="feature-copy">'+brand(p)+'<h3>'+p.headline+'</h3><p>'+p.tags.map(t=>specialties[t]).join(' · ')+'</p><button>Conheça o projeto <span aria-hidden="true">↗</span></button></div><div class="feature-art"><img draggable="false" alt="'+p.alt+'" src="'+art(p)+'"></div>'
   slide.querySelector('button').onclick=()=>openProject(p)
   stage.append(slide)
   return slide
 })
 function select(i){
   current=(i+featured.length)%featured.length
   tabs.forEach((tab,n)=>{
     tab.setAttribute('aria-pressed',n===current)
     slides[n].inert=n!==current
     slides[n].classList.toggle('chosen',n===current)
   })
   get('.counter').textContent='0'+(current+1)+' / 05'
   stage.style.setProperty('--dx','0px');stage.style.setProperty('--dy','0px')
 }
 document.querySelectorAll('.case-arrows button').forEach((b,i)=>b.onclick=()=>select(current+(i?1:-1)))
 get('.spotlight').addEventListener('keydown',e=>{
   if(!['ArrowLeft','ArrowRight'].includes(e.key))return
   e.preventDefault()
   const fromSlide=stage.contains(e.target)
   select(current+(e.key==='ArrowRight'?1:-1))
   if(rail.contains(e.target))tabs[current].focus({preventScroll:true})
   else if(fromSlide)stage.focus({preventScroll:true})
 })
 stage.onpointerdown=e=>{
   if(e.target.closest('button')||!e.isPrimary)return
   origin={x:e.clientX,y:e.clientY}
   stage.setPointerCapture(e.pointerId)
 }
 stage.onpointerup=e=>{
   if(!origin)return
   const dx=e.clientX-origin.x,dy=e.clientY-origin.y
   if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.3)select(current+(dx<0?1:-1))
   origin=null
 }
 stage.onpointercancel=()=>{origin=null}
 stage.onpointermove=e=>{
   if(reduced.matches||e.pointerType!=='mouse')return
   const box=stage.getBoundingClientRect()
   stage.style.setProperty('--dx',((e.clientX-box.left)/box.width-.5)*22+'px')
   stage.style.setProperty('--dy',((e.clientY-box.top)/box.height-.5)*16+'px')
 }
 stage.onpointerleave=()=>{stage.style.setProperty('--dx','0px');stage.style.setProperty('--dy','0px')}
 select(0)
}
const list=get('.case-list')
if(list){
 const cards=[...featured,2,3,0,8,9].map(id=>{
   const p=projects[id],card=document.createElement('article')
   card.className='case-tile '+p.style
   theme(card,p)
   card.innerHTML='<div class="tile-art"><img src="'+art(p)+'" alt="'+p.alt+'" loading="lazy"></div><h2><button>'+p.name+'<span aria-hidden="true">↗</span></button></h2><p>'+p.headline+'</p><small>'+p.tags.map(t=>specialties[t]).join(' · ')+'</small>'
   card.querySelector('button').onclick=()=>openProject(p)
   list.append(card)
   return {card,p}
 })
 const filters=document.querySelectorAll('[data-filter]')
 function filter(key){
   let count=0
   for(const {card,p} of cards){
     card.hidden=key!=='all'&&!p.tags.includes(key)
     if(!card.hidden)count++
   }
   filters.forEach(b=>b.setAttribute('aria-pressed',b.dataset.filter===key))
   get('.case-count').textContent=count+' projetos'
 }
 filters.forEach(b=>b.onclick=()=>{
   const key=b.dataset.filter
   filter(key)
   history.replaceState(null,'','#'+key)
 })
 filter(Object.keys(specialties).includes(location.hash.slice(1))?location.hash.slice(1):'all')
}
})()
