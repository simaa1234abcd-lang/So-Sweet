(() => {
 document.addEventListener('DOMContentLoaded',()=>{
  const menu=document.getElementById('mainNav');
  document.getElementById('menuToggle')?.addEventListener('click',()=>menu?.classList.toggle('open'));
  menu?.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>menu.classList.remove('open')));
  // Product search, category filtering and sorting are combined so they can be used together.
  const search=document.getElementById('productSearch'), grid=document.getElementById('productGrid'), sort=document.getElementById('sortProducts'), empty=document.getElementById('noResults');
  let category='all';
  function filterProducts(){if(!grid)return;const term=(search?.value||'').trim().toLowerCase();let cards=[...grid.querySelectorAll('.product-card')];cards.forEach(card=>{const matchCategory=category==='all'||card.dataset.category===category;const matchText=card.dataset.name.includes(term)||card.textContent.toLowerCase().includes(term);card.hidden=!(matchCategory&&matchText);});if(sort){cards.sort((a,b)=>{if(sort.value==='low')return +a.dataset.price- +b.dataset.price;if(sort.value==='high')return +b.dataset.price- +a.dataset.price;if(sort.value==='az')return a.dataset.name.localeCompare(b.dataset.name);return 0;});cards.forEach(card=>grid.appendChild(card));}empty.hidden=cards.some(card=>!card.hidden);}
  search?.addEventListener('input',filterProducts);sort?.addEventListener('change',filterProducts);
  document.querySelectorAll('.filter-chip').forEach(btn=>btn.addEventListener('click',()=>{category=btn.dataset.filter;document.querySelectorAll('.filter-chip').forEach(chip=>chip.classList.toggle('active',chip===btn));filterProducts();}));
  const contact=document.getElementById('contactForm');contact?.addEventListener('submit',event=>{event.preventDefault();document.getElementById('contactFeedback').textContent='Thank you! Your message is ready in this demo. No message was sent to a server.';contact.reset();});
  const tabs=document.querySelectorAll('.auth-tab');tabs.forEach(tab=>tab.addEventListener('click',()=>{tabs.forEach(t=>t.classList.toggle('active',t===tab));const signup=tab.dataset.auth==='signup';document.getElementById('signInForm').hidden=signup;document.getElementById('signUpForm').hidden=!signup;}));
  [['signInForm','signInFeedback','Welcome back! Sign-in is a front-end demo; no account service is connected.'],['signUpForm','signUpFeedback','Thanks for joining! Account creation is a front-end demo; no data was sent.']].forEach(([formId,feedbackId,message])=>{document.getElementById(formId)?.addEventListener('submit',event=>{event.preventDefault();document.getElementById(feedbackId).textContent=message;event.currentTarget.reset();});});
 });
})();
