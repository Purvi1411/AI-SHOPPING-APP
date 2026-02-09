import { useEffect, useMemo, useState } from "react";
import {
  Search,
  ShoppingCart,
  Star,
  MessageCircle,
  X,
  Bot,
  User,
  BadgePercent,
  Package,
  Truck,
  CreditCard,
  MapPin,
  ClipboardList,
  CheckCircle2,
  Clock,
  RotateCcw,
  Ban,
} from "lucide-react";

function inr(amount) {
  return `₹${Number(amount || 0).toLocaleString("en-IN")}`;
}

function tokenize(text) {
  return String(text || "")
    .toLowerCase()
    .replace(/[^\w\s₹]/g, " ")
    .split(/\s+/)
    .filter(Boolean);
}

const CATEGORY_IMAGES = {
  Groceries:
    "https://images.unsplash.com/photo-1580915411954-282cb1c9c450?auto=format&fit=crop&w=900&q=80",
  "Personal Care":
    "https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?auto=format&fit=crop&w=900&q=80",
  "Home & Kitchen":
    "https://images.unsplash.com/photo-1616628181271-0f3c0b66a9c6?auto=format&fit=crop&w=900&q=80",
  Health:
    "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=900&q=80",
  Stationery:
    "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=900&q=80",
  Electronics:
    "https://images.unsplash.com/photo-1517059224940-d4af9eec41e5?auto=format&fit=crop&w=900&q=80",
  "Daily Wear":
    "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80",
  "Baby & Family":
    "https://images.unsplash.com/photo-1583241800698-8a21faa2e1fd?auto=format&fit=crop&w=900&q=80",
  "Pet Care":
    "https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=900&q=80",
  "Fitness & Outdoors":
    "https://images.unsplash.com/photo-1546484959-f9a9ae384058?auto=format&fit=crop&w=900&q=80",
};

