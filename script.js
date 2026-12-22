const catalog = [
  {name:'Club de Nuit Woman',image:'assets/img_3386.jpg',family:'Frescos & Cítricos',price:79900,notes:'Floral · elegante · luminoso',description:'Una fragancia femenina y sofisticada. Ideal para quienes buscan una presencia elegante y versátil.',tag:'FAVORITO'},
  {name:'Club de Nuit Blue Iconic',image:'assets/img_3387.jpg',family:'Frescos & Cítricos',price:52300,notes:'Fresco · aromático · moderno',description:'Una opción fresca y contemporánea para quienes prefieren aromas limpios y con carácter.'},
  {name:'Nitro Red',image:'assets/img_3388-2.jpg',family:'Dulces & Ámbar',price:74900,notes:'Dulce · cálido · envolvente',description:'Una fragancia vibrante y llamativa, perfecta para quienes disfrutan los aromas dulces con personalidad.',tag:'MÁS VENDIDO'},
  {name:'Asad Lattafa',image:'assets/img_3391.jpg',family:'Especiados',price:69900,notes:'Especiado · cálido · intenso',description:'Una fragancia de carácter intenso, pensada para quienes disfrutan aromas con presencia.'},
  {name:'Yara Lattafa',image:'assets/img_3392.jpg',family:'Dulces & Ámbar',price:68400,notes:'Dulce · suave · femenino',description:'Una opción delicada y envolvente para quienes prefieren una estela dulce.'},
  {name:"Supremacy Collector’s Edition",image:'assets/img_3394.jpg',family:'Oud & Maderas',price:75500,notes:'Amaderado · profundo · elegante',description:'Una presentación de colección para quienes buscan una fragancia con personalidad y presencia.'},
  {name:'Fatima Pink',image:'assets/img_3395.jpg',family:'Dulces & Ámbar',price:58900,notes:'Floral · dulce · femenino',description:'Una fragancia de perfil femenino y romántico, con una presentación delicada.'},
  {name:'Colección nocturna',image:'assets/img_3397.jpg',family:'Oud & Maderas',price:82700,notes:'Intenso · moderno · envolvente',description:'Una referencia de carácter oscuro y elegante. Consulta disponibilidad y detalles de esta fragancia.'},
  {name:'Odyssey Mandarin Sky',image:'assets/img_3398.jpg',family:'Dulces & Ámbar',price:61300,notes:'Cítrico · dulce · aromático',description:'Una combinación con energía y calidez para acompañar el día y la noche.'},
  {name:'Ameerat Al Arab',image:'assets/img_3399.jpg',family:'Dulces & Ámbar',price:71900,notes:'Oriental · floral · envolvente',description:'Una fragancia de inspiración oriental, ideal para quienes buscan un aroma distintivo.'},
  {name:'Colección oriental plata',image:'assets/img_3402.jpg',family:'Oud & Maderas',price:86500,notes:'Oriental · profundo · elegante',description:'Una presentación ornamental de inspiración oriental. Escríbenos para confirmar su referencia y perfil.'},
  {name:'Afnan 9PM',image:'assets/img_3404-2.jpg',family:'Dulces & Ámbar',price:89900,notes:'Dulce · especiado · nocturno',description:'Una fragancia intensa y magnética para quienes disfrutan dejar una impresión memorable.',tag:'MÁS VENDIDO'},
  {name:'Yara Collection',image:'assets/img_7322.jpg',family:'Dulces & Ámbar',price:57400,notes:'Dulce · suave · envolvente',description:'Una referencia de la familia Yara. Consulta con nosotros el nombre exacto y su disponibilidad.'},
  {name:'Colección azul ornamental',image:'assets/img_7324.jpg',family:'Frescos & Cítricos',price:79300,notes:'Fresco · aromático',description:'Una fragancia de presentación azul. Contáctanos para confirmar nombre, notas y disponibilidad.'},
  {name:'Armaf Tag-Her',image:'assets/img_7325.jpg',family:'Especiados',price:64800,notes:'Aromático · vibrante · moderno',description:'Una fragancia de carácter actual para quienes buscan un aroma con personalidad.'},
  {name:'Colección nocturna negra',image:'assets/img_7327.jpg',family:'Oud & Maderas',price:55200,notes:'Intenso · amaderado',description:'Una presentación oscura y sofisticada. Consulta con Velaré los detalles de esta referencia.'},
  {name:'The Contention',image:'assets/img_7328.jpg',family:'Oud & Maderas',price:88900,notes:'Amaderado · oriental · profundo',description:'Una fragancia de presencia elegante y envolvente.'},
  {name:'Victoria Lattafa',image:'assets/img_7329.jpg',family:'Dulces & Ámbar',price:67600,notes:'Dulce · floral · delicado',description:'Una opción femenina y delicada para quienes prefieren aromas suaves y memorables.'},
  {name:'Prive Rose',image:'assets/img_7330.jpg',family:'Dulces & Ámbar',price:73800,notes:'Floral · dulce · romántico',description:'Una fragancia floral de carácter romántico. Consulta disponibilidad y presentación.'},
  {name:'Odyssey Homme',image:'assets/img_7332.jpg',family:'Frescos & Cítricos',price:60500,notes:'Aromático · fresco · versátil',description:'Una fragancia versátil para quienes prefieren perfiles frescos y actuales.'},
  {name:'Colección floral rosa',image:'assets/img_7333.jpg',family:'Dulces & Ámbar',price:84900,notes:'Floral · femenino',description:'Una presentación rosa de perfil floral. Escríbenos para confirmar su referencia exacta.'},
  {name:'Colección azul fresca',image:'assets/img_7334.jpg',family:'Frescos & Cítricos',price:56300,notes:'Fresco · ligero · moderno',description:'Una opción fresca y contemporánea. Consulta el nombre y los detalles de esta referencia.'},
  {name:'Colección intensa',image:'assets/img_7335.jpg',family:'Especiados',price:77100,notes:'Intenso · especiado',description:'Una presentación de carácter intenso para quienes buscan una fragancia con presencia.'},
  {name:'Afnan 9AM Dive',image:'assets/img_7337.jpg',family:'Frescos & Cítricos',price:69200,notes:'Fresco · aromático · energético',description:'Una fragancia fresca y dinámica, ideal para quienes prefieren aromas versátiles.'},
  {name:'Amber Oud Al Haramain',image:'assets/img_7341.jpg',family:'Oud & Maderas',price:81800,notes:'Ámbar · oud · amaderado',description:'Una fragancia oriental de carácter cálido y profundo.'}
];

