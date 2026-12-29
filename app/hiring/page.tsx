import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { HiringFilm } from "@/components/hiring-film";

export const metadata: Metadata = {
  title: "Global Hiring & Workforce Support",
  description: "Candidate sourcing, screening, hiring coordination, onboarding and payroll operations for teams working across markets.",
};

const services = [
  { no: "01", title: "Candidate sourcing", text: "Build a focused talent pipeline through role intake, market mapping, outreach and shortlist coordination." },
  { no: "02", title: "Screening & assessment", text: "Review experience against the brief, coordinate structured first-round conversations and present clear candidate profiles." },
  { no: "03", title: "Hiring coordination", text: "Keep interviews, feedback, references and offer steps moving with clear communication for candidates and hiring teams." },
  { no: "04", title: "Onboarding support", text: "Organise joining steps, document collection, induction coordination and a well-prepared first day." },
  { no: "05", title: "Payroll operations", text: "Coordinate payroll inputs, attendance and approved changes, prepare pay-run information and support timely payroll processing." },
  { no: "06", title: "People operations", text: "Support employee records, routine queries, reporting and consistent workforce administration as teams grow." },
];

const steps = [
  { no: "01", title: "Understand the role", text: "We align on responsibilities, must-have skills, location, working model and the hiring timeline." },
  { no: "02", title: "Source and screen", text: "We build a relevant pipeline, assess fit against the brief and share concise, useful candidate notes." },
  { no: "03", title: "Coordinate and onboard", text: "We help keep interviews, decisions, joining requirements and the handover organised." },
  { no: "04", title: "Support the team", text: "For ongoing people operations, we coordinate agreed records, payroll inputs and recurring workflows." },
];

const hiringSupport = [
  { no: "01", title: "For employers", text: "Share the role, required skills, location, working model, number of hires and target dates. We can shape a search and coordination plan around that brief." },
  { no: "02", title: "For candidates", text: "Send a short introduction, the kind of role you are seeking, your location and a CV or profile link. We will review it against relevant requirements when available." },
  { no: "03", title: "For payroll support", text: "We agree the pay cycle, cut-off dates, approved inputs, attendance or leave data, change approvals and the hand-off needed for each run." },
];

const hiringChecklist = [
  "Role profile, responsibilities and essential skills",
  "Work location, time zone and remote or on-site expectations",
  "Target headcount and preferred hiring timeline",
  "Interview stages, decision owners and feedback expectations",
  "For payroll coordination: pay schedule, cut-off and authorised inputs",
];

export default function HiringPage() {
  const subject = encodeURIComponent("Hiring and workforce support enquiry — Grihum Earthy Studio");
  const candidateSubject = encodeURIComponent("Candidate profile — Grihum Earthy Studio");
  return <article className="studio-page hiring-page">
    <section className="studio-hero hiring-hero">
      <div className="studio-hero-copy">
        <div className="breadcrumbs"><Link href="/">Home</Link><span>/</span><span>Hiring</span></div>
        <span className="eyebrow">TALENT / PEOPLE OPERATIONS / PAYROLL</span>
        <h1>The right people.<br/><em>Ready to grow.</em></h1>
        <p>Practical hiring and workforce support for teams working across markets. From finding and screening candidates to onboarding and payroll coordination, we help keep the people process moving.</p>
        <a className="button button-gold" href={`mailto:info@grihumearthystudio.com?subject=${subject}`}>Discuss your hiring needs <ArrowUpRight size={16}/></a>
      </div>
      <HiringFilm />
      <span className="studio-side-label">HIRING / PEOPLE OPERATIONS</span>
    </section>
    <section className="hiring-intro"><span className="eyebrow">A connected people function / 01</span><h2>From first conversation<br/><em>to the everyday details.</em></h2><p>Hiring well takes more than finding a resume. Teams need a clear process, timely communication and dependable people operations after someone joins. We support agreed workflows from candidate search through payroll coordination, with the scope shaped around each market and organisation.</p></section>
    <section className="hiring-values section-pad"><div className="section-heading"><div><span className="eyebrow">Hiring & workforce services / 02</span><h2>People support<br/><em>that keeps pace.</em></h2></div><p>Choose focused help for one hiring cycle or coordinate ongoing people operations around your team's needs.</p></div><div className="hiring-quality-grid hiring-service-grid">{services.map((item)=><article className="hiring-quality" key={item.no}><span>{item.no} / SERVICE</span><h3>{item.title}</h3><p>{item.text}</p></article>)}</div></section>
    <section className="hiring-areas hiring-process"><span className="eyebrow">A clear working rhythm / 03</span><div className="hiring-process-grid">{steps.map((step)=><div key={step.no}><span>{step.no}</span><h3>{step.title}</h3><p>{step.text}</p></div>)}</div><p className="hiring-scope-note">Payroll and employment workflows are scoped with the organisation for each location. Statutory requirements and specialist matters are confirmed with the appropriate local professionals.</p></section>
    <section className="hiring-detail section-pad"><div className="section-heading"><div><span className="eyebrow">Support shaped around your team / 04</span><h2>One clear brief.<br/><em>Better follow-through.</em></h2></div><p>Support can focus on a single vacancy, a hiring campaign or agreed recurring workforce administration. The hand-offs and responsibilities are set out before work starts.</p></div><div className="hiring-support-grid">{hiringSupport.map((item)=><article key={item.no}><span>{item.no} / WHO WE SUPPORT</span><h3>{item.title}</h3><p>{item.text}</p></article>)}</div></section>
    <section className="hiring-checklist"><div><span className="eyebrow">A useful starting point / 05</span><h2>What to include<br/><em>in your enquiry.</em></h2><p>A few practical details help us understand the requirement and respond with a relevant next step.</p></div><ul>{hiringChecklist.map((item)=><li key={item}>{item}</li>)}</ul></section>
    <section className="hiring-guardrails"><span className="eyebrow">Careful, location-aware coordination / 06</span><div><article><h3>Candidate privacy</h3><p>Candidate information is shared for the hiring purpose and handled through the agreed process. Please do not email identity, banking or other sensitive documents in an initial enquiry.</p></article><article><h3>Payroll & employment scope</h3><p>Payroll inputs and administrative coordination can be supported as agreed. Employer-of-record, tax, legal advice, statutory filings and local employment decisions require the relevant authorised local provider.</p></article><article><h3>Hiring outcomes</h3><p>Search timelines and candidate availability depend on the brief and market. Shortlists, offers and placements are not guaranteed; progress and responsibilities are agreed transparently.</p></article></div></section>
    <section className="interior-bottom-cta"><span className="eyebrow">Building a team or exploring your next role?</span><h2>Let’s make the<br/><em>next step clear.</em></h2><div className="hiring-cta-actions"><a className="button button-gold" href={`mailto:info@grihumearthystudio.com?subject=${subject}`}>Talk about hiring <ArrowUpRight size={16}/></a><a className="button button-ghost" href={`mailto:info@grihumearthystudio.com?subject=${candidateSubject}`}>Share your profile <ArrowUpRight size={16}/></a></div><p className="hiring-contact-note">Email info@grihumearthystudio.com with your location, hiring requirement or candidate profile.</p></section>
  </article>;
}
