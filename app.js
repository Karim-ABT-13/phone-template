
const PRODUCTS = [
  [1,"iPhone 16 Pro Max","iPhone",289000,"Bestseller","A18 Pro · Pro camera system · Titanium",true,"https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=900&q=85"],
  [2,"iPhone 16 Pro","iPhone",249000,"Popular","Pro performance in titanium design",true,"https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=900&q=85"],
  [3,"iPhone 16","iPhone",179000,"","A powerful everyday iPhone",true,"https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=900&q=85"],
  [4,"iPhone 16 Plus","iPhone",199000,"","Big screen. Big battery life.",false,"https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=900&q=85"],
  [5,"iPhone 15","iPhone",139000,"Value","Dynamic Island and 48MP main camera",true,"https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=900&q=85"],
  [6,"MacBook Pro 16-inch","Mac",549000,"Pro","Power for demanding workflows",true,"https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=900&q=85"],
  [7,"MacBook Pro 14-inch","Mac",429000,"","Pro performance, ready to go",true,"https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=900&q=85"],
  [8,"MacBook Air 15-inch","Mac",319000,"Lightweight","A big canvas in a thin design",true,"https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=900&q=85"],
  [9,"MacBook Air 13-inch","Mac",269000,"","Powerfully portable for every day",true,"https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=900&q=85"],
  [10,"iMac 24-inch","Mac",389000,"","A complete desktop in a stunning design",false,"https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=900&q=85"],
  [11,"Mac mini","Mac",169000,"Compact","Small footprint. Big possibilities.",true,"https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=900&q=85"],
  [12,"iPad Pro 13-inch","iPad",399000,"Pro","The ultimate iPad experience",true,"https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=900&q=85"],
  [13,"iPad Pro 11-inch","iPad",339000,"","Pro power in a compact form",true,"https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=900&q=85"],
  [14,"iPad Air 13-inch","iPad",249000,"","More room for ideas and creativity",true,"https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=900&q=85"],
  [15,"iPad Air 11-inch","iPad",209000,"","A versatile everyday companion",true,"https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=900&q=85"],
  [16,"iPad (A16)","iPad",119000,"Everyday","Colorful, capable, and ready for anything",true,"https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=900&q=85"],
  [17,"Apple Watch Ultra 2","Watch",169000,"Adventure","Built for endurance and exploration",true,"https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?auto=format&fit=crop&w=900&q=85"],
  [18,"Apple Watch Series 10","Watch",109000,"","A thinner design with advanced features",true,"https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?auto=format&fit=crop&w=900&q=85"],
  [19,"Apple Watch SE","Watch",69000,"Value","Essential features to stay connected",false,"https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?auto=format&fit=crop&w=900&q=85"],
  [20,"AirPods Pro (2nd gen)","Audio",59000,"Bestseller","Active Noise Cancellation · Adaptive Audio",true,"https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?auto=format&fit=crop&w=900&q=85"],
  [21,"AirPods 4","Audio",39000,"New","Redesigned fit and effortless listening",true,"https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?auto=format&fit=crop&w=900&q=85"],
  [22,"AirPods Max","Audio",119000,"Premium","Over-ear listening, reimagined",true,"https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=900&q=85"],
  [23,"HomePod","Audio",79000,"","Immersive high-fidelity sound",true,"https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=900&q=85"],
  [24,"Apple TV 4K","Accessories",42000,"","A smarter way to enjoy your screen",true,"https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=900&q=85"],
  [25,"Apple Pencil Pro","Accessories",29000,"","Precision and new ways to create",true,"https://images.unsplash.com/photo-1589739900243-4b52cd9b104e?auto=format&fit=crop&w=900&q=85"],
  [26,"Magic Keyboard","Accessories",39000,"","A comfortable typing experience",true,"https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=900&q=85"],
  [27,"MagSafe Charger","Accessories",12000,"","Magnetic wireless charging",true,"https://images.unsplash.com/photo-1609592806596-b43bada2f4c3?auto=format&fit=crop&w=900&q=85"],
  [28,"Studio Display","Accessories",299000,"","A stunning display for your Mac setup",false,"https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=900&q=85"]
].map(([id,name,cat,price,tag,desc,stock,img]) => ({
  id,name,cat,price,tag,desc,stock,img
}));

