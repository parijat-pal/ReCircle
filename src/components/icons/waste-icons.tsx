import React from 'react';

export const PlasticIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M8.5 19.5A2.5 2.5 0 0 1 6 17V7" />
    <path d="M16 17a2.5 2.5 0 0 0-2.5-2.5h-3A2.5 2.5 0 0 0 8 17" />
    <path d="M16 11V7" />
    <path d="M18 7h-2" />
    <path d="M6 7H4" />
    <path d="M12 7V5a2 2 0 0 0-2-2H9" />
  </svg>
);

export const PaperIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <polyline points="14 2 14 8 20 8" />
    <line x1="16" y1="13" x2="8" y2="13" />
    <line x1="16" y1="17" x2="8" y2="17" />
    <polyline points="10 9 9 9 8 9" />
  </svg>
);

export const MetalIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <rect width="16" height="12" x="4" y="8" rx="2" />
    <path d="M12 8V6" />
    <path d="M8 6h8" />
    <path d="M12 14v2" />
  </svg>
);

export const GlassIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M8 21h8" />
    <path d="M12 17v4" />
    <path d="m16 4-1.1 9.1a2 2 0 0 1-1.98 1.9H11.1a2 2 0 0 1-1.98-1.9L8 4" />
    <path d="m16 4-5 1-5-1" />
  </svg>
);
