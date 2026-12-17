(()=>{
 const reduce=matchMedia('(prefers-reduced-motion: reduce)')
 document.querySelectorAll('.talk').forEach(el=>{
   el.addEventListener('pointermove',e=>{
     if(reduce.matches||e.pointerType!=='mouse')return
     const rect=el.getBoundingClientRect()
     el.style.setProperty('--x',(e.clientX-rect.left)/rect.width*100+'%')
     el.style.setProperty('--y',(e.clientY-rect.top)/rect.height*100+'%')
   })
   el.addEventListener('pointerleave',()=>{
     el.style.removeProperty('--x');el.style.removeProperty('--y')
   })
 })
 const triggers=document.querySelectorAll('a[href="#contato"],a[href="index.html#contato"]')
 if(!triggers.length)return
 const drawer=document.createElement('dialog')
 drawer.className='contact-drawer'
 drawer.id='project-contact'
 drawer.setAttribute('aria-labelledby','drawer-title')
 drawer.innerHTML=`
   <div class="drawer-body">
     <button type="button" class="drawer-close" autofocus aria-label="Fechar formulário">×</button>
     <h2 id="drawer-title">Vamos conversar<span>.</span></h2>
     <p class="drawer-lead">Conte um pouco sobre o que você quer construir.</p>
     <form id="contact-form" method="post" action="/api/contato" novalidate>
      <input name="website" type="text" tabindex="-1" autocomplete="off" hidden>
      <div class="line-field">
        <input id="f-nome" type="text" name="nome" maxlength="120" autocomplete="name" placeholder=" " required aria-describedby="erro-nome">
        <label for="f-nome">Nome</label><small id="erro-nome" aria-live="polite"></small>
      </div>
      <div class="line-field">
        <input id="f-email" type="email" name="email" maxlength="254" autocomplete="email" placeholder=" " required aria-describedby="erro-email">
        <label for="f-email">E-mail corporativo</label><small id="erro-email" aria-live="polite"></small>
      </div>
      <div class="line-field">
        <input id="f-empresa" type="text" name="empresa" maxlength="160" autocomplete="organization" placeholder=" ">
        <label for="f-empresa">Empresa <span>(opcional)</span></label>
      </div>
      <fieldset><legend>Como podemos ajudar?</legend>
        <div class="chips">
          <label><input type="radio" name="assunto" value="Projeto de escopo fechado" checked><span>Software</span></label>
          <label><input type="radio" name="assunto" value="Times dedicados"><span>Times dedicados</span></label>
          <label><input type="radio" name="assunto" value="IA"><span>IA</span></label>
          <label><input type="radio" name="assunto" value="Consultoria"><span>Consultoria</span></label>
          <label><input type="radio" name="assunto" value="Outro"><span>Outro</span></label>
        </div>
      </fieldset>
      <div class="line-field">
        <textarea id="f-msg" name="mensagem" maxlength="5000" rows="3" placeholder=" " required aria-describedby="erro-msg"></textarea>
        <label for="f-msg">Conte um pouco sobre seu projeto</label><small id="erro-msg" aria-live="polite"></small>
      </div>
      <div class="send-row">
        <button class="btn btn--primary" type="submit" aria-describedby="mail-note">Enviar mensagem <span aria-hidden="true">↗</span></button>
        <p id="mail-note">Sua mensagem vai direto para a equipe da Roga.</p>
      </div>
      <p class="form__status" role="status"></p>
    </form>
     <div class="direct-contact">
       <a class="drawer-wa" target="_blank" rel="noopener">Prefere falar pelo WhatsApp? ↗</a>
       <a class="drawer-email"></a>
     </div>
   </div>`
 document.body.append(drawer)
 const form=drawer.querySelector('form')
 const email=drawer.querySelector('.drawer-email')
 const phone=drawer.querySelector('.drawer-wa')
 const close=drawer.querySelector('.drawer-close')
 let closing=false,source
 function dismiss(){
   if(closing)return
   closing=true
   const done=()=>{drawer.close();drawer.classList.remove('leaving');closing=false}
   if(reduce.matches)return done()
   drawer.classList.add('leaving')
   const exit=drawer.animate([{transform:'translateX(0)'},{transform:'translateX(100%)'}],{duration:270,easing:'cubic-bezier(.5,0,.8,.35)'})
   exit.finished.then(done,done)
 }
 drawer.addEventListener('cancel',event=>{event.preventDefault();dismiss()})
 drawer.addEventListener('close',()=>{
   if(source?.matches('.nav__cta')&&getComputedStyle(source).visibility==='hidden')
     document.querySelector('.nav-toggle').focus({preventScroll:true})
   else source?.focus({preventScroll:true})
 })
 close.onclick=dismiss
 drawer.addEventListener('click',event=>{if(event.target===drawer)dismiss()})
 triggers.forEach(link=>{
   link.setAttribute('aria-haspopup','dialog')
   link.setAttribute('aria-controls',drawer.id)
   link.addEventListener('click',event=>{
     if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return
     event.preventDefault()
     source=link
     if(!sending && link.dataset.assunto)form.elements.assunto.value=link.dataset.assunto
     if(!sending){status.textContent='';note.hidden=false}
     drawer.showModal()
     drawer.scrollTop=0
     if(!reduce.matches)drawer.animate([{transform:'translateX(100%)'},{transform:'translateX(0)'}],{duration:420,easing:'cubic-bezier(.22,.75,.22,1)'})
   })
 })
 document.addEventListener('DOMContentLoaded',()=>{
   const config=window.rogaContact
   email.textContent=config.email
   email.href='mailto:'+config.email
   phone.href='https://wa.me/'+config.whatsapp+'?text='+encodeURIComponent(config.whatsappMsg)
   const direct=document.querySelector('#whatsapp-link')
   if(direct)direct.href=phone.href
 })
 const status=form.querySelector('.form__status')
 const fields=[...form.querySelectorAll('[required]')]
 const errors={nome:'Informe seu nome.',email:'Informe um e-mail válido.',mensagem:'Conte um pouco sobre seu projeto.'}
 function validate(field){
   const ok=field.value.trim().length>0 && field.validity.valid && (field.type!=='email'||/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(field.value))
   field.setAttribute('aria-invalid',String(!ok))
   field.parentElement.querySelector('small').textContent=ok?'':errors[field.name]
   return ok
 }
 fields.forEach(field=>{
   field.addEventListener('blur',()=>validate(field))
   field.addEventListener('input',()=>{if(field.hasAttribute('aria-invalid'))validate(field)})
 })
 form.addEventListener('input',()=>{status.textContent='';note.hidden=false})
 let sending=false
 const note=form.querySelector('#mail-note')
 form.addEventListener('submit',async event=>{
   event.preventDefault()
   if(sending)return
   const invalid=fields.filter(field=>!validate(field))
   if(invalid.length){invalid[0].focus();return}
   const data=Object.fromEntries(new FormData(form))
   sending=true
   form.setAttribute('aria-busy','true')
   for(const control of form.elements)control.disabled=true
   note.hidden=true
   status.textContent='Enviando mensagem…'
   const controller=new AbortController()
   const timeout=setTimeout(()=>controller.abort(),15000)
   try{
     if(location.protocol==='file:')throw new Error('offline')
     const response=await fetch(form.action,{
       method:'POST',headers:{'Content-Type':'application/json'},
       body:JSON.stringify(data),signal:controller.signal
     })
     if(!response.ok||(await response.json()).ok!==true)throw new Error('send')
     form.reset()
     status.textContent='Mensagem enviada! Obrigado pelo contato.'
   }catch{
     status.textContent='Não foi possível confirmar o envio. Tente novamente ou escreva para '+window.rogaContact.email+'.'
   }finally{
     clearTimeout(timeout)
     sending=false
     for(const control of form.elements)control.disabled=false
     form.removeAttribute('aria-busy')
     status.scrollIntoView({block:'nearest'})
   }
 })
})()