const TXT = {
  fr: {
    announcement:"Une sélection pensée pour vous.",
    announcementLink:"Découvrir la collection ↗",
    navShop:"Boutique",
    navCategories:"Catégories",
    navAbout:"Notre approche",
    eyebrow:"THE APPLE COLLECTION",
    heroTitle:"La technologie,<br><em>choisie avec</em> soin.",
    heroDesc:"Découvrez l’écosystème Apple. Une sélection essentielle, des détails soignés et une meilleure façon de trouver votre prochain appareil.",
    explore:"Explorer la collection",
    stat1:"Familles de produits",
    stat2:"Produits sélectionnés",
    stat3:"Langues",
    browse:"PARCOURIR PAR CATÉGORIE",
    all:"Tous les produits",
    audio:"Audio",
    accessories:"Accessoires",
    collection:"LA COLLECTION",
    catalogTitle:"Trouvez votre prochain <em>essentiel.</em>",
    catalogDesc:"Recherchez, comparez et découvrez une sélection de produits de l’écosystème Apple.",
    searchPlaceholder:"Rechercher produits, modèles, catégories...",
    featured:"À la une",
    low:"Prix croissant",
    high:"Prix décroissant",
    nameSort:"Nom A–Z",
    filters:"Filtres",
    minPrice:"PRIX MINIMUM (DZD)",
    maxPrice:"PRIX MAXIMUM (DZD)",
    stock:"En stock uniquement",
    reset:"Réinitialiser ↺",
    clearAll:"Tout effacer",
    noResults:"Aucun produit trouvé",
    tryAgain:"Essayez une autre recherche ou modifiez les filtres.",
    standard:"LES ENGAGEMENTS READY SHOP",
    aboutTitle:"Moins de recherche.<br><em>Plus de choix.</em>",
    aboutDesc:"Une expérience d’achat claire, centrée sur les informations produit, les prix transparents et une commande simple.",
    backCollection:"Retour à la collection ↗",
    footerDesc:"Votre destination pour les essentiels Apple.",
    top:"Retour en haut ↑",
    yourBag:"VOTRE SÉLECTION",
    shoppingBag:"Panier",
    subtotal:"Sous-total",
    deliveryNote:"La livraison et la disponibilité seront confirmées lors de la commande.",
    checkout:"Continuer la commande",
    add:"Ajouter au panier",
    inStock:"En stock",
    outStock:"Indisponible",
    added:"Ajouté au panier",
    empty:"Votre panier est vide.",
    order:"Bonjour READY SHOP, je souhaite commander :",
    remove:"Supprimer",
    searchCount:"{n} produits affichés",
    allCount:"Les {n} produits",
    details:"Détails du produit",
    specs:"DÉTAILS CLÉS",
    total:"Total",
    emptyResults:"Aucun produit à afficher",
    favorite:"Mes favoris"
  },

  en: {
    announcement:"A considered collection, selected for you.",
    announcementLink:"Explore collection ↗",
    navShop:"Shop",
    navCategories:"Categories",
    navAbout:"Our approach",
    eyebrow:"THE APPLE COLLECTION",
    heroTitle:"Technology,<br><em>beautifully</em> selected.",
    heroDesc:"Discover the Apple ecosystem. Curated essentials, considered details, and a better way to find your next device.",
    explore:"Explore collection",
    stat1:"Product families",
    stat2:"Curated products",
    stat3:"Languages",
    browse:"BROWSE BY CATEGORY",
    all:"All products",
    audio:"Audio",
    accessories:"Accessories",
    collection:"THE COLLECTION",
    catalogTitle:"Find your next <em>essential.</em>",
    catalogDesc:"Search, compare, and discover carefully selected products across the Apple ecosystem.",
    searchPlaceholder:"Search products, models, categories...",
    featured:"Featured",
    low:"Price: low to high",
    high:"Price: high to low",
    nameSort:"Name A–Z",
    filters:"Filters",
    minPrice:"MIN PRICE (DZD)",
    maxPrice:"MAX PRICE (DZD)",
    stock:"In stock only",
    reset:"Reset filters ↺",
    clearAll:"Clear all",
    noResults:"No products found",
    tryAgain:"Try another search or adjust your filters.",
    standard:"THE READY SHOP STANDARD",
    aboutTitle:"Less searching.<br><em>More finding.</em>",
    aboutDesc:"A clear shopping experience built around the details that matter: product information, transparent pricing, and simple ordering.",
    backCollection:"Back to the collection ↗",
    footerDesc:"A curated destination for your next Apple essential.",
    top:"Back to top ↑",
    yourBag:"YOUR SELECTION",
    shoppingBag:"Shopping bag",
    subtotal:"Subtotal",
    deliveryNote:"Delivery and availability will be confirmed when ordering.",
    checkout:"Continue to order",
    add:"Add to bag",
    inStock:"In stock",
    outStock:"Out of stock",
    added:"Added to your bag",
    empty:"Your bag is empty.",
    order:"Hello READY SHOP, I would like to order:",
    remove:"Remove",
    searchCount:"Showing {n} products",
    allCount:"All {n} products",
    details:"Product details",
    specs:"KEY DETAILS",
    total:"Total",
    emptyResults:"No products to display",
    favorite:"My favorites"
  },

  ar: {
    announcement:"تشكيلة مختارة بعناية من أجلك.",
    announcementLink:"اكتشف المجموعة ↗",
    navShop:"المتجر",
    navCategories:"الفئات",
    navAbout:"منهجيتنا",
    eyebrow:"مجموعة منتجات APPLE",
    heroTitle:"تقنية،<br><em>مختارة</em> بعناية.",
    heroDesc:"اكتشف منظومة Apple. منتجات مختارة وتفاصيل مدروسة وتجربة أفضل لاختيار جهازك القادم.",
    explore:"اكتشف المجموعة",
    stat1:"فئات المنتجات",
    stat2:"منتجات مختارة",
    stat3:"لغات",
    browse:"تصفح حسب الفئة",
    all:"كل المنتجات",
    audio:"الصوتيات",
    accessories:"الإكسسوارات",
    collection:"المجموعة",
    catalogTitle:"اعثر على <em>جهازك القادم.</em>",
    catalogDesc:"ابحث وقارن واكتشف تشكيلة مختارة من منتجات Apple.",
    searchPlaceholder:"ابحث عن المنتجات أو الموديلات أو الفئات...",
    featured:"الأبرز",
    low:"السعر: من الأقل للأعلى",
    high:"السعر: من الأعلى للأقل",
    nameSort:"الاسم أ–ي",
    filters:"تصفية",
    minPrice:"أقل سعر (دج)",
    maxPrice:"أعلى سعر (دج)",
    stock:"المتوفر فقط",
    reset:"إعادة ضبط ↺",
    clearAll:"مسح الكل",
    noResults:"لم يتم العثور على منتجات",
    tryAgain:"جرّب بحثاً آخر أو غيّر خيارات التصفية.",
    standard:"معايير READY SHOP",
    aboutTitle:"بحث أقل.<br><em>اختيار أفضل.</em>",
    aboutDesc:"تجربة تسوق واضحة تركز على معلومات المنتجات والأسعار الواضحة وسهولة الطلب.",
    backCollection:"العودة إلى المجموعة ↗",
    footerDesc:"وجهتك لاختيار منتجات Apple.",
    top:"العودة للأعلى ↑",
    yourBag:"اختياراتك",
    shoppingBag:"سلة المشتريات",
    subtotal:"المجموع الفرعي",
    deliveryNote:"سيتم تأكيد التوصيل والتوفر عند الطلب.",
    checkout:"متابعة الطلب",
    add:"أضف إلى السلة",
    inStock:"متوفر",
    outStock:"غير متوفر",
    added:"تمت الإضافة إلى السلة",
    empty:"سلة المشتريات فارغة.",
    order:"مرحباً READY SHOP، أريد طلب المنتجات التالية:",
    remove:"حذف",
    searchCount:"عرض {n} منتج",
    allCount:"كل المنتجات ({n})",
    details:"تفاصيل المنتج",
    specs:"أهم المواصفات",
    total:"الإجمالي",
    emptyResults:"لا توجد منتجات للعرض",
    favorite:"المفضلة"
  }
};

