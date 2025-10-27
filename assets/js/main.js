document.addEventListener('DOMContentLoaded', () => {
  const yearEl = document.getElementById('year');
  if(yearEl) yearEl.textContent = new Date().getFullYear();

  const filter = document.getElementById('programFilter');
  if(filter){
    filter.addEventListener('change', (e)=>{
      const val = e.target.value;
      const list = document.getElementById('programList');
      const items = list.querySelectorAll('[data-category]');
      items.forEach(it=>{
        const cat = it.getAttribute('data-category');
        if(val==='all' || cat===val) it.style.display='block'; else it.style.display='none';
      });
    });
  }

  const contactForm = document.getElementById('contactForm');
  if(contactForm){
    contactForm.addEventListener('submit', (ev)=>{
      ev.preventDefault();
      const honeypot = document.getElementById('website');
      const alertEl = document.getElementById('contactAlert');

      if(!contactForm.checkValidity()){
        contactForm.classList.add('was-validated');
        if(alertEl){ alertEl.className='alert alert-danger'; alertEl.textContent='Please fix the errors in the form.'; alertEl.classList.remove('d-none'); }
        return;
      }

      if(honeypot && honeypot.value){
        if(alertEl){ alertEl.className='alert alert-danger'; alertEl.textContent='Spam detected. Submission rejected.'; alertEl.classList.remove('d-none'); }
        return;
      }

      if(alertEl){ alertEl.className='alert alert-success'; alertEl.textContent='Message sent — thank you! We will reply within 3 business days.'; alertEl.classList.remove('d-none'); }
      contactForm.reset();
    });
  }

  const regForm = document.getElementById('regForm');
  if(regForm){
    regForm.addEventListener('submit', (ev)=>{
      ev.preventDefault();
      const alertEl = document.getElementById('regAlert');
      const pwd = document.getElementById('password');
      const confirm = document.getElementById('confirmPassword');
      const intake = document.getElementById('intake');

      if(!regForm.checkValidity()){
        regForm.classList.add('was-validated');
        if(alertEl){ alertEl.className='alert alert-danger'; alertEl.textContent='Please correct the highlighted fields.'; alertEl.classList.remove('d-none'); }
        return;
      }

      if(pwd.value !== confirm.value){
        confirm.setCustomValidity('Passwords do not match');
        regForm.classList.add('was-validated');
        if(alertEl){ alertEl.className='alert alert-danger'; alertEl.textContent='Passwords do not match.'; alertEl.classList.remove('d-none'); }
        return;
      } else { confirm.setCustomValidity(''); }

      if(intake.value){
        const d = new Date(intake.value);
        const today = new Date(); today.setHours(0,0,0,0);
        if(d < today){
          intake.setCustomValidity('Intake must be in the future');
          regForm.classList.add('was-validated');
          if(alertEl){ alertEl.className='alert alert-danger'; alertEl.textContent='Intake date must be in the future.'; alertEl.classList.remove('d-none'); }
          return;
        } else { intake.setCustomValidity(''); }
      }

      const agree = document.getElementById('agree');
      if(!agree.checked){
        if(alertEl){ alertEl.className='alert alert-danger'; alertEl.textContent='You must accept the terms.'; alertEl.classList.remove('d-none'); }
        return;
      }

      if(alertEl){ alertEl.className='alert alert-success'; alertEl.textContent='Application submitted successfully! Thank you — we will contact you via email.'; alertEl.classList.remove('d-none'); }
      regForm.reset();
      regForm.classList.remove('was-validated');
    });

    const pwd = document.getElementById('password');
    if(pwd){
      pwd.addEventListener('input', (e)=>{
        const val = e.target.value;
        const strength = Math.min(4, (val.length>7) + /[0-9]/.test(val) + /[A-Z]/.test(val) + /[^A-Za-z0-9]/.test(val));
      });
    }
  }

  document.querySelectorAll('.program-card').forEach(card=>{
    card.addEventListener('keydown', (e)=>{
      if(e.key === 'Enter'){
        const link = card.querySelector('.stretched-link');
        if(link) link.click();
      }
    });
  });

});
