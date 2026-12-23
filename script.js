const menu=document.querySelector('.menu'), nav=document.querySelector('#navigation');
function closeMenu(){menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open navigation');nav.classList.remove('open')}
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close navigation':'Open navigation');nav.classList.toggle('open',open)});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
const form=document.querySelector('#inquiry');
document.querySelectorAll('[data-package]').forEach(a=>a.addEventListener('click',()=>{form.elements.type.value=a.dataset.package}));
let draft='';
form.addEventListener('submit',e=>{
 e.preventDefault();
 if(!form.reportValidity())return;
 const data=new FormData(form), name=data.get('name'), business=data.get('business'), email=data.get('email'), type=data.get('type'), details=data.get('details');
 draft='Hello Akira Web Studio,\n\nI am interested in discussing a website project.\n\nName: '+name+'\nBusiness: '+business+'\nEmail: '+email+'\nProject type: '+type+'\n\nProject details:\n'+details+'\n\nThank you!';
 const subject='Website inquiry — '+business;
 document.querySelector('.form-result').hidden=false;
 document.querySelector('#copy-status').textContent='';
 window.location.href='mailto:edgardelangel@akirawebstudio.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(draft);
});
document.querySelector('#copy-inquiry').addEventListener('click',async()=>{
 try{await navigator.clipboard.writeText(draft);document.querySelector('#copy-status').textContent='Copied to clipboard.'}
 catch { const field=document.createElement('textarea');field.value=draft;document.querySelector('.form-result').append(field);field.focus();field.select();document.querySelector('#copy-status').textContent='Select and copy the inquiry text below.'; }
});
document.querySelector('#year').textContent=new Date().getFullYear();
