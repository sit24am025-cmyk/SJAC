const {useState,useEffect}=React, NUM="919042305273";
const wa=t=>`https://wa.me/${NUM}?text=${encodeURIComponent(t)}`;
const inr=n=>"₹"+n.toLocaleString("en-IN");
// name, sizes, colours, material, [name, MRP, sale price] x 2
const DATA=[
["Sofas & Sofa Sets","3 Seater,3+1+1,L-Shape","Grey,Beige,Brown","Sheesham frame, fabric, HR foam",["Oslo Fabric Sofa",32999,24999],["Verona L-Shape Sofa",58999,42999]],
["Beds & King Size Beds","Queen,King","Walnut,Teak","Engineered wood with veneer",["Aria Queen Bed",27999,19999],["Regal King Storage Bed",45999,34999]],
["Wardrobes","2 Door,3 Door,4 Door","Walnut,Wenge","Engineered wood, metal hinges",["Nova 2-Door Wardrobe",18999,13999],["Grand 3-Door Wardrobe",29999,22499]],
["Dining Tables & Chairs","4 Seater,6 Seater","Teak,Walnut","Solid rubberwood",["Family 4-Seater Dining Set",24999,18499],["Heritage 6-Seater Dining Set",42999,31999]],
["TV Units","4 ft,5 ft,6 ft","Oak,Walnut","Engineered wood",["Linea TV Unit",11999,7999],["Metro Drawer TV Console",17999,12999]],
["Coffee Tables","Small,Large","Walnut,Wenge","Solid wood and MDF",["Cube Coffee Table",7999,5499],["Terra Storage Coffee Table",11999,8499]],
["Office Tables & Chairs","4 ft,5 ft","Walnut,Black","Laminated board, mesh chair",["Executive Desk and Chair",22999,16999],["Manager Workstation Set",31999,23999]],
["Study Tables","3 ft,4 ft","Oak,White","Engineered wood",["Scholar Study Table",9999,6999],["Study Desk with Hutch",15999,11499]],
["Shoe Racks","3 Tier,5 Tier","Walnut,Wenge","Engineered wood",["Neat 4-Tier Shoe Rack",4999,2999],["Tall Entryway Shoe Cabinet",8999,5999]],
["Bookshelves","3x3,4x3","Walnut,Teak","Engineered wood",["Grid Bookshelf",8999,6499],["Library Wall Shelf",14999,10999]],
["Dressing Tables","Compact,Full","Teak,Walnut","Wood with glass mirror",["Grace Dressing Table",11999,8499],["Royale Vanity with Stool",18999,13999]],
["Mattresses","Single,Double,Queen,King","White,Blue","Foam with knitted fabric",["Ortho Memory Foam Mattress",15999,9999],["Pocket Spring Mattress",24999,16999]],
["Recliner Chairs","1 Seater,2 Seater","Black,Brown","Leatherette, steel mechanism",["Relax Manual Recliner",21999,15999],["Luxe Power Recliner",36999,27999]],
["Kitchen Cabinets","6 ft,8 ft,10 ft","Oak,White","BWP plywood, laminate",["Modular Kitchen Base Set",54999,42999],["Complete Modular Kitchen",119999,89999]],
["Home Decor & Accessories","Set of 3,Set of 5","Terracotta,Gold","Ceramic and metal",["Vintage Wall Clock",2999,1799],["Ceramic Vase Set",3999,2499]]];
const CATS=DATA.map(d=>d[0]);
const P=DATA.flatMap(([cat,s,c,mat,...items],i)=>items.map(([name,mrp,price],j)=>({id:i*2+j,i,cat,name,mrp,price,mat,sizes:s.split(","),colors:c.split(","),desc:`${name} from our ${cat.toLowerCase()} range, made for everyday use in Indian homes. Material: ${mat}.`})));
const msg=(p,q,col,size,loc)=>`Hello! I am interested in ordering furniture.\nProduct Name: ${p.name}\nPrice: ${inr(p.price)}\nQuantity: ${q}\nColor: ${col}\nSize: ${size}\nDelivery Location: ${loc||"(please add)"}\nPlease share more details about this product.`;
const Icon=({n,s=18,fill})=>{const L=window.lucide;if(!L||!L[n])return <span>•</span>;const e=L.createElement(L[n]);e.setAttribute("width",s);e.setAttribute("height",s);if(fill)e.setAttribute("fill","currentColor");return <span aria-hidden="true" dangerouslySetInnerHTML={{__html:e.outerHTML}}/>};
const WA=({t,children,cls=""})=><a className={"wa "+cls} href={wa(t)} target="_blank" rel="noopener noreferrer"><Icon n="MessageCircle"/>{children}</a>;
function useStore(k,init){const [v,set]=useState(()=>{try{return JSON.parse(localStorage.getItem(k))??init}catch{return init}});useEffect(()=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}},[v]);return [v,set]}
const HEX={Grey:0x8a8d91,Beige:0xd9c3a0,Brown:0x7a4a2c,Walnut:0x6b3f24,Teak:0xa9682f,Wenge:0x3d2a22,Oak:0xc69a62,White:0xeeeae3,Black:0x2b2a2c,Blue:0x6f8fb5,Terracotta:0xb8603c,Gold:0xc9a24a};
function build(i,v,col){const T=THREE,g=new T.Group(),m=HEX[col]||0x7a4a2c,D=0x2e1c12,W=0xf4f1ea,G=0x3f7d3a,S=0xb9bcc0;
const put=(geo,c,x,y,z)=>{const o=new T.Mesh(geo,new T.MeshStandardMaterial({color:c,roughness:.7}));o.position.set(x,y,z);g.add(o);return o};
const B=(w,h,d,x,y,z,c=m)=>put(new T.BoxGeometry(w,h,d),c,x,y+h/2,z),C=(a,b,h,x,y,z,c=m)=>put(new T.CylinderGeometry(a,b,h,24),c,x,y+h/2,z);
const legs=(w,d,h,x=0,z=0,c=D)=>[-1,1].forEach(a=>[-1,1].forEach(b=>B(.1,h,.1,x+a*(w/2-.08),0,z+b*(d/2-.08),c)));
const table=(w,d,h,x=0,z=0)=>{B(w,.12,d,x,h,z);legs(w,d,h,x,z,m)};
const chair=(x,z,dir,c=m)=>{legs(.55,.55,.55,x,z);B(.6,.1,.6,x,.55,z,c);B(.6,.7,.08,x,.65,z-dir*.28,c)};
const sofa=n=>{const w=n*.8;legs(w,1,.15);B(w,.35,1,0,.15,0);B(w,.7,.25,0,.5,-.38);[-1,1].forEach(a=>B(.22,.45,1,a*(w/2+.11),.3,0));for(let k=0;k<n;k++){const x=-w/2+.4+k*.8;B(.76,.18,.72,x,.5,.12);B(.6,.4,.16,x,.68,-.2,W)}};
if(i===0){sofa(3);if(v){B(.8,.35,.9,.8,.15,.9);B(.76,.18,.86,.8,.5,.9)}}
if(i===1){const w=v?2.3:1.8;B(w,.4,2.4,0,.1,0);B(w-.1,.25,2.2,0,.5,.05,W);B(w-.08,.06,1.3,0,.74,.5,0x8a8d91);B(w,v?1.6:1.2,.14,0,0,-1.25);[-1,1].forEach(a=>B(w*.35,.16,.45,a*w*.22,.75,-.8,W))}
if(i===2){const n=v?3:2,w=n*.7;B(w,2.4,.7,0,.1,0);legs(w,.7,.1);for(let k=0;k<n;k++){const x=-w/2+.35+k*.7;B(.66,2.25,.04,x,.18,.36);B(.04,.35,.04,x+.22,1.2,.4,S)}}
if(i===3){const w=v?2.6:1.6;table(w,1.1,.9);(v?[-.8,0,.8]:[-.4,.4]).forEach(x=>{chair(x,-.8,1,D);chair(x,.8,-1,D)});C(.12,.09,.25,0,1.02,0,W);C(.2,.02,.3,0,1.27,0,G)}
if(i===4){legs(2.6,.6,.2);B(2.6,.6,.6,0,.2,0);[-1,0,1].forEach(k=>B(.8,.4,.04,k*.85,.3,.31,v?m:W));B(.5,.04,.25,0,.8,0,D);B(.08,.2,.08,0,.82,0,D);B(1.9,1.05,.07,0,.98,0,0x111111)}
if(i===5){table(1.5,.9,.55);B(1.35,.08,.75,0,.2,0);if(v)B(1.5,.2,.9,0,.36,0);C(.22,.12,.14,.3,.67,0,W);B(.45,.08,.3,-.3,.67,0,D)}
if(i===6){B(2,.1,.9,0,1,0);B(.55,1,.85,-.7,0,0);B(.08,1,.85,.95,0,0);[.25,.55,.85].forEach(y=>B(.3,.03,.03,-.7,y,.45,S));B(.8,.5,.05,.2,1.25,-.2,0x111111);B(.08,.2,.08,.2,1.1,-.2,D);C(.35,.35,.06,.2,0,.9,D);C(.05,.05,.5,.2,.06,.9,S);B(.65,.12,.6,.2,.56,.9,D);B(.6,.8,.1,.2,.75,1.18,D);if(v)B(.7,1,.8,1.4,0,0)}
if(i===7){table(1.6,.7,.9);B(.45,.9,.65,.55,0,0);if(v){[-.77,.77].forEach(x=>B(.05,1,.3,x,1,-.2));[1.5,1.98].forEach(y=>B(1.6,.05,.3,0,y,-.2));B(.12,.3,.22,-.5,1.55,-.2,0x9b2f2f)}B(.6,.04,.4,-.2,1.02,.1,S);chair(-.3,.65,-1,D)}
if(i===8){const n=v?5:4,h=n*.38;[-.7,.7].forEach(x=>B(.08,h+.2,.5,x,0,0));for(let k=0;k<=n;k++)B(1.4,.06,.5,0,.05+k*.38,0);for(let k=0;k<n;k++)[-.4,0,.4].forEach(x=>B(.22,.12,.38,x,.11+k*.38,.04,[D,W,0x9b2f2f][k%3]))}
if(i===9){const w=v?2.4:1.6,n=v?4:3;B(w,n*.6,.06,0,0,-.2);for(let k=0;k<=n;k++)B(w,.07,.45,0,k*.6,0);[-1,-.33,.33,1].forEach(a=>B(.07,n*.6,.45,a*w/2,0,0));for(let k=0;k<n;k++)for(let j=0;j<7;j++)B(.09,.3+(j%3)*.07,.3,-w/2+.25+j*.11+(k%2)*w*.3,.07+k*.6,0,[0x9b2f2f,0x2f5d8a,W,G][(j+k)%4])}
if(i===10){table(1.6,.6,.75);[-.6,.6].forEach(x=>B(.4,.45,.55,x,.35,0));B(.95,1.35,.08,0,.87,-.25);B(.8,1.2,.02,0,.95,-.2,0xbfd8e6);C(.07,.07,.2,.55,.87,0,W);if(v){C(.3,.3,.15,0,.4,.65,W);legs(.45,.45,.4,0,.65)}}
if(i===11){const w=v?2.2:1.7;B(w,.3,2.3,0,0,0,D);B(w-.05,.4,2.25,0,.3,0,W);B(w,.12,2.27,0,.44,0,HEX[col]===W?HEX.Blue:m);[-1,1].forEach(a=>B(w*.35,.14,.45,a*w*.22,.7,-.8,W))}
if(i===12){const s=k=>{const x=v?k*.5:0;B(.9,.4,.9,x,.15,0);B(.8,.15,.75,x,.55,.08);B(.8,1.1,.28,x,.55,-.42).rotation.x=-.22;[-.52,.52].forEach(a=>B(.24,.55,1,x+a,.2,0));B(.75,.14,.55,x,.3,.72).rotation.x=.35;legs(.9,.9,.15,x,0)};v?[-1.5,1.5].forEach(s):s(0)}
if(i===13){const n=v?4:3,w=n*.75;for(let k=0;k<n;k++){const x=-w/2+.375+k*.75;B(.72,.85,.65,x,.1,0);B(.04,.3,.04,x+.22,.55,.35,S);B(.72,.7,.4,x,1.6,-.12);B(.04,.25,.04,x+.22,1.7,.1,S)}B(w,.08,.72,0,.95,0,D);B(w,2.3,.06,0,0,-.36,W);C(.2,.16,.2,.4,1.03,0,S);if(v)B(.7,2.3,.65,w/2+.37,0,0)}
if(i===14){if(v){[[-.7,.9,.25],[0,1.4,.18],[.65,.6,.3]].forEach(([x,h,r],k)=>{C(r*.5,r,h,x,0,0,[m,W,HEX.Gold][k]);C(.02,.02,.5,x,h,0,G);C(.14,.02,.15,x,h+.4,0,G)})}else{C(.9,.9,.12,0,0,0,D).rotation.x=Math.PI/2;C(.78,.78,.14,0,0,0,W).rotation.x=Math.PI/2;B(.06,.55,.04,0,.06,.1,D);B(.4,.06,.04,.17,.03,.1,D)}}
const box=new T.Box3().setFromObject(g),c=box.getCenter(new T.Vector3()),len=box.getSize(new T.Vector3()).length();g.children.forEach(o=>o.position.sub(c));g.scale.setScalar(3.7/len);return g}
let R,scene,cam;const views=new Set(),cache={};
try{R=new THREE.WebGLRenderer({antialias:true,alpha:true});R.setSize(480,360,false);scene=new THREE.Scene();cam=new THREE.PerspectiveCamera(35,4/3,.1,50);cam.position.set(0,2,6);cam.lookAt(0,0,0);scene.add(new THREE.HemisphereLight(0xffffff,0x8a6a50,.95));const l=new THREE.DirectionalLight(0xffffff,.55);l.position.set(3,5,4);scene.add(l)}catch{R=null}
const still=matchMedia("(prefers-reduced-motion:reduce)").matches;
if(R)(function loop(){views.forEach(o=>{if(!o.seen)return;const spin=!still&&o.x==null;if(!spin&&!o.dirty)return;if(spin)o.a+=.008;o.dirty=false;o.g.rotation.y=o.a;scene.add(o.g);R.render(scene,cam);scene.remove(o.g);const t=o.el.getContext("2d");t.clearRect(0,0,480,360);t.drawImage(R.domElement,0,0)});requestAnimationFrame(loop)})();
const Img=({i,cls="h-44"})=><div className="overflow-hidden bg-white"><img src={IMG.c[i]} alt={CATS[i]} loading="lazy" draggable="false" className={"w-full object-contain "+cls}/></div>;
function Model({i,v=0,col,cls="h-44"}){const ref=React.useRef(),st=React.useRef({a:.6}),colour=col||DATA[i][2].split(",")[0];
useEffect(()=>{if(!R)return;const o=st.current,k=[i,v,colour].join();o.el=ref.current;o.g=cache[k]||(cache[k]=build(i,v,colour));o.dirty=true;views.add(o);const io=new IntersectionObserver(([e])=>{o.seen=e.isIntersecting;o.dirty=true});io.observe(o.el);return()=>{io.disconnect();views.delete(o)}},[i,v,colour]);
if(!R)return <img src={IMG.c[i]} alt={CATS[i]} className={"w-full object-contain bg-white "+cls}/>;
const o=st.current,end=()=>o.x=null;
return <canvas ref={ref} width="480" height="360" role="img" aria-label={"3D model: "+CATS[i]+". Drag to rotate"} className={"w-full object-contain cursor-grab "+cls} style={{touchAction:"pan-y",background:"radial-gradient(#fff,#e9dac6)"}}
onPointerDown={e=>{o.x=e.clientX;o.moved=0;e.currentTarget.setPointerCapture(e.pointerId)}} onPointerMove={e=>{if(o.x==null)return;const d=e.clientX-o.x;o.x=e.clientX;o.moved+=Math.abs(d);o.a+=d*.015;o.dirty=true}} onPointerUp={end} onPointerCancel={end} onClick={e=>{if(o.moved>5){e.preventDefault();e.stopPropagation()}}}/>}

