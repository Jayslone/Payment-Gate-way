import React from 'react';

const VerveIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48" className={className}>
        <g fill="none" fillRule="evenodd">
            <path fill="#F29100" d="M36.7 30l-5-15h-4l-3 10.3-1.4-4.9-3-10.3h-4l-5 15h3.7l2-6.2 2 6.8h2.2l3-10.3 3 10.3h2.1l2-6.2.1 0 2 6.2z"/>
            <path fill="#E2231A" d="M33.7 15l-3.9 5.4-1.4-4.9-3.2-10.5h-4l-5 15h4.1l2.9-9.8 1.4 4.8 2.9-9.8h.1l4 5z"/>
        </g>
    </svg>
);

export default VerveIcon;
