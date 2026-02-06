import { useState, useEffect, useRef } from 'react'

// Reveal on scroll hook
const useReveal = () => {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible')
        }
      })
    }, { threshold: 0.1 })
    
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])
}

// SVG Components
const MonaLisaSVG = ({ id = '' }) => (
  <svg viewBox="0 0 200 290" className="svg-frame">
    <defs>
      <linearGradient id={`${id}ml-sky`} x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stopColor="#5a7a6a"/><stop offset="100%" stopColor="#3a5a4a"/></linearGradient>
      <radialGradient id={`${id}ml-face`} cx="50%" cy="40%" r="50%"><stop offset="0%" stopColor="#e8d4b8"/><stop offset="60%" stopColor="#d4c0a0"/><stop offset="100%" stopColor="#b8a080"/></radialGradient>
      <linearGradient id={`${id}ml-hair`} x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stopColor="#2a2018"/><stop offset="100%" stopColor="#1a1008"/></linearGradient>
      <linearGradient id={`${id}ml-dress`} x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stopColor="#4a4030"/><stop offset="100%" stopColor="#2a2010"/></linearGradient>
    </defs>
    <rect width="200" height="290" fill={`url(#${id}ml-sky)`}/>
    <path d="M0 120 Q50 100 100 115 Q150 95 200 110 L200 180 Q100 165 0 170 Z" fill="#5a6a4a" opacity="0.7"/>
    <path d="M0 160 Q100 145 200 150 L200 290 L0 290 Z" fill="#4a5a3a" opacity="0.5"/>
    <ellipse cx="100" cy="260" rx="70" ry="50" fill={`url(#${id}ml-dress)`}/>
    <path d="M50 200 Q60 230 70 290 L130 290 Q140 230 150 200 Q100 205 50 200" fill={`url(#${id}ml-dress)`}/>
    <ellipse cx="90" cy="218" rx="17" ry="11" fill="#d4c0a0"/>
    <path d="M85 145 Q90 160 88 175 L112 175 Q110 160 115 145" fill={`url(#${id}ml-face)`}/>
    <ellipse cx="100" cy="90" rx="45" ry="55" fill={`url(#${id}ml-hair)`}/>
    <ellipse cx="100" cy="95" rx="32" ry="42" fill={`url(#${id}ml-face)`}/>
    <ellipse cx="88" cy="88" rx="7" ry="4" fill="#f5efe5"/><circle cx="88" cy="88" r="3" fill="#3a3020"/><circle cx="89" cy="87" r="1" fill="#fff"/>
    <ellipse cx="112" cy="88" rx="7" ry="4" fill="#f5efe5"/><circle cx="112" cy="88" r="3" fill="#3a3020"/><circle cx="113" cy="87" r="1" fill="#fff"/>
    <path d="M80 82 Q88 79 96 82" stroke="#5a4a30" strokeWidth="1" fill="none"/>
    <path d="M104 82 Q112 79 120 82" stroke="#5a4a30" strokeWidth="1" fill="none"/>
    <path d="M100 92 L100 105" stroke="#c0a888" strokeWidth="1.5" fill="none"/>
    <path d="M90 118 Q100 123 110 118" stroke="#a08060" strokeWidth="2" fill="none"/>
  </svg>
)

const StarryNightSVG = ({ id = '' }) => (
  <svg viewBox="0 0 320 240" className="svg-frame">
    <defs>
      <linearGradient id={`${id}sn-sky`} x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stopColor="#1a3050"/><stop offset="50%" stopColor="#2a4a70"/><stop offset="100%" stopColor="#1a4a5a"/></linearGradient>
      <radialGradient id={`${id}sn-glow`} cx="50%" cy="50%" r="50%"><stop offset="0%" stopColor="#fffde0"/><stop offset="40%" stopColor="#ffd700"/><stop offset="100%" stopColor="#ffa500" stopOpacity="0"/></radialGradient>
    </defs>
    <rect width="320" height="240" fill={`url(#${id}sn-sky)`}/>
    <g stroke="#4a7a9a" strokeWidth="4" fill="none" opacity="0.6">
      <path d="M80 60 Q120 40 140 60 Q160 80 140 100 Q120 120 80 100 Q40 80 80 60"/>
      <path d="M160 80 Q200 60 220 80 Q240 100 220 120 Q200 140 160 120 Q120 100 160 80"/>
    </g>
    <circle cx="270" cy="55" r="22" fill="#ffffc8"/>
    <circle cx="90" cy="45" r="12" fill={`url(#${id}sn-glow)`}/><circle cx="90" cy="45" r="6" fill="#fff8d0"/>
    <circle cx="180" cy="35" r="8" fill={`url(#${id}sn-glow)`}/><circle cx="180" cy="35" r="4" fill="#fff8d0"/>
    <path d="M35 240 L35 60 Q40 50 45 60 Q50 40 55 50 Q48 20 45 35 Q42 25 40 40 Q38 35 35 60 L35 240" fill="#0d1a10"/>
    <path d="M0 180 Q80 160 160 175 Q240 155 320 170 L320 240 L0 240 Z" fill="#2a4a3a"/>
    <path d="M0 195 Q60 185 120 195 Q180 180 240 190 Q300 175 320 185 L320 240 L0 240 Z" fill="#3a5a4a"/>
    <rect x="100" y="185" width="12" height="25" fill="#1a2a20"/>
    <rect x="205" y="170" width="10" height="40" fill="#152520"/>
    <path d="M200 170 L210 150 L220 170 Z" fill="#152520"/>
  </svg>
)