const $ = selector => document.querySelector(selector);

let lang = localStorage.getItem("rs-lang") || "fr";
let cat = "All";
let query = "";

let cart = JSON.parse(localStorage.getItem("rs-cart") || "[]");
let favs = JSON.parse(localStorage.getItem("rs-favs") || "[]");

const tr = key => TXT[lang][key] || TXT.en[key] || key;

const fmt = number =>
  new Intl.NumberFormat(lang === "ar" ? "ar-DZ" : "fr-DZ")
    .format(number) + " DZD";

function translate() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

  $("#language").value = lang;

  document.querySelectorAll("[data-i18n]").forEach(element => {
    element.innerHTML = tr(element.dataset.i18n);
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
    element.placeholder = tr(element.dataset.i18nPlaceholder);
  });

  render();
  renderCart();
  counts();
}

function save() {
  localStorage.setItem("rs-cart", JSON.stringify(cart));
  localStorage.setItem("rs-favs", JSON.stringify(favs));
}

function counts() {
  $("#cartCount").textContent =
    cart.reduce((sum, item) => sum + item.qty, 0);

  $("#favCount").textContent = favs.length;
}

function filtered() {
  let products = PRODUCTS.filter(product =>
    (cat === "All" || product.cat === cat) &&
    (
      !query ||
      `${product.name} ${product.cat} ${product.desc}`
        .toLowerCase()
        .includes(query.toLowerCase())
    ) &&
    (!$("#stock").checked || product.stock)
  );

  const min = Number($("#min").value) || 0;
  const max = Number($("#max").value) || Infinity;

  products = products.filter(product =>
    product.price >= min && product.price <= max
  );

  const sort = $("#sort").value;

  if (sort === "low") {
    products.sort((a, b) => a.price - b.price);
  }

  if (sort === "high") {
    products.sort((a, b) => b.price - a.price);
  }

  if (sort === "name") {
    products.sort((a, b) => a.name.localeCompare(b.name));
  }

  return products;
}

