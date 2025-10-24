import React from 'react';

const MastercardIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48" className={className}>
        <g fill="none" fillRule="evenodd">
            <circle fill="#EB001B" cx="18" cy="24" r="12"/>
            <circle fill="#F79E1B" cx="30" cy="24" r="12"/>
            <path fill="#FF5F00" d="M24 36c-2.928 0-5.632-.97-7.8-2.672a11.999 11.999 0 000-18.656C18.368 12.97 21.072 12 24 12c2.928 0 5.632.97 7.8 2.672a11.999 11.999 0 010 18.656C29.632 35.03 26.928 36 24 36z"/>
        </g>
    </svg>
);

export default MastercardIcon;
