
import React from 'react';

const UssdIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M16 3h5v5" />
    <path d="M4 21V10a2 2 0 012-2h1" />
    <path d="M8 3H3v5" />
    <path d="M20 11v10a2 2 0 01-2 2h-1" />
    <path d="M12 12v.01" />
    <path d="M12 17v.01" />
    <path d="M12 7v.01" />
  </svg>
);

export default UssdIcon;
