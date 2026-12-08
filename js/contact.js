document.addEventListener('DOMContentLoaded',()=>{
 const form=document.querySelector('#contact-form');if(!form)return;
 const status=form.querySelector('#contact-form-status')||document.createElement('p');status.id='contact-form-status';status.className='form-status';status.setAttribute('role','status');status.setAttribute('aria-live','polite');if(!status.parentNode)form.append(status);
 const button=form.querySelector('[type="submit"]');const phone='553191233320';
 form.addEventListener('submit',event=>{
  event.preventDefault();status.textContent='';
  if(!form.reportValidity()){status.textContent='Confira os campos destacados antes de continuar.';status.classList.add('is-error');return;}
  const data=new FormData(form);if(!data.get('privacy')){status.textContent='Para continuar, confirme a leitura da Política de Privacidade.';status.classList.add('is-error');return;}
  const name=String(data.get('name')||'').trim();const company=String(data.get('company')||'').trim();const area=String(data.get('area')||'').trim();const message=String(data.get('message')||'').trim();
  if(!name||!area){status.textContent='Preencha seu nome e selecione a solução desejada.';status.classList.add('is-error');return;}
  const msg=`Olá, Grupo SAFE! Meu nome é ${name}. Empresa/instituição: ${company||'Não informado'}. Interesse: ${area}. Mensagem: ${message||'Gostaria de conversar.'}`;
  const url=`https://wa.me/${phone}?text=${encodeURIComponent(msg)}`;
  button.disabled=true;button.setAttribute('aria-busy','true');button.dataset.originalText=button.textContent;button.textContent='Preparando conversa…';status.classList.remove('is-error');status.textContent='Abrindo o WhatsApp em uma nova aba…';
  const link=document.createElement('a');link.href=url;link.target='_blank';link.rel='noopener noreferrer';link.style.position='absolute';link.style.left='-9999px';document.body.appendChild(link);link.click();link.remove();
  status.textContent='Mensagem preparada! Confira os dados e envie pelo WhatsApp. Você também pode consultar a confirmação desta etapa.';
  window.setTimeout(()=>{window.location.href='../obrigado.html';},900);
  button.disabled=false;button.removeAttribute('aria-busy');button.textContent=button.dataset.originalText||'Enviar pelo WhatsApp ↗';
 });
});