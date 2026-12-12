import React from "react";

export const CyberNeonAvatar3D: React.FC<React.SVGProps<SVGSVGElement>> = ({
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
        {/* Outer Torus Neon Glow Filter */}
        <filter
          id="cn3d-ring-glow"
          x="-40%"
          y="-40%"
          width="180%"
          height="180%"
        >
          <feDropShadow
            dx="0"
            dy="0"
            stdDeviation="10"
            floodColor="#c084fc"
            floodOpacity="0.95"
          />
          <feDropShadow
            dx="0"
            dy="0"
            stdDeviation="22"
            floodColor="#a855f7"
            floodOpacity="0.6"
          />
          <feDropShadow
            dx="0"
            dy="8"
            stdDeviation="14"
            floodColor="#000000"
            floodOpacity="0.9"
          />
        </filter>

        {/* Dual Neon Badge Glow Filter */}
        <filter
          id="cn3d-badge-bloom"
          x="-50%"
          y="-50%"
          width="200%"
          height="200%"
        >
          <feDropShadow
            dx="0"
            dy="0"
            stdDeviation="3.5"
            floodColor="#38bdf8"
            floodOpacity="1"
          />
          <feDropShadow
            dx="0"
            dy="0"
            stdDeviation="8"
            floodColor="#ec4899"
            floodOpacity="0.95"
          />
          <feDropShadow
            dx="0"
            dy="0"
            stdDeviation="16"
            floodColor="#a855f7"
            floodOpacity="0.75"
          />
        </filter>

        {/* 3D Outer Beveled Ring Gradients */}
        <radialGradient id="cn3d-torus-base" cx="40%" cy="30%" r="75%">
          <stop offset="0%" stopColor="#4c1d95" stopOpacity="0.8" />
          <stop offset="45%" stopColor="#2e1065" />
          <stop offset="85%" stopColor="#110726" />
          <stop offset="100%" stopColor="#05020a" />
        </radialGradient>

        <linearGradient
          id="cn3d-ring-stroke"
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#f472b6" />
          <stop offset="35%" stopColor="#c084fc" />
          <stop offset="70%" stopColor="#2e1065" />
          <stop offset="100%" stopColor="#38bdf8" />
        </linearGradient>

        {/* Interior Deep Moody Background */}
        <radialGradient id="cn3d-space-bg" cx="60%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#3b1764" stopOpacity="0.65" />
          <stop offset="50%" stopColor="#150a28" />
          <stop offset="85%" stopColor="#090414" />
          <stop offset="100%" stopColor="#030106" />
        </radialGradient>

        {/* Volumetric Clay Head 3/4 Lighting */}
        <radialGradient id="cn3d-skin-grad" cx="42%" cy="35%" r="60%">
          <stop offset="0%" stopColor="#fed7aa" />
          <stop offset="45%" stopColor="#fdba74" />
          <stop offset="80%" stopColor="#ea580c" stopOpacity="0.75" />
          <stop offset="100%" stopColor="#7c2d12" stopOpacity="0.9" />
        </radialGradient>

        {/* 3D Hoodie Volumetric Fabric */}
        <radialGradient id="cn3d-hoodie-body" cx="50%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#3b3754" />
          <stop offset="50%" stopColor="#221e33" />
          <stop offset="90%" stopColor="#13101e" />
          <stop offset="100%" stopColor="#0a0812" />
        </radialGradient>

        {/* 3/4 Perspective Angled Laptop Lid Gradient */}
        <linearGradient
          id="cn3d-laptop-lid"
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#2a273a" />
          <stop offset="45%" stopColor="#191624" />
          <stop offset="100%" stopColor="#0d0b14" />
        </linearGradient>

        <clipPath id="cn3d-frame-clip">
          <circle cx="200" cy="200" r="162" />
        </clipPath>
      </defs>

      {/* ========================================================= */}
      {/* 1. OUTER 3D TORUS BEZEL WITH PURPLE NEON HALO             */}
      {/* ========================================================= */}
      <circle
        cx="200"
        cy="200"
        r="170"
        fill="url(#cn3d-torus-base)"
        stroke="url(#cn3d-ring-stroke)"
        strokeWidth="4"
        filter="url(#cn3d-ring-glow)"
      />
      <circle cx="200" cy="200" r="162" fill="#090414" />

      {/* ========================================================= */}
      {/* 2. CLIPPED 3D SCENE INTERIOR                              */}
      {/* ========================================================= */}
      <g clipPath="url(#cn3d-frame-clip)">
        {/* Background Radial Vignette */}
        <rect x="0" y="0" width="400" height="400" fill="url(#cn3d-space-bg)" />

        {/* Soft Volumetric Neon Light Bleed behind Character */}
        <ellipse
          cx="230"
          cy="150"
          rx="100"
          ry="85"
          fill="#a855f7"
          fillOpacity="0.28"
          filter="blur(20px)"
        />
        <ellipse
          cx="140"
          cy="240"
          rx="80"
          ry="50"
          fill="#38bdf8"
          fillOpacity="0.14"
          filter="blur(16px)"
        />

        {/* GLOSSY TECH WORK DESK WITH SOFT SPECULAR REFLECTIONS */}
        <path
          d="M 30 300 Q 200 270 370 300 L 370 400 L 30 400 Z"
          fill="#0c0916"
        />
        {/* Desk Rim Highlight */}
        <path
          d="M 30 300 Q 200 270 370 300"
          stroke="#4c1d95"
          strokeWidth="1.5"
          strokeOpacity="0.6"
        />
        {/* Laptop & Neon Underglow Reflection on Table */}
        <ellipse
          cx="180"
          cy="305"
          rx="75"
          ry="18"
          fill="#d946ef"
          fillOpacity="0.15"
          filter="blur(8px)"
        />
        <ellipse
          cx="215"
          cy="302"
          rx="45"
          ry="12"
          fill="#38bdf8"
          fillOpacity="0.18"
          filter="blur(6px)"
        />

        {/* ========================================================= */}
        {/* 3. 3D CHARACTER IN 3/4 PERSPECTIVE                        */}
        {/* ========================================================= */}
        <g id="cn3d-character">
          {/* Torso & Upper Body */}
          <path
            d="M 180 230 C 180 185 205 170 248 170 C 285 170 310 185 315 230 L 325 320 L 175 320 Z"
            fill="url(#cn3d-hoodie-body)"
          />

          {/* Right Arm & Sleeve (Heading to Keyboard in Perspective) */}
          <path
            d="M 300 220 C 315 245 315 275 280 292 C 265 300 240 298 220 295"
            stroke="url(#cn3d-hoodie-body)"
            strokeWidth="32"
            strokeLinecap="round"
            fill="none"
          />

          {/* Dual Racing Neon Piping on Shoulder / Right Arm */}
          <path
            d="M 285 198 C 308 222 312 255 278 280"
            stroke="#38bdf8"
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M 289 198 C 314 222 318 257 282 284"
            stroke="#ec4899"
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
          />

          {/* Left Arm (Behind Laptop typing) */}
          <path
            d="M 195 235 C 180 250 180 280 198 290"
            stroke="#161324"
            strokeWidth="24"
            strokeLinecap="round"
            fill="none"
          />

          {/* Soft Clay Hands / Fingers on Deck */}
          <ellipse
            cx="218"
            cy="292"
            rx="11"
            ry="8"
            fill="#fdba74"
            transform="rotate(-15 218 292)"
          />
          <ellipse
            cx="226"
            cy="290"
            rx="8"
            ry="6"
            fill="#fbc4ab"
            transform="rotate(-10 226 290)"
          />

          {/* FRONT CHEST NEON VERTICAL STRIPES */}
          <path
            d="M 224 200 L 220 265"
            stroke="#38bdf8"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M 242 200 L 240 265"
            stroke="#38bdf8"
            strokeWidth="3"
            strokeLinecap="round"
          />

          {/* 3D Volumetric Head (Turned 3/4 left towards laptop) */}
          <ellipse
            cx="230"
            cy="142"
            rx="34"
            ry="38"
            fill="url(#cn3d-skin-grad)"
            transform="rotate(-8 230 142)"
          />

          {/* Clay Facial Features (3/4 Profile) */}
          <ellipse cx="208" cy="138" rx="3.5" ry="4.5" fill="#0f172a" />
          <circle cx="209" cy="136" r="1.2" fill="#ffffff" />
          <ellipse cx="232" cy="135" rx="3.5" ry="4.5" fill="#0f172a" />
          <circle cx="233" cy="133" r="1.2" fill="#ffffff" />

          {/* Nose Bump & Smile */}
          <path
            d="M 215 142 Q 212 147 217 149"
            stroke="#c2410c"
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M 216 156 Q 224 162 232 157"
            stroke="#9a3412"
            strokeWidth="2.4"
            strokeLinecap="round"
            fill="none"
          />

          {/* Dark Clay Hair Bangs under Hood */}
          <path
            d="M 198 128 C 200 108 215 98 234 98 C 248 98 258 105 260 120 C 248 112 234 114 218 120 C 208 124 202 128 198 128 Z"
            fill="#120e20"
          />

          {/* 3D OVERSIZED HOODIE RIM (Encasing Head in 3/4 Perspective) */}
          <path
            d="M 194 135 C 190 75 214 55 245 55 C 278 55 298 75 292 135 C 286 182 270 195 230 195 C 200 195 196 172 194 135 Z"
            stroke="#1a1628"
            strokeWidth="16"
            strokeLinecap="round"
            fill="none"
          />

          {/* HOOD DUAL NEON RAILS (Cyan Inner + Magenta Outer) */}
          <path
            d="M 192 135 C 188 78 212 58 244 58 C 275 58 294 78 288 135 C 282 180 268 192 230 192 C 202 192 194 170 192 135"
            stroke="#38bdf8"
            strokeWidth="3.2"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M 186 135 C 182 72 208 52 245 52 C 280 52 300 72 294 135 C 288 186 272 198 230 198 C 198 198 188 174 186 135"
            stroke="#ec4899"
            strokeWidth="3.2"
            strokeLinecap="round"
            fill="none"
          />
        </g>

        {/* ========================================================= */}
        {/* 4. 3/4 ISOMETRIC ANGLED OBSIDIAN LAPTOP                   */}
        {/* ========================================================= */}
        <g id="cn3d-laptop" transform="translate(10, 10)">
          {/* Laptop Base Keyboard Deck in Perspective */}
          <polygon
            points="100,285 240,288 250,298 90,296"
            fill="#090712"
            stroke="#2e1065"
            strokeWidth="1"
          />
          {/* Keyboard RGB Glow Line under Hands */}
          <line
            x1="120"
            y1="289"
            x2="236"
            y2="291"
            stroke="#38bdf8"
            strokeWidth="2.2"
            strokeOpacity="0.85"
          />
          <line
            x1="125"
            y1="293"
            x2="230"
            y2="294"
            stroke="#ec4899"
            strokeWidth="1.8"
            strokeOpacity="0.8"
          />

          {/* 3D Angled Screen Lid Facing Viewer */}
          <polygon
            points="68,172 172,176 186,284 94,282"
            fill="url(#cn3d-laptop-lid)"
            stroke="#4c1d95"
            strokeWidth="1.5"
            strokeOpacity="0.8"
          />

          {/* Outer Bevel Sheen on Laptop Edge */}
          <line
            x1="68"
            y1="172"
            x2="172"
            y2="176"
            stroke="#c084fc"
            strokeWidth="1.2"
            strokeOpacity="0.6"
          />
          <line
            x1="68"
            y1="172"
            x2="94"
            y2="282"
            stroke="#38bdf8"
            strokeWidth="1.2"
            strokeOpacity="0.5"
          />

          {/* SQUIRCLE DUAL-GLOW "A" BADGE IN 3/4 PERSPECTIVE */}
          <g
            transform="translate(130, 228) rotate(3)"
            filter="url(#cn3d-badge-bloom)"
          >
            {/* Outer Rounded Squircle Frame (Cyan Neon) */}
            <rect
              x="-21"
              y="-21"
              width="42"
              height="42"
              rx="12"
              fill="#06030c"
              stroke="#38bdf8"
              strokeWidth="2.8"
            />
            {/* Inner Rounded Squircle Frame (Magenta Neon) */}
            <rect
              x="-16.5"
              y="-16.5"
              width="33"
              height="33"
              rx="9"
              fill="#180b2c"
              stroke="#ec4899"
              strokeWidth="2"
            />
            {/* Glowing 3D "A" Monogram */}
            <text
              x="0"
              y="9"
              fill="#ffffff"
              fontFamily="system-ui, -apple-system, sans-serif"
              fontSize="24"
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
      <circle
        cx="200"
        cy="200"
        r="162"
        fill="none"
        stroke="#ffffff"
        strokeWidth="1.5"
        strokeOpacity="0.25"
      />
    </svg>
  );
};

export default CyberNeonAvatar3D;
