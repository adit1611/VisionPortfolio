import React from 'react'

const Proj1 :   React.FC<React.SVGProps<SVGSVGElement>> = ({
  className = 'w-full h-full',
  ...props
})  => {
   
  return (
    <div>
    <svg
      viewBox="0 0 360 230"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
    >
      <defs>
        <linearGradient id="pod-bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0b0a14" />
          <stop offset="50%" stopColor="#120e24" />
          <stop offset="100%" stopColor="#1a0b2e" />
        </linearGradient>
        <linearGradient id="pod-wave" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#a855f7" />
          <stop offset="50%" stopColor="#ec4899" />
          <stop offset="100%" stopColor="#38bdf8" />
        </linearGradient>
      </defs>

      {/* Browser Window Frame */}
      <rect width="360" height="230" rx="12" fill="url(#pod-bg)" stroke="#3730a3" strokeWidth="1.2" />

      {/* Window Title Bar */}
      <rect width="360" height="28" rx="12" fill="#090714" />
      <rect y="20" width="360" height="8" fill="#090714" />
      <line x1="0" y1="28" x2="360" y2="28" stroke="#1e1b4b" strokeWidth="1" />

      {/* macOS Traffic Lights */}
      <circle cx="16" cy="14" r="4" fill="#ef4444" />
      <circle cx="28" cy="14" r="4" fill="#f59e0b" />
      <circle cx="40" cy="14" r="4" fill="#10b981" />

      {/* Browser Address Bar */}
      <rect x="80" y="6" width="200" height="16" rx="6" fill="#17122a" stroke="#2e2554" strokeWidth="0.8" />
      <text x="180" y="18" fill="#a5b4fc" fontFamily="system-ui, sans-serif" fontSize="9" textAnchor="middle">
        podcastr.ai/studio/new-episode
      </text>

      {/* Left Sidebar */}
      <rect x="0" y="28" width="75" height="202" fill="#0c0919" stroke="#1e1b4b" strokeWidth="0.8" />
      <rect x="10" y="40" width="55" height="12" rx="4" fill="#9333ea" fillOpacity="0.4" />
      <rect x="10" y="60" width="45" height="7" rx="3" fill="#332b57" />
      <rect x="10" y="75" width="50" height="7" rx="3" fill="#332b57" />
      <rect x="10" y="90" width="40" height="7" rx="3" fill="#332b57" />
      <rect x="10" y="105" width="48" height="7" rx="3" fill="#332b57" />

      {/* Studio Header */}
      <text x="90" y="50" fill="#ffffff" fontFamily="system-ui, sans-serif" fontSize="13" fontWeight="bold">
        AI Voice Studio
      </text>
      <rect x="270" y="40" width="75" height="16" rx="5" fill="#a855f7" />
      <text x="307" y="52" fill="#ffffff" fontFamily="system-ui, sans-serif" fontSize="8" fontWeight="600" textAnchor="middle">
        + Generate Voice
      </text>

      {/* Multi-Voice Selector Pills */}
      <rect x="90" y="65" width="70" height="18" rx="6" fill="#1e153b" stroke="#7e22ce" strokeWidth="1" />
      <circle cx="100" cy="74" r="4" fill="#ec4899" />
      <text x="110" y="77" fill="#f5d0fe" fontFamily="system-ui, sans-serif" fontSize="8">
        Rachel (Narrator)
      </text>

      <rect x="168" y="65" width="70" height="18" rx="6" fill="#141126" stroke="#2e2554" strokeWidth="1" />
      <circle cx="178" cy="74" r="4" fill="#38bdf8" />
      <text x="188" y="77" fill="#bae6fd" fontFamily="system-ui, sans-serif" fontSize="8">
        Marcus (Host)
      </text>

      {/* Waveform Visualizer Display Box */}
      <rect x="90" y="95" width="255" height="70" rx="8" fill="#080512" stroke="#2e2554" strokeWidth="1" />

      {/* Dynamic Sound Waveform Bars */}
      <g fill="url(#pod-wave)">
        <rect x="105" y="125" width="3" height="14" rx="1.5" />
        <rect x="112" y="118" width="3" height="28" rx="1.5" />
        <rect x="119" y="112" width="3" height="40" rx="1.5" />
        <rect x="126" y="120" width="3" height="24" rx="1.5" />
        <rect x="133" y="110" width="3" height="44" rx="1.5" />
        <rect x="140" y="105" width="3" height="54" rx="1.5" />
        <rect x="147" y="115" width="3" height="34" rx="1.5" />
        <rect x="154" y="122" width="3" height="20" rx="1.5" />
        <rect x="161" y="108" width="3" height="48" rx="1.5" />
        <rect x="168" y="102" width="3" height="60" rx="1.5" />
        <rect x="175" y="114" width="3" height="36" rx="1.5" />
        <rect x="182" y="124" width="3" height="16" rx="1.5" />
        <rect x="189" y="110" width="3" height="44" rx="1.5" />
        <rect x="196" y="105" width="3" height="54" rx="1.5" />
        <rect x="203" y="112" width="3" height="40" rx="1.5" />
        <rect x="210" y="119" width="3" height="26" rx="1.5" />
        <rect x="217" y="108" width="3" height="48" rx="1.5" />
        <rect x="224" y="104" width="3" height="56" rx="1.5" />
        <rect x="231" y="116" width="3" height="32" rx="1.5" />
        <rect x="238" y="122" width="3" height="20" rx="1.5" />
        <rect x="245" y="112" width="3" height="40" rx="1.5" />
        <rect x="252" y="106" width="3" height="52" rx="1.5" />
        <rect x="259" y="115" width="3" height="34" rx="1.5" />
        <rect x="266" y="120" width="3" height="24" rx="1.5" />
        <rect x="273" y="110" width="3" height="44" rx="1.5" />
        <rect x="280" y="118" width="3" height="28" rx="1.5" />
        <rect x="287" y="124" width="3" height="16" rx="1.5" />
        <rect x="294" y="115" width="3" height="34" rx="1.5" />
        <rect x="301" y="108" width="3" height="48" rx="1.5" />
        <rect x="308" y="120" width="3" height="24" rx="1.5" />
        <rect x="315" y="125" width="3" height="14" rx="1.5" />
        <rect x="322" y="122" width="3" height="20" rx="1.5" />
      </g>

      {/* Timeline Scrubber Playhead */}
      <line x1="196" y1="95" x2="196" y2="165" stroke="#ffffff" strokeWidth="1.5" />
      <polygon points="192,95 200,95 196,101" fill="#ffffff" />

      {/* Bottom Track Timeline Blocks */}
      <rect x="90" y="175" width="140" height="20" rx="5" fill="#3b0764" stroke="#a855f7" strokeWidth="0.8" />
      <rect x="94" y="181" width="35" height="8" rx="3" fill="#c084fc" />

      <rect x="238" y="175" width="107" height="20" rx="5" fill="#082f49" stroke="#0284c7" strokeWidth="0.8" />
      <rect x="242" y="181" width="30" height="8" rx="3" fill="#38bdf8" />

      {/* Play / Pause Footer Bar */}
      <circle cx="102" cy="210" r="8" fill="#a855f7" />
      <polygon points="100,206 106,210 100,214" fill="#ffffff" />
      <rect x="118" y="208" width="180" height="4" rx="2" fill="#1e1838" />
      <rect x="118" y="208" width="70" height="4" rx="2" fill="#ec4899" />
      <text x="310" y="213" fill="#64748b" fontFamily="system-ui, sans-serif" fontSize="8">
        02:45 / 06:12
      </text>
    </svg>
  </div>
  )
}

export default Proj1