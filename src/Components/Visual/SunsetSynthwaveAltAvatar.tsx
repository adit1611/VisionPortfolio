import React from "react";

export const SunsetSynthwaveAvatar3D: React.FC<React.SVGProps<SVGSVGElement>> = ({
  className = "w-full h-full",
  ...props
}) => {
  return (
    <svg
      viewBox="0 0 400 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
    >
      <defs>
        {/* Outer Rose/Neon Ring Filter */}
        <filter id="ss3d-halo-glow" x="-40%" y="-40%" width="180%" height="180%">
          <feDropShadow dx="0" dy="0" stdDeviation="10" floodColor="#f43f5e" floodOpacity="0.95" />
          <feDropShadow dx="0" dy="0" stdDeviation="22" floodColor="#fb7185" floodOpacity="0.6" />
          <feDropShadow dx="0" dy="8" stdDeviation="14" floodColor="#000000" floodOpacity="0.9" />
        </filter>

        {/* Hot Gold Neon Bloom for the "A" Logo */}
        <filter id="ss3d-gold-bloom" x="-60%" y="-60%" width="220%" height="220%">
          <feDropShadow dx="0" dy="0" stdDeviation="4" floodColor="#fef08a" floodOpacity="1" />
          <feDropShadow dx="0" dy="0" stdDeviation="10" floodColor="#facc15" floodOpacity="0.95" />
          <feDropShadow dx="0" dy="0" stdDeviation="20" floodColor="#ea580c" floodOpacity="0.8" />
        </filter>

        {/* Retrowave Sun Vertical Gradient */}
        <linearGradient id="ss3d-sun-grad" x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="15%" stopColor="#fef08a" />
          <stop offset="45%" stopColor="#fb923c" />
          <stop offset="75%" stopColor="#f43f5e" />
          <stop offset="100%" stopColor="#a855f7" />
        </linearGradient>

        {/* Sunglasses Amber Reflective Gradient */}
        <linearGradient id="ss3d-sunglasses" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#ea580c" />
          <stop offset="45%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#fef08a" />
        </linearGradient>

        {/* 3D Purple Bomber Jacket Gradients */}
        <radialGradient id="ss3d-jacket-vol" cx="45%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#9333ea" />
          <stop offset="50%" stopColor="#6b21a8" />
          <stop offset="85%" stopColor="#3b0764" />
          <stop offset="100%" stopColor="#1e053a" />
        </radialGradient>

        {/* Purple 3/4 Laptop Lid */}
        <linearGradient id="ss3d-laptop-lid" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#7e22ce" />
          <stop offset="50%" stopColor="#581c87" />
          <stop offset="100%" stopColor="#3b0764" />
        </linearGradient>

        <clipPath id="ss3d-frame-clip">
          <circle cx="200" cy="200" r="162" />
        </clipPath>
      </defs>

      {/* ========================================================= */}
      {/* 1. OUTER 3D TORUS WITH HOT PINK NEON HALO                 */}
      {/* ========================================================= */}
      <circle
        cx="200"
        cy="200"
        r="170"
        fill="#13041c"
        stroke="#f43f5e"
        strokeWidth="4"
        filter="url(#ss3d-halo-glow)"
      />
      <circle cx="200" cy="200" r="162" fill="#0f0318" />

      {/* ========================================================= */}
      {/* 2. CLIPPED RETROWAVE 3D SCENE                             */}
      {/* ========================================================= */}
      <g clipPath="url(#ss3d-frame-clip)">
        {/* Deep Violet Sky */}
        <rect x="0" y="0" width="400" height="400" fill="#13041f" />

        {/* MASSIVE GLOWING RETROWAVE SUN */}
        <circle cx="200" cy="155" r="95" fill="url(#ss3d-sun-grad)" />

        {/* HORIZONTAL SUN CUTOUT SLICES */}
        <rect x="90" y="185" width="220" height="4.5" fill="#13041f" />
        <rect x="90" y="195" width="220" height="6.5" fill="#13041f" />
        <rect x="90" y="207" width="220" height="9" fill="#13041f" />
        <rect x="90" y="222" width="220" height="12" fill="#13041f" />

        {/* WIREFRAME PERSPECTIVE GRID FLOOR */}
        <g stroke="#d946ef" strokeWidth="1" opacity="0.5">
          {/* Horizon Line */}
          <line x1="30" y1="235" x2="370" y2="235" stroke="#f472b6" strokeWidth="1.5" />
          {/* Receding Horizontal Lines */}
          <line x1="20" y1="248" x2="380" y2="248" />
          <line x1="10" y1="264" x2="390" y2="264" />
          <line x1="0" y1="284" x2="400" y2="284" />
          <line x1="0" y1="310" x2="400" y2="310" />

          {/* Perspective Vanishing Lines */}
          <line x1="200" y1="235" x2="30" y2="320" />
          <line x1="200" y1="235" x2="80" y2="320" />
          <line x1="200" y1="235" x2="130" y2="320" />
          <line x1="200" y1="235" x2="180" y2="320" />
          <line x1="200" y1="235" x2="220" y2="320" />
          <line x1="200" y1="235" x2="270" y2="320" />
          <line x1="200" y1="235" x2="320" y2="320" />
          <line x1="200" y1="235" x2="370" y2="320" />
        </g>

        {/* GLOSSY WORK DESK SURFACE */}
        <path
          d="M 30 300 Q 200 270 370 300 L 370 400 L 30 400 Z"
          fill="#1e0b2e"
        />
        <path
          d="M 30 300 Q 200 270 370 300"
          stroke="#f43f5e"
          strokeWidth="1.5"
          strokeOpacity="0.75"
        />
        {/* Gold Glow Reflection of the Laptop */}
        <ellipse cx="180" cy="310" rx="70" ry="16" fill="#facc15" fillOpacity="0.14" filter="blur(8px)" />

        {/* ========================================================= */}
        {/* 3. 3D BOY IN PURPLE BOMBER & SUNGLASSES                   */}
        {/* ========================================================= */}
        <g id="ss3d-character">
          {/* Purple Bomber Jacket Torso */}
          <path
            d="M 180 220 C 180 180 205 165 248 165 C 285 165 310 180 315 220 L 325 320 L 175 320 Z"
            fill="url(#ss3d-jacket-vol)"
          />

          {/* Raised Standing Collar */}
          <path d="M 218 165 L 210 205 L 202 205 L 210 165 Z" fill="#7e22ce" />
          <path d="M 252 165 L 260 205 L 268 205 L 260 165 Z" fill="#7e22ce" />

          {/* Inner White Crew-Neck Shirt */}
          <polygon points="214,168 256,168 245,245 225,245" fill="#f8fafc" />

          {/* Right Arm in Perspective typing */}
          <path
            d="M 295 210 C 310 235 310 268 276 288 C 260 295 238 294 218 290"
            stroke="url(#ss3d-jacket-vol)"
            strokeWidth="32"
            strokeLinecap="round"
            fill="none"
          />

          {/* Left Arm behind Laptop */}
          <path
            d="M 195 228 C 180 242 180 272 198 285"
            stroke="#4c1d95"
            strokeWidth="24"
            strokeLinecap="round"
            fill="none"
          />

          {/* Soft Clay Hands typing */}
          <ellipse cx="215" cy="288" rx="11" ry="8" fill="#fbc4ab" transform="rotate(-15 215 288)" />
          <ellipse cx="224" cy="286" rx="8" ry="6" fill="#fed7aa" transform="rotate(-10 224 286)" />

          {/* Volumetric Clay Head (3/4 Profile) */}
          <ellipse cx="230" cy="138" rx="34" ry="38" fill="#fbc4ab" transform="rotate(-6 230 138)" />
          {/* Cheerful Smile */}
          <path d="M 216 156 Q 225 163 234 157" stroke="#b45309" strokeWidth="2.5" strokeLinecap="round" fill="none" />

          {/* RETRO RECTANGULAR AVIATOR SUNGLASSES */}
          <g id="ss3d-glasses" transform="translate(196, 122) rotate(-5)">
            {/* Top Bridge Bar */}
            <line x1="2" y1="2" x2="48" y2="4" stroke="#090514" strokeWidth="3" strokeLinecap="round" />
            <line x1="18" y1="8" x2="32" y2="9" stroke="#090514" strokeWidth="2.5" />

            {/* Left Amber Lens */}
            <rect x="0" y="4" width="22" height="18" rx="6" fill="url(#ss3d-sunglasses)" stroke="#090514" strokeWidth="2.5" />
            <path d="M 2 7 L 18 7" stroke="#ffffff" strokeWidth="1.2" strokeLinecap="round" opacity="0.65" />

            {/* Right Amber Lens */}
            <rect x="28" y="5" width="22" height="18" rx="6" fill="url(#ss3d-sunglasses)" stroke="#090514" strokeWidth="2.5" />
            <path d="M 30 8 L 46 8" stroke="#ffffff" strokeWidth="1.2" strokeLinecap="round" opacity="0.65" />
          </g>

          {/* 3D SCULPTED VOLUMETRIC DARK HAIR */}
          <path
            d="M 194 125 C 192 90 210 74 235 74 C 265 74 278 90 276 122 C 262 108 244 106 226 114 C 212 120 202 125 194 125 Z"
            fill="#1c1917"
          />
          {/* Hair Clump Ridges */}
          <path d="M 210 88 Q 230 78 248 88" stroke="#374151" strokeWidth="3" strokeLinecap="round" fill="none" />
          <path d="M 235 90 Q 252 82 268 96" stroke="#374151" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        </g>

        {/* ========================================================= */}
        {/* 4. 3/4 ISOMETRIC PURPLE LAPTOP WITH GLOWING "A"           */}
        {/* ========================================================= */}
        <g id="ss3d-laptop" transform="translate(10, 10)">
          {/* Laptop Base Keyboard Deck in Perspective */}
          <polygon
            points="100,285 240,288 250,298 90,296"
            fill="#2e1065"
            stroke="#581c87"
            strokeWidth="1"
          />
          <line x1="115" y1="289" x2="235" y2="291" stroke="#f472b6" strokeWidth="1.8" strokeOpacity="0.7" />

          {/* Angled Purple Laptop Screen Facing Viewer */}
          <polygon
            points="68,172 172,176 186,284 94,282"
            fill="url(#ss3d-laptop-lid)"
            stroke="#a855f7"
            strokeWidth="1.5"
            strokeOpacity="0.8"
          />
          <line x1="68" y1="172" x2="172" y2="176" stroke="#f472b6" strokeWidth="1.5" strokeOpacity="0.75" />

          {/* INTENSE GLOWING GOLDEN "A" EMBLEM */}
          <g transform="translate(130, 230) rotate(3)" filter="url(#ss3d-gold-bloom)">
            <text
              x="0"
              y="9"
              fill="#ffffff"
              fontFamily="system-ui, -apple-system, sans-serif"
              fontSize="30"
              fontWeight="900"
              textAnchor="middle"
              letterSpacing="-0.5"
            >
              A
            </text>
          </g>
        </g>
      </g>

      {/* Outer Rim Specular Lens Reflection */}
      <circle cx="200" cy="200" r="162" fill="none" stroke="#ffffff" strokeWidth="1.5" strokeOpacity="0.25" />
    </svg>
  );
};

export default SunsetSynthwaveAvatar3D;