const money = n => '$' + Number(n).toLocaleString('es-CO');
const grid = document.getElementById('productGrid');
const cart = new Map();
const cartDrawer = document.getElementById('cartDrawer');
const overlay = document.getElementById('overlay');
const toast = document.getElementById('toast');
let activeProduct = null;
let toastTimer;
function notify(message){toast.textContent=message;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2500)}
function productPrice(p){return p.price===null?'Consultar precio':money(p.price)}
function renderProducts(list=catalog){
  grid.innerHTML='';
  if(!list.length){grid.innerHTML='<p class="no-results">No encontramos fragancias con esa búsqueda. Prueba con otro nombre o familia.</p>';return}
  list.forEach((p)=>{
    const card=document.createElement('article');card.className='product-card';
    card.innerHTML=`<button class="product-image" type="button" aria-label="Ver ${p.name}"><img src="${p.image}" alt="${p.name}" loading="lazy">${p.tag?`<span class="product-tag">${p.tag}</span>`:''}</button><div class="product-info"><p class="product-brand">VELARÉ PARFUM · ${p.family.toUpperCase()}</p><h3>${p.name}</h3><p class="notes">${p.notes}</p><p class="format">Eau de parfum · presentación según referencia</p><div class="product-bottom"><strong>${productPrice(p)}</strong><button class="add-button" type="button" aria-label="Agregar ${p.name} al carrito">+</button></div></div>`;
    card.querySelector('.product-image').addEventListener('click',()=>showProduct(p));
    card.querySelector('.add-button').addEventListener('click',()=>addToCart(p));
    grid.appendChild(card);
  });
}
function openCart(){cartDrawer.classList.add('open');cartDrawer.setAttribute('aria-hidden','false');overlay.classList.add('active')}
function closeCart(){cartDrawer.classList.remove('open');cartDrawer.setAttribute('aria-hidden','true');overlay.classList.remove('active')}
function addToCart(p){const item=cart.get(p.name)||{...p,qty:0};item.qty++;cart.set(p.name,item);renderCart();notify(`${p.name} se agregó a tu carrito`)}
function renderCart(){
  const items=[...cart.values()];const count=items.reduce((s,p)=>s+p.qty,0);const priced=items.filter(p=>p.price!==null);const subtotal=priced.reduce((s,p)=>s+p.price*p.qty,0);const hasUnpriced=items.some(p=>p.price===null);
  document.getElementById('cartCount').textContent=count;document.getElementById('cartSubtotal').textContent=hasUnpriced?(subtotal?`${money(subtotal)} + por confirmar`:'Por confirmar'):money(subtotal);
  const target=document.getElementById('cartItems');
  if(!count){target.innerHTML='<p class="empty-cart">Tu carrito está esperando una esencia especial.</p>';return}
  target.innerHTML=items.map(p=>`<div class="cart-line"><img src="${p.image}" alt="${p.name}"><div><h3>${p.name}</h3><p>${productPrice(p)} · ${p.family}</p><div class="quantity-controls"><button data-change="-1" data-name="${p.name}" aria-label="Restar">−</button><span>${p.qty}</span><button data-change="1" data-name="${p.name}" aria-label="Sumar">+</button></div></div><button class="remove-item" data-remove="${p.name}">Quitar</button></div>`).join('');
}
document.getElementById('cartItems').addEventListener('click',e=>{const change=e.target.dataset.change;const remove=e.target.dataset.remove;if(change){const item=cart.get(e.target.dataset.name);item.qty+=Number(change);if(item.qty<=0)cart.delete(item.name);renderCart()}if(remove){cart.delete(remove);renderCart()}});
function showProduct(p){activeProduct=p;document.getElementById('modalImage').src=p.image;document.getElementById('modalImage').alt=p.name;document.getElementById('modalTitle').textContent=p.name;document.getElementById('modalFamily').textContent=p.family;document.getElementById('modalNotes').textContent=p.notes;document.getElementById('modalDescription').textContent=p.description;document.getElementById('modalPrice').textContent=productPrice(p);document.getElementById('productModal').classList.add('open')}
document.getElementById('modalAdd').addEventListener('click',()=>{if(activeProduct)addToCart(activeProduct);document.getElementById('productModal').classList.remove('open');openCart()});
document.getElementById('modalClose').addEventListener('click',()=>document.getElementById('productModal').classList.remove('open'));
document.getElementById('productModal').addEventListener('click',e=>{if(e.target.id==='productModal')e.currentTarget.classList.remove('open')});
document.getElementById('cartToggle').addEventListener('click',openCart);document.getElementById('cartClose').addEventListener('click',closeCart);overlay.addEventListener('click',closeCart);
document.querySelectorAll('.family-card').forEach(button=>button.addEventListener('click',()=>{const family=button.dataset.family;renderProducts(catalog.filter(p=>p.family===family));document.getElementById('filterLabel').textContent=`Familia: ${family}`;document.getElementById('catalogo').scrollIntoView({behavior:'smooth'})}));
document.getElementById('clearFilter').addEventListener('click',()=>{renderProducts();document.getElementById('filterLabel').textContent='Mostrando toda la colección';document.getElementById('searchInput').value=''});
document.getElementById('searchToggle').addEventListener('click',()=>{document.getElementById('searchBar').classList.toggle('active');document.getElementById('searchInput').focus()});document.getElementById('searchClose').addEventListener('click',()=>document.getElementById('searchBar').classList.remove('active'));
document.getElementById('searchInput').addEventListener('input',e=>{const q=e.target.value.trim().toLocaleLowerCase('es');const results=catalog.filter(p=>(p.name+' '+p.family+' '+p.notes).toLocaleLowerCase('es').includes(q));renderProducts(results);document.getElementById('filterLabel').textContent=q?`Resultados para: ${q}`:'Mostrando toda la colección';});
const menuToggle=document.getElementById('menuToggle'),mainNav=document.getElementById('mainNav');menuToggle.addEventListener('click',()=>{const open=mainNav.classList.toggle('open');menuToggle.setAttribute('aria-expanded',String(open))});mainNav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{mainNav.classList.remove('open');menuToggle.setAttribute('aria-expanded','false')}));

