const prices = {50:20,75:30,100:40};
const inputs = [...document.querySelectorAll('.price-option input')];
const money = n => '₹' + n.toFixed(2).replace(/\.00$/,'');
function calculate(){
  let qty=0, subtotal=0, selections=[];
  inputs.forEach(input=>{
    const count=Math.max(0,Math.floor(Number(input.value)||0));
    const size=Number(input.dataset.size);
    qty+=count; subtotal+=count*prices[size];
    if(count) selections.push(`${count} × ${size}g`);
  });
  const discount=qty>=5?subtotal*.20:0;
  const total=subtotal-discount;
  document.getElementById('qty').textContent=`${qty} bars`;
  document.getElementById('subtotal').textContent=money(subtotal);
  document.getElementById('discount').textContent='−'+money(discount);
  document.getElementById('total').textContent=money(total);
  document.getElementById('offer-message').textContent=qty>=5?'20% pack discount applied. Mixed sizes are included.':`Add ${5-qty} more bar(s) to unlock 20% off.`;
  return {qty,subtotal,discount,total,selections};
}
inputs.forEach(i=>i.addEventListener('input',calculate));
document.getElementById('whatsapp-order').addEventListener('click',()=>{
  const o=calculate();
  if(!o.qty){alert('Please select at least one soap bar first.');return;}
  const message=`Hello RL ORGANICS! I would like to enquire about NEER SPARSH Herbal Soap.\\n\\nSelection: ${o.selections.join(', ')}\\nTotal bars: ${o.qty}\\nSubtotal: ${money(o.subtotal)}\\nPack discount: ${money(o.discount)}\\nEstimated total: ${money(o.total)}\\n\\nPlease confirm availability and order details.`;
  window.open('https://wa.me/918076032820?text='+encodeURIComponent(message),'_blank','noopener');
});
const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('.nav');
toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');}));
document.getElementById('year').textContent=new Date().getFullYear();
calculate();
