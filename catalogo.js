(() => {
  const params = new URLSearchParams(window.location.search);
  const initialQuery = (params.get("q") || "").trim();
  const input = document.getElementById("catalogSearchInput");
  const form = document.getElementById("catalogSearchForm");
  const grid = document.getElementById("resultsGrid");
  const title = document.getElementById("resultsTitle");
  const summary = document.getElementById("resultsSummary");
  const empty = document.getElementById("noResults");
  const currencySelect = document.getElementById("resultsCurrency");
  const config = window.STORE_CONFIG || {whatsapp:"5358890666"};
  let currency = "USD";
  let cart = (()=>{try{return JSON.parse(localStorage.getItem("surtidogo_cart")||"[]")}catch(_){return []}})();
  const saveCart = () => {try{localStorage.setItem("surtidogo_cart",JSON.stringify(cart))}catch(_){}};
  function updateCartCount(){const el=document.getElementById("catalogCartCount");if(el)el.textContent=cart.reduce((n,item)=>n+(Number(item.qty)||0),0);}
  function addToCart(id){const product=all.find(p=>String(p.id)===String(id));if(!product)return;const item=cart.find(x=>String(x.id)===String(id));if(item)item.qty++;else cart.push({id,qty:1});saveCart();updateCartCount();const btn=grid.querySelector(`[data-add="${CSS.escape(String(id))}"]`);if(btn){const old=btn.textContent;btn.textContent="Añadido ✓";setTimeout(()=>btn.textContent=old,1100);}}

  const all = [
    ...(window.PRODUCTS || []),
    ...(window.COMBOS || []),
    ...(window.MOTOR_OILS || [])
  ];
  const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const money = v => v == null || v === "" ? "Consultar precio" :
    new Intl.NumberFormat("es", {style:"currency",currency,maximumFractionDigits:2}).format(Number(v));

  function render(query) {
    const q = query.trim().toLocaleLowerCase("es");
    const found = q ? all.filter(p => `${p.nombre} ${p.categoria} ${p.descripcion}`.toLocaleLowerCase("es").includes(q)) : all;
    title.textContent = q ? `Resultados para: “${query.trim()}”` : "Todos los productos";
    summary.textContent = `${found.length} ${found.length === 1 ? "producto encontrado" : "productos encontrados"}.`;
    empty.hidden = found.length !== 0;
    grid.innerHTML = found.map(p => `
      <article class="product-card">
        <div class="product-image"><img src="${esc(p.imagen)}" alt="${esc(p.nombre)}" loading="lazy" referrerpolicy="no-referrer"></div>
        <div class="product-info"><span class="product-category">${esc(p.categoria)}</span><h3>${esc(p.nombre)}</h3>
        <p class="product-description">${esc(p.descripcion || "")}</p>
        <div class="product-price">${money(p.precios?.[currency])} <small>${p.precios?.[currency] == null ? "" : currency}</small></div>
        <button class="add-button" type="button" data-add="${esc(p.id)}">Agregar al carrito</button></div>
      </article>`).join("");
  }

  grid.addEventListener("click", e=>{const btn=e.target.closest("[data-add]");if(btn)addToCart(btn.dataset.add);});
  input.value = initialQuery;
  form.addEventListener("submit", e => {
    e.preventDefault();
    const q = input.value.trim();
    const url = q ? `catalogo.html?q=${encodeURIComponent(q)}` : "catalogo.html";
    history.replaceState(null, "", url);
    render(q);
  });
  currencySelect.addEventListener("change", () => { currency = currencySelect.value; render(input.value); });
  render(initialQuery);
  updateCartCount();
})();