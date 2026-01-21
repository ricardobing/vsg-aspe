import React from 'react';

interface CardProps {
    children: React.ReactNode;
    className?: string;
    hover?: boolean;
    style?: React.CSSProperties;
}

const Card: React.FC<CardProps> = ({ children, className = '', hover = true, style }) => {
    return (
        <div
            className={`
        bg-white rounded-xl shadow-md overflow-hidden
        ${hover ? 'transition-all duration-300 hover:shadow-xl hover:-translate-y-1' : ''}
        ${className}
      `}
            style={style}
        >
            {children}
        </div>
    );
};

export default Card;
