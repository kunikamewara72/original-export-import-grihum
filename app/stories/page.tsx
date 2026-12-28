import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, MoveUpRight } from "lucide-react";
import { TradeStoryFilm } from "@/components/trade-story-film";
import { TradeStorySlider } from "@/components/trade-story-slider";

export const metadata: Metadata = {
  title: "Trade Stories",
  description: "An illustrative look at how an international trade enquiry can move from a product brief to considered next steps.",
};

const steps = [
  {
    number: "01",
    title: "Begin with the brief",
    text: "A buyer starts with a product need. Product, intended grade, quantity, packaging and destination give the conversation its first useful shape.",
    tag: "PRODUCT / QUANTITY / DESTINATION",
  },
  {
    number: "02",
    title: "Review the details",
    text: "Origin, documentation, market requirements and commercial details are considered against the enquiry. Nothing is assumed before it is confirmed.",
    tag: "ORIGIN / SPECIFICATION / TERMS",
  },
  {
    number: "03",
    title: "Plan what comes next",
    text: "When the information aligns, both sides can discuss practical next steps, timing and shipment planning. Every term is agreed individually.",
    tag: "ALIGN / CONFIRM / PLAN",
  },
];

export default function StoriesPage() {
  return <article className="stories-page">
    <section className="stories-intro">
      <div className="stories-intro-copy">
        <span className="eyebrow">GRIHUM / TRADE STORIES</span>
        <h1>Every trade<br/><em>starts with a story.</em></h1>
        <p>Follow both sides of a trade: an importer checks what has arrived while an exporter prepares goods for the next destination.</p>
      </div>
      <div className="stories-intro-aside"><span>01 / 03</span><p>An illustrative journey from first product brief to considered next steps.</p></div>
    </section>
    <section className="stories-film-section" aria-label="Illustrative import-export journey">
      <TradeStoryFilm/>
      <p className="stories-disclaimer">Illustrative story and animation. This is not a record of a confirmed shipment, client engagement or trade route.</p>
    </section>
    <TradeStorySlider/>
    <section className="story-narrative">
      <div className="story-narrative-heading"><span className="eyebrow">A CLEARER WAY TO CONNECT / 01</span><h2>Two sides.<br/><em>One clear exchange.</em></h2><p>The animation follows an importer receiving and checking a product brief, alongside an exporter preparing a consignment for dispatch. Between them are the details that need to be agreed before goods move.</p></div>
      <div className="story-steps">{steps.map(step=><article className="story-step" key={step.number}><span className="story-step-number">{step.number}</span><div><span className="story-step-tag">{step.tag}</span><h3>{step.title}</h3><p>{step.text}</p></div><ArrowUpRight className="story-step-arrow" size={19} aria-hidden="true"/></article>)}</div>
    </section>
    <section className="stories-cta"><span className="eyebrow">YOUR REQUIREMENT IS THE NEXT CHAPTER</span><h2>What would you<br/><em>like to source?</em></h2><Link className="button button-gold" href="/import-export/request-quotation">Start a trade enquiry <MoveUpRight size={16}/></Link><Link className="stories-products-link" href="/import-export/products">Explore product categories <ArrowUpRight size={15}/></Link></section>
  </article>;
}
