
const { useEffect, useMemo, useRef, useState } = React;

// ==========================================
// READY SHOP — CONFIGURATION
// ==========================================

const WA_NUMBER = "213000000000";
// Replace with your WhatsApp number.
// Example: 213555123456

const PRODUCTS = [
  {
    id: 1,
    name: "iPhone 15 Pro",
    brand: "Apple",
    category: "Apple",
    price: 189000,
    tag: "ICONIC",
    desc: "Titanium. A17 Pro. Pro camera system.",
    image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=800&q=90"
  },
  {
    id: 2,
    name: "Galaxy S24 Ultra",
    brand: "Samsung",
    category: "Samsung",
    price: 215000,
    tag: "POWERHOUSE",
    desc: "Galaxy AI. 200MP. Built for more.",
    image: "https://images.unsplash.com/photo-1707581560676-c2b9a5a5b7a8?auto=format&fit=crop&w=800&q=90"
  },
  {
    id: 3,
    name: "iPhone 14",
    brand: "Apple",
    category: "Apple",
    price: 139000,
    tag: "SMART CHOICE",
    desc: "A brilliant camera and all-day power.",
    image: "https://images.unsplash.com/photo-1678652197831-2d180705cd2c?auto=format&fit=crop&w=800&q=90"
  },
  {
    id: 4,
    name: "Redmi Note 13 Pro",
    brand: "Xiaomi",
    category: "Xiaomi",
    price: 69000,
    tag: "BEST VALUE",
    desc: "200MP camera. 120Hz AMOLED display.",
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=800&q=90"
  },
  {
    id: 5,
    name: "Galaxy A55 5G",
    brand: "Samsung",
    category: "Samsung",
    price: 82000,
    tag: "EVERYDAY PRO",
    desc: "A vivid display and dependable performance.",
    image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=800&q=90"
  },
  {
    id: 6,
    name: "Xiaomi 14",
    brand: "Xiaomi",
    category: "Xiaomi",
    price: 158000,
    tag: "CREATOR PICK",
    desc: "Leica optics. Flagship performance.",
    image: "https://images.unsplash.com/photo-1605236453806-6ff36851218e?auto=format&fit=crop&w=800&q=90"
  }
];

// ==========================================
// HELPERS
// ==========================================

const money = (number) =>
  new Intl.NumberFormat("fr-DZ").format(number) + " DA";

// ==========================================
// MAIN APPLICATION
// ==========================================

