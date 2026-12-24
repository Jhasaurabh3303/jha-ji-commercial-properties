"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { FiArrowUpRight, FiArrowRight, FiArrowLeft, FiMapPin, FiPhone, FiX, FiCamera, FiCheck, FiMaximize2, FiZap, FiTruck, FiShoppingBag, FiMap, FiChevronDown, FiInfo, FiCalendar, FiMessageSquare, FiSun, FiMoon, FiMonitor, FiHeart, FiShare2, FiSettings, FiChevronRight, FiCompass, FiGrid } from "react-icons/fi";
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
const benefits = [
  { icon: FiShoppingBag, title: "Commercial spaces", text: "Shops and rooms suitable for a range of local businesses." },
  { icon: FiMap, title: "NH-527B frontage", text: "Visible storefronts on the Darbhanga–Jainagar national highway corridor." },
  { icon: FiTruck, title: "Parking space", text: "Paved frontage and parking for visitors and business owners." },
  { icon: FiZap, title: "Electricity", text: "Electricity facility available; confirm your business requirements with the owner." },
  { icon: FiMapPin, title: "Regional market access", text: "A location serving the surrounding Rahika area, with access towards Madhubani and Darbhanga." },
  { icon: FiShoppingBag, title: "Recognizable frontage", text: "Existing shopfronts and the nearby ATM landmark make the property easy to identify." },
];
const businessTypes = ["Retail & kirana", "Medical shop", "Office", "Salon", "Café", "Showroom", "Gym", "Other"];
const glassTabs = [
  { id:"home", label:"Discover", icon:FiCompass },
  { id:"property", label:"Explore", icon:FiGrid },
  { id:"gallery", label:"Photos", icon:FiCamera },
  { id:"location", label:"Map", icon:FiMapPin },
  { id:"contact", label:"Connect", icon:FiPhone },
];
type Appearance = "system" | "light" | "dark";
const appearanceOptions = [{id:"system",name:"System",icon:FiMonitor},{id:"light",name:"Light",icon:FiSun},{id:"dark",name:"Dark",icon:FiMoon}] as const;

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
  const [currentTab, setCurrentTab] = useState("home");
  const [appearance, setAppearance] = useState<Appearance>("system");
  const [appearanceReady,setAppearanceReady]=useState(false);
  const [saved, setSaved] = useState(false);
  const [notice, setNotice] = useState("");
  const appearanceRef = useRef<HTMLDialogElement>(null);
  const touchStart = useRef<number | null>(null);
  const scrollPositions = useRef<Record<string,number>>({});
  const currentTabRef = useRef("home");
  const sheetRef = useRef<HTMLDialogElement>(null);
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
  useEffect(() => {
    try {
      const m = localStorage.getItem("jj-appearance");
      if(m==="light"||m==="dark"||m==="system") setAppearance(m);
      setSaved(localStorage.getItem("jj-saved")==="true");
    } catch {}
    setAppearanceReady(true);
    const syncTab = () => {
      const id = location.hash.slice(1);
      const next = id==="about"?"home":glassTabs.some(t=>t.id===id)?id:"home";
      scrollPositions.current[currentTabRef.current] = window.scrollY;
      currentTabRef.current=next;
      setCurrentTab(next);
      requestAnimationFrame(()=>requestAnimationFrame(()=>{
        if(id==="about") document.getElementById("about")?.scrollIntoView();
        else window.scrollTo({top:scrollPositions.current[next]||0,behavior:"auto"});
      }));
    };
    syncTab();
    window.addEventListener("hashchange",syncTab);
    return ()=>window.removeEventListener("hashchange",syncTab);
  },[]);
  useEffect(()=>{
    if(!appearanceReady)return;
    const root=document.documentElement;
    root.dataset.theme=appearance;
    const mq=window.matchMedia("(prefers-color-scheme: dark)");
    function update(){
      const dark=appearance==="dark"||(appearance==="system"&&mq.matches);
      document.querySelectorAll('meta[name="theme-color"]').forEach(meta=>meta.setAttribute("content",dark?"#101112":"#f3f3f7"));
    }
    update();
    mq.addEventListener("change",update);
    return ()=>mq.removeEventListener("change",update);
  },[appearance,appearanceReady]);
  const selectAppearance=(mode:Appearance)=>{
    setAppearance(mode);
    try{localStorage.setItem("jj-appearance",mode);}catch{}
  };
  const toggleSave=()=>{
    const value=!saved;
    setSaved(value);
    try{localStorage.setItem("jj-saved",String(value));}catch{}
    setNotice(value?"Property saved on this device":"Property removed from saved");
  };
  useEffect(()=>{if(!notice)return;const t=setTimeout(()=>setNotice(""),2400);return()=>clearTimeout(t)},[notice]);
  const shareProperty=async()=>{
    const url="https://jha-ji-commercial-properties.vercel.app/";
    try{
      if(navigator.share) await navigator.share({title:"Jha Ji Commercial Properties",url});
      else if(navigator.clipboard){await navigator.clipboard.writeText(url);setNotice("Property link copied");}
      else setNotice("Open the website URL to share.");
    }catch(e){if(!(e instanceof DOMException&&e.name==="AbortError"))setNotice("Sharing unavailable on this device.");}
  };
  const swipe=(e:React.TouchEvent,change:(n:number)=>void)=>{
    const x=touchStart.current;
    touchStart.current=null;
    if(x!==null){const delta=e.changedTouches[0].clientX-x;if(Math.abs(delta)>45)change(delta<0?1:-1)}
  };
  const enquiry = (type: string, selectedBusiness = "") => {
    setIntent(type);
    setBusiness(selectedBusiness);
    setFormError("");
    setOpened(false);
  };
  const openSheet = () => sheetRef.current?.showModal();
  const chooseSheet = (type: string) => { enquiry(type); sheetRef.current?.close(); window.location.hash="contact"; };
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
    <div className="native-app">
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="native-header">
        <div className="native-bar">
          <Brand />
          <div className="native-header-controls">
            <button type="button" className="circle-control theme-control" aria-label="Appearance settings" onClick={()=>appearanceRef.current?.showModal()}>{appearance==="dark"?<FiMoon/>:appearance==="light"?<FiSun/>:<FiMonitor/>}<span>Theme</span></button>
            <button type="button" className="circle-control saved-control" aria-label={saved?"Remove saved property":"Save property"} aria-pressed={saved} onClick={toggleSave}><FiHeart fill={saved?"currentColor":"none"}/></button>
          </div>
        </div>
      </header>
      <main id="main" className="app-content">
        <section id="home" hidden={currentTab!=="home"} className="app-panel">
          <div className="large-title"><span className="section-kicker">MADHUBANI, BIHAR</span><h1>Discover<span>.</span></h1><p>Find a place to grow your business.</p></div>
          <div className="home-grid">
            <article className="feature-property">
              <div className="feature-image" onTouchStart={e=>touchStart.current=e.touches[0].clientX} onTouchEnd={e=>swipe(e,n=>setActiveView(i=>(i+n+propertyViews.length)%propertyViews.length))}>
                {propertyViews.map((view,i)=><Image key={view.photo} src={images[view.photo].src} alt={i===activeView?images[view.photo].alt:""} aria-hidden={i!==activeView} fill priority={i===0} sizes="(max-width:780px) 100vw,62vw" className={i===activeView?"photo-layer active":"photo-layer"}/>)}
                <div className="image-shade"/>
                <span className="glass-badge"><FiCamera/> Actual property</span>
                <button className="photo-action" type="button" aria-label="Share property" onClick={shareProperty}><FiShare2/></button>
                <div className="image-copy"><span>COMMERCIAL PROPERTY</span><h2>Jha Ji<br/>Commercial Properties</h2><p><FiMapPin/> Basauli Chowk, Rahika</p></div>
                <div className="page-control">{propertyViews.map((v,i)=><button key={v.label} aria-label={"View "+v.label} aria-pressed={activeView===i} onClick={()=>setActiveView(i)} className={activeView===i?"selected":""}/>)}</div>
                <button className="image-prev" aria-label="Previous property photo" onClick={()=>setActiveView(i=>(i+4)%5)}><FiArrowLeft/></button>
                <button className="image-next" aria-label="Next property photo" onClick={()=>setActiveView(i=>(i+1)%5)}><FiArrowRight/></button>
              </div>
              <div className="feature-bottom"><div><span className="availability"><i/> Contact for availability</span><strong>Shops &amp; commercial rooms</strong><small>Direct from the property owner</small></div><button className="primary-action" onClick={openSheet}>Plan visit <FiArrowUpRight/></button></div>
            </article>
            <div className="home-aside">
              <div className="card fact-card"><div className="card-heading"><span className="icon-tile teal"><FiGrid/></span><div><h3>At a glance</h3><small>Property overview</small></div></div><div className="facts-grid"><div><strong>30+</strong><small>Commercial shops</small></div><div><strong>NH-527B</strong><small>Highway frontage</small></div><div><strong>Parking</strong><small>Paved frontage</small></div><div><strong>Rahika</strong><small>Prime location</small></div></div><a className="list-navigation" href="#property">View property details <FiChevronRight/></a></div>
              <div className="card nearby-card"><div className="card-heading"><span className="icon-tile blue"><FiMapPin/></span><div><h3>Well connected</h3><small>Approximate distances</small></div></div>{destinations.map(({place,km,icon:Icon})=><a href="#location" key={place} className="nearby-row"><Icon/><span>{place}</span><b>{km} km</b><FiChevronRight/></a>)}</div>
            </div>
          </div>
          <div className="section-heading"><h2>Explore more</h2><span>Find your fit</span></div>
          <div className="quick-grid">
            <a href="#property" className="quick-card"><span className="icon-tile teal"><FiShoppingBag/></span><strong>Commercial spaces</strong><small>See shops &amp; facilities</small><FiChevronRight/></a>
            <a href="#gallery" className="quick-card"><span className="icon-tile violet"><FiCamera/></span><strong>Photo tour</strong><small>Five original views</small><FiChevronRight/></a>
            <a href="#location" className="quick-card"><span className="icon-tile blue"><FiMap/></span><strong>Location</strong><small>Find the property</small><FiChevronRight/></a>
            <a href="#contact" className="quick-card"><span className="icon-tile orange"><FiMessageSquare/></span><strong>Get in touch</strong><small>Speak to Guddu Jha</small><FiChevronRight/></a>
          </div>
          <section id="about" className="story-card card"><div className="story-image"><Image src="/images/shop1.jpg" alt="Actual shop interior" fill sizes="(max-width:780px) 100vw,40vw"/></div><div><span className="section-kicker">OUR STORY</span><h2>Local roots.<br/>Real opportunity.</h2><p>Jha Ji Commercial Properties makes practical commercial spaces available to entrepreneurs at Basauli Chowk, Rahika. From your first shop to your next business expansion, explore the actual property and discuss your requirements directly with the owner.</p><a href="#contact" className="text-link">Meet the owner <FiArrowUpRight/></a></div></section>
        </section>
        <section id="property" hidden={currentTab!=="property"} className="app-panel">
          <div className="large-title"><span className="section-kicker">THE PROPERTY</span><h1>Explore<span>.</span></h1><p>Look around the actual commercial spaces.</p></div>
          <div className="explore-grid">
            <div className="card explorer-card"><div className="explorer-image" onTouchStart={e=>touchStart.current=e.touches[0].clientX} onTouchEnd={e=>swipe(e,n=>setActiveView(i=>(i+n+5)%5))}>{propertyViews.map((view,i)=><Image key={view.photo} src={images[view.photo].src} alt={i===activeView?images[view.photo].alt:""} aria-hidden={i!==activeView} fill sizes="(max-width:780px) 100vw,60vw" className={i===activeView?"photo-layer active":"photo-layer"}/>)}<span className="glass-badge">{activeView+1} / 5</span><button className="image-prev" aria-label="Previous viewpoint" onClick={()=>setActiveView(i=>(i+4)%5)}><FiArrowLeft/></button><button className="image-next" aria-label="Next viewpoint" onClick={()=>setActiveView(i=>(i+1)%5)}><FiArrowRight/></button></div><div className="segment-scroll">{propertyViews.map((v,i)=><button key={v.label} aria-pressed={activeView===i} onClick={()=>setActiveView(i)}>{v.label}</button>)}</div><div className="detail-copy"><h2>{propertyViews[activeView].title}</h2><p>{propertyViews[activeView].description}</p><button className="primary-action" onClick={openSheet}>See it in person <FiArrowUpRight/></button></div></div>
            <div className="card grouped-card"><div className="card-heading"><span className="icon-tile teal"><FiInfo/></span><div><h3>Property facilities</h3><small>Built for everyday business</small></div></div>{benefits.map(({icon:Icon,title,text})=><div className="grouped-row" key={title}><span className="icon-tile small"><Icon/></span><span><strong>{title}</strong><small>{text}</small></span></div>)}</div>
          </div>
          <div className="section-heading"><h2>Make it your own</h2><span>Choose a business</span></div>
          <div className="business-grid">{businessTypes.map(type=><a key={type} href="#contact" onClick={()=>enquiry("Rental enquiry",type)}><span><FiCheck/>{type}</span><FiChevronRight/></a>)}</div>
        </section>
        <section id="gallery" hidden={currentTab!=="gallery"} className="app-panel">
          <div className="large-title"><span className="section-kicker">ORIGINAL PHOTOGRAPHS</span><h1>Photos<span>.</span></h1><p>Explore five actual views of the property.</p></div>
          <div className="gallery-grid">{images.map((photo,i)=><button key={photo.src} className={"gallery-card "+(i===0?"gallery-main":"")} onClick={e=>showPhoto(i,e.currentTarget)} aria-label={"View "+photo.title}><span className="gallery-image"><Image src={photo.src} alt={photo.alt} fill sizes="(max-width:780px) 50vw,33vw"/></span><span className="gallery-info"><span><strong>{photo.title}</strong><small>{photo.detail}</small></span><FiMaximize2/></span></button>)}</div>
          <p className="footnote">Actual property photographs. Images do not indicate current unit availability.</p>
        </section>
        <section id="location" hidden={currentTab!=="location"} className="app-panel">
          <div className="large-title"><span className="section-kicker">NH-527B · RAHIKA</span><h1>Location<span>.</span></h1><p>Your next business address.</p></div>
          <div className="map-grid"><div className="map-panel">{currentTab==="location"&&<iframe src={MAP} title="Map of Basauli Chowk" loading="lazy" allowFullScreen referrerPolicy="strict-origin-when-cross-origin"/>}<div className="map-overlay"><span className="icon-tile blue"><FiMapPin/></span><span><strong>Basauli Chowk</strong><small>Rahika · Madhubani Road</small></span><a href={DIRECTIONS} aria-label="Directions on Google Maps" target="_blank" rel="noopener noreferrer"><FiArrowUpRight/></a></div></div><div className="card map-details"><div className="card-heading"><span className="icon-tile blue"><FiMap/></span><div><h3>Nearby places</h3><small>Approximate distances</small></div></div>{destinations.map(({place,km,note,icon:Icon},i)=><button className="destination-row" key={place} aria-pressed={activeDestination===i} onClick={()=>setActiveDestination(i)}><span className="icon-tile small"><Icon/></span><span><strong>{place}</strong><small>{note}</small></span><b>{km} km</b></button>)}<p className="destination-note">About {destinations[activeDestination].km} km to {destinations[activeDestination].place}. Confirm actual route before travel.</p><a className="primary-action" href={DIRECTIONS} target="_blank" rel="noopener noreferrer">Get directions <FiArrowUpRight/></a></div></div>
          <p className="footnote">{ADDRESS}. Approximate distances supplied by the owner, not measured routes. <a href="https://sansad.in/getFile/lsapps/loksabhaquestions/annex/187/AS14_HphCp3.pdf?source=lsapps#page=3" target="_blank" rel="noopener noreferrer">NH-527B corridor information</a>.</p>
        </section>
        <section id="contact" hidden={currentTab!=="contact"} className="app-panel">
          <div className="large-title"><span className="section-kicker">DIRECT OWNER CONTACT</span><h1>Connect<span>.</span></h1><p>Let's find the right space for your business.</p></div>
          <div className="contact-section" aria-labelledby="contact-title">
          <div className="wrap contact-grid">
            <div className="contact-copy">
              <span className="glass-eyebrow">Get in touch</span>
              <h2 id="contact-title">Let’s make<br />your move.</h2>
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
        </div>
        </section>
        <footer className="app-footer"><span>© {new Date().getFullYear()} Jha Ji Commercial Properties</span><span>Rahika, Madhubani · Bihar</span></footer>
      </main>
      <nav className="native-dock" aria-label="Property navigation" style={{"--active-tab":Math.max(0,glassTabs.findIndex(t=>t.id===currentTab))} as React.CSSProperties}><span className="dock-lens" aria-hidden="true"/>{glassTabs.map(({id,label,icon:Icon})=><a key={id} href={"#"+id} aria-current={currentTab===id?"page":undefined}><Icon aria-hidden="true"/><span>{label}</span></a>)}</nav>
      {notice&&<div className="toast" role="status"><FiCheck/>{notice}</div>}
      <dialog ref={appearanceRef} className="appearance-sheet native-sheet" aria-labelledby="appearance-title" onClick={e=>{if(e.target===e.currentTarget)appearanceRef.current?.close()}}><div className="sheet-inner"><span className="sheet-grabber"/><button className="sheet-close" aria-label="Close appearance settings" onClick={()=>appearanceRef.current?.close()}><FiX/></button><div className="icon-tile blue"><FiSettings/></div><h2 id="appearance-title">Appearance</h2><p>Choose how the property website looks on this device.</p><div className="appearance-options">{appearanceOptions.map(({id,name,icon:Icon})=><button key={id} type="button" aria-pressed={appearance===id} onClick={()=>selectAppearance(id)}><div className={"theme-preview "+id}><span/><span/><i/></div><Icon/><strong>{name}</strong><span className="radio-mark">{appearance===id&&<FiCheck/>}</span></button>)}</div><button className="primary-action done" onClick={()=>appearanceRef.current?.close()}>Done</button></div></dialog>
      <dialog ref={sheetRef} className="deep-action-sheet native-sheet" aria-labelledby="sheet-title" onClick={e=>{if(e.target===e.currentTarget) sheetRef.current?.close();}}>
        <div className="sheet-inner">
          <span className="sheet-grabber" aria-hidden="true"/>
          <button type="button" className="sheet-close" aria-label="Close visit options" onClick={()=>sheetRef.current?.close()}><FiX/></button>
          <div className="deep-sheet-icon"><FiCalendar/></div>
          <h2 id="sheet-title">Let’s find your space.</h2>
          <p>Choose how you’d like to connect with the property owner.</p>
          <div className="deep-sheet-options">
            <button type="button" onClick={()=>chooseSheet("Site visit")}><span className="deep-sheet-option-icon"><FiCalendar/></span><span><strong>Arrange a site visit</strong><small>Meet the owner and see the shops.</small></span><FiArrowRight/></button>
            <button type="button" onClick={()=>chooseSheet("Rental enquiry")}><span className="deep-sheet-option-icon"><FiMessageSquare/></span><span><strong>Ask about rent & availability</strong><small>Discuss space and rental terms.</small></span><FiArrowRight/></button>
            <a href={PHONE}><span className="deep-sheet-option-icon"><FiPhone/></span><span><strong>Call the owner</strong><small>+91 94316 36417</small></span><FiArrowUpRight/></a>
          </div>
          <small className="deep-sheet-note">No booking or message is sent until you confirm separately.</small>
        </div>
      </dialog>
      <dialog ref={galleryDialog} className="photo-dialog" aria-label="Property image gallery" onClick={e => {if(e.target === e.currentTarget) closeGallery();}} onKeyDown={e => {if(e.key==="ArrowLeft")changePhoto(-1); if(e.key==="ArrowRight")changePhoto(1);}}>
        <div className="dialog-top"><span>Property photographs · {activePhoto + 1} / {images.length}</span><button aria-label="Close gallery" onClick={closeGallery}><FiX /></button></div>
        <div className="dialog-image" onTouchStart={e=>touchStart.current=e.touches[0].clientX} onTouchEnd={e=>swipe(e,changePhoto)}><Image src={images[activePhoto].src} alt={images[activePhoto].alt} fill sizes="90vw" style={{objectFit:"contain"}} /></div>
        <div className="dialog-bottom"><button aria-label="Previous photo" onClick={() => changePhoto(-1)}><FiArrowLeft /></button><div aria-live="polite"><strong>{images[activePhoto].title}</strong><span>{images[activePhoto].detail}</span></div><button aria-label="Next photo" onClick={() => changePhoto(1)}><FiArrowRight /></button></div>
      </dialog>

    </div>
  );
}