const GirlPearlSVG = ({ id = '' }) => (
  <svg viewBox="0 0 160 220" className="svg-frame">
    <defs>
      <linearGradient id={`${id}gp-bg`} x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stopColor="#1a2830"/><stop offset="100%" stopColor="#0a1418"/></linearGradient>
      <radialGradient id={`${id}gp-face`} cx="40%" cy="35%" r="60%"><stop offset="0%" stopColor="#f0e0d0"/><stop offset="50%" stopColor="#e0cdb8"/><stop offset="100%" stopColor="#c8b098"/></radialGradient>
      <linearGradient id={`${id}gp-turban`} x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stopColor="#4a80a0"/><stop offset="100%" stopColor="#2a4060"/></linearGradient>
      <radialGradient id={`${id}gp-pearl`} cx="30%" cy="25%" r="70%"><stop offset="0%" stopColor="#fff"/><stop offset="100%" stopColor="#a8a090"/></radialGradient>
    </defs>
    <rect width="160" height="220" fill={`url(#${id}gp-bg)`}/>
    <path d="M40 180 Q80 170 120 180 L130 220 L30 220 Z" fill="#c0a040"/>
    <ellipse cx="82" cy="60" rx="42" ry="48" fill={`url(#${id}gp-turban)`}/>
    <path d="M115 70 Q130 90 125 170" fill="#a08020"/>
    <ellipse cx="78" cy="95" rx="30" ry="38" fill={`url(#${id}gp-face)`}/>
    <ellipse cx="68" cy="88" rx="6" ry="4" fill="#f8f4f0"/><circle cx="69" cy="88" r="3" fill="#2a2015"/>
    <ellipse cx="90" cy="86" rx="5" ry="3.5" fill="#f8f4f0"/><circle cx="90" cy="86" r="2.5" fill="#2a2015"/>
    <path d="M68 115 Q78 120 85 115" stroke="#c08070" strokeWidth="2" fill="none"/>
    <ellipse cx="108" cy="128" rx="9" ry="11" fill={`url(#${id}gp-pearl)`}/>
    <ellipse cx="105" cy="124" rx="3" ry="4" fill="#fff" opacity="0.8"/>
  </svg>
)

const VenusSVG = ({ id = '' }) => (
  <svg viewBox="0 0 260 190" className="svg-frame">
    <defs>
      <linearGradient id={`${id}v-sky`} x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stopColor="#7090a0"/><stop offset="100%" stopColor="#90a8b0"/></linearGradient>
      <radialGradient id={`${id}v-skin`} cx="50%" cy="30%" r="60%"><stop offset="0%" stopColor="#f8e8d8"/><stop offset="100%" stopColor="#d0b8a0"/></radialGradient>
    </defs>
    <rect width="260" height="190" fill={`url(#${id}v-sky)`}/>
    <rect y="120" width="260" height="70" fill="#5a8898"/>
    <ellipse cx="130" cy="165" rx="45" ry="25" fill="#e8dcc8"/>
    <ellipse cx="130" cy="110" rx="18" ry="45" fill={`url(#${id}v-skin)`}/>
    <ellipse cx="130" cy="55" rx="15" ry="18" fill={`url(#${id}v-skin)`}/>
  </svg>
)

