(() => {
  const $ = (s) => document.querySelector(s);
  const money = (value, currency) => value == null || value === "" ? "Consultar precio" :
    new Intl.NumberFormat("es", { style: "currency", currency, maximumFractionDigits: 0 }).format(Number(value));
  const products = Array.isArray(window.PRODUCTS) ? window.PRODUCTS : [];
  const config = window.STORE_CONFIG || { whatsapp: "5358890666", storeName: "Tienda" };
  let category = "Todos", search = "", cart = [];
  let currency = "USD";

  const categories = ["Todos", ...new Set(products.map(p => p.categoria).filter(Boolean))];
  const categoryList = $("#categoryList");
  const grid = $("#productGrid");

  function waUrl(message) {
    return `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(message)}`;
  }
  function renderCategories() {
    categoryList.innerHTML = categories.map(c =>
      `<button class="category-chip ${c === category ? "active" : ""}" data-category="${escapeHtml(c)}">${escapeHtml(c)}</button>`
    ).join("");
  }
  function renderProducts() {
    const filtered = products.filter(p =>
      (category === "Todos" || p.categoria === category) &&
      `${p.nombre} ${p.categoria} ${p.descripcion}`.toLowerCase().includes(search)
    );
    $("#resultsLabel").textContent = `${filtered.length} producto${filtered.length === 1 ? "" : "s"}`;
    if (!filtered.length) {
      grid.innerHTML = `<div class="empty-results">No encontramos productos con esa búsqueda. <br>Escríbenos por WhatsApp y consulta por otros modelos.</div>`;
      return;
    }
    grid.innerHTML = filtered.map(p => `
      <article class="product-card">
        <div class="product-image">
          <span class="product-tag">${escapeHtml(p.etiqueta || p.categoria)}</span>
          <img src="${escapeAttr(p.imagen)}" alt="${escapeAttr(p.nombre)}" loading="lazy" width="600" height="500">
        </div>
        <div class="product-info">
          <span class="product-category">${escapeHtml(p.categoria)}</span>
          <h3>${escapeHtml(p.nombre)}</h3>
          <p class="product-description">${escapeHtml(p.descripcion || "")}</p>
          <div class="product-price">${money(p.precios?.[currency], currency)} <small>${p.precios?.[currency] == null ? "" : currency}</small></div>
          <div class="product-actions">
            <button class="add-button" data-add="${escapeAttr(p.id)}">Añadir al pedido +</button>
            <button class="detail-button" data-ask="${escapeAttr(p.id)}" aria-label="Consultar ${escapeAttr(p.nombre)}">Consultar</button>
          </div>
        </div>
      </article>`).join("");
  }
  function escapeHtml(v) { return String(v ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])); }
  function escapeAttr(v) { return escapeHtml(v); }
  function addToCart(id) {
    const p = products.find(x => x.id === id); if (!p) return;
    const item = cart.find(x => x.id === id);
    if (item) item.qty++; else cart.push({ id, qty: 1 });
    renderCart(); toast(`${p.nombre} añadido al pedido`);
  }
  function renderCart() {
    $("#cartCount").textContent = cart.reduce((n, x) => n + x.qty, 0);
    if (!cart.length) $("#cartItems").innerHTML = `<div class="empty-cart">Aún no has añadido productos.</div>`;
    else $("#cartItems").innerHTML = cart.map(item => {
      const p = products.find(x => x.id === item.id);
      return `<div class="cart-item">
        <img src="${escapeAttr(p.imagen)}" alt="">
        <div><strong>${escapeHtml(p.nombre)}</strong><small>${money(p.precios?.[currency], currency)} · ${currency}</small>
          <div class="quantity"><button data-minus="${p.id}" aria-label="Restar">−</button><span>${item.qty}</span><button data-plus="${p.id}" aria-label="Sumar">+</button></div>
        </div><button class="remove-item" data-remove="${p.id}" aria-label="Eliminar">×</button>
      </div>`;
    }).join("");
    const allPriced = cart.length && cart.every(item => products.find(p => p.id === item.id)?.precios?.[currency] != null);
    const total = cart.reduce((sum, item) => sum + (Number(products.find(p => p.id === item.id)?.precios?.[currency]) || 0) * item.qty, 0);
    $("#cartTotal").textContent = allPriced
      ? `Total estimado: ${money(total, currency)}`
      : "Total: pendiente de confirmar por WhatsApp";
    $("#cartCurrency").value = currency;
  }
  function openCart() { $("#cartDrawer").classList.add("open"); $("#cartBackdrop").classList.add("show"); $("#cartDrawer").setAttribute("aria-hidden", "false"); }
  function closeCart() { $("#cartDrawer").classList.remove("open"); $("#cartBackdrop").classList.remove("show"); $("#cartDrawer").setAttribute("aria-hidden", "true"); }
  function toast(message) { const el = $("#toast"); el.textContent = message; el.classList.add("show"); setTimeout(() => el.classList.remove("show"), 1900); }
  function sendOrder() {
    if (!cart.length) { toast("Añade al menos un producto."); return; }
    const lines = cart.map(item => {
      const p = products.find(x => x.id === item.id);
      return `• ${p.nombre} x${item.qty} — ${money(p.precios?.[currency], currency)}`;
    });
    const message = `Hola, quiero consultar este pedido:\n\n${lines.join("\n")}\n\nMoneda preferida: ${currency}\n\n¿Podrían confirmarme disponibilidad, precio final y condiciones de entrega?`;
    window.open(waUrl(message), "_blank", "noopener,noreferrer");
  }

  categoryList.addEventListener("click", e => {
    const b = e.target.closest("[data-category]"); if (!b) return;
    category = b.dataset.category; renderCategories(); renderProducts();
  });
  grid.addEventListener("click", e => {
    const add = e.target.closest("[data-add]"), ask = e.target.closest("[data-ask]");
    if (add) addToCart(add.dataset.add);
    if (ask) {
      const p = products.find(x => x.id === ask.dataset.ask);
      window.open(waUrl(`Hola, quisiera información sobre: ${p.nombre}.\nMoneda de consulta: ${currency}.\n¿Podrían confirmarme precio y disponibilidad?`), "_blank", "noopener,noreferrer");
    }
  });
  $("#searchInput").addEventListener("input", e => { search = e.target.value.trim().toLowerCase(); renderProducts(); });
  $("#currencySelect").addEventListener("change", e => { currency = e.target.value; $("#cartCurrency").value = currency; renderProducts(); renderCart(); });
  $("#cartCurrency").addEventListener("change", e => { currency = e.target.value; $("#currencySelect").value = currency; renderProducts(); renderCart(); });
  $("#openCart").addEventListener("click", openCart);
  $("#closeCart").addEventListener("click", closeCart);
  $("#cartBackdrop").addEventListener("click", closeCart);
  $("#sendOrder").addEventListener("click", sendOrder);
  $("#cartItems").addEventListener("click", e => {
    const plus = e.target.closest("[data-plus]"), minus = e.target.closest("[data-minus]"), remove = e.target.closest("[data-remove]");
    const id = (plus || minus || remove)?.dataset.plus || (plus || minus || remove)?.dataset.minus || (plus || minus || remove)?.dataset.remove;
    if (!id) return;
    const item = cart.find(x => x.id === id);
    if (remove) cart = cart.filter(x => x.id !== id);
    else if (plus) item.qty++;
    else if (minus) { item.qty--; if (item.qty <= 0) cart = cart.filter(x => x.id !== id); }
    renderCart();
  });
  const genericMessage = `Hola, quisiera información sobre los electrodomésticos disponibles.`;
  $("#askWhatsApp").href = waUrl(genericMessage);
  $("#footerWhatsApp").href = waUrl(genericMessage);
  $("#year").textContent = new Date().getFullYear();
  $("#searchToggle").addEventListener("click", () => { $("#searchInput").focus(); $("#searchBox").scrollIntoView({ behavior: "smooth", block: "center" }); });
  $("#menuToggle").addEventListener("click", () => document.querySelector("#catalogo").scrollIntoView({ behavior: "smooth" }));
  renderCategories(); renderProducts(); renderCart();
})();