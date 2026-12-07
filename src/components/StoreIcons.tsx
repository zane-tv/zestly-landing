import type { SVGProps } from "react";

/**
 * Full-color Chrome Web Store bag icon (clean vector for pill buttons & store badges).
 */
export function ChromeWebStoreIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      {...props}
    >
      {/* Store bag body */}
      <rect
        x="2"
        y="3"
        width="20"
        height="18"
        rx="3.2"
        fill="#F1F3F4"
        stroke="#DADCE0"
        strokeWidth="0.8"
      />
      {/* Handle slot */}
      <rect x="8.8" y="5.4" width="6.4" height="2" rx="1" fill="#FFFFFF" />
      {/* Subtle fold shadow */}
      <path d="M2 10.6H22V11.8H2V10.6Z" fill="#E4E7EA" />
      {/* Clipped Chrome wheel peeking from bottom of the store bag */}
      <clipPath id="cws-bag-clip">
        <rect x="2.4" y="9.2" width="19.2" height="11.4" rx="2.6" />
      </clipPath>
      <g clipPath="url(#cws-bag-clip)">
        {/* Red top segment */}
        <path
          d="M12 10.2C15.8 10.2 19 12.6 20.1 16H12V10.2Z"
          fill="#EA4335"
        />
        <path
          d="M12 10.2C8.2 10.2 5 12.6 3.9 16L8.2 18.8L12 16V10.2Z"
          fill="#EA4335"
        />
        {/* Yellow right segment */}
        <path
          d="M12 15.2H20.4C20.5 15.7 20.6 16.3 20.6 16.9C20.6 19 19.8 20.8 18.5 22H12.2L15.4 16.8L12 15.2Z"
          fill="#FBBC04"
        />
        {/* Green left segment */}
        <path
          d="M3.8 15.6C3.5 16.2 3.4 16.9 3.4 17.6C3.4 19.6 4.4 21.3 5.9 22.4H12.4L9.3 17.3L3.8 15.6Z"
          fill="#34A853"
        />
        {/* Center white ring + blue core */}
        <circle cx="12" cy="18.2" r="3.9" fill="#FFFFFF" />
        <circle cx="12" cy="18.2" r="3.1" fill="#4285F4" />
      </g>
    </svg>
  );
}