const MeninasSVG = ({ id = '' }) => (
  <svg viewBox="0 0 200 240" className="svg-frame">
    <defs>
      <linearGradient id={`${id}men-wall`} x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stopColor="#4a4540"/><stop offset="100%" stopColor="#3a3530"/></linearGradient>
    </defs>
    <rect width="200" height="240" fill={`url(#${id}men-wall)`}/>
    <rect y="180" width="200" height="60" fill="#5a5550"/>
    <rect x="20" y="20" width="35" height="45" fill="#2a2520" stroke="#5a5550" strokeWidth="2"/>
    <rect x="70" y="15" width="40" height="50" fill="#2a2520" stroke="#5a5550" strokeWidth="2"/>
    <path d="M85 145 Q85 200 70 200 L100 200 Q115 200 115 145 Q100 140 85 145" fill="#e8e0d0"/>
    <circle cx="92" cy="125" r="10" fill="#f0e0d0"/>
    <ellipse cx="92" cy="120" rx="12" ry="8" fill="#d8b880"/>
  </svg>
)

// Hotspot Data
const hotspotData = {
  mona: [
    { id: 'smile', type: 'story', position: { top: '38%', left: '48%' }, title: 'The Enigmatic Smile', text: 'That smile seems to change depending on where you look. Leonardo used peripheral vision tricks.' },
    { id: 'sfumato', type: 'tech', position: { top: '28%', left: '70%' }, title: 'Sfumato: Painting with Smoke', text: 'The soft transitions are achieved through 30+ layers of translucent oil paint.' },
    { id: 'xray', type: 'hidden', position: { top: '55%', left: '30%' }, title: 'The Portrait Beneath', text: 'X-ray imaging in 2012 revealed a completely different portrait hidden beneath.' },
    { id: 'connect', type: 'connect', position: { top: '78%', left: '55%' }, title: 'An Echo 400 Years Later', text: 'Van Gogh studied reproductions obsessively. The atmospheric perspective traces directly back here.' },
  ],
  starry: [
    { id: 'cypress', type: 'story', position: { top: '40%', left: '10%' }, title: 'The Cypress Trees', text: 'The flame-like cypress trees were symbols of death — common in Mediterranean cemeteries.' },
    { id: 'night', type: 'story', position: { top: '15%', right: '18%' }, bubbleLeft: true, title: 'The Swirling Sky', text: 'Astronomers identified the actual celestial configuration from June 19, 1889.' },
    { id: 'impasto', type: 'tech', position: { top: '35%', left: '45%' }, title: 'Impasto: Paint as Sculpture', text: 'Van Gogh built up paint like clay. Some passages are 5mm thick.' },
    { id: 'connect', type: 'connect', position: { top: '50%', left: '60%' }, title: 'What Van Gogh Learned', text: 'The atmospheric perspective was pioneered by Leonardo 400 years earlier.' },
  ]
}

// Process Data
const processData = [
  {
    phase: 1, title: 'Discover', duration: 'Weeks 1–3',
    description: 'Understanding the problem space through research',
    activities: [
      { icon: 'person', title: '40 visitor interviews', desc: 'Intercepts at 3 museums across demographics' },
      { icon: 'clock', title: '8 hours shadowing', desc: 'Observed natural behavior in galleries' },
      { icon: 'grid', title: 'Competitive audit', desc: '12 museum apps, 6 AR experiences' },
    ],
    insight: { label: 'Key Insight', text: '"People want stories, not facts. But current formats make them choose between looking at art and learning about it."' }
  },
  {
    phase: 2, title: 'Define', duration: 'Weeks 4–5',
    description: 'Synthesizing research into actionable frameworks',
    insight: { label: 'Problem Statement', text: '"How might we deliver contextual stories without pulling attention away from the artwork itself?"' }
  },
  {
    phase: 3, title: 'Explore', duration: 'Weeks 6–9',
    description: 'Divergent ideation and concept development',
    concepts: [
      { name: 'Full-screen takeover', rejected: true },
      { name: 'Audio-only guide', rejected: true },
      { name: 'Spatial overlay', selected: true },
    ],
    insight: { label: 'Decision', text: 'Spatial overlay won because it augments the viewing experience rather than replacing it. Eyes stay on the art.' }
  },
  {
    phase: 4, title: 'Prototype', duration: 'Weeks 10–16',
    description: 'Iterating through increasing fidelity',
    iterations: ['Lo-fi', 'Mid-fi', 'Hi-fi'],
    insight: { label: 'Iteration Highlight', text: 'Tap-to-reveal tested at 71% success. Switching to dwell-based disclosure raised it to 94%.' }
  },
  {
    phase: 5, title: 'Validate', duration: 'Weeks 17–20',
    description: 'Testing with real users in real galleries',
    stats: [
      { value: '24', label: 'Usability sessions' },
      { value: '96%', label: 'Task completion' },
      { value: '4.8', label: 'Satisfaction (of 5)' },
    ],
    quote: { text: '"I actually looked at the painting longer because the app gave me reasons to."', attr: '— Participant 17' },
    insight: { label: 'Validation', text: 'Avg. time per artwork: 8s → 35s. The hypothesis held.' }
  },
]

