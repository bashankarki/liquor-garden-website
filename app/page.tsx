"use client";

import { useEffect, useState } from "react";

const clock = new Intl.DateTimeFormat("en-US", {
  timeZone: "America/Chicago", weekday: "short", hour: "2-digit", hourCycle: "h23"
});

function storeStatus(now: Date) {
  const parts = clock.formatToParts(now);
  const day = parts.find(p => p.type === "weekday")?.value;
  const hour = Number(parts.find(p => p.type === "hour")?.value);
  const late = day === "Fri" || day === "Sat";
  const open = hour >= 10 && (late || hour < 22);
  if (open) return late ? "Open now · Until midnight" : "Open now · Until 10 PM";
  return hour < 10 ? "Closed · Opens at 10 AM" : "Closed · Opens tomorrow at 10 AM";
}

function StoreStatus() {
  const [status, setStatus] = useState("");
  useEffect(() => {
    const refresh = () => setStatus(storeStatus(new Date()));
    refresh();
    const timer = window.setInterval(refresh, 10000);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, []);
  return (
    <a href="#visit" style={{ display: "inline-block", marginTop: 18, fontSize: 15, color: "#fff" }}>
      <span role="status">
        <span aria-hidden="true" style={{ color: status.startsWith("Open") ? "#95e6aa" : "#ffab99" }}>{status && "● "}</span>
        {status || "View store hours"}
      </span>
    </a>
  );
}

const categories = [
  { number: "01", title: "Whiskey & Bourbon", copy: "From approachable favorites to bottles worth discovering." },
  { number: "02", title: "Vodka & Gin", copy: "Versatile classics for a well-stocked home bar." },
  { number: "03", title: "Tequila & Rum", copy: "Bright, expressive spirits for every occasion." },
  { number: "04", title: "Wine & Beer", copy: "Everyday picks, special-occasion bottles and more." }
];

function OrderButton() {
  return (
    <a
      href="https://www.doordash.com/store/liquor-garden-urbandale-34155165/"
      style={{
        display: "inline-flex", alignItems: "center", justifyContent: "center",
        minHeight: 52, padding: "14px 22px", gap: 18, borderRadius: 6,
        background: "#c72b12", color: "#fff", fontSize: 16, fontWeight: 700
      }}
    >
      Order on DoorDash <span aria-hidden="true">↗</span>
    </a>
  );
}

export default function Home() {
  return (
    <main>
      <div className="topline"><span>URBANDALE, IOWA</span><span>YOUR NEIGHBORHOOD LIQUOR DESTINATION</span><a href="tel:+15154164253">CALL (515) 416-4253</a></div>
      <header className="nav wrap">
        <a className="brand" href="#" aria-label="Liquor Garden home"><span className="brand-mark">LG</span><span>LIQUOR <i>GARDEN</i><small>URBANDALE · IOWA</small></span></a>
        <nav><a href="#collection">OUR SELECTION</a><a href="#story">OUR STORY</a><a href="#visit">VISIT US</a></nav>
        <a className="nav-cta" href="#visit">FIND THE STORE <b>↗</b></a>
      </header>

      <section className="hero">
        <div className="hero-photo" />
        <div className="hero-shade" />
        <div className="hero-content wrap">
          <p className="eyebrow"><span /> A LOCAL FAVORITE IN URBANDALE</p>
          <h1>Good taste.<br/><em>Great finds.</em></h1>
          <p className="hero-copy">Discover something worth sharing at Liquor Garden. Your neighborhood stop for spirits, wine, beer and friendly service.</p>
          <div className="hero-actions" style={{ flexWrap: "wrap" }}>
            <OrderButton />
            <a className="text-link" href="#collection">OUR SELECTION <span>↓</span></a>
          </div>
          <StoreStatus />
        </div>
        <div className="hero-note" style={{ letterSpacing: 1, fontSize: 11 }}>
          <a href="#visit">PLAN YOUR VISIT ↓</a><a href="#delivery">21+ · ID REQUIRED</a>
        </div>
      </section>

      <section className="intro wrap" id="story">
        <div className="intro-label"><span className="line" /> THE LIQUOR GARDEN EXPERIENCE</div>
        <div><h2>A little something<br/><em>for every occasion.</em></h2><p>Whether you’re picking up a familiar favorite or looking for something new, we’re here to make the search easy. Stop in, explore the shelves and let our team help you find just the right bottle.</p><a className="under-link" href="#visit">COME SAY HELLO <span>↗</span></a></div>
      </section>

      <section className="wrap" aria-labelledby="gallery-title" style={{ paddingBottom: 70 }}>
        <h2 id="gallery-title" style={{ font: "500 clamp(32px,4vw,52px)/1.14 'Playfair Display', serif", margin: "0 0 24px" }}>Inside Liquor Garden</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 12 }}>
          {[
            "Whiskeys lined up on the glass counter at Liquor Garden in Urbandale",
            "Boxed bourbons and bottles in front of the store’s whiskey shelves",
            "Spirits on the counter with stocked shelves behind them"
          ].map((alt, i) => (
            <img key={alt} src={`/store/display-${i}.jpg`} alt={alt} loading="lazy"
              style={{ width: "100%", gridColumn: i === 0 ? "1 / -1" : "auto", aspectRatio: i === 0 ? "2 / 1" : "1 / 1", objectFit: "cover", objectPosition: "center 60%" }} />
          ))}
        </div>
        <p style={{ fontSize: 14, color: "#625d54" }}>Photos by Bashan Karki · Selection changes. <a href="tel:+15154164253" style={{ textDecoration: "underline" }}>Call to check availability</a>.</p>
      </section>

      <section className="collection" id="collection">
        <div className="wrap">
          <div className="section-head"><div><p className="eyebrow dark"><span /> A WORLD OF CHOICE</p><h2>Explore the <em>selection.</em></h2></div><p>From timeless staples to new discoveries, there’s always something to explore at Liquor Garden.</p></div>
          <div className="cards">{categories.map((item) => <article className="category-card" key={item.number}><div className="card-copy"><span style={{display:"block",color:"#86602d",fontSize:13,marginBottom:18}}>{item.number}</span><h3>{item.title}</h3><p>{item.copy}</p></div></article>)}</div>
          <p className="selection-note">Selection and availability may vary by location. Visit the store for current offerings.</p>
        </div>
      </section>

      <section className="statement">
        <div className="statement-image" />
        <div className="statement-content"><p className="eyebrow"><span /> GOOD PEOPLE. GOOD FINDS.</p><h2>Your next<br/><em>favorite is here.</em></h2><p>We believe a great neighborhood store is about more than what’s on the shelf. It’s about friendly faces, helpful recommendations and making every visit a good one.</p><a className="button button-outline" href="#visit">GET DIRECTIONS <span>↗</span></a></div>
      </section>

      <section id="delivery" aria-labelledby="delivery-title" style={{ borderBottom: "1px solid #d6cdbd" }}>
        <div className="wrap" style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 26, padding: "60px 0" }}>
          <div style={{ flex: "1 1 460px", maxWidth: 640 }}>
            <p className="eyebrow dark"><span /> URBANDALE DELIVERY</p>
            <h2 id="delivery-title" style={{ font: "500 clamp(32px, 4vw, 50px)/1.15 'Playfair Display', serif", margin: "16px 0" }}>Liquor Garden on DoorDash</h2>
            <p style={{ lineHeight: 1.6 }}>Enter your address on DoorDash to check delivery availability, see current prices and place your order.</p>
            <p style={{ fontSize: 15, lineHeight: 1.55, marginBottom: 0 }}><strong>Alcohol delivery is for adults 21+.</strong> Have a valid government-issued photo ID ready to show at delivery.</p>
          </div>
          <OrderButton />
        </div>
      </section>

      <section className="visit wrap" id="visit">
        <div className="visit-heading"><p className="eyebrow dark"><span /> COME ON IN</p><h2>Make us your<br/><em>next stop.</em></h2>
          <nav aria-label="Liquor Garden on Facebook" style={{display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 6, marginTop: 28}}>
            <a href="https://www.facebook.com/LiquorGardenUrbandale/" target="_blank" rel="noopener noreferrer"
              style={{display: "inline-flex", alignItems: "center", gap: 12, minHeight: 52, padding: "12px 18px", background: "#174da8", color: "white", borderRadius: 6, fontSize: 15, fontWeight: 700}}>
              <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
                <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.413c0-3.025 1.792-4.697 4.533-4.697 1.312 0 2.686.236 2.686.236v2.972h-1.513c-1.49 0-1.956.93-1.956 1.885v2.264h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073Z" />
              </svg>
              Follow Us on Facebook
            </a>
            <a href="https://www.facebook.com/profile.php?id=61584866699648&amp;sk=reviews" target="_blank" rel="noopener noreferrer"
              style={{display: "inline-flex", alignItems: "center", gap: 8, minHeight: 46, fontSize: 15, textDecoration: "underline", textUnderlineOffset: 4}}>
              Read our Facebook reviews <span aria-hidden="true">↗</span>
            </a>
          </nav>
        </div>
        <div className="visit-details">
          <div><small>FIND US</small><p>Liquor Garden<br/>3838 100th St<br/>Urbandale, IA 50322</p><a className="under-link" href="https://www.google.com/maps/search/?api=1&query=Liquor+Garden+3838+100th+St+Urbandale+IA+50322" target="_blank" rel="noreferrer">GET DIRECTIONS ↗</a></div>
          <div><small>GIVE US A CALL</small><p><a href="tel:+15154164253">(515) 416-4253</a></p><a className="under-link" href="tel:+15154164253">CALL THE STORE ↗</a></div>
          <div style={{ gridColumn: "1 / -1" }}>
            <small>STORE HOURS · CENTRAL TIME</small>
            <p>Monday–Thursday · 10 AM – 10 PM<br/>Friday–Saturday · 10 AM – Midnight<br/>Sunday · 10 AM – 10 PM</p>
          </div>
        </div>
      </section>

      <footer><div className="footer-main wrap"><a className="brand footer-brand" href="#"><span className="brand-mark">LG</span><span>LIQUOR <i>GARDEN</i><small>URBANDALE · IOWA</small></span></a><p>Good taste. Great finds.<br/>Right here in your neighborhood.</p><a href="tel:+15154164253">(515) 416-4253 ↗</a></div><div className="footer-bottom wrap"><span>© {new Date().getFullYear()} LIQUOR GARDEN</span><span>PLEASE ENJOY RESPONSIBLY · 21+ ONLY</span><span>MADE FOR URBANDALE, IOWA</span></div></footer>
    </main>
  );
}
