const button=document.querySelector('#menu-toggle'),nav=document.querySelector('#navigation');
function closeMenu(){button.setAttribute('aria-expanded','false');button.setAttribute('aria-label','Open navigation');nav.classList.remove('open')}
button.addEventListener('click',()=>{const open=button.getAttribute('aria-expanded')==='true';if(open)closeMenu();else{button.setAttribute('aria-expanded','true');button.setAttribute('aria-label','Close navigation');nav.classList.add('open')}});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
document.querySelector('#copy-email').addEventListener('click',async()=>{const status=document.querySelector('#copy-status');try{await navigator.clipboard.writeText('premschitalkar@gmail.com');status.textContent='Email copied.'}catch{status.textContent='Please select and copy the email address above.'}});