function App() {
  const [scrollProgress, setScrollProgress] = useState(0)
  const [activePlatform, setActivePlatform] = useState('spatial')
  const [activeArtwork, setActiveArtwork] = useState('mona')
  const [activeLayers, setActiveLayers] = useState(['story'])
  const [activePhase, setActivePhase] = useState(1)
  const [timelineYear, setTimelineYear] = useState(1503)
  const [galleryProgress, setGalleryProgress] = useState(0)
  
  const walkthroughRef = useRef(null)
  const timelineTrackRef = useRef(null)
  
  // Initialize reveal animations
  useReveal()

  useEffect(() => {
    const handleScroll = () => {
      const h = document.documentElement
      setScrollProgress((h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100)
      
      if (walkthroughRef.current) {
        const rect = walkthroughRef.current.getBoundingClientRect()
        const sectionHeight = walkthroughRef.current.offsetHeight - window.innerHeight
        const scrolled = Math.max(0, -rect.top)
        setGalleryProgress(Math.min(1, scrolled / sectionHeight))
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleTimelineDrag = (e) => {
    if (!timelineTrackRef.current) return
    const rect = timelineTrackRef.current.getBoundingClientRect()
    const clientX = e.touches ? e.touches[0].clientX : e.clientX
    const progress = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width))
    setTimelineYear(Math.round(1503 + progress * 521))
  }

  const toggleLayer = (layer) => {
    setActiveLayers(prev => prev.includes(layer) ? prev.filter(l => l !== layer) : [...prev, layer])
  }

  const getTimelineFilter = () => {
    if (timelineYear < 1600) return { sepia: 0, brightness: 1, overlay: 'transparent', desc: 'Original — vibrant colors' }
    if (timelineYear < 1750) return { sepia: 0.25, brightness: 0.92, overlay: 'rgba(80,60,30,0.15)', desc: 'Early aging — yellowing' }
    if (timelineYear < 1900) return { sepia: 0.5, brightness: 0.82, overlay: 'rgba(80,60,30,0.3)', desc: 'Heavy discoloration' }
    if (timelineYear < 1960) return { sepia: 0.7, brightness: 0.75, overlay: 'rgba(70,50,20,0.45)', desc: 'Pre-restoration' }
    return { sepia: 0.15, brightness: 1, overlay: 'rgba(60,45,20,0.08)', desc: 'After restoration' }
  }

  const timelineFilter = getTimelineFilter()
  const timelineProgress = (timelineYear - 1503) / 521

  return (
    <>
      <div className="grain" />
      <div className="scroll-progress" style={{ width: `${scrollProgress}%` }} />
      
      <nav>
        <div className="nav-logo">AURA</div>
        <ul className="nav-links">
          <li><a href="#walkthrough">Walkthrough</a></li>
          <li><a href="#explore">Explore</a></li>
          <li><a href="#timeline">Timeline</a></li>
          <li><a href="#vision">Vision</a></li>
          <li><a href="#outcomes">Outcomes</a></li>
        </ul>
      </nav>

      {/* Hero */}
      <section className="hero wide">
        <div className="hero-bg" />
        <div className="hero-frames">
          <div className="hero-frame hf-1"><StarryNightSVG id="hero1-" /><div className="hf-label">Starry Night</div></div>
          <div className="hero-frame hf-2"><MonaLisaSVG id="hero2-" /><div className="hf-label">Mona Lisa</div></div>
          <div className="hero-frame hf-3"><GirlPearlSVG id="hero3-" /><div className="hf-label">Girl with Pearl</div></div>
        </div>
        <div className="hero-content">
          <span className="hero-eyebrow">Spatial Storytelling for Cultural Sites</span>
          <h1 className="hero-title"><em>AURA</em><br/>Stories in Space</h1>
          <p className="hero-tagline">Walk through a gallery. Point at art. Watch centuries of history unfold in layers around you.</p>
          <div className="hero-meta">
            <div className="meta-item"><label>Role</label><span>Product Designer</span></div>
            <div className="meta-item"><label>Timeline</label><span>20 Weeks</span></div>
            <div className="meta-item"><label>Platform</label><span>Mobile AR</span></div>
          </div>
        </div>
      </section>

      {/* Walkthrough */}
      <section className="walkthrough wide" id="walkthrough" ref={walkthroughRef}>
        <div className="walkthrough-sticky">
          <div className="gallery-space" style={{ transform: `translateZ(${galleryProgress * 500 - 150}px)` }}>
            <div className="gallery-floor" />
            {[
              { cls: 'gp-1', svg: <GirlPearlSVG id="gal1-" />, label: 'Vermeer, 1665' },
              { cls: 'gp-2', svg: <VenusSVG id="gal2-" />, label: 'Botticelli, 1485' },
              { cls: 'gp-3', svg: <MonaLisaSVG id="gal3-" />, label: 'Da Vinci, c. 1503' },
              { cls: 'gp-4', svg: <StarryNightSVG id="gal4-" />, label: 'Van Gogh, 1889' },
              { cls: 'gp-5', svg: <MeninasSVG id="gal5-" />, label: 'Velázquez, 1656' },
            ].map((p, i) => (
              <div key={i} className={`gallery-painting ${p.cls} ${Math.abs((i - 2) * 0.18 - (galleryProgress - 0.5)) < 0.12 ? 'active' : ''}`}>
                <div className="gp-glow" />
                <div className="gp-frame">{p.svg}</div>
                <div className="gp-label">{p.label}</div>
              </div>
            ))}
            <div className={`walkthrough-hotspots ${galleryProgress > 0.25 && galleryProgress < 0.75 ? 'visible' : ''}`}>
              <div className="wh-dot" style={{ top: '15%', left: '35%' }} />
              <div className="wh-dot" style={{ top: '40%', left: '55%' }} />
              <div className="wh-dot" style={{ top: '65%', left: '42%' }} />
            </div>
          </div>
          <div className="scroll-prompt" style={{ opacity: 1 - galleryProgress * 3 }}>
            <span>Scroll to walk through</span>
            <div className="scroll-arrow" />
          </div>
        </div>
      </section>

      {/* Explorer */}
      <section className="artwork-explorer wide" id="explore">
        <div className="explorer-header reveal">
          <span className="section-label">Interactive Explorer</span>
          <h2 className="section-heading">Navigate between <em>artworks</em></h2>
          <p className="section-sub">Hover over hotspots to reveal stories. Toggle layers to explore.</p>
        </div>
        <div className="artwork-canvas-wrap reveal">
          <div className="artwork-nav">
            <button className={`artwork-nav-btn ${activeArtwork === 'mona' ? 'active' : ''}`} onClick={() => setActiveArtwork('mona')}>Mona Lisa, 1503</button>
            <button className={`artwork-nav-btn ${activeArtwork === 'starry' ? 'active' : ''}`} onClick={() => setActiveArtwork('starry')}>Starry Night, 1889</button>
          </div>
          <div className="artwork-viewport">
            {['mona', 'starry'].map(art => (
              <div key={art} className={`artwork-scene ${activeArtwork === art ? 'active' : ''}`}>
                <div className={`art-painting painting-${art === 'mona' ? '1' : '2'}`}>
                  <div className="art-frame">{art === 'mona' ? <MonaLisaSVG id="exp1-" /> : <StarryNightSVG id="exp2-" />}</div>
                  {hotspotData[art].map(h => (
                    <div key={h.id} className={`art-hotspot ah-${h.type} ${h.bubbleLeft ? 'bubble-left' : ''} ${activeLayers.includes(h.type) ? 'visible' : ''}`} style={h.position}>
                      <div className="ah-ping" /><div className="ah-dot" />
                      <div className="ah-bubble">
                        <div className="ah-bubble-tag">{h.type}</div>
                        <div className="ah-bubble-title">{h.title}</div>
                        <div className="ah-bubble-text">{h.text}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="layer-bar">
            {['story', 'tech', 'hidden', 'connect'].map(layer => (
              <button key={layer} className={`layer-toggle ${activeLayers.includes(layer) ? 'active' : ''}`} data-layer={layer} onClick={() => toggleLayer(layer)}>
                <span className="lt-dot" />{layer.charAt(0).toUpperCase() + layer.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* Timeline */}
      <section className="timeline-section" id="timeline">
        <div className="timeline-header reveal">
          <span className="section-label">Through Time</span>
          <h2 className="section-heading">Watch history <em>unfold</em></h2>
          <p className="section-sub">Drag the timeline to see 500 years of aging and restoration.</p>
        </div>
        <div className="timeline-canvas reveal">
          <div className="timeline-painting-wrap" style={{ filter: `sepia(${timelineFilter.sepia}) brightness(${timelineFilter.brightness})` }}>
            <div className="timeline-painting">
              <MonaLisaSVG id="tl-" />
              <div className="timeline-overlay" style={{ background: timelineFilter.overlay }} />
            </div>
          </div>
          <div className="timeline-info">
            <div className="ti-year">{timelineYear}</div>
            <div className="ti-desc">{timelineFilter.desc}</div>
          </div>
        </div>
        <div className="timeline-scrubber reveal">
          <div className="ts-label">Year</div>
          <div className="ts-track" ref={timelineTrackRef}
            onMouseDown={(e) => { handleTimelineDrag(e); const move = (ev) => handleTimelineDrag(ev); const up = () => { document.removeEventListener('mousemove', move); document.removeEventListener('mouseup', up); }; document.addEventListener('mousemove', move); document.addEventListener('mouseup', up); }}
            onTouchStart={(e) => { handleTimelineDrag(e); const move = (ev) => handleTimelineDrag(ev); const end = () => { document.removeEventListener('touchmove', move); document.removeEventListener('touchend', end); }; document.addEventListener('touchmove', move); document.addEventListener('touchend', end); }}>
            <div className="ts-fill" style={{ width: `${timelineProgress * 100}%` }} />
            <div className="ts-handle" style={{ left: `${timelineProgress * 100}%` }} />
            <div className="ts-markers"><span className="ts-marker">1503</span><span className="ts-marker" style={{ position: 'absolute', left: '50%', transform: 'translateX(-50%)' }}>1800</span><span className="ts-marker" style={{ position: 'absolute', right: 0 }}>2024</span></div>
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* Platform Vision */}
      <section className="vision-section" id="vision">
        <div className="vision-header reveal">
          <span className="section-label">Platform Vision</span>
          <h2 className="section-heading">Beyond mobile: <em>everywhere art lives</em></h2>
          <p className="section-sub">AURA started on phones. But stories should meet people wherever they encounter art.</p>
        </div>
        
        <div className="platform-showcase reveal">
          <div className="platform-tabs">
            {[{k:'spatial',l:'Spatial Computing'},{k:'web',l:'Web Gallery'},{k:'museum',l:'In-Museum'},{k:'home',l:'At Home'}].map(p => (
              <button key={p.k} className={`platform-tab ${activePlatform === p.k ? 'active' : ''}`} onClick={() => setActivePlatform(p.k)}>{p.l}</button>
            ))}
          </div>
          
          <div className="platform-stage">
            <div className={`platform-view ${activePlatform === 'spatial' ? 'active' : ''}`}>
              <div className="pv-device pv-headset">
                <div className="headset-frame"><div className="headset-screen"><div className="spatial-scene"><div className="spatial-room">
                  <div className="spatial-painting"><MonaLisaSVG id="sp-" /></div>
                  <div className="spatial-panel spatial-panel-1"><div className="sp-header">Historical Context</div><div className="sp-text">Florence, 1503</div></div>
                  <div className="spatial-panel spatial-panel-2"><div className="sp-header">Technique</div><div className="sp-bars"><div className="sp-bar" style={{width:'85%'}} /><div className="sp-bar" style={{width:'70%'}} /></div></div>
                  <div className="spatial-cursor" />
                </div></div></div></div>
                <div className="headset-label">Apple Vision Pro / Meta Quest</div>
              </div>
              <div className="pv-info">
                <h3>Spatial Computing</h3>
                <p>Pin floating panels around artworks. Walk through virtual galleries.</p>
                <ul className="pv-features"><li>Eye-tracking reveals details on gaze</li><li>Pinch to expand any layer</li><li>Visit any museum from home</li></ul>
              </div>
            </div>

            <div className={`platform-view ${activePlatform === 'web' ? 'active' : ''}`}>
              <div className="pv-device pv-browser">
                <div className="browser-chrome"><div className="browser-dots"><span /><span /><span /></div><div className="browser-url">aura.gallery/explore</div></div>
                <div className="browser-content"><div className="web-gallery">
                  <div className="wg-sidebar"><div className="wg-search" /><div className="wg-list"><div className="wg-item active" /><div className="wg-item" /><div className="wg-item" /></div></div>
                  <div className="wg-main"><div className="wg-artwork"><StarryNightSVG id="web-" /></div></div>
                  <div className="wg-panel"><div className="wg-panel-head" /><div className="wg-panel-body" /></div>
                </div></div>
              </div>
              <div className="pv-info">
                <h3>Web Gallery</h3>
                <p>Deep-dive from your desktop with gigapixel zoom.</p>
                <ul className="pv-features"><li>Full scholarly annotations</li><li>Shareable deep-links</li><li>Keyboard shortcuts</li></ul>
              </div>
            </div>

            <div className={`platform-view ${activePlatform === 'museum' ? 'active' : ''}`}>
              <div className="pv-device pv-kiosk">
                <div className="kiosk-frame"><div className="kiosk-screen"><div className="kiosk-ui">
                  <div className="kiosk-painting"><GirlPearlSVG id="kiosk-" /></div>
                  <div className="kiosk-layers"><div className="kiosk-layer active">Story</div><div className="kiosk-layer">X-Ray</div></div>
                  <div className="kiosk-info"><div className="ki-title" /><div className="ki-text" /></div>
                </div></div></div>
                <div className="kiosk-stand" />
                <div className="kiosk-label">Interactive Kiosk</div>
              </div>
              <div className="pv-info">
                <h3>In-Museum Installations</h3>
                <p>Large touchscreens next to masterpieces. No app required.</p>
                <ul className="pv-features"><li>Touch-optimized for all ages</li><li>12+ language support</li><li>Full accessibility</li></ul>
              </div>
            </div>

            <div className={`platform-view ${activePlatform === 'home' ? 'active' : ''}`}>
              <div className="pv-device pv-home">
                <div className="home-scene">
                  <div className="home-wall" />
                  <div className="home-frame"><div className="home-artwork"><MonaLisaSVG id="home-" /></div><div className="home-glow" /></div>
                  <div className="home-phone"><div className="phone-screen"><div className="phone-ui"><div className="pu-header">Your Collection</div><div className="pu-card" /></div></div></div>
                  <div className="home-nfc"><div className="nfc-waves" /><span>NFC</span></div>
                </div>
                <div className="pv-home-label">Smart Frame + Mobile</div>
              </div>
              <div className="pv-info">
                <h3>At Home</h3>
                <p>NFC-enabled frames for collectors. Tap to unlock stories.</p>
                <ul className="pv-features"><li>Works with any framed print</li><li>Build family art traditions</li><li>Gift art with meaning</li></ul>
              </div>
            </div>
          </div>
        </div>

        {/* Process */}
        <div className="process-section reveal">
          <div className="process-header">
            <span className="section-label">Design Process</span>
            <h3 className="section-heading">How we got here</h3>
          </div>
          
          <div className="process-timeline">
            <div className="pt-track" />
            {processData.map(p => (
              <div key={p.phase} className={`pt-phase ${activePhase === p.phase ? 'active' : ''}`} onClick={() => setActivePhase(p.phase)}>
                <div className="pt-marker">{p.phase}</div>
                <div className="pt-label">{p.title}</div>
              </div>
            ))}
          </div>
          
          <div className="process-details">
            {processData.map(p => (
              <div key={p.phase} className={`pd-card ${activePhase === p.phase ? 'active' : ''}`}>
                <div className="pd-header">
                  <span className="pd-duration">{p.duration}</span>
                  <h4>{p.title}</h4>
                  <p>{p.description}</p>
                </div>
                <div className="pd-content">
                  {p.activities && (
                    <div className="pd-activities">
                      {p.activities.map((a, i) => (
                        <div key={i} className="pd-activity">
                          <div className="pda-icon">
                            <svg viewBox="0 0 24 24">
                              {a.icon === 'person' && <><circle cx="12" cy="8" r="4" fill="none" stroke="currentColor" strokeWidth="1.5"/><path d="M4 20c0-4 4-6 8-6s8 2 8 6" fill="none" stroke="currentColor" strokeWidth="1.5"/></>}
                              {a.icon === 'clock' && <><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.5"/><path d="M12 8v4l3 3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></>}
                              {a.icon === 'grid' && <><rect x="3" y="3" width="18" height="18" rx="2" fill="none" stroke="currentColor" strokeWidth="1.5"/><path d="M3 9h18M9 3v18" fill="none" stroke="currentColor" strokeWidth="1.5"/></>}
                            </svg>
                          </div>
                          <div className="pda-info"><strong>{a.title}</strong><span>{a.desc}</span></div>
                        </div>
                      ))}
                    </div>
                  )}
                  
                  {p.phase === 2 && (
                    <div className="pd-artifacts">
                      <div className="pd-artifact"><div className="pda-preview pda-personas"><div className="persona-dot" style={{left:'20%',top:'30%'}} /><div className="persona-dot" style={{left:'60%',top:'50%'}} /><div className="persona-axis-x">Casual → Expert</div></div><span>Visitor spectrum</span></div>
                      <div className="pd-artifact"><div className="pda-preview pda-journey"><div className="journey-line" /><div className="journey-peak" /></div><span>Engagement curve</span></div>
                    </div>
                  )}
                  
                  {p.concepts && (
                    <div className="pd-concepts">
                      {p.concepts.map((c, i) => (
                        <div key={i} className={`pd-concept ${c.rejected ? 'rejected' : ''} ${c.selected ? 'selected' : ''}`}>
                          <div className="pdc-sketch"><div className="sketch-phone" />{i === 0 && <div className="sketch-fullscreen" />}{i === 1 && <div className="sketch-audio" />}{i === 2 && <div className="sketch-overlay" />}</div>
                          <span>{c.name}</span>
                          <div className="pdc-verdict">{c.rejected ? '✗ Rejected' : '✓ Selected'}</div>
                        </div>
                      ))}
                    </div>
                  )}
                  
                  {p.iterations && (
                    <div className="pd-iterations">
                      {p.iterations.map((it, i) => (
                        <div key={i} className="pd-iteration">
                          <div className="pdi-fidelity">{it}</div>
                          <div className="pdi-visual">{i === 0 && <><div className="lofi-box" /><div className="lofi-lines" /></>}{i === 1 && <><div className="midfi-frame" /><div className="midfi-hotspot" /></>}{i === 2 && <><div className="hifi-painting" /><div className="hifi-ui" /></>}</div>
                          <span>{['Paper → Figma', 'Interactive', 'AR build'][i]}</span>
                        </div>
                      ))}
                    </div>
                  )}
                  
                  {p.stats && <div className="pd-testing">{p.stats.map((s, i) => <div key={i} className="pd-test-stat"><div className="pts-value">{s.value}</div><div className="pts-label">{s.label}</div></div>)}</div>}
                  
                  {p.quote && <div className="pd-quotes"><div className="pd-quote">{p.quote.text}</div><div className="pd-quote-attr">{p.quote.attr}</div></div>}
                  
                  {p.insight && <div className="pd-insight"><div className="pdi-label">{p.insight.label}</div><p>{p.insight.text}</p></div>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* Research */}
      <section id="research">
        <span className="section-label reveal">Research</span>
        <h2 className="section-heading reveal">40 interviews. <em>One insight.</em></h2>
        <p className="section-sub reveal">Visitors are story-hungry but format-starved.</p>
        <div className="stats-row reveal">
          <div className="stat-cell"><div className="stat-val">8<span className="stat-suf">s</span></div><div className="stat-lbl">Avg. time per artwork</div></div>
          <div className="stat-cell"><div className="stat-val">34<span className="stat-suf">%</span></div><div className="stat-lbl">Read wall text</div></div>
          <div className="stat-cell"><div className="stat-val">91<span className="stat-suf">%</span></div><div className="stat-lbl">Want deeper stories</div></div>
          <div className="stat-cell"><div className="stat-val">67<span className="stat-suf">%</span></div><div className="stat-lbl">Phone already in hand</div></div>
        </div>
      </section>

      <div className="divider" />

      {/* Outcomes */}
      <section id="outcomes">
        <span className="section-label reveal">Outcomes</span>
        <h2 className="section-heading reveal">Measured <em>impact</em></h2>
        <div className="metrics-grid reveal">
          <div className="metric-card"><div className="mc-val">340<sup>%</sup></div><div className="mc-lbl">Engagement</div><div className="mc-ctx">8s → 35s</div></div>
          <div className="metric-card"><div className="mc-val">4.8</div><div className="mc-lbl">Satisfaction</div><div className="mc-ctx">Out of 5.0</div></div>
          <div className="metric-card"><div className="mc-val">96<sup>%</sup></div><div className="mc-lbl">Task success</div><div className="mc-ctx">Scan + read</div></div>
          <div className="metric-card"><div className="mc-val">62<sup>%</sup></div><div className="mc-lbl">Return intent</div><div className="mc-ctx">Within 3 months</div></div>
        </div>
      </section>

      <footer>
        <p className="close-text reveal">Every artwork has layers. <em>AURA reveals them.</em></p>
      </footer>
    </>
  )
}

export default App
