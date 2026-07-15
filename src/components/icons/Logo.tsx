import type { SVGProps } from 'react';

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M20.77,9.43A8.66,8.66,0,0,0,12,2C6.48,2,2,6.48,2,12a8.7,8.7,0,0,0,3.38,6.77L12,22l6.62-3.23A8.7,8.7,0,0,0,22,12c0-2.79-1.32-5.28-3.34-6.9" />
      <path d="M9.5 8l2.5 5 2.5-5" />
      <line x1="8" y1="15" x2="16" y2="15" />
    </svg>
  );
}
