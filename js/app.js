const { useState, useEffect } = React, NUM = "919042305273";
const wa = (t) => `https://wa.me/${NUM}?text=${encodeURIComponent(t)}`;
const inr = (n) => "₹" + n.toLocaleString("en-IN");
const DATA = [
  ["Sofas & Sofa Sets", "3 Seater,3+1+1,L-Shape", "Grey,Beige,Brown", "Sheesham frame, fabric, HR foam", ["Oslo Fabric Sofa", 32999, 24999], ["Verona L-Shape Sofa", 58999, 42999]],
  ["Beds & King Size Beds", "Queen,King", "Walnut,Teak", "Engineered wood with veneer", ["Aria Queen Bed", 27999, 19999], ["Regal King Storage Bed", 45999, 34999]],
  ["Wardrobes", "2 Door,3 Door,4 Door", "Walnut,Wenge", "Engineered wood, metal hinges", ["Nova 2-Door Wardrobe", 18999, 13999], ["Grand 3-Door Wardrobe", 29999, 22499]],
  ["Dining Tables & Chairs", "4 Seater,6 Seater", "Teak,Walnut", "Solid rubberwood", ["Family 4-Seater Dining Set", 24999, 18499], ["Heritage 6-Seater Dining Set", 42999, 31999]],
  ["TV Units", "4 ft,5 ft,6 ft", "Oak,Walnut", "Engineered wood", ["Linea TV Unit", 11999, 7999], ["Metro Drawer TV Console", 17999, 12999]],
  ["Coffee Tables", "Small,Large", "Walnut,Wenge", "Solid wood and MDF", ["Cube Coffee Table", 7999, 5499], ["Terra Storage Coffee Table", 11999, 8499]],
  ["Office Tables & Chairs", "4 ft,5 ft", "Walnut,Black", "Laminated board, mesh chair", ["Executive Desk and Chair", 22999, 16999], ["Manager Workstation Set", 31999, 23999]],
  ["Study Tables", "3 ft,4 ft", "Oak,White", "Engineered wood", ["Scholar Study Table", 9999, 6999], ["Study Desk with Hutch", 15999, 11499]],
  ["Shoe Racks", "3 Tier,5 Tier", "Walnut,Wenge", "Engineered wood", ["Neat 4-Tier Shoe Rack", 4999, 2999], ["Tall Entryway Shoe Cabinet", 8999, 5999]],
  ["Bookshelves", "3x3,4x3", "Walnut,Teak", "Engineered wood", ["Grid Bookshelf", 8999, 6499], ["Library Wall Shelf", 14999, 10999]],
  ["Dressing Tables", "Compact,Full", "Teak,Walnut", "Wood with glass mirror", ["Grace Dressing Table", 11999, 8499], ["Royale Vanity with Stool", 18999, 13999]],
  ["Mattresses", "Single,Double,Queen,King", "White,Blue", "Foam with knitted fabric", ["Ortho Memory Foam Mattress", 15999, 9999], ["Pocket Spring Mattress", 24999, 16999]],
  ["Recliner Chairs", "1 Seater,2 Seater", "Black,Brown", "Leatherette, steel mechanism", ["Relax Manual Recliner", 21999, 15999], ["Luxe Power Recliner", 36999, 27999]],
  ["Kitchen Cabinets", "6 ft,8 ft,10 ft", "Oak,White", "BWP plywood, laminate", ["Modular Kitchen Base Set", 54999, 42999], ["Complete Modular Kitchen", 119999, 89999]],
  ["Home Decor & Accessories", "Set of 3,Set of 5", "Terracotta,Gold", "Ceramic and metal", ["Vintage Wall Clock", 2999, 1799], ["Ceramic Vase Set", 3999, 2499]]
];
const CATS = DATA.map((d) => d[0]);
const P = DATA.flatMap(([cat, s, c, mat, ...items], i) => items.map(([name, mrp, price], j) => ({ id: i * 2 + j, i, cat, name, mrp, price, mat, sizes: s.split(","), colors: c.split(","), desc: `${name} from our ${cat.toLowerCase()} range, made for everyday use in Indian homes. Material: ${mat}.` })));
const msg = (p, q, col, size, loc) => `Hello! I am interested in ordering furniture.
Product Name: ${p.name}
Price: ${inr(p.price)}
Quantity: ${q}
Color: ${col}
Size: ${size}
Delivery Location: ${loc || "(please add)"}
Please share more details about this product.`;
const Icon = ({ n, s = 18, fill }) => {
  const L = window.lucide;
  if (!L || !L[n]) return /* @__PURE__ */ React.createElement("span", null, "•");
  const e = L.createElement(L[n]);
  e.setAttribute("width", s);
  e.setAttribute("height", s);
  if (fill) e.setAttribute("fill", "currentColor");
  return /* @__PURE__ */ React.createElement("span", { "aria-hidden": "true", dangerouslySetInnerHTML: { __html: e.outerHTML } });
};
const WA = ({ t, children, cls = "" }) => /* @__PURE__ */ React.createElement("a", { className: "wa " + cls, href: wa(t), target: "_blank", rel: "noopener noreferrer" }, /* @__PURE__ */ React.createElement(Icon, { n: "MessageCircle" }), children);
function useStore(k, init) {
  const [v, set] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(k)) ?? init;
    } catch {
      return init;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(k, JSON.stringify(v));
    } catch {
    }
  }, [v]);
  return [v, set];
}
const HEX = { Grey: 9080209, Beige: 14271392, Brown: 8014380, Walnut: 7028516, Teak: 11102255, Wenge: 4008482, Oak: 13015650, White: 15657699, Black: 2828844, Blue: 7311285, Terracotta: 12083260, Gold: 13214282 };
function build(i, v, col) {
  const T = THREE, g = new T.Group(), m = HEX[col] || 8014380, D = 3021842, W = 16052714, G = 4160826, S = 12172480;
  const put = (geo, c2, x, y, z) => {
    const o = new T.Mesh(geo, new T.MeshStandardMaterial({ color: c2, roughness: 0.7 }));
    o.position.set(x, y, z);
    g.add(o);
    return o;
  };
  const B = (w, h, d, x, y, z, c2 = m) => put(new T.BoxGeometry(w, h, d), c2, x, y + h / 2, z), C = (a, b, h, x, y, z, c2 = m) => put(new T.CylinderGeometry(a, b, h, 24), c2, x, y + h / 2, z);
  const legs = (w, d, h, x = 0, z = 0, c2 = D) => [-1, 1].forEach((a) => [-1, 1].forEach((b) => B(0.1, h, 0.1, x + a * (w / 2 - 0.08), 0, z + b * (d / 2 - 0.08), c2)));
  const table = (w, d, h, x = 0, z = 0) => {
    B(w, 0.12, d, x, h, z);
    legs(w, d, h, x, z, m);
  };
  const chair = (x, z, dir, c2 = m) => {
    legs(0.55, 0.55, 0.55, x, z);
    B(0.6, 0.1, 0.6, x, 0.55, z, c2);
    B(0.6, 0.7, 0.08, x, 0.65, z - dir * 0.28, c2);
  };
  const sofa = (n) => {
    const w = n * 0.8;
    legs(w, 1, 0.15);
    B(w, 0.35, 1, 0, 0.15, 0);
    B(w, 0.7, 0.25, 0, 0.5, -0.38);
    [-1, 1].forEach((a) => B(0.22, 0.45, 1, a * (w / 2 + 0.11), 0.3, 0));
    for (let k = 0; k < n; k++) {
      const x = -w / 2 + 0.4 + k * 0.8;
      B(0.76, 0.18, 0.72, x, 0.5, 0.12);
      B(0.6, 0.4, 0.16, x, 0.68, -0.2, W);
    }
  };
  if (i === 0) {
    sofa(3);
    if (v) {
      B(0.8, 0.35, 0.9, 0.8, 0.15, 0.9);
      B(0.76, 0.18, 0.86, 0.8, 0.5, 0.9);
    }
  }
  if (i === 1) {
    const w = v ? 2.3 : 1.8;
    B(w, 0.4, 2.4, 0, 0.1, 0);
    B(w - 0.1, 0.25, 2.2, 0, 0.5, 0.05, W);
    B(w - 0.08, 0.06, 1.3, 0, 0.74, 0.5, 9080209);
    B(w, v ? 1.6 : 1.2, 0.14, 0, 0, -1.25);
    [-1, 1].forEach((a) => B(w * 0.35, 0.16, 0.45, a * w * 0.22, 0.75, -0.8, W));
  }
  if (i === 2) {
    const n = v ? 3 : 2, w = n * 0.7;
    B(w, 2.4, 0.7, 0, 0.1, 0);
    legs(w, 0.7, 0.1);
    for (let k = 0; k < n; k++) {
      const x = -w / 2 + 0.35 + k * 0.7;
      B(0.66, 2.25, 0.04, x, 0.18, 0.36);
      B(0.04, 0.35, 0.04, x + 0.22, 1.2, 0.4, S);
    }
  }
  if (i === 3) {
    const w = v ? 2.6 : 1.6;
    table(w, 1.1, 0.9);
    (v ? [-0.8, 0, 0.8] : [-0.4, 0.4]).forEach((x) => {
      chair(x, -0.8, 1, D);
      chair(x, 0.8, -1, D);
    });
    C(0.12, 0.09, 0.25, 0, 1.02, 0, W);
    C(0.2, 0.02, 0.3, 0, 1.27, 0, G);
  }
  if (i === 4) {
    legs(2.6, 0.6, 0.2);
    B(2.6, 0.6, 0.6, 0, 0.2, 0);
    [-1, 0, 1].forEach((k) => B(0.8, 0.4, 0.04, k * 0.85, 0.3, 0.31, v ? m : W));
    B(0.5, 0.04, 0.25, 0, 0.8, 0, D);
    B(0.08, 0.2, 0.08, 0, 0.82, 0, D);
    B(1.9, 1.05, 0.07, 0, 0.98, 0, 1118481);
  }
  if (i === 5) {
    table(1.5, 0.9, 0.55);
    B(1.35, 0.08, 0.75, 0, 0.2, 0);
    if (v) B(1.5, 0.2, 0.9, 0, 0.36, 0);
    C(0.22, 0.12, 0.14, 0.3, 0.67, 0, W);
    B(0.45, 0.08, 0.3, -0.3, 0.67, 0, D);
  }
  if (i === 6) {
    B(2, 0.1, 0.9, 0, 1, 0);
    B(0.55, 1, 0.85, -0.7, 0, 0);
    B(0.08, 1, 0.85, 0.95, 0, 0);
    [0.25, 0.55, 0.85].forEach((y) => B(0.3, 0.03, 0.03, -0.7, y, 0.45, S));
    B(0.8, 0.5, 0.05, 0.2, 1.25, -0.2, 1118481);
    B(0.08, 0.2, 0.08, 0.2, 1.1, -0.2, D);
    C(0.35, 0.35, 0.06, 0.2, 0, 0.9, D);
    C(0.05, 0.05, 0.5, 0.2, 0.06, 0.9, S);
    B(0.65, 0.12, 0.6, 0.2, 0.56, 0.9, D);
    B(0.6, 0.8, 0.1, 0.2, 0.75, 1.18, D);
    if (v) B(0.7, 1, 0.8, 1.4, 0, 0);
  }
  if (i === 7) {
    table(1.6, 0.7, 0.9);
    B(0.45, 0.9, 0.65, 0.55, 0, 0);
    if (v) {
      [-0.77, 0.77].forEach((x) => B(0.05, 1, 0.3, x, 1, -0.2));
      [1.5, 1.98].forEach((y) => B(1.6, 0.05, 0.3, 0, y, -0.2));
      B(0.12, 0.3, 0.22, -0.5, 1.55, -0.2, 10170159);
    }
    B(0.6, 0.04, 0.4, -0.2, 1.02, 0.1, S);
    chair(-0.3, 0.65, -1, D);
  }
  if (i === 8) {
    const n = v ? 5 : 4, h = n * 0.38;
    [-0.7, 0.7].forEach((x) => B(0.08, h + 0.2, 0.5, x, 0, 0));
    for (let k = 0; k <= n; k++) B(1.4, 0.06, 0.5, 0, 0.05 + k * 0.38, 0);
    for (let k = 0; k < n; k++) [-0.4, 0, 0.4].forEach((x) => B(0.22, 0.12, 0.38, x, 0.11 + k * 0.38, 0.04, [D, W, 10170159][k % 3]));
  }
  if (i === 9) {
    const w = v ? 2.4 : 1.6, n = v ? 4 : 3;
    B(w, n * 0.6, 0.06, 0, 0, -0.2);
    for (let k = 0; k <= n; k++) B(w, 0.07, 0.45, 0, k * 0.6, 0);
    [-1, -0.33, 0.33, 1].forEach((a) => B(0.07, n * 0.6, 0.45, a * w / 2, 0, 0));
    for (let k = 0; k < n; k++) for (let j = 0; j < 7; j++) B(0.09, 0.3 + j % 3 * 0.07, 0.3, -w / 2 + 0.25 + j * 0.11 + k % 2 * w * 0.3, 0.07 + k * 0.6, 0, [10170159, 3104138, W, G][(j + k) % 4]);
  }
  if (i === 10) {
    table(1.6, 0.6, 0.75);
    [-0.6, 0.6].forEach((x) => B(0.4, 0.45, 0.55, x, 0.35, 0));
    B(0.95, 1.35, 0.08, 0, 0.87, -0.25);
    B(0.8, 1.2, 0.02, 0, 0.95, -0.2, 12572902);
    C(0.07, 0.07, 0.2, 0.55, 0.87, 0, W);
    if (v) {
      C(0.3, 0.3, 0.15, 0, 0.4, 0.65, W);
      legs(0.45, 0.45, 0.4, 0, 0.65);
    }
  }
  if (i === 11) {
    const w = v ? 2.2 : 1.7;
    B(w, 0.3, 2.3, 0, 0, 0, D);
    B(w - 0.05, 0.4, 2.25, 0, 0.3, 0, W);
    B(w, 0.12, 2.27, 0, 0.44, 0, HEX[col] === W ? HEX.Blue : m);
    [-1, 1].forEach((a) => B(w * 0.35, 0.14, 0.45, a * w * 0.22, 0.7, -0.8, W));
  }
  if (i === 12) {
    const s = (k) => {
      const x = v ? k * 0.5 : 0;
      B(0.9, 0.4, 0.9, x, 0.15, 0);
      B(0.8, 0.15, 0.75, x, 0.55, 0.08);
      B(0.8, 1.1, 0.28, x, 0.55, -0.42).rotation.x = -0.22;
      [-0.52, 0.52].forEach((a) => B(0.24, 0.55, 1, x + a, 0.2, 0));
      B(0.75, 0.14, 0.55, x, 0.3, 0.72).rotation.x = 0.35;
      legs(0.9, 0.9, 0.15, x, 0);
    };
    v ? [-1.5, 1.5].forEach(s) : s(0);
  }
  if (i === 13) {
    const n = v ? 4 : 3, w = n * 0.75;
    for (let k = 0; k < n; k++) {
      const x = -w / 2 + 0.375 + k * 0.75;
      B(0.72, 0.85, 0.65, x, 0.1, 0);
      B(0.04, 0.3, 0.04, x + 0.22, 0.55, 0.35, S);
      B(0.72, 0.7, 0.4, x, 1.6, -0.12);
      B(0.04, 0.25, 0.04, x + 0.22, 1.7, 0.1, S);
    }
    B(w, 0.08, 0.72, 0, 0.95, 0, D);
    B(w, 2.3, 0.06, 0, 0, -0.36, W);
    C(0.2, 0.16, 0.2, 0.4, 1.03, 0, S);
    if (v) B(0.7, 2.3, 0.65, w / 2 + 0.37, 0, 0);
  }
  if (i === 14) {
    if (v) {
      [[-0.7, 0.9, 0.25], [0, 1.4, 0.18], [0.65, 0.6, 0.3]].forEach(([x, h, r], k) => {
        C(r * 0.5, r, h, x, 0, 0, [m, W, HEX.Gold][k]);
        C(0.02, 0.02, 0.5, x, h, 0, G);
        C(0.14, 0.02, 0.15, x, h + 0.4, 0, G);
      });
    } else {
      C(0.9, 0.9, 0.12, 0, 0, 0, D).rotation.x = Math.PI / 2;
      C(0.78, 0.78, 0.14, 0, 0, 0, W).rotation.x = Math.PI / 2;
      B(0.06, 0.55, 0.04, 0, 0.06, 0.1, D);
      B(0.4, 0.06, 0.04, 0.17, 0.03, 0.1, D);
    }
  }
  const box = new T.Box3().setFromObject(g), c = box.getCenter(new T.Vector3()), len = box.getSize(new T.Vector3()).length();
  g.children.forEach((o) => o.position.sub(c));
  g.scale.setScalar(3.7 / len);
  return g;
}
let R, scene, cam;
const views = /* @__PURE__ */ new Set(), cache = {};
try {
  R = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  R.setSize(480, 360, false);
  scene = new THREE.Scene();
  cam = new THREE.PerspectiveCamera(35, 4 / 3, 0.1, 50);
  cam.position.set(0, 2, 6);
  cam.lookAt(0, 0, 0);
  scene.add(new THREE.HemisphereLight(16777215, 9071184, 0.95));
  const l = new THREE.DirectionalLight(16777215, 0.55);
  l.position.set(3, 5, 4);
  scene.add(l);
} catch {
  R = null;
}
const still = matchMedia("(prefers-reduced-motion:reduce)").matches;
if (R) (function loop() {
  views.forEach((o) => {
    if (!o.seen) return;
    const spin = !still && o.x == null;
    if (!spin && !o.dirty) return;
    if (spin) o.a += 8e-3;
    o.dirty = false;
    o.g.rotation.y = o.a;
    scene.add(o.g);
    R.render(scene, cam);
    scene.remove(o.g);
    const t = o.el.getContext("2d");
    t.clearRect(0, 0, 480, 360);
    t.drawImage(R.domElement, 0, 0);
  });
  requestAnimationFrame(loop);
})();
const Img = ({ i, cls = "h-44" }) => /* @__PURE__ */ React.createElement("div", { className: "overflow-hidden bg-white" }, /* @__PURE__ */ React.createElement("img", { src: IMG.c[i], alt: CATS[i], loading: "lazy", draggable: "false", className: "w-full object-contain " + cls }));
function Model({ i, v = 0, col, cls = "h-44" }) {
  const ref = React.useRef(), st = React.useRef({ a: 0.6 }), colour = col || DATA[i][2].split(",")[0];
  useEffect(() => {
    if (!R) return;
    const o2 = st.current, k = [i, v, colour].join();
    o2.el = ref.current;
    o2.g = cache[k] || (cache[k] = build(i, v, colour));
    o2.dirty = true;
    views.add(o2);
    const io = new IntersectionObserver(([e]) => {
      o2.seen = e.isIntersecting;
      o2.dirty = true;
    });
    io.observe(o2.el);
    return () => {
      io.disconnect();
      views.delete(o2);
    };
  }, [i, v, colour]);
  if (!R) return /* @__PURE__ */ React.createElement("img", { src: IMG.c[i], alt: CATS[i], className: "w-full object-contain bg-white " + cls });
  const o = st.current, end = () => o.x = null;
  return /* @__PURE__ */ React.createElement(
    "canvas",
    {
      ref,
      width: "480",
      height: "360",
      role: "img",
      "aria-label": "3D model: " + CATS[i] + ". Drag to rotate",
      className: "w-full object-contain cursor-grab " + cls,
      style: { touchAction: "pan-y", background: "radial-gradient(#fff,#e9dac6)" },
      onPointerDown: (e) => {
        o.x = e.clientX;
        o.moved = 0;
        e.currentTarget.setPointerCapture(e.pointerId);
      },
      onPointerMove: (e) => {
        if (o.x == null) return;
        const d = e.clientX - o.x;
        o.x = e.clientX;
        o.moved += Math.abs(d);
        o.a += d * 0.015;
        o.dirty = true;
      },
      onPointerUp: end,
      onPointerCancel: end,
      onClick: (e) => {
        if (o.moved > 5) {
          e.preventDefault();
          e.stopPropagation();
        }
      }
    }
  );
}
function App() {
  const [route, setRoute] = useState(location.hash.slice(1) || "home");
  const [cart, setCart] = useStore("cart", []), [wish, setWish] = useStore("wish", []), [loc, setLoc] = useStore("loc", "");
  const [q, setQ] = useState(""), [cat, setCat] = useState("All"), [max, setMax] = useState(12e4), [sort, setSort] = useState("pop"), [note, setNote] = useState("");
  useEffect(() => {
    const f = () => {
      setRoute(location.hash.slice(1) || "home");
      scrollTo(0, 0);
    };
    addEventListener("hashchange", f);
    return () => removeEventListener("hashchange", f);
  }, []);
  const go = (r) => location.hash = r;
  const toast = (t) => {
    setNote(t);
    setTimeout(() => setNote(""), 1800);
  };
  const add = (p, n = 1, col = p.colors[0], size = p.sizes[0]) => {
    const key = [p.id, col, size].join("|");
    setCart((c) => c.some((x) => x.key === key) ? c.map((x) => x.key === key ? { ...x, n: x.n + n } : x) : [...c, { key, id: p.id, n, col, size }]);
    toast(p.name + " added to cart");
  };
  const like = (id) => setWish((w) => w.includes(id) ? w.filter((x) => x !== id) : [...w, id]);
  const pickCat = (c) => {
    setCat(c);
    setQ("");
    setMax(12e4);
    go("shop");
  };
  const Card = ({ p }) => /* @__PURE__ */ React.createElement("article", { className: "card flex flex-col zoom relative" }, /* @__PURE__ */ React.createElement("a", { href: "#p-" + p.id, draggable: "false" }, /* @__PURE__ */ React.createElement(Img, { i: p.i, v: p.id % 2 })), /* @__PURE__ */ React.createElement("button", { "aria-label": "Wishlist", onClick: () => like(p.id), className: "absolute top-2 right-2 bg-white text-red-700 rounded-full p-2" }, /* @__PURE__ */ React.createElement(Icon, { n: "Heart", fill: wish.includes(p.id) })), /* @__PURE__ */ React.createElement("div", { className: "p-3 flex flex-col gap-1 flex-1 text-xs" }, /* @__PURE__ */ React.createElement("a", { href: "#p-" + p.id }, /* @__PURE__ */ React.createElement("h3", null, p.name)), /* @__PURE__ */ React.createElement("p", null, /* @__PURE__ */ React.createElement("b", { className: "text-base" }, inr(p.price)), " ", /* @__PURE__ */ React.createElement("s", { className: "opacity-60" }, inr(p.mrp)), " ", /* @__PURE__ */ React.createElement("b", { className: "text-green-700" }, Math.round(100 - p.price / p.mrp * 100), "% off")), /* @__PURE__ */ React.createElement("p", { className: "opacity-75" }, p.desc), /* @__PURE__ */ React.createElement("p", null, "Sizes: ", p.sizes.join(", "), /* @__PURE__ */ React.createElement("br", null), "Colours: ", p.colors.join(", ")), /* @__PURE__ */ React.createElement("div", { className: "mt-auto grid gap-2 pt-2" }, /* @__PURE__ */ React.createElement("button", { className: "btn", onClick: () => add(p) }, /* @__PURE__ */ React.createElement(Icon, { n: "ShoppingCart" }), "Add to Cart"), /* @__PURE__ */ React.createElement(WA, { t: msg(p, 1, p.colors[0], p.sizes[0], loc) }, "Order on WhatsApp"))));
  const Grid = ({ list }) => /* @__PURE__ */ React.createElement("div", { className: "grid grid-cols-1 min-[480px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4" }, list.map((p) => /* @__PURE__ */ React.createElement(Card, { key: p.id, p })));
  const Why = () => /* @__PURE__ */ React.createElement("section", null, /* @__PURE__ */ React.createElement("h2", null, "Why Choose Us?"), /* @__PURE__ */ React.createElement("div", { className: "grid sm:grid-cols-4 gap-3" }, [["Award", "Premium quality"], ["IndianRupee", "Affordable prices"], ["Truck", "Free delivery in selected areas"], ["MessageCircle", "Easy WhatsApp ordering"]].map(([n, t]) => /* @__PURE__ */ React.createElement("div", { className: "card p-4 flex gap-2", key: t }, /* @__PURE__ */ React.createElement(Icon, { n }), t))));
  const Contact = () => /* @__PURE__ */ React.createElement("section", null, /* @__PURE__ */ React.createElement("h2", null, "Contact Us"), /* @__PURE__ */ React.createElement("div", { className: "card p-5 grid gap-3 justify-items-start" }, /* @__PURE__ */ React.createElement("p", null, "Ask about sizes, delivery areas or custom orders."), /* @__PURE__ */ React.createElement("p", { className: "text-2xl font-bold" }, "9042305273"), /* @__PURE__ */ React.createElement(WA, { t: "Hello! I have a question about your furniture." }, "Chat on WhatsApp"), /* @__PURE__ */ React.createElement("a", { className: "btn", href: "tel:+919042305273" }, /* @__PURE__ */ React.createElement(Icon, { n: "Phone" }), "Call us")));
  let page;
  if (route.startsWith("p-") && P[+route.slice(2)]) page = /* @__PURE__ */ React.createElement(Detail, { key: route, p: P[+route.slice(2)], ...{ add, like, wish, loc, setLoc, Grid } });
  else if (route === "shop") {
    const list = P.filter((p) => (cat === "All" || p.cat === cat) && p.price <= max && (p.name + p.cat + p.mat).toLowerCase().includes(q.toLowerCase())).sort((a, b) => sort === "low" ? a.price - b.price : sort === "high" ? b.price - a.price : sort === "off" ? a.price / a.mrp - b.price / b.mrp : a.id - b.id);
    page = /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("h2", null, "Shop furniture (", list.length, ")"), /* @__PURE__ */ React.createElement("div", { className: "flex flex-wrap gap-3 mb-4 items-center" }, /* @__PURE__ */ React.createElement("select", { "aria-label": "Category", className: "inp", value: cat, onChange: (e) => setCat(e.target.value) }, ["All", ...CATS].map((c) => /* @__PURE__ */ React.createElement("option", { key: c }, c))), /* @__PURE__ */ React.createElement("label", { className: "text-sm" }, "Up to ", inr(max), " ", /* @__PURE__ */ React.createElement("input", { type: "range", min: "2000", max: "120000", step: "1000", value: max, onChange: (e) => setMax(+e.target.value), className: "align-middle" })), /* @__PURE__ */ React.createElement("select", { "aria-label": "Sort", className: "inp", value: sort, onChange: (e) => setSort(e.target.value) }, /* @__PURE__ */ React.createElement("option", { value: "pop" }, "Featured"), /* @__PURE__ */ React.createElement("option", { value: "low" }, "Price: low to high"), /* @__PURE__ */ React.createElement("option", { value: "high" }, "Price: high to low"), /* @__PURE__ */ React.createElement("option", { value: "off" }, "Biggest discount")), /* @__PURE__ */ React.createElement("button", { className: "btn", onClick: () => {
      setCat("All");
      setQ("");
      setMax(12e4);
    } }, "Clear filters")), list.length ? /* @__PURE__ */ React.createElement(Grid, { list }) : /* @__PURE__ */ React.createElement("p", null, "No products match. Clear the filters to see everything."));
  } else if (route === "wishlist") page = /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("h2", null, "Your wishlist"), wish.length ? /* @__PURE__ */ React.createElement(Grid, { list: wish.map((i) => P[i]) }) : /* @__PURE__ */ React.createElement("p", null, "Tap the heart on a product to save it. ", /* @__PURE__ */ React.createElement("a", { className: "underline", href: "#shop" }, "Browse furniture")));
  else if (route === "cart") {
    const items = cart.map((x) => ({ ...x, p: P[x.id] })), total = items.reduce((s, x) => s + x.n * x.p.price, 0);
    const order = "Hello! I am interested in ordering furniture.\n" + items.map((x, k) => `
${k + 1}. Product Name: ${x.p.name}
Price: ${inr(x.p.price)}
Quantity: ${x.n}
Color: ${x.col}
Size: ${x.size}`).join("\n") + `

Total: ${inr(total)}
Delivery Location: ${loc || "(please add)"}
Please share more details.`;
    const change = (k, d) => setCart((c) => c.map((x) => x.key === k ? { ...x, n: Math.max(1, x.n + d) } : x));
    page = /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("h2", null, "Your cart"), !items.length ? /* @__PURE__ */ React.createElement("p", null, "Your cart is empty. ", /* @__PURE__ */ React.createElement("a", { className: "underline", href: "#shop" }, "Browse furniture")) : /* @__PURE__ */ React.createElement("div", { className: "grid gap-3" }, items.map((x) => /* @__PURE__ */ React.createElement("div", { key: x.key, className: "card p-3 flex flex-wrap gap-3 items-center" }, /* @__PURE__ */ React.createElement("div", { className: "w-24" }, /* @__PURE__ */ React.createElement(Img, { i: x.p.i, v: x.id % 2, col: x.col, cls: "h-20" })), /* @__PURE__ */ React.createElement("div", { className: "flex-1 min-w-[150px]" }, /* @__PURE__ */ React.createElement("b", null, x.p.name), /* @__PURE__ */ React.createElement("p", { className: "text-sm" }, x.col, ", ", x.size, /* @__PURE__ */ React.createElement("br", null), inr(x.p.price * x.n))), /* @__PURE__ */ React.createElement("button", { className: "btn", "aria-label": "Decrease", onClick: () => change(x.key, -1) }, "−"), /* @__PURE__ */ React.createElement("b", null, x.n), /* @__PURE__ */ React.createElement("button", { className: "btn", "aria-label": "Increase", onClick: () => change(x.key, 1) }, "+"), /* @__PURE__ */ React.createElement("button", { "aria-label": "Remove", onClick: () => setCart((c) => c.filter((y) => y.key !== x.key)) }, /* @__PURE__ */ React.createElement(Icon, { n: "Trash2" })))), /* @__PURE__ */ React.createElement("input", { className: "inp", placeholder: "Delivery location (area, city, PIN)", value: loc, onChange: (e) => setLoc(e.target.value) }), /* @__PURE__ */ React.createElement("p", { className: "text-xl font-bold" }, "Total: ", inr(total)), /* @__PURE__ */ React.createElement(WA, { t: order }, "Checkout on WhatsApp")));
  } else if (route === "contact") page = /* @__PURE__ */ React.createElement(Contact, null);
  else if (["about", "privacy", "terms"].includes(route)) {
    const [h, ps] = {
      about: ["About Us", ["SJAC offers furniture and decor for every room, from sofas and beds to kitchen cabinets.", "Browse online, then confirm your order, delivery and payment with us on WhatsApp."]],
      privacy: ["Privacy Policy", ["Your cart, wishlist and delivery location are saved only in your browser. This site does not collect payments.", "When you order, the details in your message are shared with us through WhatsApp, under WhatsApp’s own privacy policy. We use them only to handle your enquiry and order.", "To ask us to delete your details, message 9042305273."]],
      terms: ["Terms and Conditions", ["Prices and offers shown are indicative and can change. An order is confirmed only after we reply on WhatsApp.", "Product photos are for illustration; colour and finish may vary.", "Free delivery applies to selected areas only. Delivery time, payment, returns and warranty are agreed at confirmation."]]
    }[route];
    page = /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("h2", null, h), /* @__PURE__ */ React.createElement("div", { className: "card p-5 grid gap-3 max-w-2xl" }, ps.map((t) => /* @__PURE__ */ React.createElement("p", { key: t }, t))));
  } else page = /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("section", { className: "card mt-4 grid md:grid-cols-2 items-center" }, /* @__PURE__ */ React.createElement("img", { src: IMG.h, alt: "Beige L-shaped sofa in a living room", className: "w-full h-full object-cover" }), /* @__PURE__ */ React.createElement("div", { className: "p-6 text-center" }, /* @__PURE__ */ React.createElement("h1", { className: "text-4xl md:text-5xl leading-tight" }, "Make Your Home Beautiful"), /* @__PURE__ */ React.createElement("p", { className: "my-4" }, "Premium furniture for a better life. Up to 50% off."), /* @__PURE__ */ React.createElement("a", { className: "btn", href: "#shop" }, "Shop Now"))), /* @__PURE__ */ React.createElement("h2", null, "Shop by Categories"), /* @__PURE__ */ React.createElement("div", { className: "grid grid-cols-3 md:grid-cols-5 gap-3" }, CATS.map((c, i) => /* @__PURE__ */ React.createElement("button", { key: c, onClick: () => pickCat(c), className: "card zoom" }, /* @__PURE__ */ React.createElement(Img, { i, cls: "h-24" }), /* @__PURE__ */ React.createElement("p", { className: "p-2 text-xs font-bold" }, c)))), /* @__PURE__ */ React.createElement("h2", null, "Best Selling Furniture"), /* @__PURE__ */ React.createElement(Grid, { list: [1, 3, 7, 23].map((i) => P[i]) }), /* @__PURE__ */ React.createElement("h2", null, "New Arrivals"), /* @__PURE__ */ React.createElement(Grid, { list: [25, 27, 15, 21].map((i) => P[i]) }), /* @__PURE__ */ React.createElement("h2", null, "Special Offers"), /* @__PURE__ */ React.createElement(Grid, { list: [...P].sort((a, b) => a.price / a.mrp - b.price / b.mrp).slice(0, 4) }), /* @__PURE__ */ React.createElement("h2", null, "Featured Collections"), /* @__PURE__ */ React.createElement("div", { className: "grid sm:grid-cols-3 gap-3" }, [["Living room", 0], ["Bedroom", 1], ["Work and study", 6]].map(([t, i]) => /* @__PURE__ */ React.createElement("button", { key: t, className: "card zoom", onClick: () => pickCat(CATS[i]) }, /* @__PURE__ */ React.createElement(Img, { i }), /* @__PURE__ */ React.createElement("h3", { className: "p-3" }, t)))), /* @__PURE__ */ React.createElement(Why, null), /* @__PURE__ */ React.createElement("h2", null, "Customer Reviews"), /* @__PURE__ */ React.createElement("p", { className: "text-xs mb-2" }, "Sample reviews. Replace with real customer feedback."), /* @__PURE__ */ React.createElement("div", { className: "grid sm:grid-cols-3 gap-3" }, [["Excellent quality and superb service!", "Priya S."], ["The bed is sturdy and looks just right.", "Arun K."], ["Ordering on WhatsApp was quick and easy.", "Meena R."]].map(([t, n]) => /* @__PURE__ */ React.createElement("div", { key: n, className: "card p-4" }, /* @__PURE__ */ React.createElement("p", { className: "text-amber-500" }, "★★★★★"), /* @__PURE__ */ React.createElement("p", null, "“", t, "”"), /* @__PURE__ */ React.createElement("b", { className: "text-sm" }, n)))), /* @__PURE__ */ React.createElement(Contact, null));
  const count = cart.reduce((s, x) => s + x.n, 0);
  return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("header", { className: "sticky z-20 border-b", style: { top: "env(safe-area-inset-top,0px)", background: "var(--bg)", borderColor: "var(--line)" } }, /* @__PURE__ */ React.createElement("div", { className: "max-w-6xl mx-auto p-3 flex flex-wrap gap-3 items-center" }, /* @__PURE__ */ React.createElement("a", { href: "#home", className: "text-xl font-bold mr-auto", style: { fontFamily: "Fraunces,serif", color: "var(--br)" } }, "SJAC"), /* @__PURE__ */ React.createElement("nav", { className: "flex gap-4 text-sm font-bold items-center" }, ["home", "shop", "about", "contact"].map((r) => /* @__PURE__ */ React.createElement("a", { key: r, href: "#" + r, className: "capitalize " + (route === r ? "underline" : "") }, r)), /* @__PURE__ */ React.createElement("a", { href: "#wishlist", "aria-label": "Wishlist", className: "flex" }, /* @__PURE__ */ React.createElement(Icon, { n: "Heart" }), wish.length), /* @__PURE__ */ React.createElement("a", { href: "#cart", "aria-label": "Cart", className: "flex" }, /* @__PURE__ */ React.createElement(Icon, { n: "ShoppingCart" }), count)), /* @__PURE__ */ React.createElement("form", { className: "flex gap-2 w-full", onSubmit: (e) => {
    e.preventDefault();
    setCat("All");
    go("shop");
  } }, /* @__PURE__ */ React.createElement("input", { key: q, defaultValue: q, name: "s", "aria-label": "Search", placeholder: "Search sofas, beds, wardrobes…", className: "inp flex-1 min-w-0", onBlur: (e) => {
  } }), /* @__PURE__ */ React.createElement("button", { className: "btn", "aria-label": "Search", onClick: (e) => setQ(e.currentTarget.form.s.value) }, /* @__PURE__ */ React.createElement(Icon, { n: "Search" }))))), /* @__PURE__ */ React.createElement("main", { className: "max-w-6xl mx-auto px-3 pb-12" }, page), /* @__PURE__ */ React.createElement("footer", { className: "p-6 pb-24 text-center text-sm grid gap-3 justify-items-center", style: { background: "#3b1d0c", color: "#fff" } }, /* @__PURE__ */ React.createElement("b", null, "SJAC"), /* @__PURE__ */ React.createElement("div", { className: "flex gap-4 flex-wrap justify-center" }, [["About Us", "about"], ["Contact", "contact"], ["Privacy Policy", "privacy"], ["Terms and Conditions", "terms"]].map(([t, r]) => /* @__PURE__ */ React.createElement("a", { key: r, href: "#" + r }, t))), /* @__PURE__ */ React.createElement(WA, { t: "Hello! I am interested in your furniture." }, "Order on WhatsApp: 9042305273")), /* @__PURE__ */ React.createElement("a", { "aria-label": "Chat on WhatsApp", href: wa("Hello! I am interested in ordering furniture."), target: "_blank", rel: "noopener noreferrer", className: "wa fixed right-4 z-30 !p-4 shadow-lg", style: { bottom: "calc(1rem + env(safe-area-inset-bottom,0px))" } }, /* @__PURE__ */ React.createElement(Icon, { n: "MessageCircle", s: 26 })), note && /* @__PURE__ */ React.createElement("div", { role: "status", className: "btn fixed left-4 bottom-4 z-30" }, note));
}
function Detail({ p, add, like, wish, loc, setLoc, Grid }) {
  const [three, setThree] = useState(false), [n, setN] = useState(1), [col, setCol] = useState(p.colors[0]), [size, setSize] = useState(p.sizes[0]);
  const sel = (l, v, set, o) => /* @__PURE__ */ React.createElement("label", { className: "grid text-sm font-bold" }, l, /* @__PURE__ */ React.createElement("select", { className: "inp", value: v, onChange: (e) => set(e.target.value) }, o.map((x) => /* @__PURE__ */ React.createElement("option", { key: x }, x))));
  return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "grid md:grid-cols-2 gap-6 mt-6" }, /* @__PURE__ */ React.createElement("div", { className: "card self-start" }, three ? /* @__PURE__ */ React.createElement(Model, { i: p.i, v: p.id % 2, col, cls: "h-auto" }) : /* @__PURE__ */ React.createElement(Img, { i: p.i, cls: "h-auto" }), /* @__PURE__ */ React.createElement("div", { className: "text-center text-sm p-2 grid gap-2 justify-items-center" }, /* @__PURE__ */ React.createElement("button", { className: "btn", onClick: () => setThree(!three) }, three ? "View photo" : "View in 3D"), three ? "Drag to rotate. The model is a simple illustration." : "Photo shows the furniture type; colour may differ.")), /* @__PURE__ */ React.createElement("div", { className: "grid gap-3 content-start" }, /* @__PURE__ */ React.createElement("a", { href: "#shop", className: "underline text-sm" }, "Back to shop"), /* @__PURE__ */ React.createElement("h1", { className: "text-3xl" }, p.name), /* @__PURE__ */ React.createElement("p", null, /* @__PURE__ */ React.createElement("b", { className: "text-2xl" }, inr(p.price)), " ", /* @__PURE__ */ React.createElement("s", null, inr(p.mrp))), /* @__PURE__ */ React.createElement("p", null, p.desc), /* @__PURE__ */ React.createElement("p", null, /* @__PURE__ */ React.createElement("b", null, "Material:"), " ", p.mat), sel("Size", size, setSize, p.sizes), sel("Colour", col, setCol, p.colors), /* @__PURE__ */ React.createElement("div", { className: "flex gap-3 items-center" }, "Quantity ", /* @__PURE__ */ React.createElement("button", { className: "btn", "aria-label": "Decrease", onClick: () => setN(Math.max(1, n - 1)) }, "−"), /* @__PURE__ */ React.createElement("b", null, n), /* @__PURE__ */ React.createElement("button", { className: "btn", "aria-label": "Increase", onClick: () => setN(n + 1) }, "+")), /* @__PURE__ */ React.createElement("input", { className: "inp", placeholder: "Delivery location", value: loc, onChange: (e) => setLoc(e.target.value) }), /* @__PURE__ */ React.createElement("button", { className: "btn", onClick: () => add(p, n, col, size) }, "Add to Cart"), /* @__PURE__ */ React.createElement(WA, { t: msg(p, n, col, size, loc) }, "Order on WhatsApp"), /* @__PURE__ */ React.createElement("button", { className: "btn", onClick: () => like(p.id) }, /* @__PURE__ */ React.createElement(Icon, { n: "Heart", fill: wish.includes(p.id) }), wish.includes(p.id) ? "Remove from wishlist" : "Save to wishlist"))), /* @__PURE__ */ React.createElement("h2", null, "You may also like"), /* @__PURE__ */ React.createElement(Grid, { list: P.filter((x) => x.i === p.i && x.id !== p.id) }));
}
ReactDOM.createRoot(document.getElementById("root")).render(/* @__PURE__ */ React.createElement(App, null));