function App(){
const [route,setRoute]=useState(location.hash.slice(1)||"home");
const [cart,setCart]=useStore("cart",[]),[wish,setWish]=useStore("wish",[]),[loc,setLoc]=useStore("loc","");
const [q,setQ]=useState(""),[cat,setCat]=useState("All"),[max,setMax]=useState(120000),[sort,setSort]=useState("pop"),[note,setNote]=useState("");
useEffect(()=>{const f=()=>{setRoute(location.hash.slice(1)||"home");scrollTo(0,0)};addEventListener("hashchange",f);return()=>removeEventListener("hashchange",f)},[]);
const go=r=>location.hash=r;
const toast=t=>{setNote(t);setTimeout(()=>setNote(""),1800)};
const add=(p,n=1,col=p.colors[0],size=p.sizes[0])=>{const key=[p.id,col,size].join("|");setCart(c=>c.some(x=>x.key===key)?c.map(x=>x.key===key?{...x,n:x.n+n}:x):[...c,{key,id:p.id,n,col,size}]);toast(p.name+" added to cart")};
const like=id=>setWish(w=>w.includes(id)?w.filter(x=>x!==id):[...w,id]);
const pickCat=c=>{setCat(c);setQ("");setMax(120000);go("shop")};

const Card=({p})=><article className="card flex flex-col zoom relative">
<a href={"#p-"+p.id} draggable="false"><Img i={p.i} v={p.id%2}/></a>
<button aria-label="Wishlist" onClick={()=>like(p.id)} className="absolute top-2 right-2 bg-white text-red-700 rounded-full p-2"><Icon n="Heart" fill={wish.includes(p.id)}/></button>
<div className="p-3 flex flex-col gap-1 flex-1 text-xs">
<a href={"#p-"+p.id}><h3>{p.name}</h3></a>
<p><b className="text-base">{inr(p.price)}</b> <s className="opacity-60">{inr(p.mrp)}</s> <b className="text-green-700">{Math.round(100-p.price/p.mrp*100)}% off</b></p>
<p className="opacity-75">{p.desc}</p><p>Sizes: {p.sizes.join(", ")}<br/>Colours: {p.colors.join(", ")}</p>
<div className="mt-auto grid gap-2 pt-2"><button className="btn" onClick={()=>add(p)}><Icon n="ShoppingCart"/>Add to Cart</button><WA t={msg(p,1,p.colors[0],p.sizes[0],loc)}>Order on WhatsApp</WA></div></div></article>;
const Grid=({list})=><div className="grid grid-cols-1 min-[480px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">{list.map(p=><Card key={p.id} p={p}/>)}</div>;
const Why=()=><section><h2>Why Choose Us?</h2><div className="grid sm:grid-cols-4 gap-3">{[["Award","Premium quality"],["IndianRupee","Affordable prices"],["Truck","Free delivery in selected areas"],["MessageCircle","Easy WhatsApp ordering"]].map(([n,t])=><div className="card p-4 flex gap-2" key={t}><Icon n={n}/>{t}</div>)}</div></section>;
const Contact=()=><section><h2>Contact Us</h2><div className="card p-5 grid gap-3 justify-items-start"><p>Ask about sizes, delivery areas or custom orders.</p><p className="text-2xl font-bold">9042305273</p><WA t="Hello! I have a question about your furniture.">Chat on WhatsApp</WA><a className="btn" href="tel:+919042305273"><Icon n="Phone"/>Call us</a></div></section>;

let page;
if(route.startsWith("p-")&&P[+route.slice(2)]) page=<Detail key={route} p={P[+route.slice(2)]} {...{add,like,wish,loc,setLoc,Grid}}/>;
else if(route==="shop"){const list=P.filter(p=>(cat==="All"||p.cat===cat)&&p.price<=max&&(p.name+p.cat+p.mat).toLowerCase().includes(q.toLowerCase())).sort((a,b)=>sort==="low"?a.price-b.price:sort==="high"?b.price-a.price:sort==="off"?a.price/a.mrp-b.price/b.mrp:a.id-b.id);
page=<><h2>Shop furniture ({list.length})</h2><div className="flex flex-wrap gap-3 mb-4 items-center">
<select aria-label="Category" className="inp" value={cat} onChange={e=>setCat(e.target.value)}>{["All",...CATS].map(c=><option key={c}>{c}</option>)}</select>
<label className="text-sm">Up to {inr(max)} <input type="range" min="2000" max="120000" step="1000" value={max} onChange={e=>setMax(+e.target.value)} className="align-middle"/></label>
<select aria-label="Sort" className="inp" value={sort} onChange={e=>setSort(e.target.value)}><option value="pop">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option><option value="off">Biggest discount</option></select>
<button className="btn" onClick={()=>{setCat("All");setQ("");setMax(120000)}}>Clear filters</button></div>
{list.length?<Grid list={list}/>:<p>No products match. Clear the filters to see everything.</p>}</>}
else if(route==="wishlist") page=<><h2>Your wishlist</h2>{wish.length?<Grid list={wish.map(i=>P[i])}/>:<p>Tap the heart on a product to save it. <a className="underline" href="#shop">Browse furniture</a></p>}</>;
else if(route==="cart"){const items=cart.map(x=>({...x,p:P[x.id]})),total=items.reduce((s,x)=>s+x.n*x.p.price,0);
const order="Hello! I am interested in ordering furniture.\n"+items.map((x,k)=>`\n${k+1}. Product Name: ${x.p.name}\nPrice: ${inr(x.p.price)}\nQuantity: ${x.n}\nColor: ${x.col}\nSize: ${x.size}`).join("\n")+`\n\nTotal: ${inr(total)}\nDelivery Location: ${loc||"(please add)"}\nPlease share more details.`;
const change=(k,d)=>setCart(c=>c.map(x=>x.key===k?{...x,n:Math.max(1,x.n+d)}:x));
page=<><h2>Your cart</h2>{!items.length?<p>Your cart is empty. <a className="underline" href="#shop">Browse furniture</a></p>:<div className="grid gap-3">{items.map(x=><div key={x.key} className="card p-3 flex flex-wrap gap-3 items-center">
<div className="w-24"><Img i={x.p.i} v={x.id%2} col={x.col} cls="h-20"/></div><div className="flex-1 min-w-[150px]"><b>{x.p.name}</b><p className="text-sm">{x.col}, {x.size}<br/>{inr(x.p.price*x.n)}</p></div>
<button className="btn" aria-label="Decrease" onClick={()=>change(x.key,-1)}>−</button><b>{x.n}</b><button className="btn" aria-label="Increase" onClick={()=>change(x.key,1)}>+</button>
<button aria-label="Remove" onClick={()=>setCart(c=>c.filter(y=>y.key!==x.key))}><Icon n="Trash2"/></button></div>)}
<input className="inp" placeholder="Delivery location (area, city, PIN)" value={loc} onChange={e=>setLoc(e.target.value)}/><p className="text-xl font-bold">Total: {inr(total)}</p><WA t={order}>Checkout on WhatsApp</WA></div>}</>}
else if(route==="contact") page=<Contact/>;
else if(["about","privacy","terms"].includes(route)){const [h,ps]={about:["About Us",["SJAC offers furniture and decor for every room, from sofas and beds to kitchen cabinets.","Browse online, then confirm your order, delivery and payment with us on WhatsApp."]],
privacy:["Privacy Policy",["Your cart, wishlist and delivery location are saved only in your browser. This site does not collect payments.","When you order, the details in your message are shared with us through WhatsApp, under WhatsApp’s own privacy policy. We use them only to handle your enquiry and order.","To ask us to delete your details, message 9042305273."]],
terms:["Terms and Conditions",["Prices and offers shown are indicative and can change. An order is confirmed only after we reply on WhatsApp.","Product photos are for illustration; colour and finish may vary.","Free delivery applies to selected areas only. Delivery time, payment, returns and warranty are agreed at confirmation."]]}[route];
page=<><h2>{h}</h2><div className="card p-5 grid gap-3 max-w-2xl">{ps.map(t=><p key={t}>{t}</p>)}</div></>}
else page=<>
<section className="card mt-4 grid md:grid-cols-2 items-center"><img src={IMG.h} alt="Beige L-shaped sofa in a living room" className="w-full h-full object-cover"/><div className="p-6 text-center"><h1 className="text-4xl md:text-5xl leading-tight">Make Your Home Beautiful</h1><p className="my-4">Premium furniture for a better life. Up to 50% off.</p><a className="btn" href="#shop">Shop Now</a></div></section>
<h2>Shop by Categories</h2><div className="grid grid-cols-3 md:grid-cols-5 gap-3">{CATS.map((c,i)=><button key={c} onClick={()=>pickCat(c)} className="card zoom"><Img i={i} cls="h-24"/><p className="p-2 text-xs font-bold">{c}</p></button>)}</div>
<h2>Best Selling Furniture</h2><Grid list={[1,3,7,23].map(i=>P[i])}/>
<h2>New Arrivals</h2><Grid list={[25,27,15,21].map(i=>P[i])}/>
<h2>Special Offers</h2><Grid list={[...P].sort((a,b)=>a.price/a.mrp-b.price/b.mrp).slice(0,4)}/>
<h2>Featured Collections</h2><div className="grid sm:grid-cols-3 gap-3">{[["Living room",0],["Bedroom",1],["Work and study",6]].map(([t,i])=><button key={t} className="card zoom" onClick={()=>pickCat(CATS[i])}><Img i={i}/><h3 className="p-3">{t}</h3></button>)}</div>
<Why/><h2>Customer Reviews</h2><p className="text-xs mb-2">Sample reviews. Replace with real customer feedback.</p><div className="grid sm:grid-cols-3 gap-3">{[["Excellent quality and superb service!","Priya S."],["The bed is sturdy and looks just right.","Arun K."],["Ordering on WhatsApp was quick and easy.","Meena R."]].map(([t,n])=><div key={n} className="card p-4"><p className="text-amber-500">★★★★★</p><p>“{t}”</p><b className="text-sm">{n}</b></div>)}</div><Contact/></>;

const count=cart.reduce((s,x)=>s+x.n,0);
return <><header className="sticky z-20 border-b" style={{top:"env(safe-area-inset-top,0px)",background:"var(--bg)",borderColor:"var(--line)"}}>
<div className="max-w-6xl mx-auto p-3 flex flex-wrap gap-3 items-center"><a href="#home" className="text-xl font-bold mr-auto" style={{fontFamily:"Fraunces,serif",color:"var(--br)"}}>SJAC</a>
<nav className="flex gap-4 text-sm font-bold items-center">{["home","shop","about","contact"].map(r=><a key={r} href={"#"+r} className={"capitalize "+(route===r?"underline":"")}>{r}</a>)}<a href="#wishlist" aria-label="Wishlist" className="flex"><Icon n="Heart"/>{wish.length}</a><a href="#cart" aria-label="Cart" className="flex"><Icon n="ShoppingCart"/>{count}</a></nav>
<form className="flex gap-2 w-full" onSubmit={e=>{e.preventDefault();setCat("All");go("shop")}}><input key={q} defaultValue={q} name="s" aria-label="Search" placeholder="Search sofas, beds, wardrobes…" className="inp flex-1 min-w-0" onBlur={e=>{}} /><button className="btn" aria-label="Search" onClick={e=>setQ(e.currentTarget.form.s.value)}><Icon n="Search"/></button></form></div></header>
<main className="max-w-6xl mx-auto px-3 pb-12">{page}</main>
<footer className="p-6 pb-24 text-center text-sm grid gap-3 justify-items-center" style={{background:"#3b1d0c",color:"#fff"}}><b>SJAC</b><div className="flex gap-4 flex-wrap justify-center">{[["About Us","about"],["Contact","contact"],["Privacy Policy","privacy"],["Terms and Conditions","terms"]].map(([t,r])=><a key={r} href={"#"+r}>{t}</a>)}</div><WA t="Hello! I am interested in your furniture.">Order on WhatsApp: 9042305273</WA></footer>
<a aria-label="Chat on WhatsApp" href={wa("Hello! I am interested in ordering furniture.")} target="_blank" rel="noopener noreferrer" className="wa fixed right-4 z-30 !p-4 shadow-lg" style={{bottom:"calc(1rem + env(safe-area-inset-bottom,0px))"}}><Icon n="MessageCircle" s={26}/></a>
{note&&<div role="status" className="btn fixed left-4 bottom-4 z-30">{note}</div>}</>}

