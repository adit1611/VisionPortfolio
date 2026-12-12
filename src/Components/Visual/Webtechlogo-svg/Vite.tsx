import React from "react";

function GlassIcon() {
  return (
    <svg
      width="60"
      height="60"
      viewBox="0 0 60 60"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* 1. Backdrop Blur Filter Layer */}
      <foreignObject x="-100" y="-100" width="260" height="260">
        <div
          style={{
            backdropFilter: "blur(50px)",
            WebkitBackdropFilter: "blur(50px)",
            clipPath: "url(#bgblur_0_77002_14856_clip_path)",
            height: "100%",
            width: "100%",
          }}
        />
      </foreignObject>

      {/* 2. Glass Disc Pod with Inner Shadow */}
      <g filter="url(#filter0_i_77002_14856)">
        {/* Glass Surface */}
        <rect
          x="60"
          width="60"
          height="60"
          rx="30"
          transform="rotate(90 60 0)"
          fill="#F8F8F8"
          fillOpacity="0.01"
        />

        {/* Glass Subtle Border */}
        <rect
          x="59.25"
          y="0.75"
          width="58.5"
          height="58.5"
          rx="29.25"
          transform="rotate(90 59.25 0.75)"
          stroke="#F8F8F8"
          strokeOpacity="0.1"
          strokeWidth="1.5"
        />

        {/* Centered Image from public/dataset/logo.png */}
        <image
          href="/assetsport/webdev.png"
          x="17"
          y="18"
          width="26"
          height="24"
          preserveAspectRatio="xMidYMid meet"
        />
      </g>

      {/* 3. Definitions & Filters */}
      <defs>
        <filter
          id="filter0_i_77002_14856"
          x="-100"
          y="-100"
          width="260"
          height="260"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
          <feColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feOffset dx="2" dy="4" />
          <feGaussianBlur stdDeviation="8" />
          <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0.972549 0 0 0 0 0.972549 0 0 0 0 0.972549 0 0 0 0.06 0"
          />
          <feBlend mode="normal" in2="shape" result="effect1_innerShadow_77002_14856" />
        </filter>

        <clipPath
          id="bgblur_0_77002_14856_clip_path"
          transform="translate(100 100)"
        >
          <rect
            x="60"
            width="60"
            height="60"
            rx="30"
            transform="rotate(90 60 0)"
          />
        </clipPath>
      </defs>
    </svg>
  );
}

export default GlassIcon;