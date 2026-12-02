(() => {
 const toggle=document.querySelector('.menu-toggle'),nav=document.getElementById('navegacion');
 function menu(open){nav.classList.toggle('abierto',open);toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Cerrar menú':'Abrir menú');}
 toggle?.addEventListener('click',()=>menu(toggle.getAttribute('aria-expanded')!=='true'));
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav?.classList.contains('abierto')){menu(false);toggle.focus();}});
 const panel=document.getElementById('carrito'),open=document.getElementById('abrir-carrito'),close=document.getElementById('cerrar-carrito'),backdrop=document.getElementById('fondo-carrito');
 if(!panel)return;
 const mobile=matchMedia('(max-width:767px)');
 window.cerrarCarritoMovil=(focus=true)=>{panel.classList.remove('abierto');document.body.classList.remove('carrito-abierto');backdrop.hidden=true;panel.removeAttribute('role');panel.removeAttribute('aria-modal');open.setAttribute('aria-expanded','false');if(focus)open.focus();};
 open.addEventListener('click',()=>{panel.classList.add('abierto');document.body.classList.add('carrito-abierto');backdrop.hidden=false;panel.setAttribute('role','dialog');panel.setAttribute('aria-modal','true');panel.setAttribute('aria-labelledby','titulo-carrito');open.setAttribute('aria-expanded','true');close.focus();});
 close.addEventListener('click',()=>window.cerrarCarritoMovil());backdrop.addEventListener('click',()=>window.cerrarCarritoMovil());
 mobile.addEventListener('change',()=>window.cerrarCarritoMovil(false));
 document.addEventListener('keydown',e=>{if(!panel.classList.contains('abierto'))return;if(e.key==='Escape')window.cerrarCarritoMovil();if(e.key==='Tab'){const focusables=[...panel.querySelectorAll('button:not(:disabled),a,input,select')];const first=focusables[0],last=focusables.at(-1);if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}}});
})();
