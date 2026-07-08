import React from 'react';

interface SocialPilotLogoProps {
  size?: number;
}

export function SocialPilotLogo({ size = 36 }: SocialPilotLogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 46"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Hexagon body */}
      <path
        d="M20 1L38 11V31L20 41L2 31V11L20 1Z"
        fill="#3d1db3"
        stroke="#2d148a"
        strokeWidth="1"
      />
      {/* Dark shade on bottom half */}
      <path
        d="M20 41L2 31V21L20 31L38 21V31L20 41Z"
        fill="#2d148a"
        opacity="0.5"
      />
      {/* Orange paper-plane arrow */}
      <path
        d="M11 26L20 12L30 18L22 29L18 23L11 26Z"
        fill="#FF6B35"
      />
      <path
        d="M18 23L22 29L20 12L18 23Z"
        fill="#FF9B6B"
        opacity="0.7"
      />
    </svg>
  );
}
