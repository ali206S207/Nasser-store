const STORE_PHONE = "201012165398";
const currency = new Intl.NumberFormat("ar-EG", {
  style: "currency",
  currency: "EGP",
  maximumFractionDigits: 0,
});

const products = [
  {
    id: "iphone-15-pro",
    name: "Apple iPhone 15 Pro",
    category: "iPhone",
    price: 57000,
    tag: "A17 Pro",
    image: "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-15-pro-1.jpg",
    specs: ["128GB Storage", "8GB RAM", "كاميرا 48MP", "شاشة 6.1 OLED"],
  },
  {
    id: "iphone-14",
    name: "Apple iPhone 14",
    category: "iPhone",
    price: 38500,
    tag: "ضمان",
    image: "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-14-3.jpg",
    specs: ["128GB Storage", "شريحة A15", "كاميرا مزدوجة", "Face ID"],
  },
  {
    id: "s24-ultra",
    name: "Samsung Galaxy S24 Ultra",
    category: "Samsung",
    price: 66666,
    tag: "Galaxy AI",
    image: "https://fdn2.gsmarena.com/vv/pics/samsung/samsung-galaxy-s24-ultra-5g-sm-s928-0.jpg",
    specs: ["256GB Storage", "12GB RAM", "كاميرا 200MP", "بطارية 5000mAh"],
  },
  {
    id: "a55",
    name: "Samsung Galaxy A55 5G",
    category: "Samsung",
    price: 25600,
    tag: "5G",
    image: "https://fdn2.gsmarena.com/vv/pics/samsung/samsung-galaxy-a55-5g-1.jpg",
    specs: ["256GB Storage", "8GB RAM", "شاشة Super AMOLED", "بطارية 5000mAh"],
  },
  {
    id: "redmi-note-13-pro",
    name: "Xiaomi Redmi Note 13 Pro",
    category: "Xiaomi",
    price: 13999,
    tag: "200MP",
    image: "https://fdn2.gsmarena.com/vv/pics/xiaomi/xiaomi-redmi-note-13-pro-4g-1.jpg",
    specs: ["256GB Storage", "8GB RAM", "Helio G99 Ultra", "بطارية 5000mAh"],
  },
  {
    id: "redmi-note-13-pro-5g",
    name: "Xiaomi Redmi Note 13 Pro 5G",
    category: "Xiaomi",
    price: 17999,
    tag: "5G",
    image: "https://fdn2.gsmarena.com/vv/pics/xiaomi/xiaomi-redmi-note-13-pro-plus-5g-1.jpg",
    specs: ["512GB Storage", "12GB RAM", "AMOLED 120Hz", "شحن سريع"],
  },
  {
    id: "oppo-reno-11f",
    name: "OPPO Reno 11 F 5G",
    category: "OPPO",
    price: 12399,
    tag: "تصوير",
    image: "https://fdn2.gsmarena.com/vv/pics/oppo/oppo-reno11-f-1.jpg",
    specs: ["256GB Storage", "8GB RAM", "كاميرا 64MP", "شاشة AMOLED"],
  },
  {
    id: "realme-12-pro",
    name: "Realme 12 Pro Plus",
    category: "Realme",
    price: 21500,
    tag: "Zoom",
    image: "https://fdn2.gsmarena.com/vv/pics/realme/realme-12-pro-plus-1.jpg",
    specs: ["256GB Storage", "12GB RAM", "كاميرا Periscope", "Snapdragon 7s"],
  },
  {
    id: "airpods-pro-2",
    name: "Apple AirPods Pro 2",
    category: "اكسسوارات",
    price: 11800,
    tag: "ANC",
    image: "https://fdn2.gsmarena.com/vv/pics/apple/apple-airpods-pro-2nd-gen-1.jpg",
    specs: ["Noise Cancelling", "MagSafe Case", "USB-C", "Spatial Audio"],
  },
  {
    id: "samsung-charger-45w",
    name: "Samsung Super Fast Charger 45W",
    category: "اكسسوارات",
    price: 1450,
    tag: "45W",
    image: "https://images.samsung.com/is/image/samsung/p6pim/eg/ep-ta845xbegww/gallery/eg-travel-adapter-45w-ep-ta845-ep-ta845xbegww-534016327?$650_519_PNG$",
    specs: ["USB-C", "Super Fast Charging", "مناسب للفلاجشيب", "كابل Type-C"],
  },
  {
    id: "anker-powerbank",
    name: "Anker PowerCore 20000mAh",
    category: "اكسسوارات",
    price: 2450,
    tag: "20K",
    image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&w=700&q=78",
    specs: ["20000mAh", "شحن سريع", "منفذين USB", "حماية ذكية"],
  },
  {
    id: "screen-protector",
    name: "اسكرينة Ceramic Shield",
    category: "حماية",
    price: 250,
    tag: "تركيب",
    image: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?auto=format&fit=crop&w=700&q=78",
    specs: ["ضد الخدش", "مقاسات متعددة", "تركيب داخل الفرع", "حواف ناعمة"],
  },
];

