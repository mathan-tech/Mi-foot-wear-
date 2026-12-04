
const toggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('nav');
if(toggle&&nav){toggle.addEventListener('click',()=>{nav.classList.toggle('open');toggle.setAttribute('aria-expanded',nav.classList.contains('open')?'true':'false')})}
const form=document.querySelector('#contact-form');
if(form){form.addEventListener('submit',e=>{e.preventDefault();const name=form.querySelector('[name="name"]').value.trim();const email=form.querySelector('[name="email"]').value.trim();const message=form.querySelector('[name="message"]').value.trim();const status=document.querySelector('#form-status');if(!name||!email||!message){status.textContent='Please complete all fields.';return;}status.textContent='Thanks! This demo form has no server or database, so your message was not sent. Add an email or form service to receive enquiries.';form.reset();});}
