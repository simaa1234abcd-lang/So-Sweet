(() => {
  const STORAGE_KEY = 'sosweet-cart-v2';
  let cart = [];
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    // Migrate the original project's cart so existing saved items are not lost.
    cart = JSON.parse(saved || localStorage.getItem('cart') || '[]');
  } catch { cart = []; }
  if (!Array.isArray(cart)) cart = [];
  cart = cart.filter(item => item && typeof item.name === 'string' && Number.isFinite(Number(item.price)) && Number(item.price) >= 0)
    .map(item => ({ name: item.name, price: Number(item.price), quantity: Math.max(1, Math.floor(Number(item.quantity) || 1)) }));
  const $ = id => document.getElementById(id);
  const money = value => '$' + Number(value).toFixed(2);
  function persist() { localStorage.setItem(STORAGE_KEY, JSON.stringify(cart)); render(); }
  function render() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    if ($('cart-count')) $('cart-count').textContent = count;
    const list = $('cartItems'); if (!list) return;
    list.innerHTML = '';
    $('cartEmpty').hidden = cart.length > 0;
    cart.forEach((item, index) => {
      const row = document.createElement('div'); row.className = 'cart-line';
      const info = document.createElement('div');
      const title = document.createElement('h4'); title.textContent = item.name;
      const unit = document.createElement('small'); unit.textContent = money(item.price) + ' each';
      const actions = document.createElement('div'); actions.className = 'cart-line-actions';
      const minus = document.createElement('button'); minus.className = 'qty-btn'; minus.textContent = '−'; minus.setAttribute('aria-label','Decrease quantity'); minus.addEventListener('click', () => changeQty(index,-1));
      const qty = document.createElement('span'); qty.textContent = item.quantity;
      const plus = document.createElement('button'); plus.className = 'qty-btn'; plus.textContent = '+'; plus.setAttribute('aria-label','Increase quantity'); plus.addEventListener('click', () => changeQty(index,1));
      const remove = document.createElement('button'); remove.className = 'remove-btn'; remove.textContent = 'Remove'; remove.addEventListener('click', () => removeItem(index));
      actions.append(minus,qty,plus,remove); info.append(title,unit,actions);
      const lineTotal = document.createElement('strong'); lineTotal.className = 'cart-line-price'; lineTotal.textContent = money(item.price * item.quantity);
      row.append(info,lineTotal); list.append(row);
    });
    $('cartTotal').textContent = money(cart.reduce((sum,item)=>sum+item.price*item.quantity,0));
  }
  function changeQty(index, delta) { if (!cart[index]) return; cart[index].quantity += delta; if (cart[index].quantity <= 0) cart.splice(index,1); persist(); }
  function removeItem(index) { cart.splice(index,1); persist(); }
  function openCart() { $('cartDrawer').classList.add('open'); $('drawerBackdrop').classList.add('visible'); $('cartDrawer').setAttribute('aria-hidden','false'); document.body.style.overflow='hidden'; }
  function closeCart() { $('cartDrawer').classList.remove('open'); $('drawerBackdrop').classList.remove('visible'); $('cartDrawer').setAttribute('aria-hidden','true'); document.body.style.overflow=''; }
  function addItem(button) { const name=button.dataset.name, price=Number(button.dataset.price); if(!name || !Number.isFinite(price) || price<0)return; const found=cart.find(item=>item.name===name); if(found)found.quantity++; else cart.push({name,price,quantity:1}); persist(); button.classList.add('added'); setTimeout(()=>button.classList.remove('added'),350); }
  document.addEventListener('DOMContentLoaded',()=>{
    document.querySelectorAll('.add-to-cart').forEach(button=>button.addEventListener('click',()=>addItem(button)));
    $('cartOpen')?.addEventListener('click',openCart); $('cartClose')?.addEventListener('click',closeCart); $('drawerBackdrop')?.addEventListener('click',closeCart);
    $('checkoutBtn')?.addEventListener('click',()=>{ if(!cart.length){alert('Your bag is empty. Add a treat first!');return;} const total=cart.reduce((sum,item)=>sum+item.price*item.quantity,0); alert('Thank you! Your demo order total is '+money(total)+'. Checkout is a front-end demo.'); cart=[]; persist(); closeCart(); });
    document.addEventListener('keydown',event=>{if(event.key==='Escape')closeCart();}); render();
  });
})();
