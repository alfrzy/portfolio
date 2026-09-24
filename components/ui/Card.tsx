'use client';

import React, { HTMLAttributes } from 'react';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  hoverable?: boolean;
}

export default function Card({
  hoverable = false,
  className = '',
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={`rounded-lg border border-border-grid bg-white p-6 shadow-sm transition-all duration-500 ${
        hoverable ? 'hover:shadow-xl hover:border-brand hover:scale-105 hover:-translate-y-2' : ''
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
