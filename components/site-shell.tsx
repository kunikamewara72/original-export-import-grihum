"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X, MoveUpRight, Sun, Moon } from "lucide-react";
import { navGroups } from "@/lib/site-data";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const pathname = usePathname();
  useEffect(() => {
    const update = () => {
      const isScrolled = window.scrollY > 16;
      setScrolled(isScrolled);
      document.documentElement.dataset.scrolled = String(isScrolled);
    };
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === "Escape") { setOpen(false); setActive(null); } };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("keydown", closeOnEscape);
    return () => { window.removeEventListener("scroll", update); window.removeEventListener("keydown", closeOnEscape); };
  }, []);
  useEffect(() => { setOpen(false); setActive(null); }, [pathname]);
  const isCurrent = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  return <header className={scrolled ? "site-header is-scrolled" : "site-header"}><Link href="/" className="brand" aria-label="Grihum Earthy Studio home"><img className="brand-emblem" src="/grihum-emblem.png" alt="" /><span>GRIHUM<small>EARTHY STUDIO</small></span></Link><button className="menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} aria-controls="primary-navigation">{open ? <X/> : <Menu/>}</button><nav id="primary-navigation" aria-label="Main navigation" className={open ? "main-nav is-open" : "main-nav"}><Link href="/" aria-current={pathname === "/" ? "page" : undefined} onClick={() => setOpen(false)}>Home</Link><Link href="/about" aria-current={isCurrent("/about") ? "page" : undefined} onClick={() => setOpen(false)}>About</Link>{navGroups.map(g=><div className="nav-group" key={g.title} onMouseEnter={()=>setActive(g.title)} onMouseLeave={()=>setActive(null)}><Link href={g.href} aria-current={isCurrent(g.href) ? "page" : undefined} onFocus={()=>setActive(g.title)} onClick={()=>setOpen(false)}>Import & Export</Link>{active===g.title&&<div className="mega-menu"><div className="mega-kicker">GRIHUM / INTERNATIONAL TRADE</div>{g.links.map(([name,href])=><Link href={href} key={href} aria-current={pathname === href ? "page" : undefined} onClick={()=>{setActive(null);setOpen(false)}}>{name}<ArrowUpRight size={14}/></Link>)}</div>}</div>)}<Link href="/architecture" aria-current={isCurrent("/architecture") ? "page" : undefined} onClick={() => setOpen(false)}>Architecture</Link><Link href="/hiring" aria-current={isCurrent("/hiring") ? "page" : undefined} onClick={() => setOpen(false)}>Hiring</Link><Link href="/stories" aria-current={isCurrent("/stories") ? "page" : undefined} onClick={() => setOpen(false)}>Stories</Link><Link className="nav-contact" href="/contact" aria-current={isCurrent("/contact") ? "page" : undefined} onClick={() => setOpen(false)}>Request a quote <ArrowUpRight size={15}/></Link></nav></header>;
}

export function Footer() { return <footer className="footer"><div className="footer-top"><div><Link href="/" className="brand footer-brand"><img className="brand-emblem" src="/grihum-emblem.png" alt="" /><span>GRIHUM<small>EARTHY STUDIO</small></span></Link><p>Connecting Global Markets.<br/>Creating Global Opportunities.</p></div><div className="footer-col"><span>Trade with us</span><Link href="/import-export">Import & export</Link><Link href="/import-export/products">Product categories</Link><Link href="/import-export/industries">Industries</Link><Link href="/import-export/global-network">Global network</Link></div><div className="footer-col"><span>Explore</span><Link href="/about">About Grihum</Link><Link href="/architecture">Architecture</Link><Link href="/hiring">Hiring</Link><Link href="/stories">Trade stories</Link></div><div className="footer-col"><span>Get in touch</span><Link href="/import-export/request-quotation">Request a quote <MoveUpRight size={14}/></Link><Link href="/contact">Contact</Link><a href="tel:+918740072737">+91 87400 72737</a><a href="mailto:info@grihumearthystudio.com">info@grihumearthystudio.com</a><span className="footer-note">Udaipur, Rajasthan, India</span></div></div><div className="footer-bottom"><span>Â© {new Date().getFullYear()} Grihum Earthy Studio</span><span>Global import Â· export Â· sourcing</span><span><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link></span></div></footer> }

export function ThemeToggle(){const[light,setLight]=useState(false);useEffect(()=>{setLight(document.documentElement.dataset.theme==="light")},[]);function toggle(){const next=!light;setLight(next);document.documentElement.dataset.theme=next?"light":"dark";try{window.localStorage.setItem("grihum-theme",next?"light":"dark")}catch{}}return <button className="theme-toggle" type="button" aria-label={light?"Switch to dark mode":"Switch to light mode"} aria-pressed={light} title={light?"Switch to dark mode":"Switch to light mode"} onClick={toggle}>{light?<Moon size={17}/>:<Sun size={17}/>}<span>{light?"Dark":"Light"}</span></button>}

export function WhatsApp() { const number=process.env.NEXT_PUBLIC_WHATSAPP_NUMBER||"918740072737";const message="Hello Grihum Earthy Studio, I would like to make an import/export enquiry. Product: [add product]. Quantity: [add quantity]. Destination: [add country]. Please share the next steps.";return <a className="whatsapp" href={`https://wa.me/${number}?text=${encodeURIComponent(message)}`} target="_blank" rel="noreferrer" aria-label="Start a Grihum Earthy Studio enquiry on WhatsApp with a prepared message"><svg className="whatsapp-logo" viewBox="0 0 32 32" aria-hidden="true"><path d="M16.02 3.1a12.64 12.64 0 0 0-10.9 19.04L3.4 28.8l6.82-1.78A12.63 12.63 0 1 0 16.02 3.1Z" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinejoin="round"/><path d="M12.02 9.55c-.43-.94-.88-.96-1.29-.98h-1.1c-.38 0-1 .14-1.52.71-.52.57-1.99 1.94-1.99 4.74 0 2.8 2.04 5.5 2.32 5.88.29.38 3.94 6.3 9.73 8.58 4.81 1.89 5.79 1.51 6.83 1.42 1.05-.1 3.37-1.38 3.85-2.7.48-1.33.48-2.47.33-2.71-.14-.24-.52-.38-1.09-.67-.57-.28-3.37-1.66-3.9-1.85-.52-.19-.9-.29-1.28.29-.38.57-1.48 1.85-1.81 2.23-.33.38-.67.43-1.24.14-.57-.28-2.4-.88-4.58-2.8-1.69-1.5-2.82-3.36-3.16-3.93-.33-.57-.03-.88.25-1.16.25-.25.57-.67.85-1 .29-.33.38-.57.57-.95.19-.38.1-.71-.05-1-.14-.28-1.26-3.1-1.76-4.24Z" fill="currentColor" transform="translate(3.5 1.8) scale(.78)"/></svg><span className="whatsapp-label">WhatsApp enquiry</span></a> }
