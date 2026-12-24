"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { FiArrowUpRight, FiArrowRight, FiArrowLeft, FiMapPin, FiPhone, FiMenu, FiX, FiCamera, FiCheck, FiMaximize2, FiZap, FiTruck, FiShoppingBag, FiMap, FiChevronDown, FiArrowDownRight } from "react-icons/fi";
import { FaWhatsapp, FaPlaneDeparture } from "react-icons/fa";

const PHONE = "tel:+919431636417";
const WHATSAPP = "https://wa.me/919431636417";
const ADDRESS = "Basauli Chowk, Rahika, NH-527B, Madhubani Road, Madhubani, Bihar";
const DIRECTIONS = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(ADDRESS);
const MAP = "https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d7151.841554765274!2d85.9825274421236!3d26.329064684218153!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sin!4v1784805030624!5m2!1sen!2sin";
const images = [
  { src: "/images/official.jpg", title: "Main frontage", detail: "View of the commercial property from Madhubani Road", alt: "Street-facing commercial shops and trees along the main road" },
  { src: "/images/roadstraightview.jpg", title: "Road-facing access", detail: "Madhubani Road and the paved frontage", alt: "Paved frontage alongside Madhubani Road" },
  { src: "/images/shop1.jpg", title: "Example shop interior", detail: "An interior view of an operating retail shop", alt: "Blue-painted retail shop interior, with shelves and a counter" },
  { src: "/images/atmsideview.jpg", title: "ATM-side view", detail: "Another perspective of the commercial frontage", alt: "Side view of the storefronts close to the ATM" },
  { src: "/images/shopshutter.jpg", title: "Shopfront & entrance", detail: "Street-level shop shutters and nearby ATM", alt: "Blue shutter of a shop next to the ATM entrance" },
];
const nav = [["Property", "#property"], ["Gallery", "#gallery"], ["Location", "#location"], ["About us", "#about"], ["Contact", "#contact"]];
const benefits = [
  { icon: FiShoppingBag, title: "Commercial spaces", text: "Shops and rooms suitable for a range of local businesses." },
  { icon: FiMap, title: "NH-527B frontage", text: "Visible storefronts on the Darbhanga–Jainagar national highway corridor." },
  { icon: FiTruck, title: "Parking space", text: "Paved frontage and parking for visitors and business owners." },
  { icon: FiZap, title: "Electricity", text: "Electricity facility available; confirm your business requirements with the owner." },
  { icon: FiMapPin, title: "Regional market access", text: "A location serving the surrounding Rahika area, with access towards Madhubani and Darbhanga." },
  { icon: FiShoppingBag, title: "Recognizable frontage", text: "Existing shopfronts and the nearby ATM landmark make the property easy to identify." },
];
const businessTypes = ["Retail & kirana", "Medical shop", "Office", "Salon", "Café", "Showroom", "Gym", "Other"];
const propertyViews = [
  { photo: 0, label: "Shopfront", title: "A street-facing business address", description: "Explore the actual commercial frontage on NH-527B, with practical spaces for local businesses." },
  { photo: 1, label: "Road & parking", title: "Arrive directly from the highway", description: "The paved frontage and road-facing access make it easy for customers to reach the shops." },
  { photo: 4, label: "Entrance", title: "Take a closer look at the shop entrance", description: "View the existing shutters and entrances in the original property photograph." },
  { photo: 3, label: "ATM landmark", title: "An easy-to-recognize location", description: "See the property from the ATM side. A familiar landmark helps people find the frontage." },
  { photo: 2, label: "Shop interior", title: "Picture your business here", description: "An actual example of a retail space at the property. Enquire about current units and rental terms." },
];
const destinations = [
  { place: "Madhubani", km: "10", note: "District market & services", icon: FiMapPin },
  { place: "Darbhanga Airport", km: "15", note: "Airport connectivity", icon: FaPlaneDeparture },
  { place: "Darbhanga Market", km: "18", note: "Regional commercial centre", icon: FiShoppingBag },
];