function card(product) {
  return `
    <article class="product-card">

      <div class="product-image" data-detail="${product.id}">

        ${
          product.tag
            ? `<span class="tag">${product.tag}</span>`
            : ""
        }

        <img
          loading="lazy"
          src="${product.img}"
          alt="${product.name}"
        >

        <div class="actions">
          <button
            class="${favs.includes(product.id) ? "active" : ""}"
            data-fav="${product.id}"
            aria-label="Add to favorites"
          >
            ${favs.includes(product.id) ? "♥" : "♡"}
          </button>
        </div>

      </div>

      <div class="product-info">

        <div class="meta">
          <span>${product.cat}</span>
          <span>RS / ${String(product.id).padStart(2, "0")}</span>
        </div>

        <h3 data-detail="${product.id}">
          ${product.name}
        </h3>

        <div class="desc">
          ${product.desc}
        </div>

        <div class="buy-row">
          <b class="price">${fmt(product.price)}</b>

          <button
            class="add"
            data-add="${product.id}"
            ${!product.stock ? "disabled" : ""}
            aria-label="Add to cart"
          >
            +
          </button>
        </div>

        <div class="availability">
          ${
            product.stock
              ? "● " + tr("inStock")
              : "○ " + tr("outStock")
          }
        </div>

      </div>
    </article>
  `;
}

function render() {
  const products = filtered();

  $("#products").innerHTML = products.map(card).join("");

  $("#empty").hidden = products.length > 0;

  $("#resultCount").textContent =
    query || cat !== "All"
      ? tr("searchCount").replace("{n}", products.length)
      : tr("allCount").replace("{n}", products.length);

  $("#clearSearch").style.display = query ? "block" : "none";

  if (window.gsap) {
    gsap.fromTo(
      ".product-card",
      { y: 12, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.3,
        stagger: 0.02
      }
    );
  }
}

function toast(message) {
  const element = $("#toast");

  element.textContent = message;
  element.classList.add("show");

  clearTimeout(toast.timer);

  toast.timer = setTimeout(() => {
    element.classList.remove("show");
  }, 1800);
}

function add(id) {
  const product = PRODUCTS.find(item => item.id === id);

  if (!product || !product.stock) {
    return;
  }

  const existing = cart.find(item => item.id === id);

  if (existing) {
    existing.qty++;
  } else {
    cart.push({ id, qty: 1 });
  }

  save();
  renderCart();
  counts();

  toast(tr("added"));
}

