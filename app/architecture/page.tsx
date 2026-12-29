import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, MoveUpRight } from "lucide-react";
import { StudioGallery } from "@/components/studio-gallery";

export const metadata: Metadata = {
  title: "Architecture & Earthy Design",
  description: "Nature-led architecture, climate-responsive planning, natural materials and earthy interiors by Grihum Earthy Studio.",
};

const services = [
  { no: "01", title: "Nature-led concepts", text: "Home and retreat concepts shaped around the site, landscape, views, shade and the daily rituals of the people who use them." },
  { no: "02", title: "Climate-responsive planning", text: "Orientation, daylight, cross-ventilation, courtyards and shaded transitions considered early in the design process." },
  { no: "03", title: "Natural materials", text: "Earth, stone, timber, lime and other suitable local materials considered for warmth, character, comfort and long-term use." },
  { no: "04", title: "Earthy interiors & landscape", text: "Interior palettes, planting and indoor-outdoor connections that make the architecture feel rooted in its surroundings." },
];

const projectFlow = [
  { no: "01", title: "Discovery & brief", text: "We clarify how the space will be used, who it is for, the project stage, priorities, budget direction and preferred timeline." },
  { no: "02", title: "Site & climate reading", text: "We review the site information you share, including orientation, access, views, privacy, sun, wind and existing landscape." },
  { no: "03", title: "Concept & spatial direction", text: "We develop an early design direction for layout, indoor-outdoor flow, daylight, ventilation and the character of the spaces." },
  { no: "04", title: "Materials & refinement", text: "We refine the selected direction through material and finish recommendations, review conversations and agreed next steps." },
];

const designOutputs = [
  "Initial design direction and space-planning ideas",
  "Concept layouts or sketches, where included in the agreed scope",
  "Natural material, colour and finish references",
  "Mood boards or concept visualisations, where appropriate",
  "Recommendations for landscape and indoor-outdoor connections",
  "A clear next-step and consultant coordination brief, if needed",
];

export default function ArchitecturePage() {
  return <article className="studio-page architecture-page">
    <section className="studio-hero architecture-hero">
      <div className="studio-hero-copy">
        <div className="breadcrumbs"><Link href="/">Home</Link><span>/</span><span>Architecture</span></div>
        <span className="eyebrow">GRIHUM / EARTHY STUDIO</span>
        <h1>Architecture<br/><em>close to nature.</em></h1>
        <p>We design earthy spaces that work with their setting. Natural materials, daylight, fresh air and a close relationship with the landscape guide the way from the first concept onward.</p>
        <Link className="button button-gold" href="/contact">Discuss a project <ArrowUpRight size={16}/></Link>
      </div>
      <div className="architecture-visual" role="img" aria-label="Conceptual natural architecture study showing an earthy home, landscape and sun">
        <div className="architecture-visual-sun"/><div className="architecture-visual-ground"/>
        <div className="architecture-building"><span/><i/><b/></div>
        <div className="architecture-visual-caption"><span>PLACE / MATERIAL / LIGHT</span><span>DESIGN STUDY — 01</span></div>
      </div>
      <span className="studio-side-label">ARCHITECTURE / EARTHY DESIGN</span>
    </section>
    <StudioGallery kind="architecture" />
    <section className="architecture-intro">
      <div className="architecture-intro-mark">G<span>·</span>E</div>
      <div><span className="eyebrow">Nature-led architecture / 01</span><h2>Let the setting<br/><em>shape the space.</em></h2></div>
      <p>Every site has its own light, wind, views and material character. We study those cues first, then develop spaces that feel calm, practical and connected to the land around them.</p>
    </section>
    <section className="architecture-services section-pad" id="services">
      <div className="section-heading"><div><span className="eyebrow">Designing with nature / 02</span><h2>Spaces shaped<br/><em>by their setting.</em></h2></div><p>Bring a site, a sketch or an early idea. We can explore a design direction around your needs, local climate and the character of the place.</p></div>
      <div className="architecture-service-grid">{services.map((service)=><article className="architecture-service" key={service.no}><span>{service.no} / STUDIO</span><h3>{service.title}</h3><p>{service.text}</p><MoveUpRight size={18}/></article>)}</div>
    </section>
    <section className="architecture-principles"><span className="eyebrow">Natural design principles / 03</span><div className="architecture-principle-list"><div><span>01</span><h3>Work with the climate.</h3><p>Use orientation, shade, daylight and natural airflow to make comfort part of the architecture.</p></div><div><span>02</span><h3>Let materials feel honest.</h3><p>Bring texture and warmth through natural finishes selected for the site, use and maintenance needs.</p></div><div><span>03</span><h3>Bring indoors and outdoors closer.</h3><p>Courtyards, verandas, views and planting can help connect daily life to the landscape.</p></div></div></section>
    <section className="architecture-detail section-pad">
      <div className="section-heading"><div><span className="eyebrow">From brief to design direction / 04</span><h2>A thoughtful path<br/><em>from idea to place.</em></h2></div><p>We agree the project scope first, then work through the decisions in a useful order. Each stage can be tailored to a new build, renovation, retreat or interior-led project.</p></div>
      <div className="architecture-flow">{projectFlow.map((item)=><article key={item.no}><span>{item.no} / PROJECT FLOW</span><h3>{item.title}</h3><p>{item.text}</p></article>)}</div>
    </section>
    <section className="architecture-brief"><div><span className="eyebrow">What the design scope may include / 05</span><h2>Clear direction.<br/><em>Useful next steps.</em></h2><p>Outputs depend on the project and the written scope we agree together. We will confirm what is included before work begins.</p></div><ul>{designOutputs.map((item)=><li key={item}>{item}</li>)}</ul></section>
    <section className="architecture-enquiry"><span className="eyebrow">To start a project conversation</span><h2>Share a little<br/><em>about the place.</em></h2><p>Helpful details: project location, plot or room size, intended use, current stage, your priorities and the timing you have in mind. A site plan or reference images are welcome if available.</p><Link className="button button-gold" href="/contact">Send project details <ArrowUpRight size={16}/></Link><small>Technical engineering, permits, construction and specialist consultant services are confirmed separately for each project.</small></section>
    <section className="interior-bottom-cta"><span className="eyebrow">Have a place in mind?</span><h2>Let’s start with<br/><em>your idea.</em></h2><Link className="button button-gold" href="/contact">Start a project conversation <ArrowUpRight size={16}/></Link></section>
  </article>;
}
