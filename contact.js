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
     <form id="contact-form" novalidate>
      <div class="line-field">
        <input id="f-nome" type="text" name="nome" autocomplete="name" placeholder=" " required aria-describedby="erro-nome">
        <label for="f-nome">Nome</label><small id="erro-nome" aria-live="polite"></small>
      </div>
      <div class="line-field">
        <input id="f-email" type="email" name="email" autocomplete="email" placeholder=" " required aria-describedby="erro-email">
        <label for="f-email">E-mail corporativo</label><small id="erro-email" aria-live="polite"></small>
      </div>
      <div class="line-field">
        <input id="f-empresa" type="text" name="empresa" autocomplete="organization" placeholder=" ">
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
        <textarea id="f-msg" name="mensagem" rows="3" placeholder=" " required aria-describedby="erro-msg"></textarea>
        <label for="f-msg">Conte um pouco sobre seu projeto</label><small id="erro-msg" aria-live="polite"></small>
      </div>
      <div class="send-row">
        <button class="btn btn--primary" type="submit" aria-describedby="mail-note">Enviar mensagem <span aria-hidden="true">↗</span></button>
        <p id="mail-note">Você conclui o envio no seu aplicativo de e-mail.</p>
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
     if(link.dataset.assunto)form.elements.assunto.value=link.dataset.assunto
     status.textContent=''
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
 form.addEventListener('input',()=>{status.textContent=''})
 form.addEventListener('submit',event=>{
   event.preventDefault()
   const invalid=fields.filter(field=>!validate(field))
   if(invalid.length){invalid[0].focus();return}
   const data=Object.fromEntries(new FormData(form))
   const subject='[Site] '+data.assunto+' · '+data.nome.trim()
   const body=['Nome: '+data.nome.trim(),'E-mail: '+data.email,data.empresa.trim()?'Empresa: '+data.empresa.trim():'','Assunto: '+data.assunto].filter(Boolean).join('\n')+'\n\n'+data.mensagem.trim()
   const address=email.href
   status.textContent='Mensagem preparada. Confira os dados e envie pelo seu aplicativo de e-mail. Se ele não abrir, escreva para '+address.slice(7)+'.'
   window.location.href=address+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body)
 })
})()