const categories = ["الكل", ...new Set(products.map((product) => product.category))];
let activeCategory = "الكل";
let query = "";
let cart = JSON.parse(localStorage.getItem("nasserStoreCart") || "{}");

const productGrid = document.querySelector("#productGrid");
const categoryTabs = document.querySelector("#categoryTabs");
const searchInput = document.querySelector("#searchInput");
const cartPanel = document.querySelector("#cartPanel");
const cartItems = document.querySelector("#cartItems");
const cartCount = document.querySelector("#cartCount");
const invoiceItems = document.querySelector("#invoiceItems");
const invoiceTotal = document.querySelector("#invoiceTotal");
const customerForm = document.querySelector("#customerForm");
const checkoutItems = document.querySelector("#checkoutItems");
const checkoutTotal = document.querySelector("#checkoutTotal");

function saveCart() {
  localStorage.setItem("nasserStoreCart", JSON.stringify(cart));
}

function formatPrice(value) {
  return `${new Intl.NumberFormat("en-EG", { maximumFractionDigits: 0 }).format(value)} EGP`;
}

function filteredProducts() {
  const normalized = query.trim().toLowerCase();
  return products.filter((product) => {
    const inCategory = activeCategory === "الكل" || product.category === activeCategory;
    const haystack = `${product.name} ${product.category} ${product.specs.join(" ")}`.toLowerCase();
    return inCategory && (!normalized || haystack.includes(normalized));
  });
}

function renderCategories() {
  if (!categoryTabs) return;
  categoryTabs.innerHTML = categories
    .map(
      (category) => `
        <button class="${category === activeCategory ? "active" : ""}" type="button" data-category="${category}">
          ${category}
        </button>
      `,
    )
    .join("");
}

function renderProducts() {
  if (!productGrid) return;
  const list = filteredProducts();
  productGrid.innerHTML = list.length
    ? list
        .map(
          (product) => `
            <article class="product-card">
              <div class="product-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy" />
              </div>
              <div class="product-body">
                <div class="product-topline">
                  <span class="badge">${product.tag}</span>
                  <span class="product-meta">${product.category}</span>
                </div>
                <h3>${product.name}</h3>
                <ul class="spec-list">
                  ${product.specs.map((spec) => `<li>${spec}</li>`).join("")}
                </ul>
                <div class="price-row">
                  <strong class="price">${formatPrice(product.price)}</strong>
                  <button class="btn primary" type="button" data-add="${product.id}">
                    <i data-lucide="plus" aria-hidden="true"></i>
                    أضف
                  </button>
                </div>
              </div>
            </article>
          `,
        )
        .join("")
    : `<div class="empty-cart">لا توجد منتجات مطابقة للبحث الحالي.</div>`;
  refreshIcons();
}

function getCartEntries() {
  return Object.entries(cart)
    .map(([id, qty]) => ({ product: products.find((item) => item.id === id), qty }))
    .filter((entry) => entry.product && entry.qty > 0);
}

function cartTotals() {
  return getCartEntries().reduce(
    (total, entry) => {
      total.qty += entry.qty;
      total.price += entry.product.price * entry.qty;
      return total;
    },
    { qty: 0, price: 0 },
  );
}

function addToCart(id, qty = 1) {
  cart[id] = (cart[id] || 0) + qty;
  saveCart();
  renderCart();
  openCart();
}

function updateQty(id, direction) {
  cart[id] = (cart[id] || 0) + direction;
  if (cart[id] <= 0) {
    delete cart[id];
  }
  saveCart();
  renderCart();
}