function renderCart() {
  const box = $("#cartItems");

  if (!cart.length) {
    box.innerHTML = `
      <p style="text-align:center;color:#888;padding:50px 0">
        ${tr("empty")}
      </p>
    `;

    $("#subtotal").textContent = fmt(0);
    return;
  }

  box.innerHTML = cart.map(item => {
    const product = PRODUCTS.find(p => p.id === item.id);

    if (!product) return "";

    return `
      <div class="cart-item">

        <img src="${product.img}" alt="${product.name}">

        <div>
          <h4>${product.name}</h4>

          <small>${fmt(product.price)}</small>

          <div class="qty">

            <button
              data-qty="${product.id}"
              data-d="-1"
            >
              −
            </button>

            ${item.qty}

            <button
              data-qty="${product.id}"
              data-d="1"
            >
              +
            </button>

          </div>
        </div>

        <button
          class="remove"
          data-remove="${product.id}"
          aria-label="${tr("remove")}"
        >
          ×
        </button>

      </div>
    `;
  }).join("");

  const subtotal = cart.reduce((sum, item) => {
    const product = PRODUCTS.find(p => p.id === item.id);

    return sum + (product ? product.price * item.qty : 0);
  }, 0);

  $("#subtotal").textContent = fmt(subtotal);
}

function showDrawer() {
  $("#shade").classList.add("show");
  $("#drawer").classList.add("open");
}

function closeDrawer() {
  $("#shade").classList.remove("show");
  $("#drawer").classList.remove("open");
}

function detail(id) {
  const product = PRODUCTS.find(item => item.id === id);

  if (!product) return;

  $("#modalBody").innerHTML = `
    <div class="modal-content">

      <div class="modal-img">
        <img src="${product.img}" alt="${product.name}">
      </div>

      <div class="modal-info">

        <div class="kicker">
          ${product.cat.toUpperCase()} / READY SHOP
        </div>

        <h2>${product.name}</h2>

        <p>${product.desc}</p>

        <p>
          ${tr("specs")}: ${product.desc}
        </p>

        <strong>${fmt(product.price)}</strong>

        ${
          product.stock
            ? `<button data-add="${product.id}">
                ${tr("add")} ↗
              </button>`
            : `<p>${tr("outStock")}</p>`
        }

      </div>
    </div>
  `;

  $("#modalShade").classList.add("show");
}

function closeModal() {
  $("#modalShade").classList.remove("show");
}

/* LANGUAGE */

$("#language").addEventListener("change", event => {
  lang = event.target.value;

  localStorage.setItem("rs-lang", lang);

  translate();
});

/* SEARCH */

$("#search").addEventListener("input", event => {
  query = event.target.value.trim();
  render();
});

$("#clearSearch").onclick = () => {
  $("#search").value = "";
  query = "";
  render();
};

/* SORTING */

$("#sort").addEventListener("change", render);

/* FILTERS */

$("#filterToggle").onclick = () => {
  $("#filters").classList.toggle("open");
};

["min", "max", "stock"].forEach(id => {
  $("#" + id).addEventListener("input", render);
});

$("#resetFilters").onclick = () => {
  $("#min").value = "";
  $("#max").value = "";
  $("#stock").checked = false;

  render();
};

$("#clearAll").onclick = () => {
  cat = "All";
  query = "";

  $("#search").value = "";

  document.querySelectorAll(".category").forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.cat === "All"
    );
  });

  render();
};

/* CATEGORIES */

document.querySelectorAll(".category").forEach(button => {
  button.onclick = () => {
    cat = button.dataset.cat;

    document.querySelectorAll(".category").forEach(item => {
      item.classList.toggle("active", item === button);
    });

    render();
  };
});

/* PRODUCT ACTIONS */

$("#products").addEventListener("click", event => {
  const addButton = event.target.closest("[data-add]");
  const favButton = event.target.closest("[data-fav]");
  const detailButton = event.target.closest("[data-detail]");

  if (addButton) {
    add(Number(addButton.dataset.add));
  }

  else if (favButton) {
    const id = Number(favButton.dataset.fav);

    favs = favs.includes(id)
      ? favs.filter(item => item !== id)
      : [...favs, id];

    save();
    render();
    counts();
  }

  else if (detailButton) {
    detail(Number(detailButton.dataset.detail));
  }
});

/* CART DRAWER */

$("#cartBtn").onclick = () => {
  renderCart();
  showDrawer();
};

$("#closeDrawer").onclick = closeDrawer;
$("#shade").onclick = closeDrawer;

/* CART QUANTITY AND REMOVE */

