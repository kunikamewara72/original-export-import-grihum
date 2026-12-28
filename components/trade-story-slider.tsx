"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";

const scenes = [
  {
    label: "IMPORT / PRODUCT BRIEF",
    title: "Start with what is needed.",
    copy: "A clear product, quantity and destination help shape the first import conversation.",
    image: "/images/3d-agri-export.webp",
    alt: "Agricultural commodities prepared for product sourcing",
  },
  {
    label: "EXPORT / MATERIALS",
    title: "Prepare the details to travel.",
    copy: "Grade, packaging, documentation and destination requirements are reviewed before next steps are agreed.",
    image: "/images/3d-steel-export.webp",
    alt: "Steel products prepared for an export requirement",
  },
  {
    label: "GLOBAL / CONNECTIONS",
    title: "Bring both sides together.",
    copy: "Importers and exporters align the requirement and the supply conversation before shipment planning.",
    image: "/images/3d-global-logistics.webp",
    alt: "Agricultural goods, steel and a cargo ship representing global trade",
  },
];

export function TradeStorySlider() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [playing, setPlaying] = useState(true);
  const step = (amount: number) => {
    setDirection(amount);
    setIndex(current => (current + amount + scenes.length) % scenes.length);
  };

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => step(1), 5200);
    return () => window.clearInterval(timer);
  }, [playing]);

  const scene = scenes[index];
  return <section className="story-slides" aria-label="Trade story image gallery">
    <div className="story-slides-heading"><div><span className="eyebrow">A TRADE JOURNEY / 02</span><h2>Different sides.<br/><em>One moving story.</em></h2></div><p>Move through the product brief, export preparation and the connection between both sides.</p></div>
    <div className="story-slider" onKeyDown={event=>{if(event.key==="ArrowRight")step(1);if(event.key==="ArrowLeft")step(-1)}} tabIndex={0} aria-roledescription="carousel">
      <div className="story-slider-stage">
        <div className="story-slider-ghost story-slider-ghost-left" style={{backgroundImage:`linear-gradient(0deg,rgba(8,12,10,.82),transparent 75%),url(${scenes[(index+scenes.length-1)%scenes.length].image})`}} aria-hidden="true"/>
        <div className="story-slider-ghost story-slider-ghost-right" style={{backgroundImage:`linear-gradient(0deg,rgba(8,12,10,.82),transparent 75%),url(${scenes[(index+1)%scenes.length].image})`}} aria-hidden="true"/>
        <AnimatePresence mode="wait" initial={false} custom={direction}>
          <motion.article className="story-slide-card" key={scene.label} role="group" aria-roledescription="slide" aria-label={`${index+1} of ${scenes.length}: ${scene.title}`} initial={{opacity:0,x:direction>0?90:-90,rotateY:direction>0?24:-24,scale:.91}} animate={{opacity:1,x:0,rotateY:0,scale:1}} exit={{opacity:0,x:direction>0?-70:70,rotateY:direction>0?-18:18,scale:.94}} transition={{duration:.55,ease:[.22,.75,.22,1]}} style={{backgroundImage:`linear-gradient(90deg,rgba(8,12,10,.91) 0%,rgba(8,12,10,.7) 43%,rgba(8,12,10,.12) 100%),linear-gradient(0deg,rgba(8,12,10,.55),transparent 56%),url(${scene.image})`}}>
            <div className="story-slide-copy"><span className="story-slide-label">{scene.label}</span><h3>{scene.title}</h3><p>{scene.copy}</p><span className="story-slide-alt">{scene.alt}</span></div>
            <span className="story-slide-index">0{index+1}<i>/</i>0{scenes.length}</span>
          </motion.article>
        </AnimatePresence>
        <button className="story-slider-arrow story-slider-prev" type="button" aria-label="Previous trade image" onClick={()=>step(-1)}><ArrowLeft size={19}/></button>
        <button className="story-slider-arrow story-slider-next" type="button" aria-label="Next trade image" onClick={()=>step(1)}><ArrowRight size={19}/></button>
      </div>
      <div className="story-slider-controls"><div className="story-slider-dots">{scenes.map((item,i)=><button key={item.label} type="button" aria-label={`Show image ${i+1}: ${item.label.toLowerCase()}`} aria-current={index===i?"true":undefined} onClick={()=>{setDirection(i>index?1:-1);setIndex(i)}}><span/></button>)}</div><button className="story-slider-play" type="button" onClick={()=>setPlaying(value=>!value)} aria-label={playing?"Pause automatic slides":"Play automatic slides"}>{playing?<Pause size={13}/>:<Play size={13}/>}<span>{playing?"PAUSE":"PLAY"}</span></button></div>
    </div>
  </section>;
}
