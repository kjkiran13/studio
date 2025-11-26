import type { SVGProps } from 'react';

export function AgriAssistLogo(props: SVGProps<SVGSVGElement>) {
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
      <path d="M12 22c-5.523 0-10-4.477-10-10 0-5.522 4.477-10 10-10s10 4.478 10 10c0 5.523-4.477 10-10 10z" />
      <path d="M12 15a6 6 0 0 0 6-6h-6V3a6 6 0 0 0-6 6c0 3.314 2.686 6 6 6z" />
    </svg>
  );
}
