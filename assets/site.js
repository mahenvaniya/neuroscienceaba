(function(){
  const cfg = window.SITE_CONFIG || {};
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav-links');
  if(menuButton && nav){
    menuButton.addEventListener('click',()=>{
      const open = menuButton.getAttribute('aria-expanded') === 'true';
      menuButton.setAttribute('aria-expanded',String(!open));
      nav.classList.toggle('is-open',!open);
      menuButton.setAttribute('aria-label',open?'Open navigation':'Close navigation');
    });
    nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{
      nav.classList.remove('is-open');menuButton.setAttribute('aria-expanded','false');menuButton.setAttribute('aria-label','Open navigation');
    }));
  }
  document.querySelectorAll('[data-phone]').forEach(el=>{
    if(cfg.phoneDisplay) el.textContent=cfg.phoneDisplay;
    if(el.tagName==='A' && cfg.phoneHref) el.href='tel:'+cfg.phoneHref;
  });
  document.querySelectorAll('[data-email]').forEach(el=>{
    if(cfg.contactEmail){el.textContent=cfg.contactEmail;if(el.tagName==='A')el.href='mailto:'+cfg.contactEmail;}
    else if(el.tagName==='A'){el.textContent='Email details to be confirmed';el.removeAttribute('href');el.setAttribute('aria-disabled','true');}
  });
  document.querySelectorAll('[data-booking-link]').forEach(el=>{
    if(cfg.bookingUrl){el.href=cfg.bookingUrl;el.target='_blank';el.rel='noopener noreferrer';}
  });
  document.querySelectorAll('[data-year]').forEach(el=>el.textContent=String(new Date().getFullYear()));
  const form = document.querySelector('#intake-form');
  if(form){
    form.addEventListener('submit',(event)=>{
      event.preventDefault();
      const status=document.querySelector('#form-status');
      const values=Object.fromEntries(new FormData(form).entries());
      if(!cfg.contactEmail){
        status.textContent='The online intake form is not connected to a confirmed email inbox yet. Please use the Book a Call link or call '+(cfg.phoneDisplay||'the office')+'. Before launch, add a verified contact email in assets/config.js.';
        status.classList.add('is-visible');status.setAttribute('role','alert');return;
      }
      const subject='Neuroscience ABA — website inquiry';
      const body=[
        'New website inquiry for Neuroscience ABA','',
        'Parent / guardian: '+(values.name||''),
        'Email: '+(values.email||''),
        'Phone: '+(values.phone||''),
        'Town / ZIP: '+(values.location||''),
        "Child's age range: "+(values.age||''),
        'Interested in: '+(values.service||''),
        'Preferred contact: '+(values.contact_time||''),
        'Message: '+(values.message||''),
        '', 'Please do not treat this email as an emergency or include sensitive medical information.'
      ].join('\n');
      window.location.href='mailto:'+encodeURIComponent(cfg.contactEmail)+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
      status.textContent='Your email app should open with the inquiry prepared. Review the message and send it from your email app.';
      status.classList.add('is-visible');status.setAttribute('role','status');
    });
  }
})();