function Brand({ light = false }: { light?: boolean }) {
  return <a href="#home" className={light ? "brand brand-light" : "brand"} aria-label="Jha Ji Commercial Properties home">
    <Image src="/images/logo.png" alt="Jha Ji Commercial Properties logo" width={64} height={64} priority={!light} />
    <span><strong>JHA JI</strong><small>COMMERCIAL PROPERTIES</small></span>
  </a>;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activePhoto, setActivePhoto] = useState(0);
  const [activeView, setActiveView] = useState(0);
  const [activeDestination, setActiveDestination] = useState(0);
  const [intent, setIntent] = useState("Rental enquiry");
  const [business, setBusiness] = useState("");
  const [formError, setFormError] = useState("");
  const [opened, setOpened] = useState(false);
  const galleryDialog = useRef<HTMLDialogElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const photoOpener = useRef<HTMLButtonElement | null>(null);
  const closeGallery = () => galleryDialog.current?.close();
  const changePhoto = (n: number) => setActivePhoto(i => (i + n + images.length) % images.length);
  const showPhoto = (index: number, opener: HTMLButtonElement) => {
    photoOpener.current = opener;
    setActivePhoto(index);
    galleryDialog.current?.showModal();
  };
  useEffect(() => {
    const dialog = galleryDialog.current;
    const handleClose = () => { photoOpener.current?.focus(); };
    dialog?.addEventListener("close", handleClose);
    return () => dialog?.removeEventListener("close", handleClose);
  }, []);
  const enquiry = (type: string, selectedBusiness = "") => {
    setIntent(type);
    setBusiness(selectedBusiness);
    setFormError("");
    setOpened(false);
    setMenuOpen(false);
  };
  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const values = new FormData(e.currentTarget);
    const name = String(values.get("name") || "").trim();
    const phone = String(values.get("phone") || "").replace(/\D/g, "").replace(/^91(?=\d{10}$)/, "");
    const msg = String(values.get("message") || "").trim();
    setOpened(false);
    if (!name || !/^[6-9]\d{9}$/.test(phone)) {
      setFormError("Please enter your name and a valid 10-digit Indian mobile number.");
      return;
    }
    const text = [
      "Jha Ji Commercial Properties",
      "Enquiry: " + intent,
      "Name: " + name,
      "Phone: +91 " + phone,
      "Business: " + (business || "Not specified"),
      "Message: " + (msg || "Please share the current availability and rental details."),
    ].join("\n");
    const url = WHATSAPP + "?text=" + encodeURIComponent(text);
    setFormError("");
    window.open(url, "_blank", "noopener,noreferrer");
    setOpened(true);
  };
  return (
    <div className="site experience" id="home">
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="header">
        <div className="topline"><div className="wrap"><span><FiMapPin /> Basauli Chowk · Rahika, Madhubani</span><a href={PHONE}><FiPhone /> +91 94316 36417</a></div></div>
        <div className="wrap navigation">
          <Brand />
          <nav aria-label="Primary navigation" className="desktop-nav">{nav.map(([label, href]) => <a key={href} href={href}>{label}</a>)}</nav>
          <a className="button button-dark nav-cta" href="#contact" onClick={() => enquiry("Site visit")}>Arrange a visit <FiArrowUpRight /></a>
          <button type="button" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} aria-controls="mobile-nav" className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <FiX /> : <FiMenu />}</button>
        </div>
        {menuOpen && <nav className="mobile-nav" id="mobile-nav" aria-label="Mobile navigation">{nav.map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}<FiArrowRight /></a>)}<a className="button button-dark" href="#contact" onClick={() => enquiry("Site visit")}>Arrange a visit <FiArrowUpRight /></a></nav>}
      </header>

      <main id="main">
        <section className="experience-hero" aria-labelledby="hero-title">
          <div className="experience-hero-photo"><Image src={images[0].src} alt={images[0].alt} fill priority sizes="100vw" /></div>
          <div className="experience-hero-shade" />
          <div className="wrap experience-hero-inner">
            <div className="experience-hero-copy">
              <span className="experience-kicker"><span /> MADHUBANI · BIHAR · NH-527B</span>
              <h1 id="hero-title">A place for<br />your business<br /><em>to grow.</em></h1>
              <p>Street-facing commercial shops and rooms in Basauli Chowk, Rahika. Discover an address for your next business.</p>
              <div className="hero-buttons">
                <a className="button experience-primary" href="#property">Explore the property <FiArrowDownRight /></a>
                <a className="button experience-secondary" href="#contact" onClick={() => enquiry("Site visit")}>Arrange a visit <FiArrowUpRight /></a>
              </div>
            </div>
            <div className="experience-hero-bottom">
              <span className="experience-image-credit"><FiCamera /> Original property photograph</span><a href="#property" className="experience-scroll"><span>SCROLL TO EXPLORE</span><FiArrowDownRight /></a>
            </div>
          </div>
        </section>
        <div className="experience-proof"><div className="wrap experience-proof-inner">
          <span className="experience-proof-label">THE ADDRESS<br /><strong>Basauli Chowk</strong></span>
          <span><strong>30+</strong><small>Commercial shops</small></span>
          <span><strong>NH-527B</strong><small>Highway frontage</small></span>
          <span><strong>Rahika</strong><small>Madhubani, Bihar</small></span>
        </div></div>
        <section className="experience-explorer section" id="property" aria-labelledby="property-title">
          <div className="wrap">
            <div className="experience-section-intro">
              <div><span className="experience-kicker"><span /> 01 / DISCOVER THE PROPERTY</span><h2 id="property-title">Meet the space.<br /><em>Make it yours.</em></h2></div>
              <p>Explore the actual shopfronts, approach, entrances and surroundings. Choose a view to get a closer look before visiting.</p>
            </div>
            <div className="experience-explorer-shell">
              <figure className="experience-explorer-image">
                <Image key={propertyViews[activeView].photo} src={images[propertyViews[activeView].photo].src} alt={images[propertyViews[activeView].photo].alt} fill sizes="(max-width: 760px) 100vw, 68vw" />
                <figcaption><FiCamera /> PROPERTY PHOTOGRAPH · {String(activeView + 1).padStart(2, "0")} / 05</figcaption>
                {activeView === 0 && <>
                  <button className="experience-pin pin-front" aria-label="Explore shopfront photograph" onClick={() => setActiveView(2)}><span>+</span><small>Shopfront</small></button>
                  <button className="experience-pin pin-road" aria-label="Explore road and parking photograph" onClick={() => setActiveView(1)}><span>+</span><small>Road access</small></button>
                </>}
              </figure>
              <div className="experience-explorer-panel">
                <span className="experience-panel-tag">SELECT A VIEW</span>
                <div className="experience-view-tabs" aria-label="Property viewpoints">
                  {propertyViews.map((item,i) => <button key={item.label} type="button" aria-pressed={activeView===i} className={activeView===i?"selected":""} onClick={() => setActiveView(i)}><span>{String(i+1).padStart(2,"0")}</span>{item.label}<FiArrowUpRight /></button>)}
                </div>
                <div className="experience-view-description" aria-live="polite">
                  <h3>{propertyViews[activeView].title}</h3>
                  <p>{propertyViews[activeView].description}</p>
                  <a href="#contact" onClick={() => enquiry("Site visit")}>See it in person <FiArrowUpRight /></a>
                </div>
              </div>
            </div>
            <div className="experience-facilities" aria-label="Property features">
              {benefits.map(({icon: Icon, title, text}) => <div key={title}><Icon aria-hidden="true" /><span><strong>{title}</strong><small>{text}</small></span></div>)}
            </div>
          </div>
        </section>
        <section className="about-section" id="about" aria-labelledby="about-title">
          <div className="wrap about-grid">
            <figure className="about-photo">
              <div className="about-photo-image"><Image src="/images/shop1.jpg" alt="Actual interior of an existing retail shop at the property" fill sizes="(max-width: 680px) 100vw, 48vw" /></div>
              <figcaption><FiCamera /> A glimpse of local business at the property · Actual photograph</figcaption>
            </figure>
            <div className="about-copy">
              <span className="experience-kicker"><span /> 02 / THE PEOPLE BEHIND THE PLACE</span>
              <h2 id="about-title">Rooted locally.<br /><em>Focused on growth.</em></h2>
              <p className="about-lead">Every business starts with a place to call its own.</p>
              <p>Jha Ji Commercial Properties is centered on a simple idea: give local entrepreneurs practical commercial spaces in a well-connected location. Situated on NH-527B at Basauli Chowk, Rahika, our property brings shops and business rooms close to the communities and markets they serve.</p>
              <p>Whether you are opening your first shop or expanding an existing business, our approach is straightforward. Explore the actual property, discuss your requirements and speak directly with the owner about availability and rental terms.</p>
              <div className="about-owner"><div><span>PROPERTY OWNER</span><strong>Guddu Jha</strong></div><a href="#contact" className="text-link" onClick={() => enquiry("Site visit")}>Meet &amp; explore the property <FiArrowUpRight /></a></div>
            </div>
          </div>
        </section>
        <section id="gallery" className="section gallery-section" aria-labelledby="gallery-title">
          <div className="wrap">
            <div className="section-header"><div><span className="experience-kicker"><span /> 03 / THROUGH OUR LENS</span><h2 id="gallery-title">See the space <em>for yourself.</em></h2></div><p>Swipe through actual photographs of the property, or tap any image for a closer view.</p></div>
            <div className="gallery-grid">
              {images.map((photo, i) => <button key={photo.src} type="button" className={i === 0 ? "gallery-card gallery-main" : "gallery-card"} onClick={e => showPhoto(i, e.currentTarget)} aria-label={"View " + photo.title}>
                <span className="gallery-image"><Image src={photo.src} alt={photo.alt} fill sizes={i === 0 ? "(max-width: 760px) 100vw, 50vw" : "(max-width: 760px) 50vw, 25vw"} style={{objectPosition: i===3 ? "center 42%" : "center"}} /></span>
                <span className="gallery-info"><span><strong>{photo.title}</strong><small>{photo.detail}</small></span><FiMaximize2 /></span>
              </button>)}
            </div>
            <p className="photo-note"><FiCamera /> Actual property photographs. Images are not an indication of current unit availability.</p>
          </div>
        </section>
        <section className="section wrap use-section" aria-labelledby="use-title">
          <div><span className="experience-kicker"><span /> 04 / YOUR BUSINESS, YOUR SPACE</span><h2 id="use-title">Make it <em>your own.</em></h2><p className="section-description">Tell us what you’re planning. We’ll discuss suitable spaces, rental terms and current availability with you.</p></div>
          <div className="business-grid">{businessTypes.map(type => <a key={type} href="#contact" onClick={() => enquiry("Rental enquiry", type)}><span><FiCheck />{type}</span><FiArrowUpRight /></a>)}</div>
        </section>
        <section className="location-section experience-location" id="location" aria-labelledby="location-title">
          <div className="wrap">
            <div className="experience-location-head">
              <div><span className="experience-kicker"><span /> 05 / CONNECTED TO WHAT MATTERS</span><h2 id="location-title">A highway address.<br /><em>A wider reach.</em></h2></div>
              <div><p>Situated on NH-527B at Basauli Chowk, Rahika, with access to the surrounding Madhubani and Darbhanga markets.</p><a className="experience-location-link" href={DIRECTIONS} target="_blank" rel="noopener noreferrer">Open in Google Maps <FiArrowUpRight /></a></div>
            </div>
            <div className="experience-location-visual">
              <div className="map-panel"><iframe src={MAP} title="Map showing Basauli Chowk and nearby Madhubani Road" loading="lazy" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" /><div className="map-label"><FiMapPin /> Basauli Chowk · NH-527B</div></div>
              <div className="experience-route">
                <div className="experience-route-top"><span>LOCATION ADVANTAGE</span><span>APPROX. DISTANCES</span></div>
                <div className="experience-route-line" aria-hidden="true"><span/><span/><span/><span/></div>
                <div className="experience-route-origin"><FiMapPin /><span><strong>Jha Ji Commercial Properties</strong><small>Basauli Chowk, Rahika · NH-527B</small></span></div>
                <div className="experience-route-destinations" aria-label="Nearby destinations">
                  {destinations.map(({place,km,note,icon:Icon},i) => <button type="button" key={place} aria-pressed={activeDestination===i} className={activeDestination===i?"selected":""} onClick={()=>setActiveDestination(i)}><Icon aria-hidden="true"/><span><strong>{place}</strong><small>{note}</small></span><b>~{km}<small> km</small></b></button>)}
                </div>
                <div className="experience-route-caption" aria-live="polite">Approximately {destinations[activeDestination].km} km to {destinations[activeDestination].place}. Confirm the actual route before travel.</div>
              </div>
            </div>
            <p className="experience-location-note">Approximate owner-supplied distances, not measured routes. <a href="https://sansad.in/getFile/lsapps/loksabhaquestions/annex/187/AS14_HphCp3.pdf?source=lsapps#page=3" target="_blank" rel="noopener noreferrer">NH-527B corridor information <FiArrowUpRight /></a></p>
          </div>
        </section>
        <section className="section contact-section" id="contact" aria-labelledby="contact-title">
          <div className="wrap contact-grid">
            <div className="contact-copy">
              <span className="experience-kicker"><span /> 06 / LET’S TALK BUSINESS</span>
              <h2 id="contact-title">Your next business<br /> starts <em>here.</em></h2>
              <p>Ask about available shops, rental details or arrange a visit. Speak directly with the property owner.</p>
              <div className="contact-person"><small>PROPERTY OWNER</small><strong>Guddu Jha</strong><a href={PHONE}><FiPhone /> +91 94316 36417</a></div>
              <a className="button button-gold" href={WHATSAPP} target="_blank" rel="noopener noreferrer"><FaWhatsapp /> Chat on WhatsApp <FiArrowUpRight /></a>
            </div>
            <form ref={formRef} className="enquiry-form" onSubmit={submit} aria-label="Property enquiry">
              <h3>Make an enquiry</h3><p>Share your requirements. We’ll open WhatsApp with your message, ready to send.</p>
              <div className="intent-row" aria-label="Enquiry type">{["Rental enquiry", "Site visit"].map(type => <button type="button" className={intent === type ? "intent active" : "intent"} onClick={() => {setIntent(type); setOpened(false);}} key={type} aria-pressed={intent === type}>{type}</button>)}</div>
              <div className="form-row"><label>Full name <span>*</span><input name="name" autoComplete="name" placeholder="Your name" maxLength={100} required /></label><label>Mobile number <span>*</span><input name="phone" autoComplete="tel" inputMode="tel" placeholder="10-digit number" maxLength={16} required /></label></div>
              <label>Business type <span className="optional">(optional)</span><span className="select-wrap"><select value={business} name="business" onChange={e => setBusiness(e.target.value)}><option value="">Select business type</option>{businessTypes.map(type => <option key={type}>{type}</option>)}</select><FiChevronDown /></span></label>
              <label>Your requirements <span className="optional">(optional)</span><textarea name="message" rows={3} maxLength={1000} placeholder="Tell us the type of space you’re looking for" /></label>
              {formError && <p className="form-error" role="alert">{formError}</p>}
              {opened && <p className="form-status" role="status">WhatsApp opened with your enquiry. Please review and send it there.</p>}
              <button className="button button-dark form-submit" type="submit"><FaWhatsapp /> Continue on WhatsApp <FiArrowUpRight /></button>
              <small className="privacy-note">Your details are used to prepare your message. This website does not store your enquiry.</small>
            </form>
          </div>
        </section>
      </main>
      <footer className="footer">
        <div className="wrap footer-grid"><div><Brand light /><p>Commercial properties for rent in Rahika, Madhubani, Bihar.</p></div><div><h3>Explore</h3>{nav.map(([label, href]) => <a key={href} href={href}>{label}</a>)}</div><div><h3>Contact</h3><a href={PHONE}>+91 94316 36417</a><a href={WHATSAPP} target="_blank" rel="noopener noreferrer">WhatsApp <FiArrowUpRight /></a><p>{ADDRESS}</p></div></div>
        <div className="wrap footer-bottom"><span>© {new Date().getFullYear()} Jha Ji Commercial Properties.</span><span>Original property photographs · Madhubani, Bihar</span></div>
      </footer>
      <div className="mobile-actions"><a href={PHONE}><FiPhone /> Call</a><a href={WHATSAPP} target="_blank" rel="noopener noreferrer"><FaWhatsapp /> WhatsApp</a></div>
      <dialog ref={galleryDialog} className="photo-dialog" aria-label="Property image gallery" onClick={e => {if(e.target === e.currentTarget) closeGallery();}} onKeyDown={e => {if(e.key==="ArrowLeft")changePhoto(-1); if(e.key==="ArrowRight")changePhoto(1);}}>
        <div className="dialog-top"><span>Property photographs · {activePhoto + 1} / {images.length}</span><button aria-label="Close gallery" onClick={closeGallery}><FiX /></button></div>
        <div className="dialog-image"><Image src={images[activePhoto].src} alt={images[activePhoto].alt} fill sizes="90vw" style={{objectFit:"contain"}} /></div>
        <div className="dialog-bottom"><button aria-label="Previous photo" onClick={() => changePhoto(-1)}><FiArrowLeft /></button><div aria-live="polite"><strong>{images[activePhoto].title}</strong><span>{images[activePhoto].detail}</span></div><button aria-label="Next photo" onClick={() => changePhoto(1)}><FiArrowRight /></button></div>
      </dialog>
    </div>
  );
}