function createCatalog() {
  const groups = [
    {
      category: "Groceries",
      items: [
        ["Basmati Rice 1kg", 169, ["rice", "basmati", "grain"]],
        ["Wheat Atta 5kg", 289, ["atta", "wheat", "flour"]],
        ["Toor Dal 1kg", 219, ["dal", "lentils", "protein"]],
        ["Sunflower Oil 1L", 179, ["oil", "cooking", "sunflower"]],
        ["Iodized Salt 1kg", 24, ["salt", "iodized"]],
        ["Turmeric Powder 200g", 79, ["turmeric", "haldi", "spice"]],
        ["Sugar 1kg", 49, ["sugar"]],
        ["Tea 250g", 149, ["tea", "chai"]],
        ["Coffee 100g", 129, ["coffee"]],
        ["Whole Spices Combo", 199, ["spices", "masala"]],
        ["Breakfast Oats 1kg", 199, ["oats", "breakfast", "healthy"]],
        ["Peanut Butter 340g", 219, ["peanut", "butter", "protein"]],
      ],
    },
    {
      category: "Personal Care",
      items: [
        ["FreshMint Toothpaste 150g", 149, ["toothpaste", "oral", "mint"]],
        ["Soft Bristle Toothbrush (Pack of 2)", 99, ["toothbrush", "oral"]],
        ["Aloe Vera Shampoo 340ml", 249, ["shampoo", "hair"]],
        ["Hydrating Conditioner 200ml", 229, ["conditioner", "hair"]],
        ["Body Wash 250ml", 199, ["bodywash", "bath"]],
        ["Moisturizing Soap (Pack of 4)", 159, ["soap", "bath"]],
        ["Deodorant Spray 150ml", 189, ["deodorant", "fragrance"]],
        ["Face Wash 100ml", 179, ["facewash", "skincare"]],
        ["Sunscreen SPF 50", 299, ["sunscreen", "spf", "skincare"]],
        ["Hand Sanitizer 500ml", 149, ["sanitizer", "hygiene"]],
        ["Cotton Pads 100pcs", 89, ["cotton", "skincare"]],
        ["Lip Balm", 99, ["lip", "balm"]],
      ],
    },
    {
      category: "Home & Kitchen",
      items: [
        ["Dishwash Liquid 500ml", 139, ["dishwash", "kitchen"]],
        ["Scrub Sponge (Pack of 6)", 99, ["sponge", "cleaning"]],
        ["Microfiber Cloth (Pack of 3)", 129, ["microfiber", "cleaning"]],
        ["Floor Cleaner 1L", 199, ["floor", "cleaner"]],
        ["Laundry Detergent 2kg", 349, ["detergent", "laundry"]],
        ["Garbage Bags (Pack of 30)", 169, ["garbage", "bags"]],
        ["Storage Containers Set", 399, ["containers", "storage"]],
        ["Non-stick Frying Pan 24cm", 799, ["pan", "cookware"]],
        ["Steel Water Bottle 1L", 499, ["bottle", "water"]],
        ["Kitchen Knife Set", 699, ["knife", "kitchen"]],
        ["LED Bulb 9W (Pack of 2)", 149, ["led", "bulb", "electric"]],
        ["Power Strip 4-Socket", 399, ["power", "socket"]],
      ],
    },
    {
      category: "Health",
      items: [
        ["Digital Thermometer", 199, ["thermometer", "health"]],
        ["First Aid Kit", 499, ["firstaid", "medical"]],
        ["Vitamin C Tablets", 299, ["vitamin", "supplement"]],
        ["Protein Bar Box (6)", 349, ["protein", "snack"]],
        ["Electrolyte Powder", 249, ["electrolyte", "hydration"]],
        ["Hand Gloves (Pack of 100)", 299, ["gloves", "hygiene"]],
        ["N95 Mask (Pack of 5)", 199, ["mask", "n95"]],
        ["Pain Relief Spray", 199, ["spray", "pain"]],
        ["Hot Water Bag", 299, ["hot", "water", "bag"]],
        ["Posture Corrector Belt", 499, ["posture", "back"]],
        ["Yoga Mat 6mm", 699, ["yoga", "mat", "fitness"]],
        ["Resistance Bands Set", 399, ["bands", "fitness"]],
      ],
    },
    {
      category: "Stationery",
      items: [
        ["Notebook A5 (Pack of 3)", 199, ["notebook", "notes"]],
        ["Ball Pen (Pack of 10)", 149, ["pen", "writing"]],
        ["Highlighters (Pack of 6)", 199, ["highlighter"]],
        ["Sticky Notes Set", 129, ["sticky", "notes"]],
        ["Desk Organizer", 299, ["desk", "organizer"]],
        ["Watercolor Set", 249, ["art", "paint"]],
        ["Geometry Box", 199, ["geometry", "school"]],
        ["Calculator", 399, ["calculator", "study"]],
        ["File Folder Set", 179, ["folder", "files"]],
        ["Planner Diary", 299, ["planner", "diary"]],
        ["Marker Pens (Pack of 8)", 199, ["marker"]],
        ["Glue + Tape Combo", 149, ["glue", "tape"]],
      ],
    },
    {
      category: "Electronics",
      items: [
        ["Wireless Earbuds", 1499, ["earbuds", "audio"]],
        ["Bluetooth Speaker", 1999, ["speaker", "audio"]],
        ["Fast Charger 20W", 599, ["charger", "fast"]],
        ["USB-C Cable 1m", 299, ["cable", "usb"]],
        ["Power Bank 10000mAh", 1299, ["powerbank", "battery"]],
        ["Smart Plug", 799, ["smart", "plug", "iot"]],
        ["Wi‑Fi Router", 1799, ["router", "wifi"]],
        ["Laptop Stand", 999, ["laptop", "stand"]],
        ["Wireless Mouse", 699, ["mouse"]],
        ["Keyboard", 999, ["keyboard"]],
        ["Webcam 1080p", 1499, ["webcam"]],
        ["Desk Lamp LED", 799, ["lamp", "led"]],
      ],
    },
    {
      category: "Daily Wear",
      items: [
        ["Cotton T‑Shirt", 499, ["tshirt", "clothing"]],
        ["Everyday Socks (Pack of 5)", 299, ["socks"]],
        ["Running Shoes", 2499, ["shoes", "running"]],
        ["Flip Flops", 399, ["slippers"]],
        ["Cap", 299, ["cap", "hat"]],
        ["Wallet", 799, ["wallet"]],
        ["Umbrella", 499, ["umbrella", "rain"]],
        ["Backpack 20L", 1499, ["backpack", "bag"]],
        ["Casual Belt", 499, ["belt"]],
        ["Sunglasses", 899, ["sunglasses"]],
        ["Raincoat", 999, ["raincoat"]],
        ["Travel Pouch Set", 599, ["travel", "pouch"]],
      ],
    },
    {
      category: "Baby & Family",
      items: [
        ["Baby Wipes (Pack of 80)", 149, ["baby", "wipes"]],
        ["Baby Shampoo", 199, ["baby", "shampoo"]],
        ["Diapers (Pack of 20)", 399, ["diapers"]],
        ["Kids Toothpaste", 149, ["kids", "toothpaste"]],
        ["Lunch Box", 399, ["lunchbox"]],
        ["Water Bottle Kids", 299, ["bottle", "kids"]],
        ["Baby Lotion", 249, ["baby", "lotion"]],
        ["Family Handwash 750ml", 199, ["handwash"]],
        ["Tissue Box (Pack of 2)", 149, ["tissue"]],
        ["Wet Mop Refill", 199, ["mop", "cleaning"]],
        ["Insect Repellent", 199, ["mosquito", "repellent"]],
        ["Air Freshener", 179, ["freshener"]],
      ],
    },
    {
      category: "Pet Care",
      items: [
        ["Dog Food 1kg", 299, ["dog", "food"]],
        ["Cat Food 1kg", 349, ["cat", "food"]],
        ["Pet Shampoo", 249, ["pet", "shampoo"]],
        ["Lint Roller", 149, ["lint", "roller"]],
        ["Pet Bowl Set", 299, ["pet", "bowl"]],
        ["Chew Toy", 199, ["toy", "pet"]],
        ["Pet Collar", 199, ["collar"]],
        ["Litter Sand 2kg", 299, ["litter", "cat"]],
        ["Grooming Brush", 199, ["brush", "pet"]],
        ["Training Pads (Pack of 10)", 249, ["pads", "pet"]],
        ["Pet Treats", 199, ["treats"]],
        ["Pet Nail Clipper", 199, ["clipper"]],
      ],
    },
    {
      category: "Fitness & Outdoors",
      items: [
        ["Skipping Rope", 199, ["rope", "fitness"]],
        ["Sports Water Bottle", 399, ["bottle", "sports"]],
        ["Dumbbells 5kg Pair", 1299, ["dumbbells", "fitness"]],
        ["Gym Gloves", 399, ["gloves", "gym"]],
        ["Cycling Helmet", 1499, ["helmet", "cycling"]],
        ["Badminton Racket", 999, ["badminton"]],
        ["Cricket Tennis Ball (Pack of 6)", 249, ["cricket", "ball"]],
        ["Camping Flashlight", 499, ["flashlight"]],
        ["Poncho", 399, ["poncho", "rain"]],
        ["Sunscreen Stick", 349, ["sunscreen", "outdoors"]],
        ["Mini First Aid", 199, ["firstaid"]],
        ["Travel Thermos", 699, ["thermos"]],
      ],
    },
  ];

  const flat = [];
  let i = 1;
  for (const group of groups) {
    for (const [name, price, tags] of group.items) {
      const id = `P${String(i).padStart(4, "0")}`;
      const base = (i % 17) / 17;
      const rating = Number((4 + ((i % 9) / 20)).toFixed(1)); // 4.0–4.4
      const trend = Number((0.45 + base * 0.5).toFixed(2)); // 0.45–0.95
      const imageUrl =
        CATEGORY_IMAGES[group.category] ||
        "https://images.unsplash.com/photo-1514996937319-344454492b37?auto=format&fit=crop&w=900&q=80";
      flat.push({
        id,
        name,
        price,
        rating,
        category: group.category,
        tags: [...new Set([group.category.toLowerCase(), ...tags])],
        trend,
        imageUrl,
      });
      i += 1;
    }
  }

  // Ensure a rich catalog by duplicating with variants
  const variants = ["Eco", "Premium", "Value", "Compact", "Family"];
  const baseProducts = [...flat];
  for (let v = 0; v < variants.length; v += 1) {
    for (let j = 0; j < 18; j += 1) {
      const baseP = baseProducts[(v * 19 + j) % baseProducts.length];
      const id = `P${String(i).padStart(4, "0")}`;
      const variantName = `${baseP.name} (${variants[v]})`;
      const price = Math.max(19, Math.round(baseP.price * (1 + v * 0.08)));
      const rating = Number(
        Math.min(4.8, baseP.rating + (v % 2 ? 0.1 : 0)).toFixed(1)
      );
      const trend = Number(Math.min(0.99, baseP.trend + v * 0.02).toFixed(2));
      flat.push({
        ...baseP,
        id,
        name: variantName,
        price,
        rating,
        trend,
        tags: [...new Set([...baseP.tags, variants[v].toLowerCase()])],
      });
      i += 1;
    }
  }

  // Scale up further to reach 2000+ products while keeping data realistic
  const TARGET_SIZE = 2200;
  if (flat.length < TARGET_SIZE) {
    const extraNeeded = TARGET_SIZE - flat.length;
    const seeded = [...flat];
    for (let e = 0; e < extraNeeded; e += 1) {
      const baseP = seeded[e % seeded.length];
      const id = `P${String(i).padStart(4, "0")}`;
      const priceBump = ((e % 7) - 3) * 0.02; // -6% to +8%
      const price = Math.max(
        19,
        Math.round(baseP.price * (1 + priceBump))
      );
      const ratingDelta = ((e % 5) - 2) * 0.1;
      const rating = Number(
        Math.min(4.9, Math.max(3.9, (baseP.rating || 4.2) + ratingDelta)).toFixed(
          1
        )
      );
      const trendDelta = ((e % 6) - 2) * 0.03;
      const trend = Number(
        Math.min(0.99, Math.max(0.35, (baseP.trend || 0.6) + trendDelta)).toFixed(
          2
        )
      );
      flat.push({
        ...baseP,
        id,
        name: `${baseP.name} – Set ${Math.floor(e / 20) + 1}`,
        price,
        rating,
        trend,
      });
      i += 1;
    }
  }

  return flat;
}

const PRODUCT_CATALOG = createCatalog();

