import './Experience.css'

const CoffeeMachineSVG = () => (
  <svg viewBox="0 0 340 520" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">

    {/* body */}
    <rect x="60" y="80" width="220" height="280" rx="18" fill="#1a1a1a"/>
    <rect x="70" y="90" width="200" height="260" rx="14" fill="#222"/>

    {/* top panel */}
    <rect x="80" y="95" width="180" height="50" rx="8" fill="#2a2a2a"/>
    <rect x="90" y="103" width="160" height="34" rx="6" fill="#111"/>

    {/* pressure gauge */}
    <circle cx="120" cy="120" r="14" fill="#1a1a1a" stroke="#555" strokeWidth="1.5"/>
    <circle cx="120" cy="120" r="10" fill="#0d0d0d"/>
    <circle cx="120" cy="120" r="8" fill="none" stroke="#c8a96e" strokeWidth="0.8"/>
    <line x1="120" y1="120" x2="125" y2="113" stroke="#c8a96e" strokeWidth="1.2" strokeLinecap="round"/>
    <text x="120" y="141" textAnchor="middle" fill="#888" fontSize="7" fontFamily="sans-serif">9 bar</text>

    {/* temp gauge */}
    <circle cx="220" cy="120" r="14" fill="#1a1a1a" stroke="#555" strokeWidth="1.5"/>
    <circle cx="220" cy="120" r="10" fill="#0d0d0d"/>
    <circle cx="220" cy="120" r="8" fill="none" stroke="#c8a96e" strokeWidth="0.8"/>
    <line x1="220" y1="120" x2="215" y2="113" stroke="#c8a96e" strokeWidth="1.2" strokeLinecap="round"/>
    <text x="220" y="141" textAnchor="middle" fill="#888" fontSize="7" fontFamily="sans-serif">93°C</text>

    {/* group head label */}
    <text x="170" y="122" textAnchor="middle" fill="#c8a96e" fontSize="8" fontFamily="sans-serif" letterSpacing="2">LA MARZOCCO</text>

    {/* boiler dome */}
    <ellipse cx="170" cy="82" rx="50" ry="16" fill="#2a2a2a" stroke="#444" strokeWidth="1"/>
    <ellipse cx="170" cy="78" rx="40" ry="10" fill="#333"/>
    <rect x="160" y="58" width="20" height="24" rx="4" fill="#2a2a2a" stroke="#444" strokeWidth="1"/>
    <ellipse cx="170" cy="58" rx="10" ry="5" fill="#333" stroke="#444" strokeWidth="1"/>

    {/* pressure relief valve */}
    <rect x="205" y="62" width="8" height="16" rx="2" fill="#444"/>
    <rect x="203" y="60" width="12" height="5" rx="2" fill="#555"/>

    {/* main body decorative line */}
    <rect x="70" y="155" width="200" height="2" rx="1" fill="#333"/>

    {/* group head area */}
    <rect x="100" y="165" width="140" height="90" rx="8" fill="#1a1a1a" stroke="#333" strokeWidth="1"/>
    <rect x="110" y="173" width="120" height="70" rx="6" fill="#151515"/>

    {/* group head portafilter mount */}
    <ellipse cx="170" cy="245" rx="40" ry="12" fill="#2a2a2a" stroke="#555" strokeWidth="1.5"/>
    <ellipse cx="170" cy="245" rx="30" ry="8" fill="#1a1a1a"/>
    <ellipse cx="170" cy="245" rx="18" ry="5" fill="#111" stroke="#c8a96e" strokeWidth="0.8"/>

    {/* buttons row */}
    <rect x="100" y="175" width="120" height="28" rx="6" fill="#1c1c1c"/>
    {[125, 148, 170, 192, 215].map((cx, i) => (
      <g key={i}>
        <circle cx={cx} cy="189" r="8" fill="#2a2a2a" stroke="#444" strokeWidth="0.8"/>
        <circle cx={cx} cy="189" r="5" fill={i === 2 ? "#c8a96e" : "#1a1a1a"}/>
      </g>
    ))}

    {/* shot timer display */}
    <rect x="115" y="210" width="90" height="22" rx="4" fill="#0a0a0a" stroke="#333" strokeWidth="0.8"/>
    <text x="160" y="225" textAnchor="middle" fill="#c8a96e" fontSize="11" fontFamily="monospace">25s</text>

    {/* portafilter handle */}
    <rect x="95" y="248" width="80" height="14" rx="7" fill="#3a2a1a" stroke="#555" strokeWidth="1"/>
    <rect x="175" y="248" width="70" height="14" rx="7" fill="#3a2a1a" stroke="#555" strokeWidth="1"/>

    {/* spouts */}
    <rect x="155" y="260" width="8" height="18" rx="3" fill="#333" stroke="#444" strokeWidth="0.8"/>
    <rect x="177" y="260" width="8" height="18" rx="3" fill="#333" stroke="#444" strokeWidth="0.8"/>

    {/* coffee drip drops */}
    <ellipse cx="159" cy="283" rx="2" ry="3" fill="#4a2a10" opacity="0.9"/>
    <ellipse cx="181" cy="280" rx="2" ry="3" fill="#4a2a10" opacity="0.7"/>

    {/* drip tray */}
    <rect x="75" y="358" width="190" height="10" rx="4" fill="#222" stroke="#444" strokeWidth="1"/>
    <rect x="85" y="364" width="170" height="4" rx="2" fill="#1a1a1a"/>

    {/* drip tray grate */}
    {[100, 115, 130, 145, 160, 175, 190, 205, 220, 235].map((x, i) => (
      <line key={i} x1={x} y1="359" x2={x} y2="367" stroke="#333" strokeWidth="1"/>
    ))}

    {/* cups */}
    <rect x="140" y="330" width="28" height="22" rx="3" fill="#f0ede8" stroke="#ddd" strokeWidth="0.5"/>
    <ellipse cx="154" cy="330" rx="14" ry="4" fill="#e8e4df"/>
    <path d="M168 338 Q175 338 175 344 Q175 350 168 350" fill="none" stroke="#ddd" strokeWidth="1.5" strokeLinecap="round"/>

    {/* steam wand */}
    <rect x="255" y="170" width="8" height="90" rx="4" fill="#2a2a2a" stroke="#555" strokeWidth="1"/>
    <rect x="253" y="255" width="12" height="24" rx="3" fill="#333" stroke="#555" strokeWidth="0.8"/>
    <line x1="259" y1="279" x2="259" y2="300" stroke="#444" strokeWidth="5" strokeLinecap="round"/>
    <ellipse cx="259" cy="302" rx="5" ry="3" fill="#333"/>

    {/* steam wisps */}
    <path d="M255 165 Q250 155 255 145 Q260 135 255 125" fill="none" stroke="#aaa" strokeWidth="1" strokeLinecap="round" opacity="0.5"/>
    <path d="M263 162 Q268 150 263 140 Q258 130 263 118" fill="none" stroke="#aaa" strokeWidth="1" strokeLinecap="round" opacity="0.3"/>

    {/* hot water tap */}
    <rect x="73" y="185" width="8" height="60" rx="4" fill="#2a2a2a" stroke="#444" strokeWidth="1"/>
    <rect x="65" y="185" width="16" height="12" rx="3" fill="#333" stroke="#444" strokeWidth="0.8"/>
    <ellipse cx="77" cy="248" rx="5" ry="3" fill="#2a2a2a" stroke="#444" strokeWidth="0.8"/>

    {/* base */}
    <rect x="55" y="360" width="230" height="20" rx="6" fill="#161616" stroke="#333" strokeWidth="1"/>
    <rect x="65" y="376" width="210" height="8" rx="3" fill="#111"/>

    {/* feet */}
    <rect x="75" y="382" width="30" height="8" rx="4" fill="#111" stroke="#333" strokeWidth="0.8"/>
    <rect x="235" y="382" width="30" height="8" rx="4" fill="#111" stroke="#333" strokeWidth="0.8"/>

    {/* reflection sheen on body */}
    <rect x="72" y="92" width="4" height="240" rx="2" fill="#ffffff" opacity="0.04"/>
    <rect x="78" y="95" width="2" height="230" rx="1" fill="#ffffff" opacity="0.03"/>

    {/* logo badge */}
    <rect x="140" y="290" width="60" height="18" rx="4" fill="#111" stroke="#c8a96e" strokeWidth="0.8"/>
    <text x="170" y="302" textAnchor="middle" fill="#c8a96e" fontSize="7" fontFamily="sans-serif" letterSpacing="1.5">OBSCURA</text>

  </svg>
)

const About = () => {
  return (
    <div className="about">
      <div className="left-content">
        <div className='top'>
          <p>Interactive Experience</p>
        </div>
        <div className="title">
          <h1>The Art of the<br />
            <span className='color'>Perfect Machine</span>
          </h1>
        </div>
        <div className="content">
          <p>Our La Marzocco espresso machine is the beating heart of OBSCURA. Move your cursor over the machine to explore its anatomy — 9 bars of pressure, precision temperature control, and decades of Italian engineering, all in service of your perfect cup.</p>
        </div>
        <div className="stats">
          <p><span className='number'>93°</span><br /><span className='text'>BREW TEMP</span></p>
          <p><span className='number'>9bar</span><br /><span className='text'>PRESSURE</span></p>
          <p><span className='number'>25s</span><br /><span className='text'>EXTRACTION TIME</span></p>
        </div>
      </div>
      <div className="right-content">
        <CoffeeMachineSVG />
      </div>
    </div>
  )
}

export default About