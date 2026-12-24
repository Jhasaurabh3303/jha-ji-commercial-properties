"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { FiArrowUpRight, FiArrowRight, FiArrowLeft, FiMapPin, FiPhone, FiMenu, FiX, FiCamera, FiCheck, FiMaximize2, FiZap, FiTruck, FiShoppingBag, FiMap, FiChevronDown } from "react-icons/fi";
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
const nav = [["About us", "#about"], ["Property", "#property"], ["Gallery", "#gallery"], ["Location", "#location"], ["Contact", "#contact"]];
const benefits = [
  { icon: FiShoppingBag, title: "Commercial spaces", text: "Shops and rooms suitable for a range of local businesses." },
  { icon: FiMap, title: "NH-527B frontage", text: "Visible storefronts on the Darbhanga–Jainagar national highway corridor." },
  { icon: FiTruck, title: "Parking space", text: "Paved frontage and parking for visitors and business owners." },
  { icon: FiZap, title: "Electricity", text: "Electricity facility available; confirm your business requirements with the owner." },
  { icon: FiMapPin, title: "Regional market access", text: "A location serving the surrounding Rahika area, with access towards Madhubani and Darbhanga." },
  { icon: FiShoppingBag, title: "Recognizable frontage", text: "Existing shopfronts and the nearby ATM landmark make the property easy to identify." },
];
const businessTypes = ["Retail & kirana", "Medical shop", "Office", "Salon", "Café", "Showroom", "Gym", "Other"];
function Brand({ light = false }: { light?: boolean }) {
  return <a href="#home" className={light ? "brand brand-light" : "brand"} aria-label="Jha Ji Commercial Properties home">
    <Image src="/images/logo.png" alt="Jha Ji Commercial Properties logo" width={64} height={64} priority={!light} />
    <span><strong>JHA JI</strong><small>COMMERCIAL PROPERTIES</small></span>
  </a>;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activePhoto, setActivePhoto] = useState(0);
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
    <div className="site" id="home">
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
        <section className="hero wrap" aria-labelledby="hero-title">
          <div className="hero-copy">
            <span className="eyebrow"><span /> COMMERCIAL LEASING · NH-527B · BIHAR</span>
            <h1 id="hero-title">A place for<br className="desktop-break" /> your business<br className="desktop-break" /> <em>to grow.</em></h1>
            <p className="hero-description">Commercial shops & rooms for rent at Basauli Chowk, Rahika, on NH-527B. Prime highway frontage with access to the Darbhanga and Madhubani markets.</p>
            <div className="hero-buttons">
              <a className="button button-dark" href="#contact" onClick={() => enquiry("Site visit")}>Arrange a site visit <FiArrowUpRight /></a>
              <a className="button button-outline" href="#gallery">Explore property <FiArrowRight /></a>
            </div>
            <p className="hero-note"><span className="availability-dot" /> Enquire for current availability</p>
          </div>
          <figure className="hero-visual">
            <div className="hero-image"><Image src={images[0].src} alt={images[0].alt} fill priority sizes="(max-width: 760px) 100vw, 55vw" /></div>
            <div className="hero-image-tag"><FiCamera /> ACTUAL PROPERTY PHOTO</div>
            <figcaption className="hero-caption"><div><span>JHA JI COMMERCIAL PROPERTIES</span><strong>Basauli Chowk, Rahika</strong></div><a href="#location" aria-label="View property location"><FiMapPin /></a></figcaption>
          </figure>
        </section>
        <div className="fact-bar">
          <div className="wrap facts">
            <div><strong>30+</strong><span>Commercial shops</span></div>
            <div><strong>NH-527B</strong><span>National highway frontage</span></div>
            <div><strong>Parking</strong><span>Visitor access</span></div>
            <div><strong>Rahika</strong><span>Madhubani, Bihar</span></div>
          </div>
        </div>
        <section className="section wrap intro" id="property" aria-labelledby="property-title">
          <div>
            <div className="eyebrow"><span /> THE PROPERTY</div>
            <h2 id="property-title">Built around<br /> <em>everyday business.</em></h2>
            <p className="section-description">Choose a commercial space that fits the way you work. The property is situated on Madhubani Road at Basauli Chowk, with shops and rooms for a variety of business needs.</p>
            <a className="text-link" href="#contact" onClick={() => enquiry("Rental enquiry")}>Ask about rental details <FiArrowUpRight /></a>
          </div>
          <div className="benefits-grid">
            {benefits.map(({icon: Icon, title, text}) => <article className="benefit" key={title}><Icon /><h3>{title}</h3><p>{text}</p></article>)}
          </div>
        </section>
        <section className="about-section" id="about" aria-labelledby="about-title">
          <div className="wrap about-grid">
            <figure className="about-photo">
              <div className="about-photo-image"><Image src="/images/shop1.jpg" alt="Actual interior of an existing retail shop at the property" fill sizes="(max-width: 680px) 100vw, 48vw" /></div>
              <figcaption><FiCamera /> A glimpse of local business at the property · Actual photograph</figcaption>
            </figure>
            <div className="about-copy">
              <div className="eyebrow"><span /> ABOUT US · OUR STORY</div>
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
            <div className="section-header"><div><div className="eyebrow"><span /> PROPERTY IN FOCUS</div><h2 id="gallery-title">See the space <em>for yourself.</em></h2></div><p>Explore photographs of the actual property. Click any image for a closer view.</p></div>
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
          <div><div className="eyebrow"><span /> BUSINESS SPACES</div><h2 id="use-title">Make it <em>your own.</em></h2><p className="section-description">Tell us what you’re planning. We’ll discuss suitable spaces, rental terms and current availability with you.</p></div>
          <div className="business-grid">{businessTypes.map(type => <a key={type} href="#contact" onClick={() => enquiry("Rental enquiry", type)}><span><FiCheck />{type}</span><FiArrowUpRight /></a>)}</div>
        </section>
        <section className="location-section" id="location" aria-labelledby="location-title">
          <div className="wrap location-grid">
            <div className="location-copy">
              <div className="eyebrow"><span /> PRIME LOCATION · NH-527B</div><h2 id="location-title">Connected to <em>what matters.</em></h2>
              <p>Located on the Darbhanga–Jainagar national highway at Basauli Chowk, Rahika. Easy to identify from the main road, with convenient access towards both Darbhanga and Madhubani.</p>
              <div className="address-box"><FiMapPin /><div><strong>Jha Ji Commercial Properties</strong><span>{ADDRESS}</span></div></div>
              <a className="button button-outline" href={DIRECTIONS} target="_blank" rel="noopener noreferrer">Get directions <FiArrowUpRight /></a>
            </div>
            <div className="map-panel"><iframe src={MAP} title="Map showing Basauli Chowk and nearby Madhubani Road" loading="lazy" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" /><div className="map-label"><FiMapPin /> Basauli Chowk · NH-527B</div></div>
          </div>
          <div className="wrap connectivity" aria-label="Nearby landmarks">
            <div className="connectivity-heading"><span className="eyebrow"><span /> LOCATION ADVANTAGE</span><p>Key destinations within reach</p></div>
            <div className="connectivity-grid">
              {[{ icon: FaPlaneDeparture, place: "Darbhanga Airport", km: "15", note: "Airport connectivity" }, { icon: FiShoppingBag, place: "Darbhanga Market", km: "18", note: "Regional commercial centre" }, { icon: FiMapPin, place: "Madhubani", km: "10", note: "District market & services" }].map(({ icon: Icon, place, km, note }) => <article className="connectivity-card" key={place}><Icon aria-hidden="true" /><div><span className="connectivity-distance">~{km}<small> km</small></span><h3>{place}</h3><p>{note}</p></div></article>)}
            </div>
            <p className="connectivity-note">Approximate distances provided by the property owner; actual driving distances may vary by route. <a href="https://sansad.in/getFile/lsapps/loksabhaquestions/annex/187/AS14_HphCp3.pdf?source=lsapps#page=3" target="_blank" rel="noopener noreferrer">NH-527B corridor information <FiArrowUpRight /></a></p>
          </div>
        </section>
        <section className="section contact-section" id="contact" aria-labelledby="contact-title">
          <div className="wrap contact-grid">
            <div className="contact-copy">
              <div className="eyebrow"><span /> LET’S TALK</div>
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
