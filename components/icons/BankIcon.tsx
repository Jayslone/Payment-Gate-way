
import React from 'react';

const BankIcon: React.FC<{ className?: string }> = ({ className }) => (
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
    <path d="M12 21V3" />
    <path d="M5 21V11" />
    <path d="M19 21V11" />
    <path d="M5 11l7-8 7 8" />
    <path d="M3 21h18" />
  </svg>
);

export default BankIcon;
