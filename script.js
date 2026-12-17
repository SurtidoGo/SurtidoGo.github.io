(() => {
  const $ = (s) => document.querySelector(s);
  const config = window.STORE_CONFIG || {storeName:"SurtidoGo",whatsapp:"5358890666"};
  const products = [...(window.PRODUCTS||[]), ...(window.COMBOS||[]), ...(window.MOTOR_OILS||[])];
  let currency = "USD", cart = (()=>{try{return JSON.parse(localStorage.getItem("surtidogo_cart")||"[]")}catch(_){return []}})();
  const saveCart = () => { try{localStorage.setItem("surtidogo_cart",JSON.stringify(cart));}catch(_){} };
  const money = (v,c) => v == null || v === "" ? "Consultar precio" : new Intl.NumberFormat("es", {style:"currency",currency:c,maximumFractionDigits:2}).format(Number(v));
  const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const wa = msg => `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(msg)}`;
  function toast(msg){const el=$("#toast");el.textContent=msg;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),1900);}
  function renderCards(list,target,{filter=true,showEmpty=true}={}){
    const host=$(target); if(!host)return;
    const filtered=list;
    host.innerHTML=filtered.length?filtered.map(p=>`
      <article class="product-card">
        <div class="product-image"><img src="${esc(p.imagen)}" alt="${esc(p.nombre)}" loading="lazy" referrerpolicy="no-referrer" onerror="this.onerror=null;this.src='images/foto-pendiente.svg'"></div>
        <div class="product-info"><span class="product-category">${esc(p.categoria)}</span><h3>${esc(p.nombre)}</h3>
        <p class="product-description">${esc(p.descripcion||"")}</p>
        <div class="product-price">${money(p.precios?.[currency],currency)} <small>${p.precios?.[currency]==null?"":currency}</small></div>
        <button class="add-button" data-add="${esc(p.id)}">Agregar al carrito</button></div>
      </article>`).join(""):(showEmpty?`<div class="empty-results">No encontramos coincidencias. Prueba otra búsqueda o consúltanos por WhatsApp.</div>`:"");
  }
  function renderAll(){
    const all=window.PRODUCTS||[];
    // La portada muestra solo 4 destacados. El catálogo completo vive en catalogo.html.
    renderCards(all.slice(0,4),"#productGrid",{filter:false,showEmpty:false});
    // Combos y aceites son secciones independientes: no deben recibir el filtro del buscador.
    renderCards(window.COMBOS||[],"#comboGrid",{filter:false,showEmpty:false});
    renderCards(window.MOTOR_OILS||[],"#oilGrid",{filter:false,showEmpty:false});
  }
  function renderCart(){
    saveCart();
    const count=cart.reduce((n,x)=>n+x.qty,0);$("#cartCount").textContent=count;$("#mobileCartCount").textContent=count;
    $("#cartItems").innerHTML=cart.length?cart.map(item=>{const p=products.find(x=>x.id===item.id);return `<div class="cart-item"><img src="${esc(p.imagen)}" alt=""><div><strong>${esc(p.nombre)}</strong><small>${money(p.precios?.[currency],currency)} · ${currency}</small><div class="quantity"><button data-minus="${esc(p.id)}">−</button><span>${item.qty}</span><button data-plus="${esc(p.id)}">+</button></div></div><button class="remove-item" data-remove="${esc(p.id)}" aria-label="Eliminar">×</button></div>`}).join(""):`<div class="empty-cart">Tu carrito está vacío.</div>`;
    const priced=cart.length&&cart.every(i=>products.find(p=>p.id===i.id)?.precios?.[currency]!=null);
    const total=cart.reduce((sum,i)=>sum+(Number(products.find(p=>p.id===i.id)?.precios?.[currency])||0)*i.qty,0);
    $("#cartTotal").textContent=priced?`Total estimado: ${money(total,currency)}`:"Total pendiente de confirmar por WhatsApp";
    $("#cartCurrency").value=currency;
  }
  function add(id){const p=products.find(x=>x.id===id);if(!p)return;const item=cart.find(x=>x.id===id);if(item)item.qty++;else cart.push({id,qty:1});renderCart();toast(`${p.nombre} añadido al carrito`);}
  function openCart(){$("#cartDrawer").classList.add("open");$("#cartBackdrop").classList.add("show");$("#cartDrawer").setAttribute("aria-hidden","false");}
  function closeCart(){$("#cartDrawer").classList.remove("open");$("#cartBackdrop").classList.remove("show");$("#cartDrawer").setAttribute("aria-hidden","true");}
  function openMenu(){$("#sideMenu").classList.add("open");$("#menuBackdrop").classList.add("show");$("#sideMenu").setAttribute("aria-hidden","false");$("#menuToggle").setAttribute("aria-expanded","true");}
  function closeMenu(){$("#sideMenu").classList.remove("open");$("#menuBackdrop").classList.remove("show");$("#sideMenu").setAttribute("aria-hidden","true");$("#menuToggle").setAttribute("aria-expanded","false");}
  function sendOrder(){
    if(!cart.length){toast("Añade al menos un producto.");return;}
    const lines=cart.map(i=>{const p=products.find(x=>x.id===i.id);return `• ${p.nombre} x${i.qty} — ${money(p.precios?.[currency],currency)}`;});
    const priced=cart.every(i=>products.find(p=>p.id===i.id)?.precios?.[currency]!=null);
    const total=cart.reduce((sum,i)=>sum+(Number(products.find(p=>p.id===i.id)?.precios?.[currency])||0)*i.qty,0);
    const totalLine=priced?`Total estimado del pedido: ${money(total,currency)}`:"Total del pedido: pendiente de confirmar";
    const msg=`Hola, SurtidoGo. Quisiera realizar esta solicitud de pedido:\n\n${lines.join("\n")}\n\n${totalLine}\nMoneda preferida: ${currency}\n\nPor favor, confirmen disponibilidad, precio final y condiciones de entrega.`;
    window.open(wa(msg),"_blank","noopener,noreferrer");
  }
  document.addEventListener("click",e=>{
    const addBtn=e.target.closest("[data-add]");if(addBtn)add(addBtn.dataset.add);
    const plus=e.target.closest("[data-plus]"),minus=e.target.closest("[data-minus]"),remove=e.target.closest("[data-remove]");
    const control=plus||minus||remove;
    if(control){const id=control.dataset.plus||control.dataset.minus||control.dataset.remove;const item=cart.find(x=>x.id===id);if(remove)cart=cart.filter(x=>x.id!==id);else if(plus)item.qty++;else if(--item.qty<=0)cart=cart.filter(x=>x.id!==id);renderCart();}
    const info=e.target.closest("[data-info]");if(info)toast(info.dataset.info);
  });
  const homeSearchForm=$("#homeSearchForm");
  if(homeSearchForm) homeSearchForm.addEventListener("submit",e=>{
    e.preventDefault();
    const term=$("#searchInput").value.trim();
    if(term) window.location.href=`catalogo.html?q=${encodeURIComponent(term)}`;
    else window.location.href="catalogo.html";
  });
  $("#currencySelect").addEventListener("change",e=>{currency=e.target.value;$("#cartCurrency").value=currency;renderAll();renderCart();});
  $("#cartCurrency").addEventListener("change",e=>{currency=e.target.value;$("#currencySelect").value=currency;renderAll();renderCart();});
  $("#openCart").addEventListener("click",openCart);$("#mobileOpenCart").addEventListener("click",openCart);
  $("#closeCart").addEventListener("click",closeCart);$("#cartBackdrop").addEventListener("click",closeCart);$("#sendOrder").addEventListener("click",sendOrder);
  $("#menuToggle").addEventListener("click",openMenu);$("#closeMenu").addEventListener("click",closeMenu);$("#menuBackdrop").addEventListener("click",closeMenu);
  document.querySelectorAll(".side-menu a").forEach(a=>a.addEventListener("click",closeMenu));
  $("#accountEntry").addEventListener("click",()=>toast("Las cuentas de clientes se activarán al conectar un servicio seguro de registro e inicio de sesión."));
  const contactMsg="Hola, quisiera información sobre los productos y servicios de SurtidoGo.";
  ["#footerWhatsApp","#menuSupport","#mobileWhatsApp"].forEach(sel=>{const el=$(sel);if(el)el.href=wa(contactMsg);});
  const remittanceLink=$("#promoWhatsApp");
  if(remittanceLink)remittanceLink.href=wa("Hola, quisiera información sobre el servicio de remesas a Cuba. ¿Puedo enviar desde mi país y cómo se realiza la entrega en Cuba?");
  $("#year").textContent=new Date().getFullYear();

  // Carrusel publicitario editable desde products.js. Cambia cada 4,5 segundos.
  const slides=window.PROMO_SLIDES||[];let slideIndex=0,slideTimer;
  function showSlide(i){
    if(!slides.length)return;slideIndex=(i+slides.length)%slides.length;const s=slides[slideIndex];
    $("#heroKicker").textContent=s.kicker||"SURTIDOGO";$("#heroTitle").innerHTML=s.titulo||"";$("#heroText").textContent=s.texto||"";
    $("#heroLink").textContent=s.boton||"Ver más";$("#heroLink").href=s.enlace||"#ofertas";$("#heroImage").src=s.imagen||"images/foto-pendiente.svg";$("#heroImage").onerror=()=>{$("#heroImage").onerror=null;$("#heroImage").src="images/foto-pendiente.svg";};$("#heroImage").alt=s.alt||"Imagen referencial SurtidoGo";
    $("#sliderDots").innerHTML=slides.map((_,n)=>`<button class="${n===slideIndex?"active":""}" data-slide="${n}" aria-label="Mostrar anuncio ${n+1}"></button>`).join("");
  }
  $("#sliderDots").addEventListener("click",e=>{const b=e.target.closest("[data-slide]");if(!b)return;showSlide(Number(b.dataset.slide));restartSlider();});
  function restartSlider(){clearInterval(slideTimer);if(slides.length>1)slideTimer=setInterval(()=>showSlide(slideIndex+1),4500);}
  showSlide(0);restartSlider();renderAll();renderCart();
  if(window.location.hash==="#carrito")openCart();
})();