function Detail({p,add,like,wish,loc,setLoc,Grid}){
const [three,setThree]=useState(false),[n,setN]=useState(1),[col,setCol]=useState(p.colors[0]),[size,setSize]=useState(p.sizes[0]);
const sel=(l,v,set,o)=><label className="grid text-sm font-bold">{l}<select className="inp" value={v} onChange={e=>set(e.target.value)}>{o.map(x=><option key={x}>{x}</option>)}</select></label>;
return <><div className="grid md:grid-cols-2 gap-6 mt-6"><div className="card self-start">{three?<Model i={p.i} v={p.id%2} col={col} cls="h-auto"/>:<Img i={p.i} cls="h-auto"/>}<div className="text-center text-sm p-2 grid gap-2 justify-items-center"><button className="btn" onClick={()=>setThree(!three)}>{three?"View photo":"View in 3D"}</button>{three?"Drag to rotate. The model is a simple illustration.":"Photo shows the furniture type; colour may differ."}</div></div><div className="grid gap-3 content-start">
<a href="#shop" className="underline text-sm">Back to shop</a><h1 className="text-3xl">{p.name}</h1><p><b className="text-2xl">{inr(p.price)}</b> <s>{inr(p.mrp)}</s></p><p>{p.desc}</p><p><b>Material:</b> {p.mat}</p>
{sel("Size",size,setSize,p.sizes)}{sel("Colour",col,setCol,p.colors)}
<div className="flex gap-3 items-center">Quantity <button className="btn" aria-label="Decrease" onClick={()=>setN(Math.max(1,n-1))}>−</button><b>{n}</b><button className="btn" aria-label="Increase" onClick={()=>setN(n+1)}>+</button></div>
<input className="inp" placeholder="Delivery location" value={loc} onChange={e=>setLoc(e.target.value)}/>
<button className="btn" onClick={()=>add(p,n,col,size)}>Add to Cart</button><WA t={msg(p,n,col,size,loc)}>Order on WhatsApp</WA><button className="btn" onClick={()=>like(p.id)}><Icon n="Heart" fill={wish.includes(p.id)}/>{wish.includes(p.id)?"Remove from wishlist":"Save to wishlist"}</button></div></div>
<h2>You may also like</h2><Grid list={P.filter(x=>x.i===p.i&&x.id!==p.id)}/></>}
ReactDOM.createRoot(document.getElementById("root")).render(<App/>);