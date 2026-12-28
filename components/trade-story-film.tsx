export function TradeStoryFilm() {
  return <div className="story-film" role="img" aria-label="A silent animated illustration of a trade requirement moving from product sourcing to a cargo ship and a destination port">
    <svg className="story-film-art" viewBox="0 0 1440 660" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="story-sky" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#0c120f"/><stop offset=".52" stopColor="#17221c"/><stop offset="1" stopColor="#080d0b"/></linearGradient>
        <linearGradient id="story-water" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#18271f"/><stop offset="1" stopColor="#080d0b"/></linearGradient>
        <linearGradient id="story-hull" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#4b554b"/><stop offset="1" stopColor="#171d19"/></linearGradient>
        <radialGradient id="story-halo"><stop stopColor="#c6a877" stopOpacity=".24"/><stop offset="1" stopColor="#c6a877" stopOpacity="0"/></radialGradient>
        <pattern id="story-grid" width="54" height="54" patternUnits="userSpaceOnUse"><path d="M54 0H0V54" fill="none" stroke="#d9d4c4" strokeOpacity=".045"/></pattern>
      </defs>
      <rect width="1440" height="660" fill="url(#story-sky)"/><rect width="1440" height="520" fill="url(#story-grid)"/>
      <circle cx="1090" cy="245" r="330" fill="url(#story-halo)"/>
      <g className="story-stars" fill="#d7c295"><circle cx="220" cy="104" r="2"/><circle cx="582" cy="132" r="2"/><circle cx="992" cy="84" r="2"/><circle cx="1276" cy="185" r="2"/></g>
      <path d="M0 492 Q230 477 450 496T900 492T1440 490V660H0Z" fill="url(#story-water)"/>
      <g className="story-origin">
        <path d="M86 421V300l113-64 119 64v121" fill="#1a211c" stroke="#a99a76" strokeOpacity=".55" strokeWidth="2"/>
        <path d="M69 301 199 224l135 77" fill="none" stroke="#c6a877" strokeOpacity=".75" strokeWidth="3"/>
        <path d="M118 324h58v97h-58zM197 324h74v97h-74z" fill="#30382f" stroke="#b9a77a" strokeOpacity=".45"/>
        <path d="M129 338h35M207 338h52M207 351h52M207 364h52" stroke="#ddc99c" strokeOpacity=".3"/>
        <rect x="101" y="438" width="86" height="42" fill="#8a7350"/><rect x="193" y="430" width="91" height="50" fill="#515b4d"/><rect x="289" y="442" width="79" height="38" fill="#81704f"/>
        <path d="M101 451h86M193 443h91M289 455h79" stroke="#dfc89f" strokeOpacity=".35"/>
        <text x="90" y="520" fill="#ded6c3" fontSize="13" letterSpacing="3">PRODUCT BRIEF</text>
      </g>
      <g className="story-importer">
        <circle cx="392" cy="360" r="13" fill="#cbb58b"/>
        <path d="M382 357q10-17 21-1l-2-9h-17z" fill="#30382f"/>
        <path d="M379 378q13-9 27 0l9 47h-44z" fill="#87917c" stroke="#d0c092" strokeOpacity=".6"/>
        <path d="m382 387-21 22 18 12M402 388l18 17" fill="none" stroke="#cbb58b" strokeWidth="7" strokeLinecap="round"/>
        <path d="m384 425-5 39m22-39 8 39" fill="none" stroke="#596153" strokeWidth="9" strokeLinecap="round"/>
        <rect x="414" y="398" width="39" height="31" fill="#aa8b5c" stroke="#e2cf9e" strokeOpacity=".7"/>
        <path d="M414 409h39m-20-11v31" stroke="#3a3326" strokeOpacity=".55" strokeWidth="2"/>
        <text x="330" y="514" fill="#ded6c3" fontSize="12" letterSpacing="2">IMPORTER / RECEIVING</text>
      </g>
      <path className="story-route-base" d="M350 386C470 326 548 352 638 386S815 443 922 352 1113 277 1280 322" fill="none" stroke="#d8c79f" strokeOpacity=".22" strokeWidth="2" strokeDasharray="4 13"/>
      <path className="story-route-flow" d="M350 386C470 326 548 352 638 386S815 443 922 352 1113 277 1280 322" fill="none" stroke="#d8c79f" strokeWidth="2" strokeDasharray="1 19" strokeLinecap="round"/>
      <g className="story-vessel">
        <path d="M470 424h420l-57 67H530l-60-67Z" fill="url(#story-hull)" stroke="#c6a877" strokeOpacity=".68" strokeWidth="2"/>
        <path d="M502 412h108v-72H502z" fill="#856f4a"/><path d="M615 412h104v-92H615z" fill="#555f50"/><path d="M724 412h104v-75H724z" fill="#95805a"/>
        <path d="M502 357h108M502 378h108M615 342h104M615 365h104M724 357h104M724 382h104" stroke="#141a16" strokeOpacity=".55" strokeWidth="5"/>
        <path d="M820 415V310h26v105M846 316h76v9h-76M913 325v80" fill="none" stroke="#c9b485" strokeOpacity=".72" strokeWidth="5"/>
        <path d="M555 492h251" stroke="#e2cf9e" strokeOpacity=".45"/>
        <circle className="story-beacon" cx="834" cy="280" r="5" fill="#dfc89f"/>
      </g>
      <g className="story-destination" fill="none" stroke="#bdaa7c" strokeOpacity=".6" strokeWidth="3">
        <path d="M1085 430V165h20v265M1095 177h212M1095 190l-68 235M1306 177v253M1086 208h-98v12h98M989 220v168"/>
        <path d="M1120 430v-93h89v93M1218 430V300h87v130" fill="#252d26"/>
        <path d="M1120 362h89M1120 389h89M1218 330h87M1218 365h87M1218 400h87" stroke="#dfc89f" strokeOpacity=".22"/>
      </g>
      <g className="story-exporter">
        <circle cx="1332" cy="359" r="12" fill="#d1ba8b"/>
        <path d="M1321 357q10-16 22-2l-1-8h-17z" fill="#30382f"/>
        <path d="M1320 377q13-9 26 0l8 46h-42z" fill="#ad8d5c" stroke="#dfc89f" strokeOpacity=".75"/>
        <path d="m1323 386-21-21m39 21 16-26" fill="none" stroke="#d1ba8b" strokeWidth="7" strokeLinecap="round"/>
        <path d="m1322 422-8 41m22-41 8 41" fill="none" stroke="#6a705f" strokeWidth="9" strokeLinecap="round"/>
        <text x="1197" y="514" fill="#ded6c3" fontSize="12" letterSpacing="2">EXPORTER / DISPATCH</text>
      </g>
      <g className="story-reflection" stroke="#d5bd8d" strokeOpacity=".28"><path d="M480 530h340M605 551h260M980 524h180M1070 548h245"/><path d="M1130 570h185M520 577h210"/></g>
      <text x="1120" y="468" fill="#ded6c3" fontSize="13" letterSpacing="3">DESTINATION</text>
    </svg>
    <div className="story-film-caption"><span>AN ILLUSTRATIVE TRADE JOURNEY</span><span>PRODUCT / REVIEW / MOVEMENT</span></div>
    <span className="story-film-index" aria-hidden="true">01 — 03</span>
  </div>;
}