function App() {

  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [toast, setToast] = useState("");

  const heroRef = useRef(null);
  const productRef = useRef(null);
  const featureRef = useRef(null);

  // ========================================
  // FILTER PRODUCTS
  // ========================================

  const filtered = useMemo(() => {

    return PRODUCTS.filter(product => {

      const matchesCategory =
        category === "All" ||
        product.category === category;

      const matchesSearch =
        `${product.name} ${product.brand} ${product.desc}`
          .toLowerCase()
          .includes(query.toLowerCase());

      return matchesCategory && matchesSearch;

    });

  }, [category, query]);

  // ========================================
  // CART CALCULATIONS
  // ========================================

  const count = cart.reduce(
    (sum, item) => sum + item.qty,
    0
  );

  const total = cart.reduce((sum, item) => {

    const product = PRODUCTS.find(
      p => p.id === item.id
    );

    return sum + product.price * item.qty;

  }, 0);

  // ========================================
  // NOTIFICATIONS
  // ========================================

  const notify = (message) => {

    setToast(message);

    window.clearTimeout(notify.timer);

    notify.timer = window.setTimeout(() => {
      setToast("");
    }, 1800);

  };

  // ========================================
  // ADD TO CART
  // ========================================

  const add = (id) => {

    setCart(oldCart => {

      const existing = oldCart.find(
        item => item.id === id
      );

      if (existing) {

        return oldCart.map(item =>
          item.id === id
            ? { ...item, qty: item.qty + 1 }
            : item
        );

      }

      return [
        ...oldCart,
        { id, qty: 1 }
      ];

    });

    notify("Added to your selection");

  };

  // ========================================
  // CHANGE QUANTITY
  // ========================================

  const change = (id, delta) => {

    setCart(oldCart =>

      oldCart
        .map(item =>
          item.id === id
            ? { ...item, qty: item.qty + delta }
            : item
        )
        .filter(item => item.qty > 0)

    );

  };

  // ========================================
  // REMOVE PRODUCT
  // ========================================

  const remove = (id) => {

    setCart(oldCart =>
      oldCart.filter(item => item.id !== id)
    );

  };

  // ========================================
  // WHATSAPP
  // ========================================

  const whatsapp = (message) => {

    if (
      WA_NUMBER === "213000000000" ||
      WA_NUMBER.length < 8
    ) {

      notify("Add your WhatsApp number in script.js");

      return;

    }

    const url =
      `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank", "noopener");

  };

  // ========================================
  // CHECKOUT
  // ========================================

  const checkout = () => {

    if (cart.length === 0) {

      notify("Your selection is empty");

      return;

    }

    const lines = cart.map(item => {

      const product = PRODUCTS.find(
        p => p.id === item.id
      );

      return `• ${product.name} x${item.qty} — ${money(product.price * item.qty)}`;

    });

    const message = `
Hello READY SHOP!

I'd like to order:

${lines.join("\n")}

Total: ${money(total)}

Please confirm availability and delivery details.
`;

    whatsapp(message);

  };

  // ========================================
  // GSAP + SCROLLTRIGGER ANIMATIONS
  // ========================================

  useEffect(() => {

    if (!window.gsap || !window.ScrollTrigger) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {

      // Header animation
      gsap.from(".topline, .nav", {
        y: -24,
        opacity: 0,
        duration: 0.8,
        stagger: 0.08,
        ease: "power3.out"
      });

      // Hero kicker
      gsap.from(".hero-copy .kicker", {
        y: 20,
        opacity: 0,
        duration: 0.8,
        delay: 0.2
      });

      // Hero title stagger
      gsap.from(".hero h1 .line", {
        yPercent: 115,
        opacity: 0,
        duration: 1.05,
        stagger: 0.13,
        ease: "power4.out",
        delay: 0.25
      });

      // Hero description and buttons
      gsap.from(".hero-desc, .hero-cta, .hero-meta", {
        y: 22,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        delay: 0.55,
        ease: "power3.out"
      });

      // Main phone entrance
      gsap.from(".stage-phone", {
        y: 80,
        rotate: 18,
        opacity: 0,
        duration: 1.3,
        ease: "power3.out",
        delay: 0.35
      });

      // Hero parallax
      gsap.to(".stage-phone", {
        y: -24,
        rotate: 3,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1
        }
      });

      // Circular animation
      gsap.from(".stage-circle", {
        scale: 0.7,
        opacity: 0,
        duration: 1.4,
        ease: "power2.out",
        delay: 0.4
      });

      // Section reveal animations
      gsap.utils.toArray(".section-reveal").forEach(element => {

        gsap.from(element, {
          y: 65,
          opacity: 0,
          duration: 1,
          ease: "power3.out",

          scrollTrigger: {
            trigger: element,
            start: "top 84%"
          }

        });

      });

      // Product cards stagger
      gsap.from(".product", {
        y: 55,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: "power3.out",

        scrollTrigger: {
          trigger: productRef.current,
          start: "top 72%"
        }

      });

      // Feature phone reveal
      gsap.from(".feature-visual img", {
        y: 100,
        rotate: -20,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out",

        scrollTrigger: {
          trigger: featureRef.current,
          start: "top 70%"
        }

      });

      // Feature phone parallax
      gsap.to(".feature-visual img", {
        y: -30,
        ease: "none",

        scrollTrigger: {
          trigger: featureRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1
        }

      });

    }, document.getElementById("root"));

    return () => ctx.revert();

  }, []);

  // ========================================
  // CART BODY SCROLL LOCK
  // ========================================

  useEffect(() => {

    document.body.style.overflow =
      cartOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };

  }, [cartOpen]);

  // ========================================
  // RENDER
  // ========================================

  return (

    <>

      <div className="cursor-glow" id="cursorGlow"></div>
      <div className="grain"></div>

      {/* TOP BAR */}

      <div className="topline">

        <span>
          INDEPENDENT TECH STORE
          <b> / </b>
          ALGERIA
        </span>

        <span>
          CURATED DEVICES
          <b> — </b>
          2026
        </span>

      </div>

      {/* NAVIGATION */}

      <header className="nav">

        <a className="logo" href="#home">

          <span className="logo-mark">R</span>

          READY<span>SHOP.</span>

        </a>

        <nav className="nav-links" id="navLinks">

          <a href="#home">INDEX</a>
          <a href="#collection">COLLECTION</a>
          <a href="#experience">THE EXPERIENCE</a>
          <a href="#contact">CONTACT</a>

        </nav>

        <div className="nav-right">

          <a className="nav-contact" href="#contact">
            LET'S TALK ↗
          </a>

          <button
            className="cart-trigger"
            onClick={() => setCartOpen(true)}
          >
            BAG
            <b>{String(count).padStart(2, "0")}</b>
          </button>

          <button
            className="menu-btn"
            onClick={() =>
              document
                .getElementById("navLinks")
                .classList.toggle("open")
            }
          >
            ☰
          </button>

        </div>

      </header>

      <main>

        {/* HERO SECTION */}

        <section
          className="hero"
          id="home"
          ref={heroRef}
        >

          <div className="hero-copy">

            <div className="kicker">
              THE NEXT GENERATION OF MOBILE
            </div>

            <h1>

              <span className="line">MAKE</span>

              <span className="line outline">YOUR</span>

              <span className="line lime">MOVE.</span>

            </h1>

            <p className="hero-desc">

              A considered collection of smartphones
              for people who expect more from the
              everyday. Discover your next device.

            </p>

            <div className="hero-cta">

              <a
                className="button-lime"
                href="#collection"
              >
                EXPLORE THE COLLECTION
                <span>↗</span>
              </a>

              <a
                className="under-link"
                href="#experience"
              >
                OUR APPROACH
              </a>

            </div>

            <div className="hero-meta">

              <div className="meta-item">
                <strong>01—06</strong>
                <small>CURATED MODELS</small>
              </div>

              <div className="meta-item">
                <strong>100%</strong>
                <small>PERSONAL SUPPORT</small>
              </div>

              <div className="meta-item">
                <strong>24/7</strong>
                <small>ONLINE ACCESS</small>
              </div>

            </div>

          </div>

          <div className="hero-stage">

            <div className="stage-circle"></div>

            <img
              className="stage-phone"
              src="https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=1000&q=90"
              alt="Featured smartphone"
            />

            <div className="stage-label label-a">
              OBJECT / 001 — MOBILE
            </div>

            <div className="stage-label label-b">
              DESIGNED TO MOVE YOU ↗
            </div>

            <div className="stage-index">
              READY SHOP — PRODUCT UNIVERSE
            </div>

          </div>

        </section>

        {/* MARQUEE */}

        <div className="marquee">

          <div className="marquee-track">

            {Array.from({ length: 2 }, (_, i) => (

              <React.Fragment key={i}>

                <span>
                  TECHNOLOGY WITH INTENTION
                  <i>✳</i>
                </span>

                <span>
                  FIND YOUR NEXT DEVICE
                  <i>✳</i>
                </span>

                <span>
                  READY FOR WHAT'S NEXT
                  <i>✳</i>
                </span>

                <span>
                  THE SMARTER CHOICE
                  <i>✳</i>
                </span>

              </React.Fragment>

            ))}

          </div>

        </div>

        {/* PRODUCT COLLECTION */}

        <section
          className="section"
          id="collection"
          ref={productRef}
        >

          <div className="section-head section-reveal">

            <div>

              <div className="section-index">
                01 / THE COLLECTION
              </div>

              <h2 className="section-title">

                SELECT YOUR
                <br />

                <em>next essential.</em>

              </h2>

            </div>

            <p className="section-note">

              Explore a focused selection of devices.
              Quality, capability and design — all in
              one place.

            </p>

          </div>

          {/* CATEGORY FILTERS */}

          <div className="filters section-reveal">

            {["All", "Apple", "Samsung", "Xiaomi"].map(c => (

              <button
                key={c}
                className={`filter ${category === c ? "active" : ""}`}
                onClick={() => setCategory(c)}
              >

                {c === "All" ? "ALL DEVICES" : c.toUpperCase()}

              </button>

            ))}

          </div>

          {/* SEARCH */}

          <div className="filters section-reveal">

            <input
              aria-label="Search products"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="SEARCH THE COLLECTION..."
              style={{
                background: "transparent",
                border: "1px solid #30352d",
                padding: "11px 14px",
                color: "#eee",
                font: "9px 'DM Mono', monospace",
                outline: "none",
                width: "min(100%, 290px)"
              }}
            />

          </div>

          {/* PRODUCTS */}

          <div className="products">

            {filtered.map(product => (

              <article
                className="product"
                key={product.id}
              >

                <div className="product-media">

                  <span className="product-tag">
                    {product.tag}
                  </span>

                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                  />

                  <button
                    className="add-btn"
                    onClick={() => add(product.id)}
                    aria-label={`Add ${product.name}`}
                  >
                    +
                  </button>

                </div>

                <div className="product-info">

                  <div className="product-brand">
                    {product.brand} / MOBILE DEVICE
                  </div>

                  <h3>{product.name}</h3>

                  <p>{product.desc}</p>

                  <div className="product-foot">

                    <strong className="product-price">
                      {money(product.price)}
                    </strong>

                    <span className="product-stock">
                      ENQUIRE ↗
                    </span>

                  </div>

                </div>

              </article>

            ))}

          </div>

          {filtered.length === 0 && (

            <div className="no-results">
              NO MATCHES — TRY ANOTHER SEARCH.
            </div>

          )}

        </section>

        {/* FEATURE SECTION */}

        <section
          className="feature"
          id="experience"
          ref={featureRef}
        >

          <div className="feature-copy">

            <div className="section-index">
              02 / THE READY STANDARD
            </div>

            <h2>

              MORE THAN
              <br />

              A DEVICE.
              <br />

              <span>YOUR NEXT</span>
              <br />

              CHAPTER.

            </h2>

            <p>

              The right smartphone fits your life.
              Whether it's creativity, productivity or
              staying connected, we'll help you find
              a device that makes sense for you.

            </p>

            <a
              href="#contact"
              className="button-dark"
            >
              FIND YOUR MATCH
              <span>↗</span>
            </a>

          </div>

          <div className="feature-visual">

            <img
              src="https://images.unsplash.com/photo-1605236453806-6ff36851218e?auto=format&fit=crop&w=900&q=90"
              alt="Smartphone detail"
            />

          </div>

        </section>

        {/* PROCESS SECTION */}

        <section className="section">

          <div className="section-head section-reveal">

            <div>

              <div className="section-index">
                03 / SIMPLE BY DESIGN
              </div>

              <h2 className="section-title">

                A BETTER WAY
                <br />

                <em>to choose.</em>

              </h2>

            </div>

            <p className="section-note">

              No complicated process. Just a
              straightforward way to find the phone
              that fits.

            </p>

          </div>

          <div className="steps section-reveal">

            <div className="step">

              <span className="step-num">
                01 / DISCOVER
              </span>

              <h3>Explore the range.</h3>

              <p>
                Browse the collection and shortlist
                the models that catch your eye.
              </p>

            </div>

            <div className="step">

              <span className="step-num">
                02 / CONNECT
              </span>

              <h3>Ask what matters.</h3>

              <p>
                Message our team to confirm
                specifications, availability and details.
              </p>

            </div>

            <div className="step">

              <span className="step-num">
                03 / MAKE IT YOURS
              </span>

              <h3>Place your order.</h3>

              <p>
                Confirm your selection and arrange
                the next steps directly with us.
              </p>

            </div>

          </div>

        </section>

        {/* CONTACT */}

        <section
          className="contact"
          id="contact"
        >

          <div>

            <div className="section-index">
              04 / START A CONVERSATION
            </div>

            <h2>

              THE RIGHT PHONE
              <br />

              IS <em>ONE MESSAGE</em>
              <br />

              AWAY.

            </h2>

            <p>
              Need a recommendation or looking
              for a specific model? Let's talk.
            </p>

          </div>

          <button
            className="button-lime"
            onClick={() =>
              whatsapp(
                "Hello READY SHOP! I would like help choosing a smartphone."
              )
            }
          >

            CONTACT READY SHOP
            <span>↗</span>

          </button>

        </section>

      </main>

      {/* FOOTER */}

      <footer className="footer">

        <a
          className="logo"
          href="#home"
        >

          <span className="logo-mark">R</span>
          READY<span>SHOP.</span>

        </a>

        <div className="footer-links">

          <a href="#collection">COLLECTION</a>
          <a href="#experience">ABOUT</a>
          <a href="#contact">CONTACT</a>

        </div>

        <span>
          © 2026 READY SHOP — ALL RIGHTS RESERVED.
        </span>

      </footer>

      {/* CART OVERLAY */}

      <div
        className={`cart-backdrop ${cartOpen ? "open" : ""}`}
        onClick={() => setCartOpen(false)}
      ></div>

      {/* CART DRAWER */}

      <aside
        className={`cart-panel ${cartOpen ? "open" : ""}`}
      >

        <div className="cart-head">

          <h3>
            YOUR BAG <small>({count})</small>
          </h3>

          <button
            className="close"
            onClick={() => setCartOpen(false)}
          >
            ×
          </button>

        </div>

        <div className="cart-list">

          {cart.length === 0 ? (

            <div className="cart-empty">
              Your selection is waiting.
            </div>

          ) : (

            cart.map(item => {

              const product = PRODUCTS.find(
                p => p.id === item.id
              );

              return (

                <div
                  className="cart-row"
                  key={item.id}
                >

                  <img
                    src={product.image}
                    alt={product.name}
                  />

                  <div>

                    <h4>{product.name}</h4>

                    <p>{money(product.price)}</p>

                    <div className="qty">

                      <button
                        onClick={() => change(item.id, -1)}
                      >
                        −
                      </button>

                      {item.qty}

                      <button
                        onClick={() => change(item.id, 1)}
                      >
                        +
                      </button>

                    </div>

                  </div>

                  <button
                    className="remove"
                    onClick={() => remove(item.id)}
                  >
                    ×
                  </button>

                </div>

              );

            })

          )}

        </div>

        <div className="cart-total">

          <div className="total-line">

            <span>SUBTOTAL</span>

            <strong>{money(total)}</strong>

          </div>

          <button
            className="button-lime checkout"
            onClick={checkout}
          >

            ORDER VIA WHATSAPP
            <span>↗</span>

          </button>

        </div>

      </aside>

      {/* TOAST */}

      <div className={`toast ${toast ? "show" : ""}`}>
        {toast}
      </div>

    </>

  );

}

// ==========================================
// MOUNT REACT
// ==========================================

ReactDOM.createRoot(
  document.getElementById("root")
).render(<App />);

// ==========================================
// CURSOR GLOW EFFECT
// ==========================================

window.addEventListener("mousemove", event => {

  const element = document.getElementById("cursorGlow");

  if (element) {

    element.style.left = event.clientX + "px";
    element.style.top = event.clientY + "px";

  }

});
