'use strict';
document.addEventListener('DOMContentLoaded',()=>{
 const toast=document.querySelector('.toast');let timer;
 const showToast=(message)=>{if(!toast)return;toast.textContent=message;toast.classList.add('visible');clearTimeout(timer);timer=setTimeout(()=>toast.classList.remove('visible'),2800)};
 document.querySelectorAll('[data-toast]').forEach(el=>el.addEventListener('click',()=>showToast(el.dataset.toast)));
 const toggle=document.querySelector('.menu-toggle'),sidebar=document.querySelector('#sidebar');
 if(toggle&&sidebar)toggle.addEventListener('click',()=>{const open=sidebar.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open))});
 const theme=document.querySelector('[data-theme-toggle]');
 if(theme){const root=document.documentElement;const saved=localStorage.getItem('northstar-theme');if(saved)root.dataset.theme=saved;theme.addEventListener('click',()=>{const next=root.dataset.theme==='dark'?'light':'dark';root.dataset.theme=next;localStorage.setItem('northstar-theme',next);theme.setAttribute('aria-label',`Switch to ${next==='dark'?'light':'dark'} theme`);showToast(`${next} theme enabled.`)})}
 document.querySelectorAll('[data-open-modal]').forEach(el=>el.addEventListener('click',()=>document.getElementById(el.dataset.openModal)?.showModal()));
 const quick=document.querySelector('#quick-add-form');if(quick)quick.addEventListener('submit',e=>{if(e.submitter?.value==='cancel')return;const name=document.querySelector('#item-name');if(!name.reportValidity()){e.preventDefault();return}e.preventDefault();document.querySelector('#quick-add-dialog')?.close();showToast(`“${name.value.trim()}” is ready to be added.`);quick.reset()});
 const invite=document.querySelector('#invite-form');if(invite)invite.addEventListener('submit',e=>{if(e.submitter?.value==='cancel')return;const email=document.querySelector('#invite-email');if(!email.reportValidity()){e.preventDefault();return}e.preventDefault();document.querySelector('#invite-dialog')?.close();showToast(`Invitation prepared for ${email.value.trim()}.`);invite.reset()});
 const settings=document.querySelector('#settings-form');if(settings)settings.addEventListener('submit',e=>{e.preventDefault();if(settings.reportValidity())showToast('Settings saved for this demo.')});
});