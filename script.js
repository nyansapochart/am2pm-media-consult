const modal=document.getElementById('contactModal');
const openButtons=document.querySelectorAll('.open-contact');
const closeButton=document.querySelector('.modal-close');
const menuToggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('.main-nav');
function openModal(){modal.classList.add('open');modal.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';closeButton.focus()}
function closeModal(){modal.classList.remove('open');modal.setAttribute('aria-hidden','true');document.body.style.overflow='';}
openButtons.forEach(button=>button.addEventListener('click',openModal));
closeButton.addEventListener('click',closeModal);
modal.addEventListener('click',event=>{if(event.target===modal)closeModal()});
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&modal.classList.contains('open'))closeModal()});
menuToggle.addEventListener('click',()=>{const expanded=menuToggle.getAttribute('aria-expanded')==='true';menuToggle.setAttribute('aria-expanded',String(!expanded));nav.classList.toggle('open')});
nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('open');menuToggle.setAttribute('aria-expanded','false')}));
document.getElementById('year').textContent=new Date().getFullYear();
document.getElementById('contactForm').addEventListener('submit',event=>{
  event.preventDefault();
  const data=new FormData(event.currentTarget);
  const subject=encodeURIComponent(`Website enquiry — ${data.get('service')}`);
  const body=encodeURIComponent(`Name: ${data.get('name')}\nEmail: ${data.get('email')}\nService: ${data.get('service')}\n\nMessage:\n${data.get('message')}`);
  window.location.href=`mailto:am2pmmedia@gmail.com?subject=${subject}&body=${body}`;
});