document.getElementById('checkoutButton').addEventListener('click',()=>{if(!cart.size){notify('Agrega una fragancia antes de continuar');return}const items=[...cart.values()];const unpriced=items.some(p=>p.price===null);const total=items.reduce((s,p)=>s+(p.price||0)*p.qty,0);document.getElementById('checkoutTotal').textContent=unpriced?`${money(total)} + referencias por confirmar`:money(total);closeCart();document.getElementById('checkoutModal').classList.add('open')});
document.getElementById('checkoutClose').addEventListener('click',()=>document.getElementById('checkoutModal').classList.remove('open'));
document.getElementById('checkoutForm').addEventListener('submit',e=>{e.preventDefault();const data=new FormData(e.currentTarget);const customer=data.get('customer');const payment=data.get('payment');const items=[...cart.values()];const summary=items.map(p=>`${p.qty} × ${p.name}`).join(', ');document.getElementById('thankYouMessage').textContent=`Gracias, ${customer}. Hemos preparado tu solicitud para: ${summary}. Método de pago preferido: ${payment}. En esta demostración no se envía ni cobra el pedido; Velaré debe confirmar disponibilidad, entrega y pago.`;document.getElementById('checkoutModal').classList.remove('open');document.getElementById('thankYouModal').classList.add('open');cart.clear();renderCart();e.currentTarget.reset()});
document.getElementById('thankYouClose').addEventListener('click',()=>document.getElementById('thankYouModal').classList.remove('open'));

document.getElementById('contactForm').addEventListener('submit',e=>{
  e.preventDefault();
  const data=new FormData(e.currentTarget);
  const name=String(data.get('name')||'').trim();
  const email=String(data.get('email')||'').trim();
  const phone=String(data.get('phone')||'').trim();
  const message=String(data.get('message')||'').trim();
  const confirmation=document.getElementById('contactConfirmation');
  confirmation.textContent=`Gracias, ${name}. Tus datos están completos en este formulario de demostración. Para que Velaré reciba tu consulta, falta conectar el formulario a un correo o servicio de atención.`;
  confirmation.classList.add('visible');
  e.currentTarget.reset();
});

renderProducts();renderCart();