function App() {
  const [query, setQuery] = useState("");
  const [searchHistory, setSearchHistory] = useState([]);
  const [user, setUser] = useState(() => {
    if (typeof window === "undefined") return null;
    try {
      const stored = window.localStorage.getItem("aiShopUser");
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState("login"); // "login" | "signup"
  const [authEmail, setAuthEmail] = useState("");
  const [authPassword, setAuthPassword] = useState("");
  const [authName, setAuthName] = useState("");
  const [authError, setAuthError] = useState("");
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [orders, setOrders] = useState([]);
  const [isOrdersOpen, setIsOrdersOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState("card");
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [paymentError, setPaymentError] = useState("");
  const [shipName, setShipName] = useState("");
  const [shipPhone, setShipPhone] = useState("");
  const [shipAddress, setShipAddress] = useState("");
  const [shipCity, setShipCity] = useState("");
  const [shipPincode, setShipPincode] = useState("");
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState("");
  const [messages, setMessages] = useState([
    {
      id: 1,
      from: "bot",
      text: "Hi! I’m your AI shopping assistant. Tell me what you’re looking for and I’ll help you find the best options 🔍",
    },
  ]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      if (user) {
        window.localStorage.setItem("aiShopUser", JSON.stringify(user));
      } else {
        window.localStorage.removeItem("aiShopUser");
      }
    } catch {
      // ignore storage errors
    }
  }, [user]);

  // Per-user persistence for cart, orders, and searches
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!user?.id) {
      setCartItems([]);
      setOrders([]);
      setSearchHistory([]);
      return;
    }
    try {
      const storedCart = window.localStorage.getItem(`aiShopCart:${user.id}`);
      const storedOrders = window.localStorage.getItem(
        `aiShopOrders:${user.id}`
      );
      const storedSearch = window.localStorage.getItem(
        `aiShopSearch:${user.id}`
      );
      setCartItems(storedCart ? JSON.parse(storedCart) : []);
      setOrders(storedOrders ? JSON.parse(storedOrders) : []);
      setSearchHistory(storedSearch ? JSON.parse(storedSearch) : []);
    } catch {
      // ignore
    }
  }, [user?.id]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!user?.id) return;
    try {
      window.localStorage.setItem(
        `aiShopCart:${user.id}`,
        JSON.stringify(cartItems)
      );
    } catch {
      // ignore
    }
  }, [cartItems, user?.id]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!user?.id) return;
    try {
      window.localStorage.setItem(
        `aiShopOrders:${user.id}`,
        JSON.stringify(orders)
      );
    } catch {
      // ignore
    }
  }, [orders, user?.id]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!user?.id) return;
    try {
      window.localStorage.setItem(
        `aiShopSearch:${user.id}`,
        JSON.stringify(searchHistory)
      );
    } catch {
      // ignore
    }
  }, [searchHistory, user?.id]);

  // Track recent searches for personalization
  useEffect(() => {
    const normalized = query.trim().toLowerCase();
    if (normalized.length < 3) return;
    setSearchHistory((prev) => {
      if (prev[prev.length - 1] === normalized) return prev;
      const next = [...prev, normalized];
      return next.slice(-6); // keep last 6 searches
    });
  }, [query]);

  const openAuth = (mode) => {
    setAuthMode(mode);
    setIsAuthOpen(true);
    setAuthError("");
  };

  const closeAuth = () => {
    setIsAuthOpen(false);
    setAuthEmail("");
    setAuthPassword("");
    setAuthName("");
    setAuthError("");
  };

  const handleAuthSubmit = (e) => {
    e.preventDefault();
    setAuthError("");
    if (!authEmail || !authPassword || (authMode === "signup" && !authName)) {
      setAuthError("Please fill in all required fields.");
      return;
    }

    // NOTE: This is a demo-only auth system (no real backend, not secure).
    const demoUser = {
      id: authEmail,
      email: authEmail,
      name: authMode === "signup" ? authName : authEmail.split("@")[0],
    };
    setUser(demoUser);
    closeAuth();
  };

  const handleLogout = () => {
    setUser(null);
    setIsCartOpen(false);
    setIsOrdersOpen(false);
    setIsCheckoutOpen(false);
  };

  const toggleCart = () => setIsCartOpen((prev) => !prev);
  const toggleOrders = () => setIsOrdersOpen((prev) => !prev);
  const toggleChat = () => setIsChatOpen((prev) => !prev);

  const handleAddToCart = (product) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateCartItemQty = (id, delta) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, qty: item.qty + delta } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const clearCart = () => setCartItems([]);

  const handleSend = () => {
    const trimmed = chatInput.trim();
    if (!trimmed) return;

    const userMessage = {
      id: Date.now(),
      from: "user",
      text: trimmed,
    };

    // Simple, client‑side "AI" reply (placeholder – plug in your API here)
    const lowered = trimmed.toLowerCase();
    let reply =
      "Got it! I’ll keep that in mind while recommending products. Try being specific like “running shoes under ₹3000” or “smart watch for gifting”.";

    if (lowered.includes("shoe") || lowered.includes("sneaker")) {
      reply =
        "You might like our AI Smart Shoes 👟. They’re great for running and daily wear, and usually available around ₹2999.";
    } else if (lowered.includes("headphone") || lowered.includes("earbud")) {
      reply =
        "Wireless Headphones are a great pick for music lovers 🎧. Look for noise cancellation and at least 20+ hours battery.";
    } else if (lowered.includes("watch")) {
      reply =
        "Smart Watch Pro is perfect if you want fitness tracking plus notifications on your wrist ⌚.";
    } else if (lowered.includes("discount") || lowered.includes("offer")) {
      reply =
        "Pro tip: Check for combo deals and festive offers – AI shoppers often save 15–30% that way 💡.";
    }

    const botMessage = {
      id: Date.now() + 1,
      from: "bot",
      text: reply,
    };

    setMessages((prev) => [...prev, userMessage, botMessage]);
    setChatInput("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const products = PRODUCT_CATALOG;

  // --- Search logic ---
  const normalizedQuery = query.toLowerCase();
  const tokens = normalizedQuery.split(/\s+/).filter(Boolean);

  let maxPrice;
  const priceToken = normalizedQuery.match(
    /(?:under|below|upto|up to|less than)\s*₹?\s*(\d+)/i
  );
  if (priceToken) {
    maxPrice = Number(priceToken[1]);
  }

  const keywordTokens = tokens.filter(
    (t) =>
      !/^\d+$/.test(t) &&
      !["under", "below", "upto", "up", "to", "less", "than", "rs", "₹"].includes(
        t
      )
  );

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      if (!normalizedQuery) return true;
      const haystack = `${p.name} ${p.category} ${(p.tags || []).join(" ")}`.toLowerCase();
      const keywordMatch =
        keywordTokens.length === 0 ||
        keywordTokens.some((t) => haystack.includes(t));
      const priceMatch = maxPrice ? p.price <= maxPrice : true;
      return keywordMatch && priceMatch;
    });
  }, [products, normalizedQuery, keywordTokens, maxPrice]);

  // --- AI recommendation logic (trend + user interest from searches + cart behavior) ---
  const interestTokens = useMemo(() => {
    const recent = searchHistory.slice(-6).join(" ");
    return tokenize(recent).slice(-24);
  }, [searchHistory]);

  const categoryAffinity = useMemo(() => {
    const map = new Map();
    for (const item of cartItems) {
      map.set(item.category, (map.get(item.category) || 0) + item.qty);
    }
    for (const order of orders) {
      for (const item of order.items || []) {
        map.set(item.category, (map.get(item.category) || 0) + item.qty * 0.6);
      }
    }
    return map;
  }, [cartItems, orders]);

  const recommendedProducts = useMemo(() => {
    const contextTokens = [
      ...keywordTokens,
      ...interestTokens,
    ].slice(-36);

    const maxAffinity = Math.max(1, ...Array.from(categoryAffinity.values()));

    const score = (p) => {
      const hayTokens = tokenize(`${p.name} ${p.category} ${(p.tags || []).join(" ")}`);
      const matchCount = contextTokens.reduce(
        (sum, t) => sum + (hayTokens.includes(t) ? 1 : 0),
        0
      );
      const keywordScore =
        contextTokens.length === 0 ? 0 : matchCount / Math.max(6, contextTokens.length);
      const affinityScore =
        (categoryAffinity.get(p.category) || 0) / maxAffinity;
      const trendScore = p.trend || 0.5;

      // Weight: trend + personal interest + category behavior
      return 0.45 * trendScore + 0.35 * keywordScore + 0.2 * affinityScore;
    };

    const inCartIds = new Set(cartItems.map((i) => i.id));
    return [...products]
      .filter((p) => !inCartIds.has(p.id))
      .sort((a, b) => score(b) - score(a))
      .slice(0, 12);
  }, [products, keywordTokens, interestTokens, categoryAffinity, cartItems]);

  // --- Smart cart summaries ---
  const cartCount = cartItems.reduce((sum, item) => sum + item.qty, 0);
  const cartTotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  let smartCartMessage = "Your cart is empty. Start adding products to see smart insights here.";
  if (cartItems.length > 0) {
    if (cartTotal >= 8000) {
      smartCartMessage =
        "Great bundle! You’re in the sweet spot for extra discounts and free shipping eligibility.";
    } else if (cartTotal >= 4000) {
      smartCartMessage =
        "You’re close to a high‑value cart. Adding one more premium item can unlock better offers.";
    } else if (cartTotal >= 2000) {
      smartCartMessage =
        "Nice start! Consider pairing accessories to increase average order value.";
    } else {
      smartCartMessage =
        "Add a couple more items to unlock smarter recommendations and bundle suggestions.";
    }
  }

  const openCheckout = () => {
    if (!user) {
      openAuth("login");
      return;
    }
    setPaymentError("");
    setIsCheckoutOpen(true);
    setIsCartOpen(false);
    setIsOrdersOpen(false);
  };

  const closeCheckout = () => {
    setIsCheckoutOpen(false);
    setIsProcessingPayment(false);
    setPaymentError("");
  };

  const createTracking = (createdAt) => {
    const t0 = new Date(createdAt).getTime();
    const steps = [
      { key: "placed", label: "Order placed", icon: ClipboardList, at: t0 },
      { key: "packed", label: "Packed", icon: Package, at: t0 + 45 * 60 * 1000 },
      { key: "shipped", label: "Shipped", icon: Truck, at: t0 + 5 * 60 * 60 * 1000 },
      { key: "out", label: "Out for delivery", icon: Truck, at: t0 + 26 * 60 * 60 * 1000 },
      { key: "delivered", label: "Delivered", icon: CheckCircle2, at: t0 + 40 * 60 * 60 * 1000 },
    ];
    return steps;
  };

  const computeOrderStatus = (order) => {
    if (order.cancelledAt) return "cancelled";
    if (order.refundStatus === "refunded") return "refunded";
    if (!order.trackingSteps?.length) return "placed";
    const now = Date.now();
    const lastReached = [...order.trackingSteps]
      .filter((s) => s.at <= now)
      .slice(-1)[0];
    return lastReached?.key || "placed";
  };

  const handlePay = async () => {
    setPaymentError("");
    if (cartItems.length === 0) {
      setPaymentError("Your cart is empty.");
      return;
    }
    if (!shipName || !shipPhone || !shipAddress || !shipCity || !shipPincode) {
      setPaymentError("Please complete shipping details.");
      return;
    }

    setIsProcessingPayment(true);
    // Mock "payment gateway" processing
    await new Promise((r) => setTimeout(r, 1200));
    const createdAt = new Date().toISOString();
    const orderId = `ORD-${Math.random().toString(16).slice(2, 8).toUpperCase()}`;
    const trackingNumber = `TRK${String(Date.now()).slice(-8)}`;
    const order = {
      id: orderId,
      createdAt,
      paymentMethod: selectedPaymentMethod,
      paymentStatus: "paid",
      trackingNumber,
      shipping: {
        name: shipName,
        phone: shipPhone,
        address: shipAddress,
        city: shipCity,
        pincode: shipPincode,
      },
      items: cartItems.map((i) => ({ ...i })),
      total: cartTotal,
      trackingSteps: createTracking(createdAt),
      cancelledAt: null,
      refundStatus: "none", // none | requested | refunded
      refundRequestedAt: null,
    };

    setOrders((prev) => [order, ...prev]);
    setCartItems([]);
    setIsProcessingPayment(false);
    setIsCheckoutOpen(false);
    setIsOrdersOpen(true);
  };

  const cancelOrder = (orderId) => {
    setOrders((prev) =>
      prev.map((o) => {
        if (o.id !== orderId) return o;
        const status = computeOrderStatus(o);
        if (status === "shipped" || status === "out" || status === "delivered") return o;
        if (o.cancelledAt) return o;
        return { ...o, cancelledAt: new Date().toISOString() };
      })
    );
  };

  const requestRefund = (orderId) => {
    setOrders((prev) =>
      prev.map((o) => {
        if (o.id !== orderId) return o;
        const status = computeOrderStatus(o);
        if (status !== "delivered") return o;
        if (o.refundStatus !== "none") return o;
        return {
          ...o,
          refundStatus: "requested",
          refundRequestedAt: new Date().toISOString(),
        };
      })
    );
  };

  const approveRefund = (orderId) => {
    setOrders((prev) =>
      prev.map((o) => {
        if (o.id !== orderId) return o;
        if (o.refundStatus !== "requested") return o;
        return { ...o, refundStatus: "refunded" };
      })
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-900 text-slate-50">
      <div className="mx-auto flex min-h-screen max-w-6xl flex-col px-4 py-6 md:px-8 md:py-10">
        <header className="mb-8 flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-300">
              Smart Commerce
            </p>
            <h1 className="bg-gradient-to-r from-indigo-300 via-sky-300 to-emerald-300 bg-clip-text text-3xl font-bold text-transparent md:text-4xl">
              AI Shopping Studio
            </h1>
            <p className="mt-2 max-w-xl text-sm text-slate-300 md:text-base">
              Discover hyper‑personalized product recommendations powered by AI,
              with a built‑in assistant to answer all your shopping questions.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={toggleCart}
              className="hidden items-center gap-3 rounded-full border border-slate-800 bg-slate-900/60 px-4 py-2 text-left shadow-lg shadow-slate-950/40 transition hover:border-indigo-500/70 hover:bg-slate-900 md:flex"
            >
              <ShoppingCart className="h-5 w-5 text-indigo-300" />
              <div>
                <p className="text-xs font-semibold text-slate-100">
                  Smart Cart
                </p>
                <p className="text-[11px] text-slate-400">
                  {cartCount > 0
                    ? `${cartCount} item${cartCount > 1 ? "s" : ""} in cart`
                    : "AI tracks what your customers love most."}
                </p>
              </div>
            </button>
            <button
              onClick={() => {
                if (!user) return openAuth("login");
                setIsOrdersOpen(true);
                setIsCartOpen(false);
              }}
              className="hidden items-center gap-2 rounded-full border border-slate-800 bg-slate-900/60 px-4 py-2 text-xs font-semibold text-slate-100 shadow-lg shadow-slate-950/40 transition hover:border-indigo-500/70 hover:bg-slate-900 md:flex"
            >
              <ClipboardList className="h-4 w-4 text-indigo-300" />
              My Orders
            </button>
            {user ? (
              <div className="flex items-center gap-2 rounded-full border border-slate-800 bg-slate-900/70 px-3 py-1.5 text-xs shadow-lg shadow-slate-950/40">
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-indigo-500/20 text-[11px] font-semibold text-indigo-200">
                  {user.name?.[0]?.toUpperCase() || "U"}
                </div>
                <div className="hidden flex-col leading-tight md:flex">
                  <span className="font-semibold text-slate-100">
                    {user.name}
                  </span>
                  <span className="text-[10px] text-slate-400">
                    Signed in
                  </span>
                </div>
                <button
                  onClick={handleLogout}
                  className="ml-1 rounded-full border border-slate-700 px-2 py-0.5 text-[10px] text-slate-300 hover:bg-slate-800"
                >
                  Logout
                </button>
              </div>
            ) : (
              <button
                onClick={() => openAuth("login")}
                className="rounded-full border border-indigo-500/50 bg-indigo-500/15 px-3 py-1.5 text-xs font-semibold text-indigo-100 shadow-lg shadow-indigo-950/40 hover:bg-indigo-500/25"
              >
                Sign in
              </button>
            )}
          </div>
        </header>

        <div className="mb-8 flex flex-col gap-4 md:mb-10 md:flex-row md:items-center">
          <div className="flex flex-1 items-center gap-3 rounded-2xl border border-slate-800 bg-slate-900/70 px-4 py-3 shadow-lg shadow-slate-950/40">
            <Search className="h-5 w-5 text-slate-500" />
            <input
              className="w-full bg-transparent text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none"
              placeholder='Try "red running shoes under ₹3000"'
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-3 rounded-2xl border border-indigo-500/40 bg-indigo-500/10 px-4 py-3 text-xs text-indigo-100 shadow-lg shadow-indigo-950/40 md:text-sm">
            <Bot className="h-5 w-5 text-indigo-300" />
            <p>
              Tip: Ask the assistant for{" "}
              <span className="font-semibold">
                “best smart gadgets for gifting”
              </span>{" "}
              or{" "}
              <span className="font-semibold">
                “products under ₹3000 for students”
              </span>
              .
            </p>
          </div>
        </div>

        <main className="grid flex-1 gap-6 md:grid-cols-[minmax(0,2fr)_minmax(0,1.35fr)]">
          <section className="space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold tracking-tight text-slate-50 md:text-xl">
                {normalizedQuery ? "Search results" : "Recommended for you"}
              </h2>
              <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-medium text-emerald-300 ring-1 ring-emerald-500/40">
                Live • AI‑tuned
              </span>
            </div>

            {normalizedQuery ? (
              filteredProducts.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-slate-700 bg-slate-900/60 p-6 text-sm text-slate-300">
                  <p className="font-medium">No matches found.</p>
                  <p className="mt-1 text-xs text-slate-400">
                    Try removing a few filters or searching with a simpler phrase
                    like{" "}
                    <span className="font-semibold text-slate-200">
                      "shampoo"
                    </span>{" "}
                    or{" "}
                    <span className="font-semibold text-slate-200">
                      "oats under ₹250"
                    </span>
                    .
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                  {filteredProducts.slice(0, 24).map((p) => (
                    <article
                      key={p.id}
                      className="group relative overflow-hidden rounded-2xl border border-slate-800 bg-gradient-to-b from-slate-900/90 to-slate-950/90 p-4 shadow-xl shadow-slate-950/50 transition hover:-translate-y-1 hover:border-indigo-500/70 hover:shadow-indigo-950/60"
                    >
                      <div className="relative mb-4 h-32 overflow-hidden rounded-xl bg-slate-900/80">
                        <img
                          src={p.imageUrl}
                          alt={p.name}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/10 to-transparent" />
                        <div className="absolute bottom-2 left-3 rounded-full bg-slate-950/80 px-2 py-1 text-[11px] font-medium text-slate-200 ring-1 ring-slate-700/80">
                          Trend:{" "}
                          <span className="text-indigo-300">
                            {(p.trend * 100).toFixed(0)}%
                          </span>
                        </div>
                      </div>
                      <div className="mb-1 flex items-center justify-between gap-2">
                        <h3 className="text-sm font-semibold text-slate-50 md:text-base">
                          {p.name}
                        </h3>
                      </div>
                      <p className="text-[11px] text-slate-400">{p.category}</p>
                      <p className="mt-2 text-sm font-bold text-indigo-300">
                        {inr(p.price)}
                      </p>
                      <div className="mt-2 mb-4 flex items-center gap-1 text-xs text-amber-300">
                        <Star
                          size={14}
                          fill="currentColor"
                          className="text-amber-300"
                        />
                        <span>{p.rating}</span>
                        <span className="text-slate-500">• AI‑verified</span>
                      </div>
                      <button
                        onClick={() => handleAddToCart(p)}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-500 px-3 py-2 text-sm font-medium text-white transition hover:bg-indigo-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                      >
                        <ShoppingCart className="h-[18px] w-[18px]" />
                        Add to Cart
                      </button>
                    </article>
                  ))}
                </div>
              )
            ) : (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {recommendedProducts.map((p) => (
                  <article
                    key={p.id}
                    className="group relative overflow-hidden rounded-2xl border border-slate-800 bg-gradient-to-b from-slate-900/90 to-slate-950/90 p-4 shadow-xl shadow-slate-950/50 transition hover:-translate-y-1 hover:border-indigo-500/70 hover:shadow-indigo-950/60"
                  >
                    <div className="relative mb-4 h-32 overflow-hidden rounded-xl bg-slate-900/80">
                      <img
                        src={p.imageUrl}
                        alt={p.name}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/10 to-transparent" />
                      <div className="absolute bottom-2 left-3 rounded-full bg-slate-950/80 px-2 py-1 text-[11px] font-medium text-slate-200 ring-1 ring-slate-700/80">
                        AI Score:{" "}
                        <span className="text-indigo-300">
                          {(p.trend * 100).toFixed(0)}%
                        </span>
                      </div>
                    </div>
                    <div className="mb-1 flex items-center justify-between gap-2">
                      <h3 className="text-sm font-semibold text-slate-50 md:text-base">
                        {p.name}
                      </h3>
                    </div>
                    <p className="text-[11px] text-slate-400">{p.category}</p>
                    <p className="mt-2 text-sm font-bold text-indigo-300">
                      {inr(p.price)}
                    </p>
                    <div className="mt-2 mb-4 flex items-center gap-1 text-xs text-amber-300">
                      <Star
                        size={14}
                        fill="currentColor"
                        className="text-amber-300"
                      />
                      <span>{p.rating}</span>
                      <span className="text-slate-500">• Trending + Personalized</span>
                    </div>
                    <button
                      onClick={() => handleAddToCart(p)}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-500 px-3 py-2 text-sm font-medium text-white transition hover:bg-indigo-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                    >
                      <ShoppingCart className="h-[18px] w-[18px]" />
                      Add to Cart
                    </button>
                  </article>
                ))}
              </div>
            )}
          </section>

          <section className="space-y-4">
            <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4 shadow-xl shadow-slate-950/60">
              <h2 className="mb-3 text-sm font-semibold tracking-tight text-slate-50 md:text-base">
                User Behavior Analytics
              </h2>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-800/80 bg-slate-900/80 p-3">
                  <p className="text-xs font-medium text-slate-400">
                    Top Categories
                  </p>
                  <p className="mt-1 text-sm text-slate-100">
                    Shoes, Electronics, Wearables
                  </p>
                  <p className="mt-2 text-[11px] text-slate-500">
                    Based on the last 24 hours of browsing and cart events.
                  </p>
                </div>
                <div className="rounded-xl border border-slate-800/80 bg-slate-900/80 p-3">
                  <p className="text-xs font-medium text-slate-400">
                    AI Insights
                  </p>
                  <p className="mt-1 text-sm text-slate-100">
                    Users prefer discounted smart gadgets
                  </p>
                  <p className="mt-2 text-[11px] text-emerald-300">
                    +23% higher conversion when bundles are highlighted.
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-indigo-500/40 bg-indigo-500/10 p-4 text-xs text-indigo-100 shadow-xl shadow-indigo-950/60 md:text-sm">
              <p className="font-medium">Need deeper insights?</p>
              <p className="mt-1 text-indigo-100/90">
                Ask the chatbot for{" "}
                <span className="font-semibold">
                  “how are users interacting with smart watches this week?”
                </span>{" "}
                or{" "}
                <span className="font-semibold">
                  “what should I feature on the homepage today?”
                </span>
                .
              </p>
            </div>
          </section>
        </main>
      </div>

      {/* Auth full-page experience */}
      {isAuthOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div
            className="hidden flex-1 bg-[radial-gradient(circle_at_top,_rgba(129,140,248,0.35),_transparent_55%)] from-indigo-900 via-slate-950 to-slate-950 p-10 md:flex md:flex-col md:justify-between"
            onClick={closeAuth}
          >
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-indigo-300">
                Welcome back
              </p>
              <h2 className="mt-3 bg-gradient-to-r from-indigo-200 via-sky-200 to-emerald-200 bg-clip-text text-3xl font-bold text-transparent">
                AI Shopping Studio
              </h2>
              <p className="mt-3 max-w-md text-sm text-slate-200/90">
                Sign in to sync your smart cart, personalized recommendations,
                and order insights across devices.
              </p>
            </div>
            <div className="mt-10 space-y-3 text-xs text-slate-300/90">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-300" />
                <span>Saved carts and repeat purchase shortcuts</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-300" />
                <span>AI‑tuned suggestions based on what you browse</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-300" />
                <span>Live order tracking and simple refunds</span>
              </div>
            </div>
          </div>

          <div className="flex w-full max-w-md flex-col border-l border-slate-800 bg-slate-950/98 px-6 py-6 shadow-2xl shadow-slate-950/80 md:max-w-md md:px-7">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-indigo-300">
                  {authMode === "login" ? "Sign in" : "Create account"}
                </p>
                <p className="mt-1 text-sm font-semibold text-slate-100">
                  {authMode === "login"
                    ? "Access your AI shopping dashboard"
                    : "Start your AI‑powered shopping"}
                </p>
                <p className="mt-1 text-[11px] text-slate-400">
                  Demo authentication only – no real passwords are stored.
                </p>
              </div>
              <button
                onClick={closeAuth}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-800 text-slate-400 hover:bg-slate-800/80 hover:text-slate-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleAuthSubmit} className="space-y-4 text-xs">
              {authMode === "signup" && (
                <div>
                  <label className="mb-1 block text-[11px] font-medium text-slate-300">
                    Full name
                  </label>
                  <input
                    type="text"
                    value={authName}
                    onChange={(e) => setAuthName(e.target.value)}
                    className="w-full rounded-xl border border-slate-800 bg-slate-900/80 px-3 py-2 text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/60"
                    placeholder="e.g. Riya Sharma"
                  />
                </div>
              )}
              <div>
                <label className="mb-1 block text-[11px] font-medium text-slate-300">
                  Email
                </label>
                <input
                  type="email"
                  value={authEmail}
                  onChange={(e) => setAuthEmail(e.target.value)}
                  className="w-full rounded-xl border border-slate-800 bg-slate-900/80 px-3 py-2 text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/60"
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-medium text-slate-300">
                  Password
                </label>
                <input
                  type="password"
                  value={authPassword}
                  onChange={(e) => setAuthPassword(e.target.value)}
                  className="w-full rounded-xl border border-slate-800 bg-slate-900/80 px-3 py-2 text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/60"
                  placeholder="Minimum 6 characters"
                />
              </div>

              {authError && (
                <p className="text-[11px] font-medium text-rose-400">
                  {authError}
                </p>
              )}

              <button
                type="submit"
                className="mt-1 inline-flex w-full items-center justify-center rounded-xl bg-indigo-500 px-4 py-2.5 text-xs font-semibold text-white shadow-lg shadow-indigo-900/60 transition hover:bg-indigo-400"
              >
                {authMode === "login" ? "Continue" : "Create account"}
              </button>

              <div className="pt-1 text-[11px] text-slate-400">
                {authMode === "login" ? (
                  <span>
                    New here?{" "}
                    <button
                      type="button"
                      onClick={() => setAuthMode("signup")}
                      className="font-semibold text-indigo-300 hover:underline"
                    >
                      Create an account
                    </button>
                  </span>
                ) : (
                  <span>
                    Already have an account?{" "}
                    <button
                      type="button"
                      onClick={() => setAuthMode("login")}
                      className="font-semibold text-indigo-300 hover:underline"
                    >
                      Sign in instead
                    </button>
                  </span>
                )}
              </div>
            </form>
          </div>
        </div>
      )}
      {/* Cart overlay */}
      {isCartOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm"
          onClick={toggleCart}
        />
      )}

      {/* Smart Cart panel */}
      <div
        className={`fixed right-0 top-0 z-50 h-full w-full max-w-md transform border-l border-slate-800 bg-slate-950/95 shadow-2xl shadow-slate-950/80 transition-transform duration-300 ${
          isCartOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between border-b border-slate-800/80 px-5 py-4">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-500/15 text-indigo-300 ring-1 ring-indigo-500/40">
                <ShoppingCart className="h-4 w-4" />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-100">
                  Smart Cart
                </p>
                <p className="text-[11px] text-slate-400">
                  {cartCount} item{cartCount === 1 ? "" : "s"} •
                  {" ₹"}
                  {cartTotal.toLocaleString("en-IN")}
                </p>
              </div>
            </div>
            <button
              onClick={toggleCart}
              className="flex h-8 w-8 items-center justify-center rounded-full text-slate-400 hover:bg-slate-800/80 hover:text-slate-100"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
            {cartItems.length === 0 ? (
              <div className="mt-6 rounded-xl border border-dashed border-slate-700 bg-slate-900/60 p-4 text-sm text-slate-300">
                <p className="font-medium">Your cart is empty</p>
                <p className="mt-1 text-xs text-slate-400">
                  Start adding products from the recommendations to see smart
                  insights and bundle suggestions here.
                </p>
              </div>
            ) : (
              <>
                {cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900/80 px-3 py-2 text-sm"
                  >
                    <div className="mr-3">
                      <p className="font-medium text-slate-100">
                        {item.name}
                      </p>
                      <p className="mt-1 text-[11px] text-slate-400">
                        ₹{item.price.toLocaleString("en-IN")} × {item.qty} • ₹
                        {(item.price * item.qty).toLocaleString("en-IN")}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => updateCartItemQty(item.id, -1)}
                        className="flex h-7 w-7 items-center justify-center rounded-full border border-slate-700 text-xs text-slate-200 hover:bg-slate-800"
                      >
                        -
                      </button>
                      <span className="min-w-[1.5rem] text-center text-xs text-slate-100">
                        {item.qty}
                      </span>
                      <button
                        onClick={() => updateCartItemQty(item.id, 1)}
                        className="flex h-7 w-7 items-center justify-center rounded-full bg-indigo-500 text-xs text-white hover:bg-indigo-400"
                      >
                        +
                      </button>
                    </div>
                  </div>
                ))}
              </>
            )}
          </div>

          <div className="border-t border-slate-800/80 bg-slate-950/95 px-4 py-3 space-y-3">
            <div className="flex items-start gap-2 rounded-xl border border-indigo-500/40 bg-indigo-500/10 p-3 text-xs text-indigo-100">
              <BadgePercent className="mt-[2px] h-4 w-4 text-indigo-300" />
              <div>
                <p className="font-medium">Smart cart insight</p>
                <p className="mt-1 text-[11px] text-indigo-100/90">
                  {smartCartMessage}
                </p>
              </div>
            </div>
            <div className="flex items-center justify-between text-xs text-slate-200">
              <div>
                <p className="text-[11px] uppercase tracking-wide text-slate-500">
                  Subtotal
                </p>
                <p className="mt-0.5 text-sm font-semibold">
                  ₹{cartTotal.toLocaleString("en-IN")}
                </p>
              </div>
              <button
                disabled={cartItems.length === 0}
                onClick={openCheckout}
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2 text-xs font-semibold text-emerald-950 shadow-lg shadow-emerald-900/40 transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:bg-slate-700 disabled:text-slate-300"
              >
                Smart checkout
              </button>
            </div>
            {cartItems.length > 0 && (
              <button
                onClick={clearCart}
                className="w-full rounded-xl border border-slate-700 bg-slate-900/80 py-2 text-[11px] font-medium text-slate-300 hover:bg-slate-800"
              >
                Clear cart
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Orders overlay */}
      {isOrdersOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm"
          onClick={toggleOrders}
        />
      )}

      {/* Orders drawer */}
      <div
        className={`fixed right-0 top-0 z-50 h-full w-full max-w-md transform border-l border-slate-800 bg-slate-950/95 shadow-2xl shadow-slate-950/80 transition-transform duration-300 ${
          isOrdersOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between border-b border-slate-800/80 px-5 py-4">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-500/15 text-indigo-300 ring-1 ring-indigo-500/40">
                <ClipboardList className="h-4 w-4" />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-100">My Orders</p>
                <p className="text-[11px] text-slate-400">
                  {orders.length} order{orders.length === 1 ? "" : "s"}
                </p>
              </div>
            </div>
            <button
              onClick={toggleOrders}
              className="flex h-8 w-8 items-center justify-center rounded-full text-slate-400 hover:bg-slate-800/80 hover:text-slate-100"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
            {!user ? (
              <div className="mt-6 rounded-xl border border-dashed border-slate-700 bg-slate-900/60 p-4 text-sm text-slate-300">
                <p className="font-medium">Please sign in</p>
                <p className="mt-1 text-xs text-slate-400">
                  Sign in to view your orders, tracking, and refund status.
                </p>
                <button
                  onClick={() => openAuth("login")}
                  className="mt-3 inline-flex items-center justify-center rounded-xl bg-indigo-500 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-400"
                >
                  Sign in
                </button>
              </div>
            ) : orders.length === 0 ? (
              <div className="mt-6 rounded-xl border border-dashed border-slate-700 bg-slate-900/60 p-4 text-sm text-slate-300">
                <p className="font-medium">No orders yet</p>
                <p className="mt-1 text-xs text-slate-400">
                  Checkout from your cart to create your first order. Tracking
                  will appear here automatically.
                </p>
              </div>
            ) : (
              orders.map((o) => {
                const status = computeOrderStatus(o);
                const statusLabel =
                  status === "cancelled"
                    ? "Cancelled"
                    : status === "refunded"
                      ? "Refunded"
                      : status === "delivered"
                        ? "Delivered"
                        : status === "out"
                          ? "Out for delivery"
                          : status === "shipped"
                            ? "Shipped"
                            : status === "packed"
                              ? "Packed"
                              : "Placed";
                const canCancel =
                  !o.cancelledAt &&
                  ["placed", "packed"].includes(status) &&
                  o.paymentStatus === "paid";
                const canRefund =
                  status === "delivered" &&
                  o.refundStatus === "none" &&
                  o.paymentStatus === "paid";
                const showApproveRefund = o.refundStatus === "requested";

                return (
                  <div
                    key={o.id}
                    className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-xs font-semibold text-slate-100">
                          {o.id}
                        </p>
                        <p className="mt-0.5 text-[11px] text-slate-400">
                          {new Date(o.createdAt).toLocaleString()} •{" "}
                          {o.items?.length || 0} item
                          {(o.items?.length || 0) === 1 ? "" : "s"} •{" "}
                          {inr(o.total)}
                        </p>
                        <p className="mt-2 inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-0.5 text-[11px] font-semibold text-emerald-300 ring-1 ring-emerald-500/30">
                          <Clock className="h-3 w-3" />
                          {statusLabel}
                        </p>
                        {o.refundStatus !== "none" && (
                          <p className="mt-2 inline-flex items-center gap-1 rounded-full bg-indigo-500/10 px-2 py-0.5 text-[11px] font-semibold text-indigo-200 ring-1 ring-indigo-500/30">
                            <RotateCcw className="h-3 w-3" />
                            Refund: {o.refundStatus}
                          </p>
                        )}
                      </div>
                      <div className="text-right">
                        <p className="text-[10px] uppercase tracking-wide text-slate-500">
                          Tracking
                        </p>
                        <p className="mt-1 text-[11px] font-medium text-slate-200">
                          {o.trackingNumber}
                        </p>
                      </div>
                    </div>

                    <div className="mt-3 space-y-2">
                      {o.trackingSteps?.map((step) => {
                        const reached =
                          step.at <= Date.now() && !o.cancelledAt;
                        const Icon = step.icon;
                        return (
                          <div
                            key={step.key}
                            className="flex items-center justify-between rounded-xl border border-slate-800/80 bg-slate-950/40 px-3 py-2 text-[11px]"
                          >
                            <div className="flex items-center gap-2">
                              <div
                                className={`flex h-6 w-6 items-center justify-center rounded-full ring-1 ${
                                  reached
                                    ? "bg-emerald-500/15 text-emerald-300 ring-emerald-500/30"
                                    : "bg-slate-800/60 text-slate-300 ring-slate-700/80"
                                }`}
                              >
                                <Icon className="h-3 w-3" />
                              </div>
                              <span className="text-slate-200">
                                {step.label}
                              </span>
                            </div>
                            <span className="text-slate-500">
                              {new Date(step.at).toLocaleString()}
                            </span>
                          </div>
                        );
                      })}
                    </div>

                    <div className="mt-3 flex flex-wrap gap-2">
                      {canCancel && (
                        <button
                          onClick={() => cancelOrder(o.id)}
                          className="inline-flex items-center gap-2 rounded-xl border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-[11px] font-semibold text-rose-200 hover:bg-rose-500/15"
                        >
                          <Ban className="h-4 w-4" />
                          Cancel order
                        </button>
                      )}
                      {canRefund && (
                        <button
                          onClick={() => requestRefund(o.id)}
                          className="inline-flex items-center gap-2 rounded-xl border border-indigo-500/40 bg-indigo-500/10 px-3 py-2 text-[11px] font-semibold text-indigo-200 hover:bg-indigo-500/15"
                        >
                          <RotateCcw className="h-4 w-4" />
                          Request refund
                        </button>
                      )}
                      {showApproveRefund && (
                        <button
                          onClick={() => approveRefund(o.id)}
                          className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-3 py-2 text-[11px] font-semibold text-emerald-950 hover:bg-emerald-400"
                        >
                          <CheckCircle2 className="h-4 w-4" />
                          Approve refund (demo)
                        </button>
                      )}
                    </div>

                    <div className="mt-3 rounded-xl border border-slate-800/80 bg-slate-950/40 p-3 text-[11px] text-slate-300">
                      <p className="font-semibold text-slate-100">
                        Shipping details
                      </p>
                      <p className="mt-1 flex items-start gap-2 text-slate-300">
                        <MapPin className="mt-[2px] h-4 w-4 text-slate-400" />
                        <span>
                          {o.shipping?.name} • {o.shipping?.phone}
                          <br />
                          {o.shipping?.address}, {o.shipping?.city}{" "}
                          {o.shipping?.pincode}
                        </span>
                      </p>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>

      {/* Checkout modal */}
      {isCheckoutOpen && (
        <>
          <div
            className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
            onClick={closeCheckout}
          />
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            <div className="w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-800 bg-slate-950/95 shadow-2xl shadow-slate-950/80">
              <div className="flex items-center justify-between border-b border-slate-800/80 px-5 py-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-500/40">
                    <CreditCard className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-100">
                      Checkout
                    </p>
                    <p className="text-[11px] text-slate-400">
                      {cartCount} item{cartCount === 1 ? "" : "s"} •{" "}
                      {inr(cartTotal)}
                    </p>
                  </div>
                </div>
                <button
                  onClick={closeCheckout}
                  className="flex h-8 w-8 items-center justify-center rounded-full text-slate-400 hover:bg-slate-800/80 hover:text-slate-100"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="grid gap-0 md:grid-cols-2">
                <div className="space-y-3 px-5 py-4">
                  <p className="text-xs font-semibold text-slate-100">
                    Shipping
                  </p>
                  <div className="grid grid-cols-1 gap-3 text-xs">
                    <input
                      value={shipName}
                      onChange={(e) => setShipName(e.target.value)}
                      className="w-full rounded-xl border border-slate-800 bg-slate-900/80 px-3 py-2 text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
                      placeholder="Full name"
                    />
                    <input
                      value={shipPhone}
                      onChange={(e) => setShipPhone(e.target.value)}
                      className="w-full rounded-xl border border-slate-800 bg-slate-900/80 px-3 py-2 text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
                      placeholder="Phone number"
                    />
                    <textarea
                      rows={3}
                      value={shipAddress}
                      onChange={(e) => setShipAddress(e.target.value)}
                      className="w-full resize-none rounded-xl border border-slate-800 bg-slate-900/80 px-3 py-2 text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
                      placeholder="Address"
                    />
                    <div className="grid grid-cols-2 gap-3">
                      <input
                        value={shipCity}
                        onChange={(e) => setShipCity(e.target.value)}
                        className="w-full rounded-xl border border-slate-800 bg-slate-900/80 px-3 py-2 text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
                        placeholder="City"
                      />
                      <input
                        value={shipPincode}
                        onChange={(e) => setShipPincode(e.target.value)}
                        className="w-full rounded-xl border border-slate-800 bg-slate-900/80 px-3 py-2 text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
                        placeholder="Pincode"
                      />
                    </div>
                  </div>
                </div>

                <div className="border-t border-slate-800/80 px-5 py-4 md:border-l md:border-t-0">
                  <p className="text-xs font-semibold text-slate-100">
                    Payment (demo gateway)
                  </p>
                  <div className="mt-3 space-y-2 text-xs">
                    <label className="flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/70 px-3 py-2">
                      <input
                        type="radio"
                        name="pay"
                        value="card"
                        checked={selectedPaymentMethod === "card"}
                        onChange={(e) => setSelectedPaymentMethod(e.target.value)}
                      />
                      <span className="font-medium text-slate-100">
                        Card
                      </span>
                      <span className="text-[11px] text-slate-400">
                        (Visa/Mastercard)
                      </span>
                    </label>
                    <label className="flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/70 px-3 py-2">
                      <input
                        type="radio"
                        name="pay"
                        value="upi"
                        checked={selectedPaymentMethod === "upi"}
                        onChange={(e) => setSelectedPaymentMethod(e.target.value)}
                      />
                      <span className="font-medium text-slate-100">UPI</span>
                      <span className="text-[11px] text-slate-400">
                        (PhonePe/GPay)
                      </span>
                    </label>
                    <label className="flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/70 px-3 py-2">
                      <input
                        type="radio"
                        name="pay"
                        value="cod"
                        checked={selectedPaymentMethod === "cod"}
                        onChange={(e) => setSelectedPaymentMethod(e.target.value)}
                      />
                      <span className="font-medium text-slate-100">COD</span>
                      <span className="text-[11px] text-slate-400">
                        (Cash on delivery)
                      </span>
                    </label>
                  </div>

                  <div className="mt-4 rounded-xl border border-slate-800 bg-slate-950/40 p-3 text-[11px] text-slate-300">
                    <p className="font-semibold text-slate-100">Order summary</p>
                    <div className="mt-2 space-y-1">
                      {cartItems.slice(0, 6).map((i) => (
                        <div
                          key={i.id}
                          className="flex items-center justify-between gap-3"
                        >
                          <span className="truncate text-slate-200">
                            {i.name} × {i.qty}
                          </span>
                          <span className="text-slate-300">
                            {inr(i.price * i.qty)}
                          </span>
                        </div>
                      ))}
                      {cartItems.length > 6 && (
                        <p className="text-slate-500">
                          + {cartItems.length - 6} more item(s)
                        </p>
                      )}
                      <div className="mt-2 flex items-center justify-between border-t border-slate-800 pt-2">
                        <span className="font-semibold text-slate-100">
                          Total
                        </span>
                        <span className="font-semibold text-slate-100">
                          {inr(cartTotal)}
                        </span>
                      </div>
                    </div>
                  </div>

                  {paymentError && (
                    <p className="mt-3 text-[11px] font-semibold text-rose-400">
                      {paymentError}
                    </p>
                  )}

                  <button
                    disabled={isProcessingPayment}
                    onClick={handlePay}
                    className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 px-4 py-2 text-xs font-semibold text-emerald-950 shadow-lg shadow-emerald-900/40 transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:bg-slate-700 disabled:text-slate-300"
                  >
                    <CreditCard className="h-4 w-4" />
                    {isProcessingPayment ? "Processing..." : "Pay & place order"}
                  </button>
                  <p className="mt-2 text-[10px] text-slate-500">
                    Note: This is a demo payment gateway (no real money).
                  </p>
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Floating chat button */}
      <button
        onClick={toggleChat}
        title="AI Shopping Assistant"
        className="fixed bottom-5 right-5 flex h-14 w-14 items-center justify-center rounded-full bg-indigo-500 text-white shadow-xl shadow-indigo-900/70 transition hover:scale-105 hover:bg-indigo-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300"
      >
        <MessageCircle className="h-6 w-6" />
      </button>

      {/* Chatbot panel */}
      <div
        className={`fixed bottom-24 right-5 z-40 w-[340px] max-w-[90vw] translate-y-4 opacity-0 transition-all duration-300 ${
          isChatOpen
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      >
        <div className="flex h-[430px] flex-col overflow-hidden rounded-2xl border border-slate-800 bg-slate-950/95 shadow-2xl shadow-slate-950/80 backdrop-blur">
          <div className="flex items-center justify-between border-b border-slate-800/80 px-4 py-3">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-500/20 text-indigo-300 ring-1 ring-indigo-500/40">
                <Bot className="h-4 w-4" />
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-100">
                  AI Shopping Assistant
                </p>
                <p className="text-[11px] text-emerald-300">Online • Fast</p>
              </div>
            </div>
            <button
              onClick={toggleChat}
              className="flex h-7 w-7 items-center justify-center rounded-full text-slate-400 hover:bg-slate-800/80 hover:text-slate-100"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto px-3 py-3 text-xs">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex gap-2 ${
                  m.from === "user" ? "justify-end" : "justify-start"
                }`}
              >
                {m.from === "bot" && (
                  <div className="mt-1 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-indigo-500/15 text-indigo-300">
                    <Bot className="h-3 w-3" />
                  </div>
                )}
                <div
                  className={`max-w-[75%] rounded-2xl px-3 py-2 ${
                    m.from === "user"
                      ? "bg-indigo-500 text-white"
                      : "bg-slate-800/90 text-slate-100"
                  }`}
                >
                  <p className="whitespace-pre-wrap leading-relaxed">{m.text}</p>
                </div>
                {m.from === "user" && (
                  <div className="mt-1 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-slate-800/90 text-slate-200">
                    <User className="h-3 w-3" />
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="border-t border-slate-800/80 bg-slate-950/90 px-3 py-2">
            <div className="rounded-2xl border border-slate-800/90 bg-slate-900/70 px-2 py-1">
              <textarea
                rows={2}
                className="h-16 w-full resize-none border-none bg-transparent p-1 text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none"
                placeholder="Ask anything about products, offers, or what to feature on your store today…"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyDown={handleKeyDown}
              />
              <div className="flex items-center justify-between px-1 pb-1">
                <p className="text-[10px] text-slate-500">
                  Press <span className="rounded bg-slate-800 px-1">Enter</span>{" "}
                  to send
                </p>
                <button
                  onClick={handleSend}
                  className="inline-flex items-center gap-1 rounded-xl bg-indigo-500 px-3 py-1 text-[11px] font-medium text-white transition hover:bg-indigo-400"
                >
                  <MessageCircle className="h-3 w-3" />
                  Send
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
