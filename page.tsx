"use client";

import { useEffect, useState } from "react";

declare global { interface Window { Pi?: any } }

type Product = { id:number; name:string; category:string; price:number; seller:string; country:string };
const starterProducts:Product[] = [
  {id:1,name:"Handmade cotton tote bag",category:"Fashion",price:0.25,seller:"Demo Craft Store",country:"India"},
  {id:2,name:"Digital design service",category:"Services",price:1.5,seller:"Example Studio",country:"UAE"},
  {id:3,name:"Organic tea sampler",category:"Food",price:0.4,seller:"Community Tea Market",country:"India"}
];

export default function Home() {
  const [page,setPage] = useState("home");
  const [products,setProducts] = useState(starterProducts);
  const [connected,setConnected] = useState("");
  const [token,setToken] = useState("");
  const [status,setStatus] = useState("Preview mode · sample listings only");
  const [name,setName] = useState("");
  const [category,setCategory] = useState("General");
  const [price,setPrice] = useState("0.5");
  const [seller,setSeller] = useState("");
  const [country,setCountry] = useState("India");

  useEffect(() => {
    if (!window.Pi) return;
    try { window.Pi.init({version:"2.0", sandbox:process.env.NEXT_PUBLIC_PI_NETWORK !== "mainnet"}); setStatus("Pi SDK ready · awaiting sign-in"); }
    catch { setStatus("Pi SDK could not initialize"); }
  },[]);

  async function connectPi() {
    try {
      if (!window.Pi) throw new Error("Open this site in Pi Browser after registering its URL in the Pi Developer Portal.");
      const auth = await window.Pi.authenticate(["username","payments"]);
      const verify = await fetch("/api/pi/verify",{method:"POST",headers:{Authorization:`Bearer ${auth.accessToken}`}});
      const data = await verify.json();
      if (!verify.ok) throw new Error(data.error || "Server verification failed");
      setToken(auth.accessToken); setConnected(data.user.username); setStatus("Pi account verified by the app server");
    } catch(e) { setStatus(e instanceof Error ? e.message : "Could not connect Pi"); }
  }

  function addListing(e:React.FormEvent) {
    e.preventDefault();
    const amount = Number(price);
    if (!name.trim() || !seller.trim() || !Number.isFinite(amount) || amount <= 0) return;
    setProducts([{id:Date.now(),name:name.trim(),category,price:amount,seller:seller.trim(),country},...products]);
    setName(""); setSeller(""); setPrice("0.5"); setStatus("Listing added to this browser preview. It is not published to a live marketplace."); setPage("shop");
  }

  async function demoCheckout() {
    if (!connected || !token || !window.Pi) { setStatus("Connect a verified Pi account first. Payment is only available after server configuration."); return; }
    setStatus("Demo checkout is not enabled in this package. Configure and test the server payment flow before accepting payments.");
  }

  const nav = [{id:"home",label:"Home",icon:"⌂"},{id:"shop",label:"Shop",icon:"▣"},{id:"sell",label:"Sell",icon:"＋"},{id:"payments",label:"Payments",icon:"↗"},{id:"trade",label:"Global Trade",icon:"◎"}];

  return <main className="appShell">
    <header className="topbar">
      <button className="brand" onClick={()=>setPage("home")}><span className="brandMark">G</span><span><b>GCV NEXUS</b><small>GLOBAL COMMUNITY</small></span></button>
      <button className="connectBtn" onClick={connectPi}>{connected ? `✓ ${connected}` : "Connect Pi"}</button>
    </header>

    <div className="mainWrap">
      <div className="statusLine"><span className="statusDot"/>{status}</div>
      <nav className="mobileNav" aria-label="Main navigation">{nav.map(n=><button key={n.id} onClick={()=>setPage(n.id)} className={page===n.id?"selected":""}><span>{n.icon}</span>{n.label}</button>)}</nav>

      {page==="home" && <>
        <section className="welcome"><span className="eyebrow">WELCOME TO GCV NEXUS</span><h1>One simple place<br/><em>to connect and trade.</em></h1><p>Discover community listings, connect with Pi, and explore global trade opportunities.</p>
          <div className="referenceCard"><div><small>COMMUNITY GCV REFERENCE</small><strong>$314,159 <i>/ PI</i></strong><span>Community reference only · Not a market price</span></div><span className="piSymbol">π</span></div>
        </section>
        <h2 className="sectionHeading">What would you like to do?</h2>
        <section className="actionGrid">
          <button onClick={()=>setPage("shop")}><span className="actionIcon">▣</span><b>Shop</b><small>Explore products</small><span className="arrow">→</span></button>
          <button onClick={()=>setPage("sell")}><span className="actionIcon">＋</span><b>Sell</b><small>List your product</small><span className="arrow">→</span></button>
          <button onClick={()=>setPage("payments")}><span className="actionIcon">↗</span><b>Pay with Pi</b><small>Payment information</small><span className="arrow">→</span></button>
          <button onClick={()=>setPage("trade")}><span className="actionIcon">◎</span><b>Global Trade</b><small>Find trade partners</small><span className="arrow">→</span></button>
        </section>
        <section className="simpleInfo"><div><b>Easy to use</b><p>Simple tools for buyers, sellers and businesses.</p></div><button onClick={()=>setPage("transparency")}>About GCV reference →</button></section>
      </>}

      {page==="shop" && <section className="pageSection"><span className="eyebrow">COMMUNITY MARKETPLACE</span><h1>Shop</h1><p className="intro">Browse sample community listings. These are demo products, not verified offers.</p><div className="productList">{products.map(p=><article className="productCard" key={p.id}><div className="productIcon">{p.category==="Food"?"♧":p.category==="Fashion"?"◇":"▤"}</div><div className="productDetails"><b>{p.name}</b><span>{p.seller} · {p.country}</span><small>{p.category} · Demo listing</small></div><div className="productPrice">{p.price} π</div></article>)}</div><p className="finePrint">Sample listings are stored only in this browser session. No order or payment is created.</p></section>}

      {page==="sell" && <section className="pageSection"><span className="eyebrow">MERCHANT TOOLS</span><h1>List a product</h1><p className="intro">Add a sample listing to preview how your product could appear.</p><form className="simpleForm" onSubmit={addListing}><label>Product name<input required value={name} onChange={e=>setName(e.target.value)} placeholder="e.g. Handmade gift box"/></label><label>Category<select value={category} onChange={e=>setCategory(e.target.value)}><option>General</option><option>Fashion</option><option>Food</option><option>Services</option><option>Electronics</option></select></label><label>Price in Pi<input required type="number" min="0.000001" step="any" value={price} onChange={e=>setPrice(e.target.value)}/></label><label>Business / seller name<input required value={seller} onChange={e=>setSeller(e.target.value)} placeholder="Your shop name"/></label><label>Country<select value={country} onChange={e=>setCountry(e.target.value)}><option>India</option><option>United Arab Emirates</option><option>United States</option><option>United Kingdom</option><option>Other</option></select></label><button className="primaryBtn" type="submit">Add sample listing</button></form><p className="finePrint">Preview only. Merchant registration, moderation and publishing need a live backend.</p></section>}

      {page==="payments" && <section className="pageSection"><span className="eyebrow">PI PAYMENT AREA</span><h1>Payments</h1><p className="intro">Connect your Pi account to check the app connection. Real payments must be enabled and verified on the server before launch.</p><div className="paymentBox"><div className="paymentPi">π</div><b>{connected ? `Connected as ${connected}` : "Connect your Pi account"}</b><p>{connected?"Your identity was verified by the configured app server.":"Use Pi Browser and the Connect Pi button at the top."}</p><button className="primaryBtn" onClick={connected?demoCheckout:connectPi}>{connected?"Payment setup status":"Connect Pi"}</button></div><p className="finePrint">This starter package does not claim a payment has occurred. Do not accept real payments until the Pi Developer Portal setup, server credentials and payment callbacks have been tested on Testnet.</p></section>}

      {page==="trade" && <section className="pageSection"><span className="eyebrow">INTERNATIONAL BUSINESS</span><h1>Global Trade</h1><p className="intro">A simple place to discover potential importers, exporters and business partners.</p><div className="tradeCard"><span>🌍</span><div><b>Buyer and supplier directory</b><p>Coming soon · Verified company profiles and enquiries.</p></div></div><div className="tradeCard"><span>📦</span><div><b>Import / export enquiries</b><p>Coming soon · Share product details and request quotations.</p></div></div><div className="tradeCard"><span>🤝</span><div><b>Trade partner connections</b><p>Coming soon · Connect businesses across countries.</p></div></div></section>}

      {page==="transparency" && <section className="pageSection"><span className="eyebrow">OPEN INFORMATION</span><h1>GCV reference</h1><div className="referenceCard"><div><small>COMMUNITY REFERENCE VALUE</small><strong>$314,159 <i>/ PI</i></strong><span>Proposed community reference · Not a market price</span></div><span className="piSymbol">π</span></div><div className="plainNote"><b>Please understand the difference</b><p>This figure is a community reference selected for this project. It is not an official Pi Network valuation, exchange rate, guaranteed redemption price, or evidence that merchants will accept Pi at this value.</p><p>Any future dashboard must show actual verified transactions separately from community reference values and sample data.</p></div></section>}

      <footer className="footer"><b>GCV NEXUS</b><span>Independent community concept · Not affiliated with Pi Network or the Pi Core Team.</span></footer>
    </div>
  </main>;
}
