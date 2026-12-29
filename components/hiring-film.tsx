const steps = [
  { no: "01", title: "Source", detail: "Find the right people" },
  { no: "02", title: "Screen", detail: "Match skills to the brief" },
  { no: "03", title: "Meet", detail: "Make a thoughtful choice" },
  { no: "04", title: "Welcome", detail: "Prepare the first day" },
];

export function HiringFilm() {
  return <div className="hiring-animation" role="img" aria-label="Silent looping animation of a recruiter meeting a candidate, reviewing a profile and welcoming them to a new role">
    <div className="hiring-animation-top"><span><i/> GRIHUM / PEOPLE & WORK</span><span className="hiring-animation-silent">SILENT LOOP</span></div>
    <div className="hiring-animation-scene">
      <svg className="hiring-film-art" viewBox="0 0 920 430" role="presentation" aria-hidden="true">
        <defs>
          <linearGradient id="film-wall" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#eee7d9"/><stop offset="1" stopColor="#cfc5b0"/></linearGradient>
          <linearGradient id="film-window" x1="0" y1="0" x2="0.8" y2="1"><stop stopColor="#bfc9bb"/><stop offset=".56" stopColor="#e8d3a6"/><stop offset="1" stopColor="#8f9a7d"/></linearGradient>
          <linearGradient id="film-suit" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#31483a"/><stop offset="1" stopColor="#192a22"/></linearGradient>
          <linearGradient id="film-jacket" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#b68b61"/><stop offset="1" stopColor="#806246"/></linearGradient>
          <linearGradient id="film-table" x1="0" y1="0" x2="1" y2="0"><stop stopColor="#71472f"/><stop offset=".52" stopColor="#a9794f"/><stop offset="1" stopColor="#593b2b"/></linearGradient>
          <filter id="film-shadow" x="-30%" y="-30%" width="160%" height="180%"><feGaussianBlur stdDeviation="9"/></filter>
        </defs>
        <rect width="920" height="430" rx="4" fill="url(#film-wall)"/>
        <rect x="28" y="24" width="292" height="208" rx="2" fill="#d8d1c3"/>
        <rect x="39" y="35" width="270" height="186" fill="#b6ad98"/>
        <path d="M42 188c58-70 83-62 118-110 26 28 55 31 79 0 24 32 44 50 70 60v82H42z" fill="#66745e"/>
        <path d="M42 190c69-31 99-32 137-17 36-22 73-7 130 12v18H42z" fill="#8f9a7d"/>
        <rect x="635" y="30" width="251" height="208" rx="2" fill="url(#film-window)"/>
        <path d="M638 190c54-64 86-71 125-58 33-43 68-28 120 20v86H638z" fill="#697960" opacity=".85"/>
        <path d="M638 204c59-31 125-28 245-7v34H638z" fill="#9b9c7a"/>
        <path d="M760 31v207M638 132h246" stroke="#efe8d8" strokeWidth="11"/>
        <rect x="650" y="47" width="97" height="73" fill="#d4d1b9" opacity=".25"/>
        <ellipse cx="461" cy="367" rx="365" ry="32" fill="#2b231b" opacity=".22" filter="url(#film-shadow)"/>
        <path d="M109 299h698l-33 28H140z" fill="url(#film-table)"/>
        <path d="M143 324h628v92H143z" fill="#714b35"/>
        <path d="M153 337h606" stroke="#bd8f64" strokeOpacity=".45"/>
        <path d="M161 416v14m590-14v14" stroke="#362820" strokeWidth="13" strokeLinecap="round"/>
        <g className="film-plant" transform="translate(830 169)">
          <path d="M-4 84h42l-6 23H1z" fill="#994e32"/><path d="M15 83V27m0 36C1 45-14 40-27 45-19 61-4 68 15 64m0-16c7-24 22-32 39-29-3 20-16 32-39 37m-1-29C-1 12-2-1 8-14c14 11 16 27 6 45m2 3c12-20 28-23 42-16-10 15-24 20-42 18" fill="none" stroke="#586b4d" strokeWidth="6" strokeLinecap="round"/>
        </g>
        <g className="film-recruiter">
          <path d="M223 292c8-65 54-102 114-100 61 1 102 42 111 107l-12 38H230z" fill="url(#film-suit)"/>
          <path d="M300 195l37 38 38-39 26 20-25 81H291l-20-80z" fill="#eee5d7"/>
          <path d="M315 225l23 38 22-39-14-15h-17z" fill="#b37743"/>
          <path d="M300 188c-2-54 16-81 52-80 38 1 53 31 45 75-5 31-21 51-49 51-27 0-44-17-48-46z" fill="#bd8059"/>
          <path d="M298 160c-9-42 7-72 42-78 40-7 67 18 62 67-19-9-33-23-44-43-12 21-30 38-60 54z" fill="#302521"/>
          <path d="M303 168c-13-12-17 10-8 20 4 4 8 5 11 4m89-23c12-10 16 10 7 20-4 4-8 5-11 4" fill="#bd8059"/>
          <path d="M323 172c5-4 10-4 15 0m27 0c5-4 10-4 15 0" stroke="#39251f" strokeWidth="4" strokeLinecap="round"/>
          <path d="M340 189c7 5 15 5 22-1" fill="none" stroke="#7a4438" strokeWidth="3" strokeLinecap="round"/>
          <g className="film-recruiter-arm"><path d="M247 260c-30 10-41 37-27 53l90 30 17-22-65-39 61-1 10-25z" fill="url(#film-suit)"/><path d="M301 312l31 11c13 5 21 0 23-8 1-7-5-12-14-15l-32-10z" fill="#bd8059"/></g>
          <path d="M230 288c-20 29-6 52 22 56l49 12 10-25-42-20 29-13" fill="none" stroke="#203428" strokeWidth="20" strokeLinecap="round"/>
        </g>
        <g className="film-candidate">
          <path d="M550 299c8-68 48-102 110-101 66 1 107 44 116 108l-12 34H561z" fill="url(#film-jacket)"/>
          <path d="M631 199l31 41 35-41 25 16-22 77h-76l-20-76z" fill="#f0e7d7"/>
          <path d="M650 240l12 31 13-31-12-13z" fill="#a46d42"/>
          <path d="M622 187c-4-57 16-83 51-84 39-1 59 31 50 79-6 31-22 51-52 50-28-1-45-18-49-45z" fill="#9d674e"/>
          <path d="M621 163c-7-40 10-67 44-72 41-6 65 21 58 65-17-10-31-21-41-42-13 20-32 37-61 49z" fill="#2a211f"/>
          <path d="M629 175c-13-10-17 9-8 19 4 4 8 5 11 4m86-21c11-9 16 9 7 18-4 4-8 5-11 4" fill="#9d674e"/>
          <path d="M649 174c5-3 10-3 15 1m26 0c5-4 10-3 15 1" stroke="#35251f" strokeWidth="4" strokeLinecap="round"/>
          <path d="M662 193c7 5 15 5 22-1" fill="none" stroke="#704339" strokeWidth="3" strokeLinecap="round"/>
          <g className="film-candidate-arm"><path d="M697 264c23 12 37 31 26 47l-47 32-17-20 35-29-53-2-5-27z" fill="url(#film-jacket)"/><path d="M690 304l-25 18c-9 7-12 14-8 20 5 7 14 6 22 0l26-17z" fill="#9d674e"/></g>
          <path d="M751 288c17 30 5 52-24 56l-45 12-10-25 39-21-26-12" fill="none" stroke="#9a704d" strokeWidth="20" strokeLinecap="round"/>
        </g>
        <g className="film-resume">
          <rect x="428" y="260" width="98" height="73" rx="4" fill="#f6f1e6" stroke="#bd9c68" strokeWidth="2"/>
          <path d="M441 276h35m-35 11h68m-68 10h62m-62 10h45" stroke="#9a927f" strokeWidth="3" strokeLinecap="round"/>
          <rect x="487" y="271" width="24" height="23" rx="2" fill="#c6a877"/>
          <path d="M493 287l5-6 4 3 5-7" fill="none" stroke="#31483a" strokeWidth="2"/>
        </g>
        <g className="film-success-stamp">
          <circle cx="474" cy="201" r="34" fill="#304939" stroke="#d4b982" strokeWidth="3"/>
          <path d="M457 201l12 12 23-25" fill="none" stroke="#f5ecdb" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/>
        </g>
        <path d="M339 288h242" stroke="#ddd0b8" strokeWidth="2" opacity=".65"/>
      </svg>
      <div className="hiring-film-stage-labels" aria-hidden="true">
        {steps.map((step, index) => <div className={`hiring-film-caption hiring-film-caption-${index + 1}`} key={step.no}><span>{step.no} / {step.title.toUpperCase()}</span><strong>{step.detail}</strong></div>)}
      </div>
      <span className="hiring-film-tag hiring-film-tag-left">CLEAR BRIEF</span>
      <span className="hiring-film-tag hiring-film-tag-right">GOOD PEOPLE, WELL MATCHED</span>
    </div>
    <div className="hiring-film-timeline" aria-hidden="true">{steps.map((step, index) => <div className={`hiring-film-timeline-step hiring-film-timeline-${index + 1}`} key={step.no}><i/><span>{step.title}</span></div>)}</div>
    <div className="hiring-film-progress" aria-hidden="true"><span/></div>
  </div>;
}