function renderCart() {
  const entries = getCartEntries();
  const totals = cartTotals();

  if (cartCount) cartCount.textContent = totals.qty;
  if (invoiceItems) invoiceItems.textContent = totals.qty;
  if (invoiceTotal) invoiceTotal.textContent = formatPrice(totals.price);
  if (checkoutItems) checkoutItems.textContent = totals.qty;
  if (checkoutTotal) checkoutTotal.textContent = formatPrice(totals.price);

  if (!cartItems) return;
  cartItems.innerHTML = entries.length
    ? entries
        .map(
          ({ product, qty }) => `
            <article class="cart-item">
              <img src="${product.image}" alt="${product.name}" />
              <div class="cart-item-info">
                <strong>${product.name}</strong>
                <small>${formatPrice(product.price)} x ${qty}</small>
              </div>
              <div class="qty-control" aria-label="تعديل كمية ${product.name}">
                <button type="button" data-qty="${product.id}" data-dir="-1" aria-label="تقليل الكمية">-</button>
                <b>${qty}</b>
                <button type="button" data-qty="${product.id}" data-dir="1" aria-label="زيادة الكمية">+</button>
              </div>
            </article>
          `,
        )
        .join("")
    : `<div class="empty-cart">السلة فاضية. اختار منتجات علشان الفاتورة تظهر هنا.</div>`;
}

function openCart() {
  if (!cartPanel) return;
  cartPanel.setAttribute("aria-hidden", "false");
  document.body.classList.add("cart-open");
}

function closeCart() {
  if (!cartPanel) return;
  cartPanel.setAttribute("aria-hidden", "true");
  document.body.classList.remove("cart-open");
}

function buildInvoice(formData) {
  const entries = getCartEntries();
  const totals = cartTotals();
  const invoiceNo = `NS-${Date.now().toString().slice(-6)}`;
  const lines = [
    `فاتورة طلب جديدة من Nasser Store`,
    `رقم الفاتورة: ${invoiceNo}`,
    `اسم العميل: ${formData.get("customerName")}`,
    `رقم العميل: ${formData.get("customerPhone")}`,
    `العنوان/الملاحظة: ${formData.get("customerAddress") || "لا يوجد"}`,
    ``,
    `المنتجات:`,
    ...entries.map(
      ({ product, qty }, index) =>
        `${index + 1}- ${product.name} | الكمية: ${qty} | السعر: ${formatPrice(product.price)} | الإجمالي: ${formatPrice(product.price * qty)}`,
    ),
    ``,
    `عدد القطع: ${totals.qty}`,
    `الإجمالي: ${formatPrice(totals.price)}`,
    ``,
    `برجاء تأكيد التوفر والسعر النهائي.`,
  ];
  return lines.join("\n");
}

function sendWhatsAppInvoice(event) {
  event.preventDefault();
  if (!getCartEntries().length) {
    openCart();
    return;
  }
  const formData = new FormData(customerForm);
  const invoice = buildInvoice(formData);
  const url = `https://wa.me/${STORE_PHONE}?text=${encodeURIComponent(invoice)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

function addBundle(type) {
  if (type === "premium") {
    addToCart("iphone-15-pro", 1);
    addToCart("airpods-pro-2", 1);
    addToCart("screen-protector", 1);
    return;
  }
  addToCart("redmi-note-13-pro", 1);
  addToCart("samsung-charger-45w", 1);
  addToCart("anker-powerbank", 1);
}

function refreshIcons() {
  if (window.lucide) {
    window.lucide.createIcons();
  }
}

if (categoryTabs) {
  categoryTabs.addEventListener("click", (event) => {
    const button = event.target.closest("[data-category]");
    if (!button) return;
    activeCategory = button.dataset.category;
    renderCategories();
    renderProducts();
  });
}

if (productGrid) {
  productGrid.addEventListener("click", (event) => {
    const button = event.target.closest("[data-add]");
    if (!button) return;
    addToCart(button.dataset.add);
  });
}

if (cartItems) {
  cartItems.addEventListener("click", (event) => {
    const button = event.target.closest("[data-qty]");
    if (!button) return;
    updateQty(button.dataset.qty, Number(button.dataset.dir));
  });
}

document.addEventListener("click", (event) => {
  if (event.target.closest("[data-open-cart]")) openCart();
  if (event.target.closest("[data-close-cart]")) closeCart();
  const bundleButton = event.target.closest("[data-bundle]");
  if (bundleButton) addBundle(bundleButton.dataset.bundle);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeCart();
});

if (searchInput) {
  searchInput.addEventListener("input", (event) => {
    query = event.target.value;
    renderProducts();
  });
}

if (customerForm) {
  customerForm.addEventListener("submit", sendWhatsAppInvoice);
}

renderCategories();
renderProducts();
renderCart();
window.addEventListener("load", refreshIcons);
