(() => {
  const $ = (s) => document.querySelector(s);
  const config = window.STORE_CONFIG || {
    storeName: "SurtidoGo",
    whatsapp: "5358890666"
  };

  const products = [
    ...(window.PRODUCTS || []),
    ...(window.COMBOS || []),
    ...(window.MOTOR_OILS || [])
  ];

  let currency = "USD";

  let cart = (() => {
    try {
      return JSON.parse(localStorage.getItem("surtidogo_cart") || "[]");
    } catch (_) {
      return [];
    }
  })();

  const saveCart = () => {
    try {
      localStorage.setItem("surtidogo_cart", JSON.stringify(cart));
    } catch (_) {}
  };

  const money = (v, c) =>
    v == null || v === ""
      ? "Consultar precio"
      : new Intl.NumberFormat("es", {
          style: "currency",
          currency: c,
          maximumFractionDigits: 2
        }).format(Number(v));

  const esc = v =>
    String(v ?? "").replace(/[&<>"']/g, c => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[c]));

  const wa = msg =>
    `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(msg)}`;

  function toast(msg) {
    const el = $("#toast");
    if (!el) return;

    el.textContent = msg;
    el.classList.add("show");

    setTimeout(() => el.classList.remove("show"), 1900);
  }

  function renderCards(list, target, { showEmpty = true } = {}) {
    const host = $(target);
    if (!host) return;

    host.innerHTML = list.length
      ? list.map(p => `
        <article class="product-card">
          <div class="product-image">
            <img
              src="${esc(p.imagen)}"
              alt="${esc(p.nombre)}"
              loading="lazy"
              referrerpolicy="no-referrer"
              onerror="this.onerror=null;this.src='images/foto-pendiente.svg'"
            >
          </div>

          <div class="product-info">
            <span class="product-category">${esc(p.categoria)}</span>
            <h3>${esc(p.nombre)}</h3>
            <p class="product-description">${esc(p.descripcion || "")}</p>

            <div class="product-price">
              ${money(p.precios?.[currency], currency)}
              <small>${p.precios?.[currency] == null ? "" : currency}</small>
            </div>

            <button class="add-button" data-add="${esc(p.id)}">
              Agregar al carrito
            </button>
          </div>
        </article>
      `).join("")
      : (
          showEmpty
            ? `<div class="empty-results">No encontramos coincidencias.</div>`
            : ""
        );
  }

  function renderAll() {
    const all = window.PRODUCTS || [];

    // Cuatro productos destacados en la página principal.
    renderCards(all.slice(0, 4), "#productGrid", {
      showEmpty: false
    });

    // Sección de combos.
    renderCards(window.COMBOS || [], "#comboGrid", {
      showEmpty: false
    });

    // Sección de aceites para motor.
    renderCards(window.MOTOR_OILS || [], "#oilGrid", {
      showEmpty: false
    });
  }

  function renderCart() {
    saveCart();

    const count = cart.reduce((n, x) => n + x.qty, 0);

    if ($("#cartCount")) $("#cartCount").textContent = count;
    if ($("#mobileCartCount")) $("#mobileCartCount").textContent = count;

    const cartItems = $("#cartItems");

    if (cartItems) {
      cartItems.innerHTML = cart.length
        ? cart.map(item => {
            const p = products.find(x => x.id === item.id);
            if (!p) return "";

            return `
              <div class="cart-item">
                <img src="${esc(p.imagen)}" alt="">
                <div>
                  <strong>${esc(p.nombre)}</strong>
                  <small>${money(p.precios?.[currency], currency)} · ${currency}</small>
                  <div class="quantity">
                    <button data-minus="${esc(p.id)}">−</button>
                    <span>${item.qty}</span>
                    <button data-plus="${esc(p.id)}">+</button>
                  </div>
                </div>
                <button class="remove-item" data-remove="${esc(p.id)}" aria-label="Eliminar">×</button>
              </div>
            `;
          }).join("")
        : `<div class="empty-cart">Tu carrito está vacío.</div>`;
    }

    const priced = cart.length &&
      cart.every(i => products.find(p => p.id === i.id)?.precios?.[currency] != null);

    const total = cart.reduce((sum, i) => {
      const p = products.find(x => x.id === i.id);
      return sum + (Number(p?.precios?.[currency]) || 0) * i.qty;
    }, 0);

    if ($("#cartTotal")) {
      $("#cartTotal").textContent = priced
        ? `Total estimado: ${money(total, currency)}`
        : "Total pendiente de confirmar por WhatsApp";
    }

    if ($("#cartCurrency")) {
      $("#cartCurrency").value = currency;
    }
  }

  function add(id) {
    const p = products.find(x => x.id === id);
    if (!p) return;

    const item = cart.find(x => x.id === id);

    if (item) {
      item.qty++;
    } else {
      cart.push({ id, qty: 1 });
    }

    renderCart();
    toast(`${p.nombre} añadido al carrito`);
  }

  function openCart() {
    $("#cartDrawer")?.classList.add("open");
    $("#cartBackdrop")?.classList.add("show");
    $("#cartDrawer")?.setAttribute("aria-hidden", "false");
  }

  function closeCart() {
    $("#cartDrawer")?.classList.remove("open");
    $("#cartBackdrop")?.classList.remove("show");
    $("#cartDrawer")?.setAttribute("aria-hidden", "true");
  }

  function openMenu() {
    $("#sideMenu")?.classList.add("open");
    $("#menuBackdrop")?.classList.add("show");
    $("#sideMenu")?.setAttribute("aria-hidden", "false");
    $("#menuToggle")?.setAttribute("aria-expanded", "true");
  }

  function closeMenu() {
    $("#sideMenu")?.classList.remove("open");
    $("#menuBackdrop")?.classList.remove("show");
    $("#sideMenu")?.setAttribute("aria-hidden", "true");
    $("#menuToggle")?.setAttribute("aria-expanded", "false");
  }

  function sendOrder() {
    if (!cart.length) {
      toast("Añade al menos un producto.");
      return;
    }

    const lines = cart.map(i => {
      const p = products.find(x => x.id === i.id);
      if (!p) return "";

      return `• ${p.nombre} x${i.qty} — ${money(p.precios?.[currency], currency)}`;
    }).filter(Boolean);

    const priced = cart.every(i =>
      products.find(p => p.id === i.id)?.precios?.[currency] != null
    );

    const total = cart.reduce((sum, i) => {
      const p = products.find(x => x.id === i.id);
      return sum + (Number(p?.precios?.[currency]) || 0) * i.qty;
    }, 0);

    const totalLine = priced
      ? `Total estimado del pedido: ${money(total, currency)}`
      : "Total del pedido: pendiente de confirmar";

    const msg = `Hola, SurtidoGo. Quisiera realizar esta solicitud de pedido:

${lines.join("\n")}

${totalLine}
Moneda preferida: ${currency}

Por favor, confirmen disponibilidad, precio final y condiciones de entrega.`;

    window.open(wa(msg), "_blank", "noopener,noreferrer");
  }

  document.addEventListener("click", e => {
    const addBtn = e.target.closest("[data-add]");
    if (addBtn) add(addBtn.dataset.add);

    const plus = e.target.closest("[data-plus]");
    const minus = e.target.closest("[data-minus]");
    const remove = e.target.closest("[data-remove]");

    const control = plus || minus || remove;

    if (control) {
      const id =
        control.dataset.plus ||
        control.dataset.minus ||
        control.dataset.remove;

      const item = cart.find(x => x.id === id);

      if (remove) {
        cart = cart.filter(x => x.id !== id);
      } else if (item && plus) {
        item.qty++;
      } else if (item && minus) {
        item.qty--;

        if (item.qty <= 0) {
          cart = cart.filter(x => x.id !== id);
        }
      }

      renderCart();
    }

    const info = e.target.closest("[data-info]");
    if (info) toast(info.dataset.info);
  });

  const homeSearchForm = $("#homeSearchForm");

  if (homeSearchForm) {
    homeSearchForm.addEventListener("submit", e => {
      e.preventDefault();

      const term = $("#searchInput")?.value.trim() || "";

      if (term) {
        window.location.href = `catalogo.html?q=${encodeURIComponent(term)}`;
      } else {
        window.location.href = "catalogo.html";
      }
    });
  }

  $("#currencySelect")?.addEventListener("change", e => {
    currency = e.target.value;

    if ($("#cartCurrency")) {
      $("#cartCurrency").value = currency;
    }

    renderAll();
    renderCart();
  });

  $("#cartCurrency")?.addEventListener("change", e => {
    currency = e.target.value;

    if ($("#currencySelect")) {
      $("#currencySelect").value = currency;
    }

    renderAll();
    renderCart();
  });

  $("#openCart")?.addEventListener("click", openCart);
  $("#mobileOpenCart")?.addEventListener("click", openCart);

  $("#closeCart")?.addEventListener("click", closeCart);
  $("#cartBackdrop")?.addEventListener("click", closeCart);
  $("#sendOrder")?.addEventListener("click", sendOrder);

  $("#menuToggle")?.addEventListener("click", openMenu);
  $("#closeMenu")?.addEventListener("click", closeMenu);
  $("#menuBackdrop")?.addEventListener("click", closeMenu);

  document.querySelectorAll(".side-menu a").forEach(a => {
    a.addEventListener("click", closeMenu);
  });

  const contactMsg =
    "Hola, quisiera información sobre los productos y servicios de SurtidoGo.";

  ["#footerWhatsApp", "#menuSupport", "#mobileWhatsApp"].forEach(sel => {
    const el = $(sel);
    if (el) el.href = wa(contactMsg);
  });

  const remittanceLink = $("#promoWhatsApp");

  if (remittanceLink) {
    remittanceLink.href = wa(
      "Hola, quisiera información sobre el servicio de remesas a Cuba. ¿Puedo enviar desde mi país y cómo se realiza la entrega en Cuba?"
    );
  }

  if ($("#year")) {
    $("#year").textContent = new Date().getFullYear();
  }

  // Cargar productos, combos, aceites y carrito.
  // El carrusel publicitario fue eliminado.
  renderAll();
  renderCart();

  if (window.location.hash === "#carrito") {
    openCart();
  }
})();