$("#cartItems").addEventListener("click", event => {
  const quantityButton = event.target.closest("[data-qty]");
  const removeButton = event.target.closest("[data-remove]");

  if (quantityButton) {
    const id = Number(quantityButton.dataset.qty);

    const item = cart.find(product => product.id === id);

    if (!item) return;

    item.qty += Number(quantityButton.dataset.d);

    if (item.qty < 1) {
      cart = cart.filter(product => product.id !== id);
    }

    save();
    renderCart();
    counts();
  }

  if (removeButton) {
    const id = Number(removeButton.dataset.remove);

    cart = cart.filter(item => item.id !== id);

    save();
    renderCart();
    counts();
  }
});

/* WHATSAPP CHECKOUT */

/*
  IMPORTANT:
  Replace the number below with the store's real WhatsApp number.
  Use international format without + or spaces.
*/

const WHATSAPP_NUMBER = "213000000000";

$("#checkout").onclick = () => {
  if (!cart.length) {
    return toast(tr("empty"));
  }

  const lines = cart.map(item => {
    const product = PRODUCTS.find(p => p.id === item.id);

    return `${product.name} x${item.qty} — ${fmt(product.price * item.qty)}`;
  }).join("\n");

  const total = fmt(
    cart.reduce((sum, item) => {
      const product = PRODUCTS.find(p => p.id === item.id);

      return sum + product.price * item.qty;
    }, 0)
  );

  const message = encodeURIComponent(
    tr("order") +
    "\n" +
    lines +
    "\n" +
    tr("total") +
    ": " +
    total
  );

  window.open(
    `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`,
    "_blank"
  );
};

/* FAVORITES */

$("#favBtn").onclick = () => {
  cat = "All";
  query = "";

  $("#search").value = "";

  document.querySelectorAll(".category").forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.cat === "All"
    );
  });

  const favoriteProducts = PRODUCTS.filter(product =>
    favs.includes(product.id)
  );

  $("#products").innerHTML = favoriteProducts.map(card).join("");

  $("#empty").hidden = favoriteProducts.length > 0;

  $("#resultCount").textContent = tr("favorite");

  $("#clearSearch").style.display = "none";

  $("#catalog").scrollIntoView({
    behavior: "smooth"
  });
};

/* SEARCH FOCUS */

$("#searchFocus").onclick = () => {
  $("#catalog").scrollIntoView({
    behavior: "smooth"
  });

  setTimeout(() => {
    $("#search").focus();
  }, 400);
};

/* PRODUCT MODAL */

$("#modalShade").onclick = event => {
  if (event.target === $("#modalShade")) {
    closeModal();
  }
};

$("#closeModal").onclick = closeModal;

$("#modalBody").addEventListener("click", event => {
  const button = event.target.closest("[data-add]");

  if (button) {
    add(Number(button.dataset.add));
    closeModal();
  }
});

/* MOBILE MENU */

$("#menuBtn").onclick = () => {
  $("#nav").classList.toggle("open");
};

document.querySelectorAll("#nav a").forEach(link => {
  link.onclick = () => {
    $("#nav").classList.remove("open");
  };
});

/* KEYBOARD SHORTCUTS */

document.addEventListener("keydown", event => {
  if (
    (event.ctrlKey || event.metaKey) &&
    event.key.toLowerCase() === "k"
  ) {
    event.preventDefault();

    $("#catalog").scrollIntoView({
      behavior: "smooth"
    });

    $("#search").focus();
  }

  if (event.key === "Escape") {
    closeDrawer();
    closeModal();
  }
});

/* INITIALIZATION */

translate();

/* GSAP ANIMATIONS */

if (window.gsap && window.ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);

  gsap.from(".hero-copy>*", {
    y: 22,
    opacity: 0,
    duration: 0.75,
    stagger: 0.09,
    ease: "power3.out"
  });

  gsap.from(".hero-visual img", {
    scale: 0.9,
    opacity: 0,
    duration: 1,
    ease: "power3.out",
    delay: 0.2
  });

  gsap.utils.toArray(
    ".categories,.catalog-title,.about-image,.about-copy"
  ).forEach(element => {
    gsap.from(element, {
      y: 25,
      opacity: 0,
      duration: 0.7,

      scrollTrigger: {
        trigger: element,
        start: "top 88%"
      }
    });
  });
}
